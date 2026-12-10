"use client";

import { Download, ExternalLink, Lock } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface DocActionButtonsProps {
  docUrl?: string;
  demoUrl?: string;
  accentColor: string;
}

function isAvailableUrl(url?: string): url is string {
  return Boolean(url && url.trim() !== "" && url.trim() !== "#");
}

export function DocActionButtons({
  docUrl,
  demoUrl,
  accentColor,
}: DocActionButtonsProps) {
  const { t } = useLanguage();
  const hasDoc = isAvailableUrl(docUrl);
  const hasDemo = isAvailableUrl(demoUrl);

  return (
    <div className="flex flex-wrap items-center gap-3">
      {hasDoc ? (
        <a
          href={docUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-2 rounded-xl bg-gradient-to-r ${accentColor} px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-white`}
        >
          <Download className="h-4 w-4" />
          <span>{t.docPage.previewDownloadPdf}</span>
        </a>
      ) : (
        <button
          type="button"
          disabled
          aria-disabled="true"
          className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-2.5 text-xs sm:text-sm font-medium text-neutral-500"
        >
          <Lock className="h-3.5 w-3.5" />
          <span>{t.docPage.internalArchive}</span>
        </button>
      )}

      {hasDemo && (
        <a
          href={demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs sm:text-sm font-medium text-neutral-100 transition-colors hover:border-white/30 hover:bg-white/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <ExternalLink className="h-4 w-4 text-neutral-300" />
          <span>{t.docPage.liveDemo}</span>
        </a>
      )}
    </div>
  );
}
