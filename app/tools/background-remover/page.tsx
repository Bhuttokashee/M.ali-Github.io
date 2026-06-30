import type { Metadata } from "next"
import { ToolShell } from "@/components/tool-shell"
import { BackgroundRemover } from "@/components/tools/background-remover"
import { getTool } from "@/lib/tools"

const tool = getTool("background-remover")!

export const metadata: Metadata = {
  title: tool.name,
  description: tool.description,
}

export default function Page() {
  return (
    <ToolShell tool={tool}>
      <BackgroundRemover />
    </ToolShell>
  )
}
