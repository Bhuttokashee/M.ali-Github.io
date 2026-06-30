import type { Metadata } from "next"
import { ToolShell } from "@/components/tool-shell"
import { WordCounter } from "@/components/tools/word-counter"
import { getTool } from "@/lib/tools"

const tool = getTool("word-counter")!

export const metadata: Metadata = {
  title: tool.name,
  description: tool.description,
}

export default function Page() {
  return (
    <ToolShell tool={tool}>
      <WordCounter />
    </ToolShell>
  )
}
