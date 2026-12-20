"use client";

import { useMemo, useState, type MouseEvent, type Ref } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { ArrowRight, FolderKanban } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  getProjects,
  projectCategories,
  type Project,
  type ProjectCategoryFilter,
} from "@/data/projects";
import { EditorialTitle } from "./MaskedTextReveal";
import { ProjectModal } from "./ProjectModal";
import { SpotlightLayers, useCursorSpotlight } from "./SpotlightCard";
import { useStageTheme } from "./StageThemeProvider";

function getCardSpanClass(index: number, total: number): string {
  if (total === 1) {
    return "md:col-span-2 lg:col-span-6";
  }
  if (total === 2) {
    return "md:col-span-1 lg:col-span-3";
  }
  if (total === 3) {
    return index === 2
      ? "md:col-span-2 lg:col-span-2"
      : "md:col-span-1 lg:col-span-2";
  }
  if (total === 4) {
    return "md:col-span-1 lg:col-span-3";
  }
  if (total === 5) {
    if (index < 2) {
      return "md:col-span-1 lg:col-span-3";
    }
    if (index === 4) {
      return "md:col-span-2 lg:col-span-2";
    }
    return "md:col-span-1 lg:col-span-2";
  }
  if (total === 8 && index >= 6) {
    return "md:col-span-1 lg:col-span-3";
  }
  return "md:col-span-1 lg:col-span-2";
}

