"use client"

import { useRef, useState } from "react"
import { Download, Loader2, RotateCcw, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FileDropzone } from "@/components/file-dropzone"

export function BackgroundRemover() {
  const [originalUrl, setOriginalUrl] = useState<string | null>(null)
  const [resultUrl, setResultUrl] = useState<string | null>(null)
  const [status, setStatus] = useState<"idle" | "working" | "done" | "error">(
    "idle",
  )
  const [progress, setProgress] = useState<string>("")
  const objectUrls = useRef<string[]>([])

  function track(url: string) {
    objectUrls.current.push(url)
    return url
  }

  async function process(file: File) {
    setStatus("working")
    setResultUrl(null)
    setProgress("Loading the model (first run downloads it once)…")
    const url = track(URL.createObjectURL(file))
    setOriginalUrl(url)
    try {
      const { removeBackground } = await import("@imgly/background-removal")
      const blob = await removeBackground(file, {
        progress: (key: string, current: number, total: number) => {
          const pct = total ? Math.round((current / total) * 100) : 0
          if (key.startsWith("fetch")) {
            setProgress(`Downloading model assets… ${pct}%`)
          } else {
            setProgress(`Removing background… ${pct}%`)
          }
        },
      })
      setResultUrl(track(URL.createObjectURL(blob)))
      setStatus("done")
    } catch (e) {
      console.log("[v0] background-remover error:", e)
      setStatus("error")
    }
  }

  function reset() {
    objectUrls.current.forEach((u) => URL.revokeObjectURL(u))
    objectUrls.current = []
    setOriginalUrl(null)
    setResultUrl(null)
    setStatus("idle")
    setProgress("")
  }

  function download() {
    if (!resultUrl) return
    const a = document.createElement("a")
    a.href = resultUrl
    a.download = "no-background.png"
    a.click()
  }

  if (status === "idle") {
    return (
      <FileDropzone
        accept="image/*"
        title="Drop an image to remove its background"
        subtitle="JPG, PNG or WebP · processed privately on your device"
        onFiles={(files) => process(files[0])}
      />
    )
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <figure className="overflow-hidden rounded-2xl border border-border bg-card">
          <figcaption className="border-b border-border px-4 py-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Original
          </figcaption>
          <div className="flex aspect-square items-center justify-center bg-muted/40 p-3">
            {originalUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={originalUrl || "/placeholder.svg"}
                alt="Original"
                className="max-h-full w-auto object-contain"
              />
            )}
          </div>
        </figure>

        <figure className="overflow-hidden rounded-2xl border border-border bg-card">
          <figcaption className="border-b border-border px-4 py-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Result
          </figcaption>
          <div className="flex aspect-square items-center justify-center bg-[repeating-conic-gradient(var(--muted)_0%_25%,transparent_0%_50%)] bg-[length:24px_24px] p-3">
            {status === "working" && (
              <div className="flex flex-col items-center gap-3 text-center text-muted-foreground">
                <Loader2 className="size-8 animate-spin text-primary" />
                <p className="max-w-[14rem] text-sm">{progress}</p>
              </div>
            )}
            {status === "error" && (
              <p className="max-w-[14rem] text-center text-sm text-destructive">
                Something went wrong. Try a different image or reload the page.
              </p>
            )}
            {status === "done" && resultUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={resultUrl || "/placeholder.svg"}
                alt="Background removed"
                className="max-h-full w-auto object-contain"
              />
            )}
          </div>
        </figure>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button
          className="h-11"
          onClick={download}
          disabled={status !== "done"}
        >
          <Download className="size-4" />
          Download PNG
        </Button>
        <Button variant="outline" className="h-11" onClick={reset}>
          <RotateCcw className="size-4" />
          New image
        </Button>
      </div>

      <p className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
        <Sparkles className="mt-0.5 size-3.5 shrink-0 text-primary" />
        The AI model runs fully in your browser. The first run downloads the
        model once, then later images process much faster.
      </p>
    </div>
  )
}
