"use client"

import { useEffect, useState } from "react"
import { Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark" | null>(null)

  useEffect(() => {
    const stored = localStorage.getItem("toolboxly-theme") as
      | "light"
      | "dark"
      | null
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
    setTheme(stored ?? (prefersDark ? "dark" : "light"))
  }, [])

  useEffect(() => {
    if (!theme) return
    const root = document.documentElement
    root.classList.remove("light", "dark")
    root.classList.add(theme)
    localStorage.setItem("toolboxly-theme", theme)
  }, [theme])

  return (
    <Button
      variant="outline"
      size="icon"
      className="size-9"
      aria-label="Toggle dark mode"
      onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
    >
      <Sun className="hidden size-4 dark:block" />
      <Moon className="block size-4 dark:hidden" />
    </Button>
  )
}
