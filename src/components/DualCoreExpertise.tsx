"use client";

import { motion } from "framer-motion";
import {
  Briefcase,
  Code2,
  Disc3,
  Palette,
  Radio,
  ShieldCheck,
  Terminal,
  TvMinimalPlay,
  Workflow,
  Zap,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  getArsenal,
  getEngineeringArsenal,
  type EngineeringDiscipline,
} from "@/data/projects";
import { EditorialTitle } from "./MaskedTextReveal";
import { SpotlightCard } from "./SpotlightCard";
import { useStageTheme } from "./StageThemeProvider";

const engineeringIcons = {
  "project-management": Briefcase,
  "system-analysis": Workflow,
  "quality-assurance": ShieldCheck,
  "fullstack-web": Code2,
} as const;

const engineeringAccentClasses: Record<
  EngineeringDiscipline["accent"],
  {
    border: string;
    icon: string;
    badge: string;
    spotlightRgba: string;
    borderSpotlightRgba: string;
    sweepClass: string;
  }
> = {
  cyan: {
    border: "hover:border-cyan-400/35",
    icon: "bg-cyan-500/15 text-cyan-300 border-cyan-400/20",
    badge: "text-cyan-300/90",
    spotlightRgba: "rgba(34, 211, 238, 0.14)",
    borderSpotlightRgba: "rgba(34, 211, 238, 0.65)",
    sweepClass: "from-transparent via-cyan-300 to-sky-400/80",
  },
  indigo: {
    border: "hover:border-indigo-400/35",
    icon: "bg-indigo-500/15 text-indigo-300 border-indigo-400/20",
    badge: "text-indigo-300/90",
    spotlightRgba: "rgba(129, 140, 248, 0.15)",
    borderSpotlightRgba: "rgba(129, 140, 248, 0.65)",
    sweepClass: "from-transparent via-indigo-300 to-violet-400/80",
  },
  emerald: {
    border: "hover:border-emerald-400/35",
    icon: "bg-emerald-500/15 text-emerald-300 border-emerald-400/20",
    badge: "text-emerald-300/90",
    spotlightRgba: "rgba(52, 211, 153, 0.14)",
    borderSpotlightRgba: "rgba(52, 211, 153, 0.65)",
    sweepClass: "from-transparent via-emerald-300 to-teal-400/80",
  },
  amber: {
    border: "hover:border-amber-400/35",
    icon: "bg-amber-500/15 text-amber-300 border-amber-400/20",
    badge: "text-amber-300/90",
    spotlightRgba: "rgba(251, 191, 36, 0.14)",
    borderSpotlightRgba: "rgba(251, 191, 36, 0.65)",
    sweepClass: "from-transparent via-amber-300 to-orange-400/80",
  },
};

const visualToolIcons = [Disc3, TvMinimalPlay, Palette];

