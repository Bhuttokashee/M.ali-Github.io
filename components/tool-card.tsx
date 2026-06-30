import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import type { Tool } from "@/lib/tools"

export function ToolCard({ tool }: { tool: Tool }) {
  return (
    <Link
      href={`/tools/${tool.slug}`}
      className="group relative flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
    >
      <div className="flex items-start justify-between">
        <span
          className={`flex size-12 items-center justify-center rounded-xl ${tool.accent}`}
        >
          <tool.icon className="size-6" />
        </span>
        <ArrowUpRight className="size-5 text-muted-foreground/50 transition-colors group-hover:text-primary" />
      </div>
      <div className="space-y-1.5">
        <div className="flex items-center gap-2">
          <h3 className="font-semibold leading-tight">{tool.name}</h3>
          <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
            {tool.category}
          </span>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
          {tool.tagline}
        </p>
      </div>
    </Link>
  )
}
