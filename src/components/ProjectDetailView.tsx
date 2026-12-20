"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Cpu,
  Database,
  FileText,
  Layers,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Workflow,
  Wrench,
  Zap,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getProjects, profileData } from "@/data/projects";
import { BrowserWireframeMockup } from "./BrowserWireframeMockup";
import { DocActionButtons } from "./DocActionButtons";
import { InteractiveWorkflowDiagram } from "./InteractiveWorkflowDiagram";
import { MaskedTextReveal } from "./MaskedTextReveal";
import { MermaidRenderer } from "./MermaidRenderer";
import { SpotlightCard } from "./SpotlightCard";

interface ProjectDetailViewProps {
  projectId: string;
  hasRealImage: boolean;
  availableGallery?: string[];
}

export function ProjectDetailView({
  projectId,
  hasRealImage,
  availableGallery = [],
}: ProjectDetailViewProps) {
  const { lang, setLang, t } = useLanguage();
  const localizedProjects = getProjects(lang);
  const currentIndex = localizedProjects.findIndex(
    (item) => item.id === projectId
  );
  const safeIndex = currentIndex >= 0 ? currentIndex : 0;
  const project = localizedProjects[safeIndex];
  const prevProject =
    localizedProjects[
      (safeIndex - 1 + localizedProjects.length) % localizedProjects.length
    ];
  const nextProject =
    localizedProjects[(safeIndex + 1) % localizedProjects.length];

  const { docPage } = t;
  const visibleGallery =
    project.gallery?.filter((item) => availableGallery.includes(item.src)) ?? [];

  const artifactSlots = [
    {
      code: "ART-01",
      title: docPage.artifactSlots.bpmnTitle,
      subtitle:
        project.deliverables[0] ?? docPage.artifactSlots.bpmnFallbackSubtitle,
      badge: docPage.artifactSlots.bpmnBadge,
      Icon: Workflow,
      accentClass: "text-cyan-300 border-cyan-500/25 bg-cyan-500/10",
      previewLines: project.workflowSteps.slice(0, 3),
    },
    {
      code: "ART-02",
      title: docPage.artifactSlots.erdTitle,
      subtitle:
        project.deliverables[1] ?? docPage.artifactSlots.erdFallbackSubtitle,
      badge: docPage.artifactSlots.erdBadge,
      Icon: Database,
      accentClass: "text-indigo-300 border-indigo-500/25 bg-indigo-500/10",
      previewLines: [
        `${docPage.artifactSlots.erdPrimaryFocus}: ${project.roles[0]}`,
        `${docPage.artifactSlots.erdCategory}: ${project.category}`,
        `${docPage.artifactSlots.erdCoreTech}: ${project.techStack
          .slice(0, 2)
          .join(" · ")}`,
      ],
    },
    {
      code: "ART-03",
      title: docPage.artifactSlots.qaTitle,
      subtitle:
        project.deliverables[2] ?? docPage.artifactSlots.qaFallbackSubtitle,
      badge: docPage.artifactSlots.qaBadge,
      Icon: ClipboardCheck,
      accentClass: "text-emerald-300 border-emerald-500/25 bg-emerald-500/10",
      previewLines: project.deliverables.slice(0, 3),
    },
  ];

  return (
    <div className="relative min-h-screen bg-neutral-950 text-neutral-100">
      {/* Subtle Technical Grid + Ambient Top Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-engineering-grid opacity-55 [mask-image:radial-gradient(ellipse_80%_55%_at_50%_0%,#000_40%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-28 left-1/2 h-64 w-[560px] -translate-x-1/2 rounded-full bg-gradient-to-r ${project.accentColor} opacity-15 blur-[130px]`}
      />

      {/* Sticky Top Notion/Linear-Style Doc Bar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-neutral-950/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs sm:text-sm font-medium text-neutral-200 transition-colors hover:border-white/25 hover:bg-white/[0.08] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <span>{docPage.backToPortfolio}</span>
          </Link>

          <div className="flex items-center gap-2.5">
            <div className="hidden md:flex items-center gap-2 font-mono text-[11px] text-neutral-400">
              <Link
                href="/"
                className="hover:text-neutral-200 transition-colors"
              >
                {profileData.name}
              </Link>
              <span className="text-neutral-600">/</span>
              <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-neutral-300">
                DOC // {project.id.toUpperCase()}
              </span>
            </div>

            {/* Compact ID | EN Switcher on Detail Page */}
            <div
              role="group"
              aria-label={t.nav.languageAria}
              className="inline-flex items-center rounded-xl border border-white/10 bg-white/[0.04] p-0.5 font-mono text-[11px]"
            >
              {(["id", "en"] as const).map((code) => {
                const isActive = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    aria-pressed={isActive}
                    className={`rounded-lg px-2 py-1 uppercase tracking-wider transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                      isActive
                        ? "bg-white/15 font-semibold text-white"
                        : "text-neutral-400 hover:text-neutral-200"
                    }`}
                  >
                    {code.toUpperCase()}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      <main className="relative mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
        {/* 1. Project Header */}
        <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-neutral-900/50 p-6 sm:p-9 backdrop-blur-md">
          <div
            className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${project.accentColor}`}
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-xs font-medium text-neutral-200">
                {project.category}
              </span>
              <span className="rounded-full border border-white/10 bg-neutral-950/80 px-3 py-1 font-mono text-xs text-neutral-400">
                {project.period}
              </span>
            </div>

            <span className="font-mono text-xs text-neutral-500">
              {docPage.caseStudyLabel} 0{safeIndex + 1} {docPage.ofLabel} 0
              {localizedProjects.length}
            </span>
          </div>

          <h1 className="mt-5 font-display text-3xl font-bold tracking-tighter text-neutral-100 sm:text-4xl lg:text-5xl leading-[1.06]">
            <MaskedTextReveal trigger="mount" delay={0.04}>
              {project.title}
            </MaskedTextReveal>
          </h1>
          <p className="mt-2.5 text-base sm:text-lg text-neutral-400">
            {project.subtitle}
          </p>

          {/* Role Badges & Tech Stack Metadata Grid */}
          <div className="mt-7 grid grid-cols-1 gap-4 border-t border-white/10 pt-6 md:grid-cols-2">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                {docPage.rolesOwnership}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {project.roles.map((role) => (
                  <span
                    key={role}
                    className="rounded-lg border border-cyan-400/25 bg-cyan-500/10 px-2.5 py-1 font-mono text-xs text-cyan-200"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                {docPage.techMethodology}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-neutral-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Executive Summary Callout */}
          <div className="mt-6 rounded-2xl border border-white/10 bg-neutral-950/70 p-4 sm:p-5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">
              {docPage.executiveSummary}
            </p>
            <p className="mt-2 text-sm sm:text-base leading-relaxed text-neutral-200">
              {project.summary}
            </p>
          </div>
        </section>

        {/* 2. Ringkasan Masalah, Solusi Arsitektur & Case Study Details */}
        <section className="mt-8 space-y-5">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-neutral-400">
            <span>{docPage.section01}</span>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <article className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.04] p-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-rose-300">
                <Compass className="h-4 w-4" />
                <h2>{docPage.problemHeading}</h2>
              </div>
              <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-neutral-200">
                {project.problem}
              </p>
            </article>

            <article className="rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.04] p-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-300">
                <Zap className="h-4 w-4" />
                <h2>{docPage.solutionHeading}</h2>
              </div>
              <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-neutral-200">
                {project.solution}
              </p>
            </article>
          </div>

          {/* Case Study Details (Role Responsibility, Key Metrics, Architecture Notes) */}
          {project.caseStudyDetails && (
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              <div className="rounded-2xl border border-white/10 bg-neutral-900/50 p-5 lg:col-span-6">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyan-300">
                  <UserCheck className="h-4 w-4" />
                  <h3>{docPage.roleResponsibility}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-neutral-300">
                  {project.caseStudyDetails.roleResponsibility}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-neutral-900/50 p-5 lg:col-span-6">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-indigo-300">
                  <Cpu className="h-4 w-4" />
                  <h3>{docPage.architectureNotes}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-neutral-300">
                  {project.caseStudyDetails.architectureNotes}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-neutral-900/45 p-5 lg:col-span-12">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-300">
                  <ShieldCheck className="h-4 w-4" />
                  <h3>{docPage.keyMetrics}</h3>
                </div>
                <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {project.caseStudyDetails.keyMetrics.map((metric) => (
                    <div
                      key={metric}
                      className="flex items-start gap-2.5 rounded-xl border border-white/[0.08] bg-neutral-950/75 p-3.5 text-xs sm:text-sm text-neutral-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{metric}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Key Deliverables */}
          <div className="rounded-2xl border border-white/10 bg-neutral-900/45 p-6">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-neutral-300">
              <Layers className="h-4 w-4 text-cyan-400" />
              <h3>{docPage.deliverablesHeading}</h3>
            </div>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {project.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-white/[0.07] bg-neutral-950/65 p-3.5 text-sm text-neutral-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Optional Key Features Section */}
          {project.keyFeatures && project.keyFeatures.length > 0 && (
            <div className="rounded-2xl border border-white/10 bg-neutral-900/45 p-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-amber-300">
                <Sparkles className="h-4 w-4" />
                <h3>Key Features</h3>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-3.5 md:grid-cols-2">
                {project.keyFeatures.map((feature) => (
                  <div
                    key={feature.title}
                    className="rounded-xl border border-white/[0.08] bg-neutral-950/70 p-4"
                  >
                    <h4 className="text-sm font-semibold text-neutral-100">
                      {feature.title}
                    </h4>
                    <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-neutral-400">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Optional Engineering Highlights Section */}
          {project.engineeringHighlights &&
            project.engineeringHighlights.length > 0 && (
              <div className="rounded-2xl border border-white/10 bg-neutral-900/45 p-6">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-indigo-300">
                  <Wrench className="h-4 w-4" />
                  <h3>Engineering Highlights &amp; Challenges Solved</h3>
                </div>
                <div className="mt-4 grid grid-cols-1 gap-3.5 md:grid-cols-2">
                  {project.engineeringHighlights.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl border border-white/[0.08] bg-neutral-950/70 p-4"
                    >
                      <h4 className="text-sm font-semibold text-neutral-100">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-neutral-400">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
        </section>

        {/* 3. Visualisasi Interaktif workflowSteps */}
        <section className="mt-10 space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-neutral-400">
            <span>{docPage.section02}</span>
          </div>

          <InteractiveWorkflowDiagram
            projectId={project.id}
            workflowSteps={project.workflowSteps}
            accentColor={project.accentColor}
          />
        </section>

        {/* 4. System Artifacts & Documentation + Mermaid Vector Diagram */}
        <section className="mt-10 space-y-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan-400">
                {docPage.section03Eyebrow}
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tighter text-neutral-100">
                <MaskedTextReveal>{docPage.artifactsHeading}</MaskedTextReveal>
              </h2>
              <p className="mt-1.5 text-sm text-neutral-400">
                {docPage.artifactsSubtitle}
              </p>
            </div>
          </div>

          {/* Live Mermaid Diagram Vector Renderer */}
          {project.mermaidDiagram && (
            <MermaidRenderer
              key={`mermaid-${project.id}`}
              chart={project.mermaidDiagram}
              title={`${project.title} — Technical Diagram`}
            />
          )}

          {/* Main Visual / Wireframe Preview Slot */}
          <div className="rounded-3xl border border-white/10 bg-neutral-900/45 p-5 sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 font-mono text-xs text-neutral-300">
                <FileText className="h-4 w-4 text-cyan-300" />
                <span>{docPage.primaryPreviewLabel}</span>
              </span>
              <span className="font-mono text-[11px] text-neutral-500">
                {hasRealImage ? project.image : docPage.wireframeBlueprintMode}
              </span>
            </div>

            {hasRealImage ? (
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-neutral-950">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.image}
                  alt={`Preview ${project.title}`}
                  className="aspect-video w-full object-cover"
                />
              </div>
            ) : (
              <BrowserWireframeMockup project={project} />
            )}

            {/* Preview / Download Full PDF, Live Demo & GitHub */}
            <div className="mt-5 border-t border-white/10 pt-5">
              <DocActionButtons
                docUrl={project.docUrl}
                demoUrl={project.demoUrl}
                githubUrl={project.githubUrl}
                accentColor={project.accentColor}
              />
            </div>
          </div>

          {/* Optional Screenshot Gallery (auto-appears once files exist in public/images/...) */}
          {visibleGallery.length > 0 && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {visibleGallery.map((shot) => (
                <figure
                  key={shot.src}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-neutral-900/50"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    className="aspect-[4/3] w-full bg-neutral-950 object-contain p-1.5"
                  />
                  {shot.caption && (
                    <figcaption className="border-t border-white/10 px-3.5 py-2.5 font-mono text-[11px] text-neutral-300">
                      {shot.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          )}

          {/* BPMN / ERD / Test Case Diagram Preview Slots */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {artifactSlots.map((slot) => {
              const Icon = slot.Icon;
              return (
                <SpotlightCard
                  key={slot.code}
                  spotlightSize={280}
                  progressiveBorder
                  className="flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-neutral-900/50 p-5"
                >
                  <div className="relative">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border ${slot.accentClass}`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-neutral-400">
                        {slot.code} · {slot.badge}
                      </span>
                    </div>

                    <h3 className="mt-4 text-sm font-semibold text-neutral-100">
                      {slot.title}
                    </h3>
                    <p className="mt-1 text-xs text-neutral-400">
                      {slot.subtitle}
                    </p>
                  </div>

                  {/* Mini Blueprint Preview Frame */}
                  <div className="relative mt-4 rounded-xl border border-dashed border-white/15 bg-neutral-950/75 p-3">
                    <p className="font-mono text-[9px] uppercase tracking-wider text-neutral-500">
                      {docPage.diagramSnapshotLabel}
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {slot.previewLines.map((line, i) => (
                        <li
                          key={line}
                          className="flex items-center gap-2 font-mono text-[11px] text-neutral-300"
                        >
                          <span className="text-neutral-500">0{i + 1}.</span>
                          <span className="truncate">{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </section>

        {/* Bottom Case Study Navigation */}
        <nav
          aria-label={docPage.navAriaLabel}
          className="mt-12 grid grid-cols-1 gap-4 border-t border-white/10 pt-8 sm:grid-cols-2"
        >
          <Link
            href={`/projects/${prevProject.id}`}
            className="group flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-neutral-900/45 p-5 transition-colors hover:border-white/20 hover:bg-neutral-900/80"
          >
            <div className="min-w-0">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-neutral-400">
                <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                <span>{docPage.prevCaseStudy}</span>
              </span>
              <p className="mt-1.5 truncate text-base font-semibold text-neutral-100">
                {prevProject.title}
              </p>
            </div>
          </Link>

          <Link
            href={`/projects/${nextProject.id}`}
            className="group flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-neutral-900/45 p-5 text-right transition-colors hover:border-white/20 hover:bg-neutral-900/80"
          >
            <div className="min-w-0 flex-1">
              <span className="inline-flex items-center justify-end gap-1.5 font-mono text-[11px] text-neutral-400">
                <span>{docPage.nextCaseStudy}</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
              <p className="mt-1.5 truncate text-base font-semibold text-neutral-100">
                {nextProject.title}
              </p>
            </div>
          </Link>
        </nav>
      </main>
    </div>
  );
}
