"use client";

import { Download, ExternalLink, Lock } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface DocActionButtonsProps {
  docUrl?: string;
  demoUrl?: string;
  githubUrl?: string;
  accentColor: string;
}

function isAvailableUrl(url?: string): url is string {
  return Boolean(url && url.trim() !== "" && url.trim() !== "#");
}

function GithubMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 text-neutral-300"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function DocActionButtons({
  docUrl,
  demoUrl,
  githubUrl,
  accentColor,
}: DocActionButtonsProps) {
  const { t } = useLanguage();
  const hasDoc = isAvailableUrl(docUrl);
  const hasDemo = isAvailableUrl(demoUrl);
  const hasGithub = isAvailableUrl(githubUrl);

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
      ) : !hasDemo && !hasGithub ? (
        <button
          type="button"
          disabled
          aria-disabled="true"
          className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-2.5 text-xs sm:text-sm font-medium text-neutral-500"
        >
          <Lock className="h-3.5 w-3.5" />
          <span>{t.docPage.internalArchive}</span>
        </button>
      ) : null}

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

      {hasGithub && (
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs sm:text-sm font-medium text-neutral-100 transition-colors hover:border-white/30 hover:bg-white/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <GithubMark />
          <span>GitHub</span>
        </a>
      )}
    </div>
  );
}
