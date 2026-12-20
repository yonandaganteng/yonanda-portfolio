"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Download,
  ExternalLink,
  FileText,
  Layers,
  Lock,
  X,
  Zap,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getProjectById, type Project } from "@/data/projects";
import { BrowserWireframeMockup } from "./BrowserWireframeMockup";
import { InteractiveWorkflowDiagram } from "./InteractiveWorkflowDiagram";

interface ProjectModalProps {
  project: Project | null;
  availableImages?: Record<string, boolean>;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  currentIndex?: number;
  totalCount?: number;
}

interface ProjectModalContentProps {
  project: Project;
  availableImages?: Record<string, boolean>;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  currentIndex?: number;
  totalCount?: number;
}

function isAvailableUrl(url?: string): url is string {
  return Boolean(url && url.trim() !== "" && url.trim() !== "#");
}

function ProjectModalContent({
  project: rawProject,
  availableImages,
  onClose,
  onPrev,
  onNext,
  currentIndex,
  totalCount,
}: ProjectModalContentProps) {
  const [imageError, setImageError] = useState(false);
  const { lang, t } = useLanguage();
  const project = getProjectById(rawProject.id, lang) ?? rawProject;

  const hasValidDoc = isAvailableUrl(project.docUrl);
  const hasValidDemo = isAvailableUrl(project.demoUrl);
  const hasValidGithub = isAvailableUrl(project.githubUrl);

  const shouldShowRealImage =
    Boolean(project.image) &&
    Boolean(availableImages?.[project.id]) &&
    !imageError;

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      initial={{ opacity: 0, scale: 0.96, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: 16 }}
      transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
      onClick={(e) => e.stopPropagation()}
      className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-neutral-950/95 shadow-[0_24px_80px_-16px_rgba(0,0,0,0.9)]"
    >
      {/* Accent Top Bar */}
      <div
        className={`h-1.5 w-full shrink-0 bg-gradient-to-r ${project.accentColor}`}
      />

      {/* Subtle Ambient Top Glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-24 right-10 h-48 w-72 rounded-full bg-gradient-to-r ${project.accentColor} opacity-15 blur-[90px]`}
      />

      {/* Scrollable Body */}
      <div className="relative overflow-y-auto p-6 sm:p-8">
        {/* Top Meta & Close Button */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-xs font-medium text-neutral-200">
              {project.category}
            </span>
            <span className="rounded-full border border-white/10 bg-neutral-900 px-3 py-1 font-mono text-xs text-neutral-400">
              {project.period}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.modal.closeAria}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-neutral-300 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Title & Roles */}
        <div className="mt-5">
          <h3
            id="project-modal-title"
            className="text-2xl font-semibold tracking-tight text-neutral-100 sm:text-3xl"
          >
            {project.title}
          </h3>
          <p className="mt-1.5 text-sm sm:text-base text-neutral-400">
            {project.subtitle}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.roles.map((role) => (
              <span
                key={role}
                className="rounded-lg border border-cyan-400/20 bg-cyan-500/10 px-2.5 py-1 font-mono text-xs text-cyan-200"
              >
                {role}
              </span>
            ))}
          </div>
        </div>

        {/* Project Preview Area (Real Image or Browser Wireframe Fallback) */}
        <div className="mt-6">
          {shouldShowRealImage ? (
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-neutral-900">
              <div className="flex items-center justify-between border-b border-white/10 bg-neutral-950/90 px-4 py-2">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                </div>
                <span className="font-mono text-[11px] text-neutral-400">
                  {project.image}
                </span>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.image}
                alt={`Preview ${project.title}`}
                onError={() => setImageError(true)}
                className="aspect-video w-full object-cover"
              />
            </div>
          ) : (
            <BrowserWireframeMockup project={project} />
          )}

          {/* Project Action Links: View Documentation / System Flow, PDF & Live Demo */}
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Link
              href={`/projects/${project.id}`}
              onClick={onClose}
              className={`inline-flex items-center gap-2 rounded-xl bg-gradient-to-r ${project.accentColor} px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-white`}
            >
              <FileText className="h-4 w-4" />
              <span>{t.modal.viewDocumentation}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            {hasValidDoc && (
              <a
                href={project.docUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs sm:text-sm font-medium text-neutral-100 transition-colors hover:border-cyan-400/40 hover:bg-cyan-500/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <Download className="h-4 w-4 text-cyan-300" />
                <span>{t.modal.fullPdf}</span>
              </a>
            )}

            {hasValidDemo ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs sm:text-sm font-medium text-neutral-100 transition-colors hover:border-white/30 hover:bg-white/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <ExternalLink className="h-4 w-4 text-neutral-300" />
                <span>{t.modal.liveDemo}</span>
              </a>
            ) : !hasValidDoc && !hasValidGithub ? (
              <button
                type="button"
                disabled
                aria-disabled="true"
                className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-2.5 text-xs sm:text-sm font-medium text-neutral-500"
              >
                <Lock className="h-3.5 w-3.5" />
                <span>{t.modal.internalArchive}</span>
              </button>
            ) : null}

            {hasValidGithub && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs sm:text-sm font-medium text-neutral-100 transition-colors hover:border-white/30 hover:bg-white/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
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
                <span>GitHub</span>
              </a>
            )}
          </div>
        </div>

        {/* Summary */}
        <p className="mt-6 rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-sm leading-relaxed text-neutral-300">
          {project.summary}
        </p>

        {/* Interactive System Workflow (BPMN / System Analyst Node Diagram) */}
        <div className="mt-6">
          <InteractiveWorkflowDiagram
            projectId={`modal-${project.id}`}
            workflowSteps={project.workflowSteps}
            accentColor={project.accentColor}
          />
        </div>

        {/* Problem & Solution */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.04] p-5">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-rose-300">
              <Compass className="h-4 w-4" />
              <span>{t.modal.problemHeading}</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-neutral-300">
              {project.problem}
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.04] p-5">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-300">
              <Zap className="h-4 w-4" />
              <span>{t.modal.solutionHeading}</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-neutral-300">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Deliverables */}
        <div className="mt-6 rounded-2xl border border-white/10 bg-neutral-900/50 p-5">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-neutral-300">
            <Layers className="h-4 w-4 text-cyan-400" />
            <span>{t.modal.deliverablesHeading}</span>
          </div>
          <ul className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {project.deliverables.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-neutral-200"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech Stack */}
        <div className="mt-6">
          <p className="font-mono text-xs uppercase tracking-wider text-neutral-400">
            {t.modal.techStackHeading}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-neutral-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-neutral-900/70 px-6 py-4 sm:px-8">
        <div className="flex items-center gap-2">
          {onPrev && onNext && totalCount && totalCount > 1 && (
            <>
              <button
                type="button"
                onClick={onPrev}
                aria-label={t.modal.prevStudyAria}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-neutral-300 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <span className="px-1 font-mono text-xs text-neutral-400">
                {(currentIndex ?? 0) + 1} / {totalCount}
              </span>
              <button
                type="button"
                onClick={onNext}
                aria-label={t.modal.nextStudyAria}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-neutral-300 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </>
          )}
        </div>

        <a
          href="#contact"
          onClick={onClose}
          className="inline-flex items-center gap-1.5 rounded-xl bg-neutral-100 px-4 py-2 text-xs sm:text-sm font-semibold text-neutral-950 transition-colors hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <span>{t.modal.discussSimilar}</span>
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </motion.div>
  );
}

export function ProjectModal({
  project,
  availableImages,
  onClose,
  onPrev,
  onNext,
  currentIndex,
  totalCount,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowRight" && onNext) {
        onNext();
      } else if (event.key === "ArrowLeft" && onPrev) {
        onPrev();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose, onNext, onPrev]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 sm:p-6 backdrop-blur-md"
        >
          <ProjectModalContent
            key={project.id}
            project={project}
            availableImages={availableImages}
            onClose={onClose}
            onPrev={onPrev}
            onNext={onNext}
            currentIndex={currentIndex}
            totalCount={totalCount}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
