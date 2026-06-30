"use client"

import { useState } from "react"
import { Download, Loader2, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FileDropzone } from "@/components/file-dropzone"
import { loadPdfjs } from "@/lib/pdfjs"

type Page = { index: number; url: string }

export function PdfToJpg() {
  const [fileName, setFileName] = useState<string | null>(null)
  const [pages, setPages] = useState<Page[]>([])
  const [loading, setLoading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [scale, setScale] = useState(2)
  const [error, setError] = useState<string | null>(null)

  async function convert(file: File) {
    setError(null)
    setLoading(true)
    setPages([])
    setProgress(0)
    setFileName(file.name)
    try {
      const pdfjs = await loadPdfjs()
      const data = await file.arrayBuffer()
      const pdf = await pdfjs.getDocument({ data }).promise
      const out: Page[] = []
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i)
        const viewport = page.getViewport({ scale })
        const canvas = document.createElement("canvas")
        canvas.width = Math.floor(viewport.width)
        canvas.height = Math.floor(viewport.height)
        const ctx = canvas.getContext("2d")!
        ctx.fillStyle = "#ffffff"
        ctx.fillRect(0, 0, canvas.width, canvas.height)
        await page.render({ canvas, canvasContext: ctx, viewport }).promise
        out.push({ index: i, url: canvas.toDataURL("image/jpeg", 0.92) })
        setProgress(Math.round((i / pdf.numPages) * 100))
      }
      setPages(out)
    } catch (e) {
      console.log("[v0] pdf-to-jpg error:", e)
      setError("Could not read that PDF. Make sure it is a valid, unencrypted file.")
    } finally {
      setLoading(false)
    }
  }

  function downloadOne(page: Page) {
    const a = document.createElement("a")
    a.href = page.url
    a.download = `${(fileName ?? "page").replace(/\.pdf$/i, "")}-${page.index}.jpg`
    a.click()
  }

  function downloadAll() {
    pages.forEach((p, i) => setTimeout(() => downloadOne(p), i * 150))
  }

  function reset() {
    setPages([])
    setFileName(null)
    setError(null)
    setProgress(0)
  }

  if (!fileName && !loading) {
    return (
      <div className="space-y-4">
        <FileDropzone
          accept="application/pdf"
          title="Drop a PDF to convert"
          subtitle="Each page becomes a downloadable JPG"
          onFiles={(files) => convert(files[0])}
        />
        <label className="flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3">
          <span className="text-sm font-medium">
            Resolution: {scale.toFixed(1)}×
          </span>
          <input
            type="range"
            min={1}
            max={4}
            step={0.5}
            value={scale}
            onChange={(e) => setScale(Number(e.target.value))}
            className="w-40 accent-[var(--primary)]"
          />
        </label>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card p-4">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">{fileName}</p>
          <p className="text-xs text-muted-foreground">
            {loading
              ? `Rendering pages… ${progress}%`
              : `${pages.length} page${pages.length === 1 ? "" : "s"} converted`}
          </p>
        </div>
        <div className="flex gap-2">
          {pages.length > 0 && (
            <Button className="h-10" onClick={downloadAll}>
              <Download className="size-4" />
              Download all
            </Button>
          )}
          <Button variant="ghost" className="h-10" onClick={reset} disabled={loading}>
            <RotateCcw className="size-4" />
            New PDF
          </Button>
        </div>
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}

      {loading && (
        <div className="flex flex-col items-center gap-3 py-16 text-muted-foreground">
          <Loader2 className="size-8 animate-spin text-primary" />
          <p className="text-sm">Converting your PDF… {progress}%</p>
        </div>
      )}

      {pages.length > 0 && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {pages.map((page) => (
            <div
              key={page.index}
              className="group overflow-hidden rounded-xl border border-border bg-card"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={page.url || "/placeholder.svg"}
                alt={`Page ${page.index}`}
                className="aspect-[3/4] w-full bg-muted object-contain"
              />
              <div className="flex items-center justify-between gap-2 px-3 py-2">
                <span className="text-xs font-medium text-muted-foreground">
                  Page {page.index}
                </span>
                <Button
                  size="sm"
                  variant="outline"
                  className="h-8"
                  onClick={() => downloadOne(page)}
                >
                  <Download className="size-3.5" />
                  JPG
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
