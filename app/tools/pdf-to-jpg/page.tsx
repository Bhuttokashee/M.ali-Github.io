import type { Metadata } from "next"
import { ToolShell } from "@/components/tool-shell"
import { PdfToJpg } from "@/components/tools/pdf-to-jpg"
import { getTool } from "@/lib/tools"

const tool = getTool("pdf-to-jpg")!

export const metadata: Metadata = {
  title: tool.name,
  description: tool.description,
}

export default function Page() {
  return (
    <ToolShell tool={tool}>
      <PdfToJpg />
    </ToolShell>
  )
}
