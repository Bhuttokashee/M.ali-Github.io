"use client"

import { useEffect, useRef, useState } from "react"
import QRCode from "qrcode"
import { Download, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"

type Level = "L" | "M" | "Q" | "H"

export function QrCodeGenerator() {
  const [text, setText] = useState("https://toolboxly.app")
  const [size, setSize] = useState(512)
  const [margin, setMargin] = useState(2)
  const [fg, setFg] = useState("#0f172a")
  const [bg, setBg] = useState("#ffffff")
  const [level, setLevel] = useState<Level>("M")
  const [error, setError] = useState<string | null>(null)
  const [rendering, setRendering] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const value = text.trim()
    if (!value) {
      const ctx = canvas.getContext("2d")
      ctx?.clearRect(0, 0, canvas.width, canvas.height)
      setError(null)
      return
    }
    setRendering(true)
    QRCode.toCanvas(canvas, value, {
      width: size,
      margin,
      errorCorrectionLevel: level,
      color: { dark: fg, light: bg },
    })
      .then(() => setError(null))
      .catch(() => setError("Could not generate a QR code for that input."))
      .finally(() => setRendering(false))
  }, [text, size, margin, fg, bg, level])

  function downloadPng() {
    const canvas = canvasRef.current
    if (!canvas) return
    const a = document.createElement("a")
    a.href = canvas.toDataURL("image/png")
    a.download = "qr-code.png"
    a.click()
  }

  async function downloadSvg() {
    const value = text.trim()
    if (!value) return
    const svg = await QRCode.toString(value, {
      type: "svg",
      margin,
      errorCorrectionLevel: level,
      color: { dark: fg, light: bg },
    })
    const blob = new Blob([svg], { type: "image/svg+xml" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "qr-code.svg"
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <div className="space-y-5 rounded-2xl border border-border bg-card p-5">
        <Field label="Content">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={3}
            placeholder="Enter a URL or any text…"
            className="w-full resize-y rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"
          />
        </Field>

        <div className="grid grid-cols-2 gap-4">
          <Field label={`Size: ${size}px`}>
            <input
              type="range"
              min={128}
              max={1024}
              step={32}
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
              className="w-full accent-[var(--primary)]"
            />
          </Field>
          <Field label={`Quiet margin: ${margin}`}>
            <input
              type="range"
              min={0}
              max={8}
              step={1}
              value={margin}
              onChange={(e) => setMargin(Number(e.target.value))}
              className="w-full accent-[var(--primary)]"
            />
          </Field>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Field label="Foreground">
            <ColorInput value={fg} onChange={setFg} />
          </Field>
          <Field label="Background">
            <ColorInput value={bg} onChange={setBg} />
          </Field>
        </div>

        <Field label="Error correction">
          <div className="grid grid-cols-4 gap-2">
            {(["L", "M", "Q", "H"] as Level[]).map((l) => (
              <button
                key={l}
                onClick={() => setLevel(l)}
                className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
                  level === l
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border bg-background hover:bg-muted"
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </Field>
      </div>

      <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5">
        <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-xl border border-border bg-[var(--card)] p-3">
          <canvas
            ref={canvasRef}
            className="h-full w-full object-contain [image-rendering:pixelated]"
          />
          {rendering && (
            <span className="absolute right-2 top-2 text-muted-foreground">
              <Loader2 className="size-4 animate-spin" />
            </span>
          )}
          {!text.trim() && (
            <p className="absolute text-sm text-muted-foreground">
              Enter content to preview
            </p>
          )}
        </div>
        {error && <p className="text-sm text-destructive">{error}</p>}
        <div className="grid grid-cols-2 gap-2">
          <Button
            className="h-10"
            disabled={!text.trim()}
            onClick={downloadPng}
          >
            <Download className="size-4" />
            PNG
          </Button>
          <Button
            variant="outline"
            className="h-10"
            disabled={!text.trim()}
            onClick={downloadSvg}
          >
            <Download className="size-4" />
            SVG
          </Button>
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

function ColorInput({
  value,
  onChange,
}: {
  value: string
  onChange: (v: string) => void
}) {
  return (
    <div className="flex items-center gap-2 rounded-lg border border-input bg-background px-2 py-1.5">
      <input
        type="color"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="size-7 cursor-pointer rounded border-0 bg-transparent p-0"
        aria-label="Pick color"
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-transparent text-sm outline-none"
      />
    </div>
  )
}
