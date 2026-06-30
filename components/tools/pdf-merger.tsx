"use client"

import { useState } from "react"
import { PDFDocument } from "pdf-lib"
import { ArrowDown, ArrowUp, Download, FileText, Loader2, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FileDropzone } from "@/components/file-dropzone"

type Item = { id: string; file: File }

function formatBytes(bytes: number) {
  if (bytes === 0) return "0 B"
  const units = ["B", "KB", "MB"]
  const i = Math.floor(Math.log(bytes) / Math.log(1024))
  return `${(bytes / Math.pow(1024, i)).toFixed(i === 0 ? 0 : 1)} ${units[i]}`
}

export function PdfMerger() {
  const [items, setItems] = useState<Item[]>([])
  const [working, setWorking] = useState(false)
  const [error, setError] = useState<string | null>(null)

  function addFiles(files: File[]) {
    const pdfs = files.filter((f) => f.type === "application/pdf")
    setItems((prev) => [
      ...prev,
      ...pdfs.map((file) => ({ id: crypto.randomUUID(), file })),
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
    setItems((prev) => prev.filter((i) => i.id !== id))
  }

  async function merge() {
    if (items.length < 2) return
    setWorking(true)
    setError(null)
    try {
      const merged = await PDFDocument.create()
      for (const item of items) {
        const bytes = await item.file.arrayBuffer()
        const doc = await PDFDocument.load(bytes)
        const copied = await merged.copyPages(doc, doc.getPageIndices())
        copied.forEach((p) => merged.addPage(p))
      }
      const out = await merged.save()
      const blob = new Blob([out as BlobPart], { type: "application/pdf" })
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = "merged.pdf"
      a.click()
      URL.revokeObjectURL(url)
    } catch (e) {
      console.log("[v0] pdf-merger error:", e)
      setError(
        "One of the files could not be merged. Encrypted PDFs are not supported.",
      )
    } finally {
      setWorking(false)
    }
  }

  return (
    <div className="space-y-6">
      <FileDropzone
        accept="application/pdf"
        multiple
        title="Drop PDF files to merge"
        subtitle="Add two or more PDFs, then reorder them"
        onFiles={addFiles}
      />

      {items.length > 0 && (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted-foreground">
              {items.length} file{items.length === 1 ? "" : "s"} selected
            </p>
            <Button
              className="h-11"
              onClick={merge}
              disabled={items.length < 2 || working}
            >
              {working ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Download className="size-4" />
              )}
              Merge &amp; download
            </Button>
          </div>

          {error && <p className="text-sm text-destructive">{error}</p>}

          <ul className="space-y-2">
            {items.map((item, index) => (
              <li
                key={item.id}
                className="flex items-center gap-3 rounded-xl border border-border bg-card p-3"
              >
                <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-muted text-xs font-semibold text-muted-foreground">
                  {index + 1}
                </span>
                <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-chart-2/15 text-chart-2">
                  <FileText className="size-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{item.file.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatBytes(item.file.size)}
                  </p>
                </div>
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
