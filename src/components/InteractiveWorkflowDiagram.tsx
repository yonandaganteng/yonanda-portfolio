"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Workflow } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const WORKFLOW_PHASE_TAGS = ["INPUT", "PROCESS", "VERIFY", "OUTPUT"] as const;

interface InteractiveWorkflowDiagramProps {
  projectId: string;
  workflowSteps: string[];
  accentColor: string;
}

export function InteractiveWorkflowDiagram({
  projectId,
  workflowSteps,
  accentColor,
}: InteractiveWorkflowDiagramProps) {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const { t } = useLanguage();

  if (!workflowSteps || workflowSteps.length === 0) {
    return null;
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-neutral-900/55 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-neutral-200">
          <Workflow className="h-4 w-4 text-cyan-300" />
          <span>{t.workflow.heading}</span>
        </div>
        <div className="flex items-center gap-2 font-mono text-[10px] text-neutral-400">
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            {t.workflow.start}
          </span>
          <span className="text-neutral-600">—</span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full border-2 border-cyan-400" />
            {t.workflow.end}
          </span>
        </div>
      </div>

      {/* Connected BPMN Nodes */}
      <div className="mt-4 flex flex-col gap-2 md:flex-row md:items-stretch md:gap-1.5">
        {workflowSteps.map((step, index) => {
          const isActive = activeStepIndex === index;
          const phaseTag = WORKFLOW_PHASE_TAGS[index] ?? `NODE ${index + 1}`;
          const hasNext = index < workflowSteps.length - 1;

          return (
            <div
              key={step}
              className="flex flex-1 flex-col items-center md:flex-row md:items-stretch"
            >
              <button
                type="button"
                onClick={() => setActiveStepIndex(index)}
                aria-pressed={isActive}
                className={`relative flex w-full flex-col justify-between rounded-xl border p-3.5 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  isActive
                    ? "border-white/30 bg-white/[0.08] shadow-[0_0_24px_-6px_rgba(34,211,238,0.28)]"
                    : "border-white/10 bg-neutral-950/75 hover:border-white/20 hover:bg-neutral-950"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={`workflow-active-${projectId}`}
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 30,
                    }}
                    className={`absolute inset-x-0 top-0 h-0.5 rounded-t-xl bg-gradient-to-r ${accentColor}`}
                  />
                )}
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                    0{index + 1} · {phaseTag}
                  </span>
                  <span
                    className={`h-2 w-2 rounded-full transition-colors ${
                      isActive ? "bg-cyan-300" : "bg-white/15"
                    }`}
                  />
                </div>
                <p className="mt-2 text-xs sm:text-[13px] font-medium leading-snug text-neutral-100">
                  {step}
                </p>
              </button>

              {hasNext && (
                <div
                  aria-hidden="true"
                  className="flex items-center justify-center py-1 text-neutral-500 md:px-1 md:py-0"
                >
                  <ArrowDown className="h-4 w-4 md:hidden" />
                  <ArrowRight className="hidden h-4 w-4 md:block" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Active Node Inspector Bar */}
      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-neutral-950/70 px-3.5 py-2.5 text-xs">
        <span className="text-neutral-400">
          {t.workflow.activeStage}{" "}
          <span className="font-mono text-cyan-300">
            0{activeStepIndex + 1}/0{workflowSteps.length}
          </span>
          :{" "}
          <span className="font-medium text-neutral-100">
            {workflowSteps[activeStepIndex]}
          </span>
        </span>
        <span className="font-mono text-[10px] text-neutral-500">
          {t.workflow.clickHint}
        </span>
      </div>
    </div>
  );
}
