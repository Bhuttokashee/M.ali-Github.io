"use client"

// Lazily load pdf.js and wire up a module worker that works with Turbopack.
let pdfjsPromise: Promise<typeof import("pdfjs-dist")> | null = null

export function loadPdfjs() {
  if (!pdfjsPromise) {
    pdfjsPromise = import("pdfjs-dist").then((pdfjs) => {
      const worker = new Worker(
        new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url),
        { type: "module" },
      )
      pdfjs.GlobalWorkerOptions.workerPort = worker
      return pdfjs
    })
  }
  return pdfjsPromise
}