export function DualCoreExpertise() {
  const { lang, t } = useLanguage();
  const { tokens } = useStageTheme();
  const { dualCore } = t;
  const engineeringItems = getEngineeringArsenal(lang);
  const liveItems = getArsenal(lang);

  return (
    <section
      id="arsenal"
      className="relative py-20 sm:py-28 scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <p
            className={`font-mono text-xs uppercase tracking-[0.2em] ${tokens.accentText}`}
          >
            01 // {dualCore.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tighter text-neutral-100 sm:text-4xl lg:text-[2.6rem] leading-[1.08]">
            <EditorialTitle
              key={`dualcore-${lang}`}
              text={dualCore.title}
              accent={dualCore.titleAccent}
            />
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-neutral-400">
            {dualCore.subtitle}
          </p>
        </motion.div>

        {/* Bento Grid: Two Merged Worlds */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left World: System & Software Engineering */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <SpotlightCard
              spotlightSize={520}
              className="relative h-full overflow-hidden rounded-3xl border border-white/10 bg-neutral-900/45 p-6 sm:p-8 backdrop-blur-md"
            >
              {/* Subtle Engineering Corner Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-20 -top-20 h-60 w-60 rounded-full bg-cyan-500/12 blur-[90px]"
              />

              <div className="relative flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-6">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-lg border border-cyan-500/20 bg-cyan-500/10 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-cyan-300">
                    <Terminal className="h-3.5 w-3.5" />
                    <span>{dualCore.engineeringHeader.tag}</span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-neutral-100 sm:text-2xl">
                    {dualCore.engineeringHeader.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-neutral-400">
                    {dualCore.engineeringHeader.subtitle}
                  </p>
                </div>
              </div>

              <div className="relative mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {engineeringItems.map((item, idx) => {
                  const Icon =
                    engineeringIcons[item.id as keyof typeof engineeringIcons] ??
                    Code2;
                  const styles = engineeringAccentClasses[item.accent];

                  return (
                    <SpotlightCard
                      key={item.id}
                      spotlightSize={300}
                      spotlightRgba={styles.spotlightRgba}
                      borderSpotlightRgba={styles.borderSpotlightRgba}
                      borderSweepClass={styles.sweepClass}
                      progressiveBorder
                      className={`group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-neutral-950/65 p-5 transition-all duration-300 hover:bg-neutral-950/85 ${styles.border}`}
                    >
                      <div className="relative">
                        <div className="flex items-center justify-between gap-2">
                          <div
                            className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 ${styles.icon}`}
                          >
                            <Icon className="h-4 w-4" />
                          </div>
                          <span
                            className={`font-mono text-[11px] tabular-nums ${styles.badge}`}
                          >
                            0{idx + 1} · {item.badge}
                          </span>
                        </div>
                        <h4 className="mt-4 text-base font-semibold text-neutral-100 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1">
                          {item.title}
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-neutral-400">
                          {item.description}
                        </p>
                      </div>

                      <div className="relative mt-4 flex flex-wrap gap-1.5 pt-3 border-t border-white/[0.07]">
                        {item.artifacts.map((artifact) => (
                          <span
                            key={artifact}
                            className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-neutral-300"
                          >
                            {artifact}
                          </span>
                        ))}
                      </div>
                    </SpotlightCard>
                  );
                })}
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Right World: Visual & Live Production (Resolume, vMix, UI/UX) */}
          <motion.div
            id="visual-arsenal"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="scroll-mt-24 lg:col-span-5"
          >
            <SpotlightCard
              spotlightSize={480}
              spotlightRgba="rgba(232, 121, 249, 0.14)"
              borderSpotlightRgba="rgba(232, 121, 249, 0.55)"
              className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-neutral-900/50 p-6 sm:p-8 backdrop-blur-md"
            >
              {/* Stage Visual Spotlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-fuchsia-500/15 blur-[95px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-20 left-1/3 h-48 w-48 rounded-full bg-violet-500/12 blur-[90px]"
              />

              <div className="relative">
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-6">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-lg border border-fuchsia-500/25 bg-fuchsia-500/10 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-fuchsia-300">
                      <Radio className="h-3.5 w-3.5" />
                      <span>{dualCore.visualHeader.tag}</span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-neutral-100 sm:text-2xl">
                      {dualCore.visualHeader.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-neutral-400">
                      {dualCore.visualHeader.subtitle}
                    </p>
                  </div>
                </div>

                {/* Signal Routing Badges */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {dualCore.visualHeader.signalTags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 rounded-full border border-fuchsia-400/20 bg-fuchsia-500/[0.08] px-2.5 py-0.5 font-mono text-[10px] text-fuchsia-200/90"
                    >
                      <Zap className="h-2.5 w-2.5 text-fuchsia-300" />
                      {tag}
                    </span>
                  ))}
                </div>

                {/* LiveProductionArsenal Cards */}
                <div className="mt-5 flex flex-col gap-3.5">
                  {liveItems.map((item, idx) => {
                    const Icon = visualToolIcons[idx % visualToolIcons.length];
                    return (
                      <SpotlightCard
                        key={item.tool}
                        spotlightSize={320}
                        spotlightRgba="rgba(232, 121, 249, 0.16)"
                        borderSpotlightRgba="rgba(232, 121, 249, 0.65)"
                        borderSweepClass="from-transparent via-fuchsia-300 to-purple-400/80"
                        progressiveBorder
                        className="group relative overflow-hidden rounded-2xl border border-white/10 bg-neutral-950/65 p-4.5 transition-all duration-300 hover:border-fuchsia-400/40 hover:bg-neutral-950/85"
                      >
                        <div className="relative flex items-start gap-3.5">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-fuchsia-400/25 bg-gradient-to-br from-fuchsia-500/20 to-violet-600/20 text-fuchsia-200 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105">
                            <Icon className="h-4.5 w-4.5" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <h4 className="text-base font-semibold text-neutral-100 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1">
                                {item.tool}
                              </h4>
                              <span className="font-mono text-[10px] uppercase tracking-wider tabular-nums text-neutral-500">
                                {dualCore.deckLabel} 0{idx + 1}
                              </span>
                            </div>
                            <p className="mt-0.5 font-mono text-xs text-fuchsia-300/90">
                              {item.role}
                            </p>
                            <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      </SpotlightCard>
                    );
                  })}
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Bridge Card Connecting Both Worlds */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-12"
          >
            <SpotlightCard
              spotlightSize={520}
              progressiveBorder
              className="relative flex flex-col justify-between gap-5 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-r from-cyan-500/[0.06] via-neutral-900/60 to-fuchsia-500/[0.06] p-6 backdrop-blur-md md:flex-row md:items-center"
            >
              <div className="relative max-w-2xl">
                <h4 className="text-base font-semibold text-neutral-100">
                  {dualCore.synergyNote.title}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-400">
                  {dualCore.synergyNote.description}
                </p>
              </div>
              <div className="relative flex flex-wrap gap-3 shrink-0">
                {dualCore.synergyNote.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-white/10 bg-neutral-950/70 px-4 py-2.5"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                      {metric.label}
                    </p>
                    <p className="mt-0.5 font-mono text-sm font-medium text-neutral-100">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
