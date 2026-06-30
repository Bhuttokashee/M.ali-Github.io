import Link from "next/link"
import { Boxes } from "lucide-react"
import { tools } from "@/lib/tools"

export function SiteFooter() {
  return (
    <footer className="border-t border-border/70 bg-card/40">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr]">
        <div className="space-y-3">
          <Link href="/" className="flex items-center gap-2" aria-label="Toolboxly home">
            <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Boxes className="size-5" />
            </span>
            <span className="text-lg font-semibold tracking-tight">
              Tool<span className="text-primary">boxly</span>
            </span>
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            A free suite of fast, privacy-first tools that run entirely in your
            browser. No uploads, no sign-up, no limits.
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold">Tools</h3>
          <ul className="space-y-2">
            {tools.slice(0, 4).map((tool) => (
              <li key={tool.slug}>
                <Link
                  href={`/tools/${tool.slug}`}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {tool.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold">More</h3>
          <ul className="space-y-2">
            {tools.slice(4).map((tool) => (
              <li key={tool.slug}>
                <Link
                  href={`/tools/${tool.slug}`}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {tool.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-border/70">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-sm text-muted-foreground sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} Toolboxly. All rights reserved.</p>
          <p>Built for speed. Runs 100% in your browser.</p>
        </div>
      </div>
    </footer>
  )
}
