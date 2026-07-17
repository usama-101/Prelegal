"use client";

import { useState } from "react";

import NdaForm from "@/components/NdaForm";
import NdaPreview from "@/components/NdaPreview";
import { DEFAULT_NDA_DATA, type NdaFormData } from "@/lib/nda-types";

export default function Home() {
  const [data, setData] = useState<NdaFormData>(DEFAULT_NDA_DATA);
  const [isGenerating, setIsGenerating] = useState(false);

  async function handleDownload() {
    setIsGenerating(true);
    try {
      const [{ pdf }, { default: NdaPdfDocument }] = await Promise.all([
        import("@react-pdf/renderer"),
        import("@/components/NdaPdfDocument"),
      ]);
      const blob = await pdf(<NdaPdfDocument data={data} />).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "mutual-nda.pdf";
      link.click();
      URL.revokeObjectURL(url);
    } finally {
      setIsGenerating(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-1 flex-col bg-zinc-50 dark:bg-zinc-900">
      <header className="border-b border-zinc-200 bg-white px-6 py-4 dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
              NDA Creator
            </h1>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Fill in the Mutual NDA Cover Page and preview the completed
              agreement.
            </p>
          </div>
          <button
            type="button"
            onClick={handleDownload}
            disabled={isGenerating}
            className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
          >
            {isGenerating ? "Generating…" : "Download PDF"}
          </button>
        </div>
      </header>
      <main className="mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 gap-8 px-6 py-8 lg:grid-cols-2">
        <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
          <NdaForm data={data} onChange={setData} />
        </div>
        <div className="overflow-auto rounded-lg border border-zinc-200 dark:border-zinc-800">
          <NdaPreview data={data} />
        </div>
      </main>
    </div>
  );
}
