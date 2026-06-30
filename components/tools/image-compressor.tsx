"use client"

import { useEffect, useRef, useState } from "react"
import { Download, ImageIcon, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FileDropzone } from "@/components/file-dropzone"

function formatBytes(bytes: number) {
  if (bytes === 0) return "0 B"
  const units = ["B", "KB", "MB"]
  const i = Math.floor(Math.log(bytes) / Math.log(1024))
  return `${(bytes / Math.pow(1024, i)).toFixed(i === 0 ? 0 : 1)} ${units[i]}`
}

type Format = "image/jpeg" | "image/webp" | "image/png"

export function ImageCompressor() {
  const [file, setFile] = useState<File | null>(null)
  const [bitmap, setBitmap] = useState<HTMLImageElement | null>(null)
  const [quality, setQuality] = useState(0.7)
  const [maxWidth, setMaxWidth] = useState(1920)
  const [format, setFormat] = useState<Format>("image/jpeg")
  const [resultUrl, setResultUrl] = useState<string | null>(null)
  const [resultSize, setResultSize] = useState(0)
  const [working, setWorking] = useState(false)
  const originalUrl = useRef<string | null>(null)

  function loadFile(f: File) {
    if (originalUrl.current) URL.revokeObjectURL(originalUrl.current)
    const url = URL.createObjectURL(f)
    originalUrl.current = url
    const img = new Image()
    img.onload = () => setBitmap(img)
    img.src = url
    setFile(f)
  }

  useEffect(() => {
    if (!bitmap || !file) return
    setWorking(true)
    const scale = Math.min(1, maxWidth / bitmap.width)
    const w = Math.round(bitmap.width * scale)
    const h = Math.round(bitmap.height * scale)
    const canvas = document.createElement("canvas")
    canvas.width = w
    canvas.height = h
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    if (format === "image/jpeg") {
      ctx.fillStyle = "#ffffff"
      ctx.fillRect(0, 0, w, h)
    }
    ctx.drawImage(bitmap, 0, 0, w, h)
    canvas.toBlob(
      (blob) => {
        if (!blob) return
        if (resultUrl) URL.revokeObjectURL(resultUrl)
        setResultUrl(URL.createObjectURL(blob))
        setResultSize(blob.size)
        setWorking(false)
      },
      format,
      quality,
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bitmap, quality, maxWidth, format])

  function reset() {
    if (originalUrl.current) URL.revokeObjectURL(originalUrl.current)
    if (resultUrl) URL.revokeObjectURL(resultUrl)
    originalUrl.current = null
    setFile(null)
    setBitmap(null)
    setResultUrl(null)
    setResultSize(0)
  }

  function download() {
    if (!resultUrl || !file) return
    const ext = format.split("/")[1] === "jpeg" ? "jpg" : format.split("/")[1]
    const base = file.name.replace(/\.[^.]+$/, "")
    const a = document.createElement("a")
    a.href = resultUrl
    a.download = `${base}-compressed.${ext}`
    a.click()
  }

  if (!file) {
    return (
      <FileDropzone
        accept="image/*"
        title="Drop an image to compress"
        subtitle="JPG, PNG or WebP · up to ~30 MB"
        onFiles={(files) => loadFile(files[0])}
      />
    )
  }

  const saving = file.size > 0 ? 1 - resultSize / file.size : 0

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <Stat label="Original" value={formatBytes(file.size)} />
        <Stat
          label="Compressed"
          value={working ? "…" : formatBytes(resultSize)}
          accent={saving > 0}
          hint={
            !working && saving > 0 ? `${Math.round(saving * 100)}% smaller` : undefined
          }
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <div className="space-y-5 rounded-2xl border border-border bg-card p-5">
          <Field label={`Quality: ${Math.round(quality * 100)}%`}>
            <input
              type="range"
              min={0.1}
              max={1}
              step={0.05}
              value={quality}
              disabled={format === "image/png"}
              onChange={(e) => setQuality(Number(e.target.value))}
              className="w-full accent-[var(--primary)] disabled:opacity-40"
            />
          </Field>
          <Field label={`Max width: ${maxWidth}px`}>
            <input
              type="range"
              min={320}
              max={4096}
              step={64}
              value={maxWidth}
              onChange={(e) => setMaxWidth(Number(e.target.value))}
              className="w-full accent-[var(--primary)]"
            />
          </Field>
          <Field label="Output format">
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  ["image/jpeg", "JPG"],
                  ["image/webp", "WebP"],
                  ["image/png", "PNG"],
                ] as [Format, string][]
              ).map(([value, label]) => (
                <button
                  key={value}
                  onClick={() => setFormat(value)}
                  className={`rounded-lg border px-2 py-2 text-sm font-medium transition-colors ${
                    format === value
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-background hover:bg-muted"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </Field>
          <div className="flex flex-col gap-2">
            <Button className="h-10" onClick={download} disabled={!resultUrl || working}>
              <Download className="size-4" />
              Download
            </Button>
            <Button variant="ghost" className="h-10" onClick={reset}>
              <RotateCcw className="size-4" />
              Choose another image
            </Button>
          </div>
        </div>

        <div className="flex items-center justify-center rounded-2xl border border-border bg-[repeating-conic-gradient(var(--muted)_0%_25%,transparent_0%_50%)] bg-[length:24px_24px] p-3">
          {resultUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={resultUrl || "/placeholder.svg"}
              alt="Compressed preview"
              className="max-h-[420px] w-auto rounded-lg object-contain"
            />
          ) : (
            <div className="flex flex-col items-center gap-2 py-16 text-muted-foreground">
              <ImageIcon className="size-8" />
              <p className="text-sm">Processing…</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function Field({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-medium">{label}</span>
      {children}
    </label>
  )
}

function Stat({
  label,
  value,
  hint,
  accent,
}: {
  label: string
  value: string
  hint?: string
  accent?: boolean
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <div className="mt-1 flex items-baseline gap-2">
        <p
          className={`text-2xl font-bold tabular-nums ${accent ? "text-primary" : ""}`}
        >
          {value}
        </p>
        {hint && (
          <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
            {hint}
          </span>
        )}
      </div>
    </div>
  )
}
