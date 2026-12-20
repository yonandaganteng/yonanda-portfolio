"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, Code2, Copy, Eye, GitBranch } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface MermaidRendererProps {
  chart: string;
  title?: string;
}

export function MermaidRenderer({ chart, title }: MermaidRendererProps) {
  const reactId = useId();
  const renderCounterRef = useRef(0);
  const copyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [renderResult, setRenderResult] = useState<{
    chart: string;
    svg: string;
    error: string | null;
  } | null>(null);
  const [showSource, setShowSource] = useState(false);
  const [copied, setCopied] = useState(false);
  const { t } = useLanguage();

  const isCurrent = renderResult?.chart === chart;
  const svgOutput = isCurrent ? renderResult.svg : "";
  const errorMessage = isCurrent ? renderResult.error : null;

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    const sanitizedId = reactId.replace(/[^a-zA-Z0-9_-]/g, "");
    renderCounterRef.current += 1;
    const renderId = `mermaid-svg-${sanitizedId}-${renderCounterRef.current}`;

    async function renderDiagram() {
      try {
        const { default: mermaid } = await import("mermaid");

        mermaid.initialize({
          startOnLoad: false,
          theme: "dark",
          securityLevel: "strict",
          fontFamily:
            "var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif",
          themeVariables: {
            darkMode: true,
            background: "#0a0a0a",
            mainBkg: "#171717",
            primaryColor: "#171717",
            primaryTextColor: "#f5f5f5",
            primaryBorderColor: "#22d3ee",
            secondaryColor: "#1e1b4b",
            secondaryTextColor: "#e5e5e5",
            secondaryBorderColor: "#6366f1",
            tertiaryColor: "#0f172a",
            tertiaryTextColor: "#e5e5e5",
            tertiaryBorderColor: "#38bdf8",
            lineColor: "#737373",
            textColor: "#e5e5e5",
            edgeLabelBackground: "#171717",
            clusterBkg: "#111111",
            clusterBorder: "#262626",
            actorBkg: "#171717",
            actorBorder: "#a855f7",
            actorTextColor: "#f5f5f5",
            signalColor: "#e5e5e5",
            signalTextColor: "#f5f5f5",
            labelBoxBkgColor: "#171717",
            labelBoxBorderColor: "#404040",
            labelTextColor: "#f5f5f5",
            attributeBackgroundColorOdd: "#141414",
            attributeBackgroundColorEven: "#1a1a1a",
          },
        });

        const { svg } = await mermaid.render(renderId, chart);

        if (!cancelled) {
          setRenderResult({ chart, svg, error: null });
        }
      } catch (err) {
        if (!cancelled) {
          setRenderResult({
            chart,
            svg: "",
            error:
              err instanceof Error
                ? err.message
                : "Failed to render Mermaid diagram.",
          });
        }
      }
    }

    renderDiagram();

    return () => {
      cancelled = true;
    };
  }, [chart, reactId]);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(chart);
      setCopied(true);
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }
      copyTimeoutRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const firstLine = chart.trim().split("\n")[0]?.trim().toLowerCase() ?? "";
  const diagramKind = firstLine.startsWith("erdiagram")
    ? t.mermaid.kinds.erd
    : firstLine.startsWith("sequencediagram")
      ? t.mermaid.kinds.sequence
      : firstLine.startsWith("flowchart") || firstLine.startsWith("graph")
        ? t.mermaid.kinds.flowchart
        : t.mermaid.kinds.default;

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-neutral-950/85">
      {/* Toolbar Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-neutral-900/70 px-4 py-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-cyan-500/25 bg-cyan-500/10 text-cyan-300">
            <GitBranch className="h-3.5 w-3.5" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-neutral-100">
              {title ?? diagramKind}
            </p>
            <p className="truncate font-mono text-[10px] text-neutral-400">
              MERMAID.JS // {diagramKind.toUpperCase()}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowSource((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 font-mono text-[11px] text-neutral-300 transition-colors hover:border-white/25 hover:bg-white/[0.08] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            {showSource ? (
              <>
                <Eye className="h-3.5 w-3.5 text-cyan-300" />
                <span>{t.mermaid.diagramBtn}</span>
              </>
            ) : (
              <>
                <Code2 className="h-3.5 w-3.5 text-cyan-300" />
                <span>{t.mermaid.sourceBtn}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleCopyCode}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 font-mono text-[11px] text-neutral-300 transition-colors hover:border-white/25 hover:bg-white/[0.08] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-emerald-300">{t.mermaid.copiedBtn}</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>{t.mermaid.copyBtn}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Canvas Area */}
      <div className="bg-engineering-grid p-4 sm:p-6">
        {showSource ? (
          <pre className="overflow-x-auto rounded-xl border border-white/10 bg-neutral-900/90 p-4 font-mono text-xs leading-relaxed text-neutral-200">
            <code>{chart}</code>
          </pre>
        ) : errorMessage ? (
          <div className="space-y-3 rounded-xl border border-rose-500/25 bg-rose-500/[0.06] p-4">
            <p className="font-mono text-xs text-rose-300">
              {t.mermaid.errorPrefix} {errorMessage}
            </p>
            <pre className="overflow-x-auto rounded-lg border border-white/10 bg-neutral-950 p-3 font-mono text-xs text-neutral-300">
              <code>{chart}</code>
            </pre>
          </div>
        ) : svgOutput ? (
          <div
            className="overflow-x-auto rounded-xl border border-white/[0.07] bg-neutral-950/90 p-3 sm:p-5 [&_svg]:mx-auto [&_svg]:h-auto [&_svg]:max-w-full"
            dangerouslySetInnerHTML={{ __html: svgOutput }}
          />
        ) : (
          <div className="flex h-52 items-center justify-center rounded-xl border border-white/[0.07] bg-neutral-950/80">
            <div className="flex items-center gap-2.5 font-mono text-xs text-neutral-400">
              <span className="h-2 w-2 animate-ping rounded-full bg-cyan-400" />
              <span>{t.mermaid.loadingText}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