function ProjectCardPreview({
  project,
  hasImage,
  uiMockupLabel,
  onImageError,
}: {
  project: Project;
  hasImage: boolean;
  uiMockupLabel: string;
  onImageError: () => void;
}) {
  if (hasImage && project.image) {
    return (
      <div className="relative mb-5 overflow-hidden rounded-2xl border border-white/10 bg-neutral-950">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.image}
          alt={`Preview ${project.title}`}
          onError={onImageError}
          className="h-36 w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div className="relative mb-5 overflow-hidden rounded-2xl border border-white/10 bg-neutral-950/90">
      {/* Accent Gradient Wash */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-8 -top-8 h-28 w-40 rounded-full bg-gradient-to-br ${project.accentColor} opacity-25 blur-2xl transition-opacity duration-300 group-hover:opacity-40`}
      />

      {/* Mini Browser Chrome */}
      <div className="relative flex items-center justify-between border-b border-white/10 bg-neutral-900/75 px-3 py-1.5">
        <div className="flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-rose-400/70" />
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400/70" />
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/70" />
        </div>
        <span className="font-mono text-[9px] uppercase tracking-wider text-neutral-500">
          {project.category} · {uiMockupLabel}
        </span>
      </div>

      {/* Abstract UI & Workflow Node Blueprint */}
      <div className="relative bg-engineering-grid p-3">
        <div className="flex items-center gap-2">
          <span
            className={`h-2 w-12 rounded-full bg-gradient-to-r ${project.accentColor} opacity-90`}
          />
          <span className="h-1.5 w-16 rounded-full bg-white/10" />
        </div>

        <div className="mt-2.5 grid grid-cols-3 gap-1.5">
          {project.workflowSteps.slice(0, 3).map((step, idx) => (
            <div
              key={step}
              className="relative flex flex-col justify-between rounded-lg border border-white/10 bg-neutral-900/85 p-2"
            >
              <div className="flex items-center justify-between">
                <span
                  className={`h-1 w-4 rounded-full bg-gradient-to-r ${project.accentColor}`}
                />
                {idx < 2 && (
                  <ArrowRight className="h-2.5 w-2.5 text-neutral-500" />
                )}
              </div>
              <p className="mt-1.5 line-clamp-2 font-mono text-[9px] leading-tight text-neutral-300">
                {step}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function getProjectSpotlight(accentColor: string): {
  spotlight: string;
  border: string;
} {
  const lower = accentColor.toLowerCase();
  if (lower.includes("f5b700") || lower.includes("d49b00") || lower.includes("0b132b")) {
    return {
      spotlight: "rgba(245, 183, 0, 0.16)",
      border: "rgba(245, 183, 0, 0.72)",
    };
  }
  if (lower.includes("emerald")) {
    return {
      spotlight: "rgba(52, 211, 153, 0.14)",
      border: "rgba(52, 211, 153, 0.65)",
    };
  }
  if (lower.includes("purple") || lower.includes("pink")) {
    return {
      spotlight: "rgba(217, 70, 239, 0.14)",
      border: "rgba(217, 70, 239, 0.65)",
    };
  }
  if (lower.includes("amber") || lower.includes("orange")) {
    return {
      spotlight: "rgba(251, 191, 36, 0.14)",
      border: "rgba(251, 191, 36, 0.65)",
    };
  }
  if (lower.includes("rose") || lower.includes("red")) {
    return {
      spotlight: "rgba(244, 63, 94, 0.14)",
      border: "rgba(244, 63, 94, 0.65)",
    };
  }
  if (lower.includes("indigo") || lower.includes("sky")) {
    return {
      spotlight: "rgba(99, 102, 241, 0.16)",
      border: "rgba(129, 140, 248, 0.65)",
    };
  }
  return {
    spotlight: "rgba(34, 211, 238, 0.14)",
    border: "rgba(34, 211, 238, 0.65)",
  };
}

interface CaseStudyCardProps {
  ref?: Ref<HTMLElement>;
  project: Project;
  index: number;
  spanClass: string;
  hasPhysicalImage: boolean;
  uiMockupLabel: string;
  viewCaseStudyLabel: string;
  onSelect: () => void;
  onImageError: () => void;
}

function CaseStudyCard({
  ref,
  project,
  index,
  spanClass,
  hasPhysicalImage,
  uiMockupLabel,
  viewCaseStudyLabel,
  onSelect,
  onImageError,
}: CaseStudyCardProps) {
  const { tokens } = useStageTheme();
  const { spotlight, border } = getProjectSpotlight(project.accentColor);
  const { fillBackground, borderBackground, trackPointer } =
    useCursorSpotlight({
      spotlightSize: 460,
      spotlightRgba: spotlight,
      borderSpotlightRgba: border,
    });

  // Subtle magnetic vector for the CTA pill/arrow & card hover feedback
  const rawMagneticX = useMotionValue(0);
  const rawMagneticY = useMotionValue(0);
  const magneticX = useSpring(rawMagneticX, {
    stiffness: 260,
    damping: 22,
    mass: 0.45,
  });
  const magneticY = useSpring(rawMagneticY, {
    stiffness: 260,
    damping: 22,
    mass: 0.45,
  });

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const { relX, relY, width, height } = trackPointer(event);
    const normX = (relX / width - 0.5) * 2;
    const normY = (relY / height - 0.5) * 2;
    rawMagneticX.set(normX * 5);
    rawMagneticY.set(normY * 4);
  };

  const handleMouseLeave = () => {
    rawMagneticX.set(0);
    rawMagneticY.set(0);
  };

  return (
    <motion.article
      ref={ref}
      layout
      initial={{ opacity: 0, scale: 0.96, y: 14 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94, y: -10 }}
      transition={{
        duration: 0.34,
        ease: [0.16, 1, 0.3, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-neutral-900/50 p-6 sm:p-7 backdrop-blur-md transition-colors duration-300 hover:border-white/20 hover:bg-neutral-900/80 ${spanClass}`}
    >
      {/* Top Accent Strip */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${project.accentColor} opacity-80 transition-opacity duration-300 group-hover:opacity-100`}
      />

      {/* Cursor spotlight fill, 1px glowing border mask, and progressive sweep */}
      <SpotlightLayers
        fillBackground={fillBackground}
        borderBackground={borderBackground}
        progressiveBorder
        borderSweepClass={project.accentColor}
        activeGroupClass="group-hover"
      />

      {/* Full-card accessible interactive trigger above decorative layers */}
      <button
        type="button"
        onClick={onSelect}
        aria-label={`${project.title} — ${viewCaseStudyLabel}`}
        className="absolute inset-0 z-20 cursor-pointer rounded-[inherit] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-400"
      />

      <div className="pointer-events-none relative z-10">
        {/* Project Preview Image or Abstract Accent UI Mockup */}
        <ProjectCardPreview
          project={project}
          hasImage={hasPhysicalImage}
          uiMockupLabel={uiMockupLabel}
          onImageError={onImageError}
        />

        {/* Meta Row with JetBrains Mono Index */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-neutral-300">
            <FolderKanban className="h-3 w-3 text-neutral-400" />
            {project.category}
          </span>
          <span className="font-mono text-[11px] tabular-nums text-neutral-500">
            0{index + 1} · {project.period}
          </span>
        </div>

        {/* Title + Magnetic Text Shift */}
        <h3 className="mt-4 text-xl font-semibold tracking-tight text-neutral-100 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5 group-hover:text-white">
          {project.title}
        </h3>
        <p className="mt-1 text-sm font-medium text-neutral-400 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1">
          {project.subtitle}
        </p>

        {/* Roles */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.roles.map((role) => (
            <span
              key={role}
              className="rounded-lg border border-white/10 bg-neutral-950/80 px-2.5 py-1 font-mono text-[11px] text-neutral-200"
            >
              {role}
            </span>
          ))}
        </div>

        {/* Summary */}
        <p className="mt-4 text-sm leading-relaxed text-neutral-400">
          {project.summary}
        </p>
      </div>

      {/* Bottom Tech Stack & Magnetic Hover CTA Hint */}
      <div className="pointer-events-none relative z-10 mt-6 pt-5 border-t border-white/[0.08] flex flex-col gap-4">
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-neutral-300"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 4 && (
            <span className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-neutral-400">
              +{project.techStack.length - 4}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between text-xs font-medium text-neutral-300 transition-colors duration-300">
          <span
            className={`transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5 ${tokens.groupHoverAccentText}`}
          >
            {viewCaseStudyLabel}
          </span>
          <motion.span
            style={{ x: magneticX, y: magneticY }}
            className={`inline-flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] transition-colors duration-300 group-hover:bg-white/10 ${tokens.groupHoverAccentBorder} ${tokens.groupHoverAccentText}`}
          >
            <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-45" />
          </motion.span>
        </div>
      </div>
    </motion.article>
  );
}

export function FeaturedProjects({
  availableImages,
}: {
  availableImages?: Record<string, boolean>;
}) {
  const { lang, t } = useLanguage();
  const { tokens } = useStageTheme();
  const [activeCategory, setActiveCategory] =
    useState<ProjectCategoryFilter>("All");
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null
  );
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const localizedProjects = useMemo(() => getProjects(lang), [lang]);

  const categoryCounts = useMemo(() => {
    const counts: Record<ProjectCategoryFilter, number> = {
      All: localizedProjects.length,
      "System & PM": 0,
      "Web & Fullstack": 0,
      "UI/UX & Design": 0,
    };
    for (const project of localizedProjects) {
      counts[project.category] += 1;
    }
    return counts;
  }, [localizedProjects]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return localizedProjects;
    return localizedProjects.filter((p) => p.category === activeCategory);
  }, [activeCategory, localizedProjects]);

  const selectedIndex = useMemo(() => {
    if (!selectedProjectId) return -1;
    return filteredProjects.findIndex((p) => p.id === selectedProjectId);
  }, [filteredProjects, selectedProjectId]);

  const selectedProject =
    selectedIndex >= 0
      ? filteredProjects[selectedIndex]
      : localizedProjects.find((p) => p.id === selectedProjectId) ?? null;

  const handleNext = () => {
    if (filteredProjects.length <= 1 || selectedIndex < 0) return;
    const nextIdx = (selectedIndex + 1) % filteredProjects.length;
    setSelectedProjectId(filteredProjects[nextIdx].id);
  };

  const handlePrev = () => {
    if (filteredProjects.length <= 1 || selectedIndex < 0) return;
    const prevIdx =
      (selectedIndex - 1 + filteredProjects.length) % filteredProjects.length;
    setSelectedProjectId(filteredProjects[prevIdx].id);
  };

  return (
    <section
      id="projects"
      className="relative py-20 sm:py-28 scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header + Filter Controls */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl"
          >
            <p
              className={`font-mono text-xs uppercase tracking-[0.2em] ${tokens.accentText}`}
            >
              02 // {t.projects.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tighter text-neutral-100 sm:text-4xl lg:text-[2.6rem] leading-[1.08]">
              <EditorialTitle
                key={`projects-title-${lang}`}
                text={t.projects.title}
                accent={t.projects.titleAccent}
              />
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-neutral-400">
              {t.projects.subtitle}
            </p>
          </motion.div>

          {/* Animated Category Tabs */}
          <LayoutGroup id="project-filter-tabs">
            <div
              role="tablist"
              aria-label={t.projects.filterAriaLabel}
              className="inline-flex flex-wrap items-center gap-1.5 self-start rounded-2xl border border-white/10 bg-neutral-900/70 p-1.5 backdrop-blur-md"
            >
              {projectCategories.map((category) => {
                const isActive = activeCategory === category;
                const displayLabel =
                  category === "All" ? t.projects.allTabLabel : category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`relative inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                      isActive
                        ? "text-neutral-950"
                        : "text-neutral-300 hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeProjectFilter"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-xl bg-neutral-100 shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{displayLabel}</span>
                    <span
                      className={`relative z-10 rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                        isActive
                          ? "bg-neutral-950/10 text-neutral-800"
                          : "bg-white/[0.06] text-neutral-400"
                      }`}
                    >
                      {categoryCounts[category]}
                    </span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const spanClass = getCardSpanClass(
                index,
                filteredProjects.length
              );
              const hasPhysicalImage =
                Boolean(project.image) &&
                Boolean(availableImages?.[project.id]) &&
                !failedImages[project.id];

              return (
                <CaseStudyCard
                  key={project.id}
                  project={project}
                  index={index}
                  spanClass={spanClass}
                  hasPhysicalImage={hasPhysicalImage}
                  uiMockupLabel={t.projects.uiMockupLabel}
                  viewCaseStudyLabel={t.projects.viewCaseStudy}
                  onSelect={() => setSelectedProjectId(project.id)}
                  onImageError={() =>
                    setFailedImages((prev) => ({
                      ...prev,
                      [project.id]: true,
                    }))
                  }
                />
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Interactive Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        availableImages={availableImages}
        onClose={() => setSelectedProjectId(null)}
        onPrev={handlePrev}
        onNext={handleNext}
        currentIndex={selectedIndex}
        totalCount={filteredProjects.length}
      />
    </section>
  );
}
