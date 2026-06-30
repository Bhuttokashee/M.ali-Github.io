import Link from "next/link"
import { ChevronRight, ShieldCheck } from "lucide-react"
import type { Tool } from "@/lib/tools"

export function ToolShell({
  tool,
  children,
}: {
  tool: Tool
  children: React.ReactNode
}) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex items-center gap-1.5 text-sm text-muted-foreground"
      >
        <Link href="/" className="transition-colors hover:text-foreground">
          Home
        </Link>
        <ChevronRight className="size-3.5" />
        <Link href="/#tools" className="transition-colors hover:text-foreground">
          Tools
        </Link>
        <ChevronRight className="size-3.5" />
        <span className="font-medium text-foreground">{tool.name}</span>
      </nav>

      <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start">
        <span
          className={`flex size-14 shrink-0 items-center justify-center rounded-2xl ${tool.accent}`}
        >
          <tool.icon className="size-7" />
        </span>
        <div className="space-y-2">
          <h1 className="text-2xl font-bold tracking-tight text-balance sm:text-3xl">
            {tool.name}
          </h1>
          <p className="max-w-2xl leading-relaxed text-muted-foreground text-pretty">
            {tool.description}
          </p>
        </div>
      </header>

      <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground">
        <ShieldCheck className="size-3.5 text-primary" />
        Runs entirely in your browser — your files never leave your device.
      </div>

      {children}
    </div>
  )
}
