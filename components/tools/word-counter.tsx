"use client"

import { useMemo, useState } from "react"
import { Copy, Trash2, Check } from "lucide-react"
import { Button } from "@/components/ui/button"

function formatTime(totalSeconds: number) {
  if (totalSeconds < 1) return "0s"
  const m = Math.floor(totalSeconds / 60)
  const s = Math.round(totalSeconds % 60)
  if (m === 0) return `${s}s`
  return `${m}m ${s}s`
}

export function WordCounter() {
  const [text, setText] = useState("")
  const [copied, setCopied] = useState(false)

  const stats = useMemo(() => {
    const trimmed = text.trim()
    const words = trimmed ? trimmed.split(/\s+/).filter(Boolean) : []
    const wordCount = words.length
    const charCount = text.length
    const charNoSpaces = text.replace(/\s/g, "").length
    const sentences = trimmed
      ? trimmed.split(/[.!?]+(?:\s|$)/).filter((s) => s.trim().length > 0).length
      : 0
    const paragraphs = trimmed
      ? trimmed.split(/\n+/).filter((p) => p.trim().length > 0).length
      : 0
    const readingTime = formatTime((wordCount / 225) * 60)
    const speakingTime = formatTime((wordCount / 130) * 60)
    return {
      wordCount,
      charCount,
      charNoSpaces,
      sentences,
      paragraphs,
      readingTime,
      speakingTime,
    }
  }, [text])

  async function copyText() {
    if (!text) return
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  const primary = [
    { label: "Words", value: stats.wordCount },
    { label: "Characters", value: stats.charCount },
    { label: "Sentences", value: stats.sentences },
    { label: "Paragraphs", value: stats.paragraphs },
  ]
  const secondary = [
    { label: "Characters (no spaces)", value: stats.charNoSpaces },
    { label: "Reading time", value: stats.readingTime },
    { label: "Speaking time", value: stats.speakingTime },
  ]

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {primary.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-border bg-card p-4"
            >
              <p className="text-2xl font-bold tabular-nums text-primary">
                {stat.value.toLocaleString()}
              </p>
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Start typing or paste your text here…"
          className="min-h-[320px] w-full resize-y rounded-2xl border border-input bg-card p-4 text-sm leading-relaxed outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"
        />

        <div className="flex flex-wrap gap-2">
          <Button variant="outline" className="h-10" onClick={copyText} disabled={!text}>
            {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
            {copied ? "Copied" : "Copy text"}
          </Button>
          <Button
            variant="ghost"
            className="h-10"
            onClick={() => setText("")}
            disabled={!text}
          >
            <Trash2 className="size-4" />
            Clear
          </Button>
        </div>
      </div>

      <div className="space-y-3 rounded-2xl border border-border bg-card p-5">
        <h2 className="text-sm font-semibold">Details</h2>
        <dl className="space-y-3">
          {secondary.map((stat) => (
            <div key={stat.label} className="flex items-center justify-between gap-3">
              <dt className="text-sm text-muted-foreground">{stat.label}</dt>
              <dd className="text-sm font-semibold tabular-nums">{stat.value}</dd>
            </div>
          ))}
        </dl>
        <p className="border-t border-border pt-3 text-xs leading-relaxed text-muted-foreground">
          Reading time assumes 225 wpm, speaking time 130 wpm. Everything is
          calculated live as you type.
        </p>
      </div>
    </div>
  )
}
