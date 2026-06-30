"use client"

import { useState } from "react"
import { jsPDF } from "jspdf"
import { ArrowDown, ArrowUp, Download, Loader2, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FileDropzone } from "@/components/file-dropzone"

type Item = { id: string; file: File; url: string }
type PageSize = "fit" | "a4" | "letter"

function readImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = url
  })
}

export function JpgToPdf() {
  const [items, setItems] = useState<Item[]>([])
  const [pageSize, setPageSize] = useState<PageSize>("fit")
  const [orientation, setOrientation] = useState<"portrait" | "landscape">(
    "portrait",
  )
  const [working, setWorking] = useState(false)

  function addFiles(files: File[]) {
    const imgs = files.filter((f) => f.type.startsWith("image/"))
    setItems((prev) => [
      ...prev,
      ...imgs.map((file) => ({
        id: crypto.randomUUID(),
        file,
        url: URL.createObjectURL(file),
      })),
    ])
  }

  function move(index: number, dir: -1 | 1) {
    setItems((prev) => {
      const next = [...prev]
      const target = index + dir
      if (target < 0 || target >= next.length) return prev
      ;[next[index], next[target]] = [next[target], next[index]]
      return next
    })
  }

  function remove(id: string) {
    setItems((prev) => {
      const found = prev.find((i) => i.id === id)
      if (found) URL.revokeObjectURL(found.url)
      return prev.filter((i) => i.id !== id)
    })
  }

  async function generate() {
    if (items.length === 0) return
    setWorking(true)
    try {
      let doc: jsPDF | null = null
      for (let i = 0; i < items.length; i++) {
        const img = await readImage(items[i].url)
        const ratio = img.width / img.height

        if (pageSize === "fit") {
          const w = img.width
          const h = img.height
          const pageOrientation = w >= h ? "landscape" : "portrait"
          if (!doc) {
            doc = new jsPDF({ unit: "px", format: [w, h], orientation: pageOrientation })
          } else {
            doc.addPage([w, h], pageOrientation)
          }
          doc.addImage(img, "JPEG", 0, 0, w, h)
        } else {
          const format = pageSize
          if (!doc) {
            doc = new jsPDF({ unit: "pt", format, orientation })
          } else {
            doc.addPage(format, orientation)
          }
          const pw = doc.internal.pageSize.getWidth()
          const ph = doc.internal.pageSize.getHeight()
          const margin = 24
          const maxW = pw - margin * 2
          const maxH = ph - margin * 2
          let w = maxW
          let h = w / ratio
          if (h > maxH) {
            h = maxH
            w = h * ratio
          }
          doc.addImage(img, "JPEG", (pw - w) / 2, (ph - h) / 2, w, h)
        }
      }
      doc?.save("toolboxly.pdf")
    } finally {
      setWorking(false)
    }
  }

  return (
    <div className="space-y-6">
      <FileDropzone
        accept="image/*"
        multiple
        title="Drop images to combine"
        subtitle="JPG or PNG · add as many as you like"
        onFiles={addFiles}
      />

      {items.length > 0 && (
        <>
          <div className="grid gap-4 sm:grid-cols-3">
            <label className="space-y-2 rounded-xl border border-border bg-card p-4">
              <span className="text-sm font-medium">Page size</span>
              <select
                value={pageSize}
                onChange={(e) => setPageSize(e.target.value as PageSize)}
                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"
              >
                <option value="fit">Fit to image</option>
                <option value="a4">A4</option>
                <option value="letter">Letter</option>
              </select>
            </label>
            <label className="space-y-2 rounded-xl border border-border bg-card p-4 sm:col-span-1">
              <span className="text-sm font-medium">Orientation</span>
              <select
                value={orientation}
                disabled={pageSize === "fit"}
                onChange={(e) =>
                  setOrientation(e.target.value as "portrait" | "landscape")
                }
                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40 disabled:opacity-50"
              >
                <option value="portrait">Portrait</option>
                <option value="landscape">Landscape</option>
              </select>
            </label>
            <div className="flex items-end">
              <Button
                className="h-11 w-full"
                onClick={generate}
                disabled={working}
              >
                {working ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <Download className="size-4" />
                )}
                Create PDF ({items.length})
              </Button>
            </div>
          </div>

          <ul className="space-y-2">
            {items.map((item, index) => (
              <li
                key={item.id}
                className="flex items-center gap-3 rounded-xl border border-border bg-card p-2.5"
              >
                <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-muted text-xs font-semibold text-muted-foreground">
                  {index + 1}
                </span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.url || "/placeholder.svg"}
                  alt={item.file.name}
                  className="size-12 shrink-0 rounded-md border border-border object-cover"
                />
                <span className="min-w-0 flex-1 truncate text-sm">
                  {item.file.name}
                </span>
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="size-8"
                    onClick={() => move(index, -1)}
                    disabled={index === 0}
                    aria-label="Move up"
                  >
                    <ArrowUp className="size-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="size-8"
                    onClick={() => move(index, 1)}
                    disabled={index === items.length - 1}
                    aria-label="Move down"
                  >
                    <ArrowDown className="size-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="size-8 text-destructive"
                    onClick={() => remove(item.id)}
                    aria-label="Remove"
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}
