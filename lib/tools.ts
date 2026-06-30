import {
  QrCode,
  Eraser,
  Images,
  FileText,
  Minimize2,
  Layers,
  Type,
  type LucideIcon,
} from "lucide-react"

export type Tool = {
  slug: string
  name: string
  tagline: string
  description: string
  icon: LucideIcon
  category: "Image" | "PDF" | "Text"
  /** tailwind classes for the icon tile accent */
  accent: string
}

export const tools: Tool[] = [
  {
    slug: "qr-code-generator",
    name: "QR Code Generator",
    tagline: "Turn any link or text into a scannable QR code.",
    description:
      "Create high-resolution QR codes for links, text, Wi-Fi and more. Customize colors and download instantly as PNG or SVG.",
    icon: QrCode,
    category: "Image",
    accent: "bg-chart-1/15 text-chart-1",
  },
  {
    slug: "background-remover",
    name: "Image BG Remover",
    tagline: "Erase image backgrounds automatically in your browser.",
    description:
      "Remove the background from any photo with AI that runs entirely on your device. No uploads, no watermarks, transparent PNG output.",
    icon: Eraser,
    category: "Image",
    accent: "bg-chart-4/15 text-chart-4",
  },
  {
    slug: "pdf-to-jpg",
    name: "PDF to JPG",
    tagline: "Convert every page of a PDF into crisp JPG images.",
    description:
      "Render each page of a PDF to a high-quality JPG image. Adjust the resolution and download pages individually or all at once.",
    icon: Images,
    category: "PDF",
    accent: "bg-chart-2/15 text-chart-2",
  },
  {
    slug: "jpg-to-pdf",
    name: "JPG to PDF",
    tagline: "Combine images into a single, shareable PDF.",
    description:
      "Drop in JPG or PNG images, reorder them, choose page size and orientation, then export a polished multi-page PDF.",
    icon: FileText,
    category: "PDF",
    accent: "bg-chart-3/15 text-chart-3",
  },
  {
    slug: "image-compressor",
    name: "Image Compressor",
    tagline: "Shrink image file size without visible quality loss.",
    description:
      "Compress JPG, PNG and WebP images right in the browser. Fine-tune quality and dimensions and see the size savings live.",
    icon: Minimize2,
    category: "Image",
    accent: "bg-chart-1/15 text-chart-1",
  },
  {
    slug: "pdf-merger",
    name: "PDF Merger",
    tagline: "Merge multiple PDFs into one document.",
    description:
      "Combine several PDF files into a single document. Drag to reorder, then download the merged result — all client-side.",
    icon: Layers,
    category: "PDF",
    accent: "bg-chart-2/15 text-chart-2",
  },
  {
    slug: "word-counter",
    name: "Word Counter",
    tagline: "Count words, characters, sentences and reading time.",
    description:
      "Paste your text to get live counts for words, characters, sentences, paragraphs and estimated reading time as you type.",
    icon: Type,
    category: "Text",
    accent: "bg-chart-5/15 text-chart-5",
  },
]

export function getTool(slug: string): Tool | undefined {
  return tools.find((t) => t.slug === slug)
}
