"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Cpu,
  Radio,
  SlidersHorizontal,
  Sparkles,
  Workflow,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getProjects, profileData } from "@/data/projects";
import { scrollToSection } from "@/lib/scroll";
import { EditorialAccent, MaskedTextReveal } from "./MaskedTextReveal";
import { PixelAvatar } from "./PixelAvatar";
import { useStageTheme } from "./StageThemeProvider";
import { GlowButton } from "./ui/glow-button";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const toneStyles = {
  system: {
    border: "border-cyan-500/25 hover:border-cyan-400/45",
    iconBg: "bg-cyan-500/15 text-cyan-300 border-cyan-400/20",
    Icon: Cpu,
  },
  pm: {
    border: "border-emerald-500/25 hover:border-emerald-400/45",
    iconBg: "bg-emerald-500/15 text-emerald-300 border-emerald-400/20",
    Icon: Workflow,
  },
  visual: {
    border: "border-fuchsia-500/25 hover:border-fuchsia-400/45",
    iconBg: "bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-400/20",
    Icon: Radio,
  },
};

export function HeroSection() {
  const { lang, t } = useLanguage();
  const { preset, tokens } = useStageTheme();
  const { hero } = t;
  const projectCount = getProjects(lang).length;

  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-24"
    >
      {/* Engineering Grid Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-engineering-grid [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_45%,transparent_100%)]"
      />

      {/* Dynamic Ambient Stage-Lighting Radial Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.div
          animate={{
            opacity: [0.55, 0.85, 0.55],
            scale: [1, 1.07, 1],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className={`absolute -top-32 left-1/4 h-[440px] w-[440px] -translate-x-1/2 rounded-full blur-[130px] transition-colors duration-700 ${tokens.glowPrimary}`}
        />
        <motion.div
          animate={{
            opacity: [0.45, 0.72, 0.45],
            scale: [1.04, 0.98, 1.04],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className={`absolute -top-20 right-[12%] h-[460px] w-[460px] rounded-full blur-[145px] transition-colors duration-700 ${tokens.glowSecondary}`}
        />
        <div
          className={`absolute top-1/2 left-1/2 h-[340px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[140px] transition-colors duration-700 ${tokens.glowAmbient}`}
        />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative mx-auto max-w-6xl px-4 sm:px-6"
      >
        {/* Top 2-Column Hero Grid */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column (lg:col-span-7): Status, Headline, Roles, CTAs */}
          <div className="lg:col-span-7">
            {/* Top Status & Persona Eyebrow */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-2.5"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-neutral-200 backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span
                    className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${tokens.swatchDot}`}
                  />
                  <span
                    className={`relative inline-flex h-2 w-2 rounded-full transition-colors duration-300 ${tokens.swatchDot}`}
                  />
                </span>
                {hero.availability}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors duration-500 ${tokens.eyebrowBadge}`}
              >
                <Sparkles className="h-3 w-3" />
                {hero.eyebrow}
              </span>
              <span className="hidden xl:inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-neutral-900/70 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${tokens.swatchDot}`}
                />
                {hero.stageBadgePrefix}: {preset.name}
              </span>
            </motion.div>

            {/* Main Display Headline */}
            <div className="mt-6">
              <h1
                key={lang}
                className="font-display text-[2.15rem] font-bold tracking-tighter text-neutral-100 sm:text-5xl lg:text-[2.8rem] xl:text-[3.2rem] leading-[1.06]"
              >
                <MaskedTextReveal trigger="mount" delay={0.04}>
                  {hero.headlinePrefix.trim()}
                </MaskedTextReveal>
                <MaskedTextReveal trigger="mount" delay={0.13}>
                  <EditorialAccent className="text-[1.16em] leading-[0.98]">
                    {hero.headlineHighlight}
                  </EditorialAccent>
                </MaskedTextReveal>
                <MaskedTextReveal trigger="mount" delay={0.22}>
                  {hero.headlineSuffix.trim()}
                </MaskedTextReveal>
              </h1>
              <motion.p
                variants={itemVariants}
                className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-400 sm:text-lg"
              >
                {hero.subheadline}
              </motion.p>
            </div>

            {/* Triple Role Identity Strip */}
            <motion.div
              variants={itemVariants}
              className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3"
            >
              {hero.identities.map((identity) => {
                const style = toneStyles[identity.tone];
                const Icon = style.Icon;
                return (
                  <div
                    key={identity.tone}
                    className={`group flex items-start gap-3 rounded-2xl border bg-neutral-900/55 p-3.5 backdrop-blur-md transition-colors ${style.border}`}
                  >
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${style.iconBg}`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs sm:text-[13px] font-medium text-neutral-100 leading-snug">
                        {identity.label}
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-neutral-400 truncate">
                        {identity.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </motion.div>

            {/* Primary & Secondary CTAs */}
            <motion.div
              variants={itemVariants}
              className="mt-7 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              <GlowButton
                type="button"
                trigger="always"
                colors={tokens.glowButtonColors}
                onClick={() => scrollToSection(profileData.hero.primaryCta.href)}
                className="group text-sm font-semibold"
              >
                <span>{hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </GlowButton>
              <a
                href={profileData.hero.secondaryCta.href}
                className={`group inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-medium text-neutral-100 backdrop-blur-md transition-all duration-300 focus:outline-none focus-visible:ring-2 ${tokens.secondaryButton}`}
              >
                <SlidersHorizontal
                  className={`h-4 w-4 transition-all group-hover:scale-110 ${tokens.secondaryIcon}`}
                />
                <span>{hero.secondaryCta}</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column (lg:col-span-5): Centered PixelAvatar Stage */}
          <motion.div
            variants={itemVariants}
            className="flex items-center justify-center lg:col-span-5"
          >
            <PixelAvatar />
          </motion.div>
        </div>

        {/* Architectural / Stage Telemetry Bar */}
        <motion.div
          variants={itemVariants}
          className="mt-12 grid grid-cols-1 divide-y divide-white/10 rounded-2xl border border-white/10 bg-neutral-900/45 backdrop-blur-md sm:grid-cols-3 sm:divide-x sm:divide-y-0"
        >
          {hero.telemetryCards.map((item) => {
            const displayValue =
              item.code === "DOC-03"
                ? item.value.replace(/^\d+/, String(projectCount))
                : item.value;

            return (
              <div key={item.code} className="px-5 py-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                    {item.label}
                  </span>
                  <span className="rounded-md border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-neutral-400">
                    {item.code}
                  </span>
                </div>
                <p className="mt-1.5 text-sm font-medium text-neutral-200">
                  {displayValue}
                </p>
              </div>
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
}
