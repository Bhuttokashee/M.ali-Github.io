import Link from "next/link"
import { ArrowRight, Lock, Sparkles, Zap } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ToolCard } from "@/components/tool-card"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { tools } from "@/lib/tools"

const features = [
  {
    icon: Lock,
    title: "Private by design",
    body: "Every tool runs locally in your browser. Your files and text never get uploaded to a server.",
  },
  {
    icon: Zap,
    title: "Instant & free",
    body: "No accounts, no installs, no limits. Open a tool and get results in seconds on any device.",
  },
  {
    icon: Sparkles,
    title: "Genuinely useful",
    body: "Seven carefully built tools for the everyday tasks you actually need — nothing bloated.",
  },
]

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_0%,color-mix(in_oklch,var(--primary)_18%,transparent),transparent)]"
          />
          <div className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6 sm:py-28">
            <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground">
              <span className="flex size-2 rounded-full bg-primary" />
              7 free tools · 100% in your browser
            </div>
            <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-balance sm:text-6xl">
              Your everyday toolbox,{" "}
              <span className="text-primary">right in the browser</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">
              Toolboxly bundles the file, image and text tools you reach for
              most — fast, private and completely free. No uploads, no sign-up,
              no watching ads.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="#tools"
                className={cn(buttonVariants(), "h-11 gap-2 px-6 text-base")}
              >
                Explore the tools
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="#how"
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "h-11 px-6 text-base",
                )}
              >
                How it works
              </Link>
            </div>
          </div>
        </section>

        {/* Tools grid */}
        <section id="tools" className="scroll-mt-20">
          <div className="mx-auto max-w-6xl px-4 pb-8 sm:px-6">
            <div className="mb-8 flex flex-col gap-2">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                All tools
              </h2>
              <p className="text-muted-foreground">
                Pick a tool to get started — each one works instantly, no setup
                required.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {tools.map((tool) => (
                <ToolCard key={tool.slug} tool={tool} />
              ))}
            </div>
          </div>
        </section>

        {/* How it works / features */}
        <section id="how" className="scroll-mt-20 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-10 max-w-2xl">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Built for speed and privacy
              </h2>
              <p className="mt-2 text-muted-foreground">
                Toolboxly does all its work on your device using modern web
                technology, so you get instant results without giving up your
                data.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-border bg-card p-6"
                >
                  <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <feature.icon className="size-5" />
                  </span>
                  <h3 className="mt-4 font-semibold">{feature.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {feature.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="pb-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="overflow-hidden rounded-3xl border border-border bg-primary px-6 py-12 text-center text-primary-foreground sm:px-12 sm:py-16">
              <h2 className="mx-auto max-w-2xl text-2xl font-bold tracking-tight text-balance sm:text-3xl">
                Everything you need, nothing you don&apos;t
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-primary-foreground/80">
                Bookmark Toolboxly and keep your favorite utilities one click
                away.
              </p>
              <Link
                href="#tools"
                className={cn(
                  buttonVariants({ variant: "secondary" }),
                  "mt-7 h-11 gap-2 px-6 text-base",
                )}
              >
                Browse all tools
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
