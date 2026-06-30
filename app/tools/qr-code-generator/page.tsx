import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ToolShell } from "@/components/tool-shell"
import { QrCodeGenerator } from "@/components/tools/qr-code-generator"
import { getTool } from "@/lib/tools"

const tool = getTool("qr-code-generator")!

export const metadata: Metadata = {
  title: tool.name,
  description: tool.description,
}

export default function Page() {
  if (!tool) notFound()
  return (
    <ToolShell tool={tool}>
      <QrCodeGenerator />
    </ToolShell>
  )
}
