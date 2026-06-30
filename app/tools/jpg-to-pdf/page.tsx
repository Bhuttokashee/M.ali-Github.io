import type { Metadata } from "next"
import { ToolShell } from "@/components/tool-shell"
import { JpgToPdf } from "@/components/tools/jpg-to-pdf"
import { getTool } from "@/lib/tools"

const tool = getTool("jpg-to-pdf")!

export const metadata: Metadata = {
  title: tool.name,
  description: tool.description,
}

export default function Page() {
  return (
    <ToolShell tool={tool}>
      <JpgToPdf />
    </ToolShell>
  )
}
