import type { Metadata } from "next"
import { ToolShell } from "@/components/tool-shell"
import { PdfMerger } from "@/components/tools/pdf-merger"
import { getTool } from "@/lib/tools"

const tool = getTool("pdf-merger")!

export const metadata: Metadata = {
  title: tool.name,
  description: tool.description,
}

export default function Page() {
  return (
    <ToolShell tool={tool}>
      <PdfMerger />
    </ToolShell>
  )
}
