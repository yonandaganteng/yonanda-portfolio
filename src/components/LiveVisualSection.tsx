"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Disc3,
  Maximize2,
  Monitor,
  Radio,
  Sliders,
  TvMinimalPlay,
  X,
  Zap,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getVjShowreel } from "@/data/projects";
import { EditorialTitle } from "./MaskedTextReveal";
import { useStageTheme } from "./StageThemeProvider";

const EQ_BAR_HEIGHTS = [42, 78, 56, 92, 68, 86, 48, 76, 95, 60, 84, 52];

function DeckVisualMonitor({
  deckIndex,
  accentDotClass,
}: {
  deckIndex: number;
  accentDotClass: string;
}) {
  if (deckIndex === 0) {
    // Resolume Arena Audio-Reactive CSS Shader + Spectrum Monitor
    return (
      <div className="relative flex h-48 sm:h-56 flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-neutral-950 p-4">
        <div
          aria-hidden="true"
          className="vj-shader-resolume pointer-events-none absolute inset-0"
        />
        <div
          aria-hidden="true"
          className="vj-beam-sweep pointer-events-none absolute inset-y-0 w-1/3"
        />
        <div
          aria-hidden="true"
          className="vj-scanlines pointer-events-none absolute inset-0 opacity-60"
        />

        <div className="relative flex items-center justify-between text-[11px] font-mono">
          <span className="inline-flex items-center gap-1.5 text-fuchsia-200 drop-shadow-sm">
            <Disc3 className="h-3.5 w-3.5 animate-spin [animation-duration:6s]" />
            LAYER 1-3 · DXV3 60FPS
          </span>
          <span className="rounded border border-white/15 bg-neutral-950/65 px-2 py-0.5 text-neutral-200 backdrop-blur-sm">
            128 BPM · CSS SHADER OUT
          </span>
        </div>

        <div
          aria-hidden="true"
          className="relative flex h-24 items-end justify-between gap-1.5 px-2"
        >
          {EQ_BAR_HEIGHTS.map((height, idx) => (
            <motion.div
              key={idx}
              animate={{
                height: [`${Math.max(22, height - 28)}%`, `${height}%`, `${Math.max(26, height - 18)}%`],
              }}
              transition={{
                duration: 1.4 + (idx % 4) * 0.25,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut",
              }}
              className="flex-1 rounded-t-md bg-gradient-to-t from-fuchsia-500/90 via-purple-400/90 to-cyan-300/95 shadow-[0_0_12px_rgba(232,121,249,0.35)]"
            />
          ))}
        </div>

        <div className="relative flex items-center justify-between border-t border-white/15 pt-2.5 font-mono text-[10px] text-neutral-200">
          <span>COMPOSITION: 1920×1080</span>
          <span className="inline-flex items-center gap-1.5 text-emerald-300">
            <span className={`h-1.5 w-1.5 rounded-full ${accentDotClass}`} />
            MIDI / OSC ACTIVE
          </span>
        </div>
      </div>
    );
  }

  if (deckIndex === 1) {
    // vMix Multi-Cam & RTMP Switcher Multiviewer with Live Shader Feeds
    const cams = [
      { id: "CAM 1", label: "STAGE WIDE", status: "PGM", shader: "vj-shader-vmix" },
      { id: "CAM 2", label: "SPEAKER CLOSE", status: "PVW", shader: "vj-shader-mapping" },
      { id: "NDI IN", label: "RESOLUME FEED", status: "BUS A", shader: "vj-shader-resolume" },
      { id: "STREAM", label: "RTMP 1080p60", status: "ON AIR", shader: "vj-shader-vmix" },
    ];

    return (
      <div className="relative flex h-48 sm:h-56 flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-neutral-950 p-3.5">
        <div
          aria-hidden="true"
          className="vj-scanlines pointer-events-none absolute inset-0 opacity-40"
        />
        <div className="relative flex items-center justify-between font-mono text-[10px] text-neutral-300">
          <span>vMIX MULTIVIEW // NDI MATRIX</span>
          <span className="text-emerald-300">DROP FRAMES: 0</span>
        </div>

        <div className="relative my-2 grid flex-1 grid-cols-2 gap-2">
          {cams.map((cam) => (
            <div
              key={cam.id}
              className={`relative flex flex-col justify-between overflow-hidden rounded-xl border p-2.5 ${
                cam.status === "PGM" || cam.status === "ON AIR"
                  ? "border-rose-500/50"
                  : cam.status === "PVW"
                    ? "border-emerald-500/45"
                    : "border-white/15"
              }`}
            >
              <div
                aria-hidden="true"
                className={`${cam.shader} pointer-events-none absolute inset-0 opacity-75`}
              />
              <div
                aria-hidden="true"
                className="vj-beam-sweep pointer-events-none absolute inset-y-0 w-1/2 opacity-40"
              />
              <div className="relative flex items-center justify-between gap-1 font-mono text-[9px]">
                <span className="text-neutral-100 drop-shadow-sm">{cam.id}</span>
                <span
                  className={`rounded px-1.5 py-0.5 font-semibold backdrop-blur-sm ${
                    cam.status === "PGM" || cam.status === "ON AIR"
                      ? "bg-rose-500/30 text-rose-200"
                      : cam.status === "PVW"
                        ? "bg-emerald-500/30 text-emerald-200"
                        : "bg-neutral-950/60 text-neutral-200"
                  }`}
                >
                  {cam.status}
                </span>
              </div>
              <p className="relative font-mono text-[10px] text-neutral-100 truncate drop-shadow-sm">
                {cam.label}
              </p>
            </div>
          ))}
        </div>

        <div className="relative flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[10px] text-neutral-300">
          <span>OUTPUT 1: LED HDMI</span>
          <span>OUTPUT 2: RTMP ENCODE</span>
        </div>
      </div>
    );
  }

  // Stage LED Visual Mapping Slice Canvas with Unified Moving CSS Shader
  return (
    <div className="relative flex h-48 sm:h-56 flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-neutral-950 p-4">
      <div
        aria-hidden="true"
        className="vj-shader-mapping pointer-events-none absolute inset-0 opacity-85"
      />
      <div
        aria-hidden="true"
        className="vj-beam-sweep pointer-events-none absolute inset-y-0 w-1/3"
      />
      <div
        aria-hidden="true"
        className="vj-scanlines pointer-events-none absolute inset-0 opacity-50"
      />

      <div className="relative flex items-center justify-between font-mono text-[10px] text-neutral-200">
        <span>ADVANCED OUTPUT // SLICE MAP</span>
        <span className="text-cyan-300">NOVASTAR SYNC</span>
      </div>

      <div className="bg-engineering-grid relative my-2 grid flex-1 grid-cols-12 gap-2 rounded-xl border border-white/15 bg-neutral-950/35 p-2.5 backdrop-blur-[2px]">
        <div className="col-span-3 flex flex-col justify-between rounded-lg border border-cyan-300/45 bg-neutral-950/45 p-2">
          <span className="font-mono text-[9px] text-cyan-200">SLICE L</span>
          <span className="font-mono text-[9px] text-neutral-300">512×768</span>
        </div>
        <div className="col-span-6 flex flex-col justify-between rounded-lg border border-fuchsia-300/55 bg-neutral-950/35 p-2">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[9px] text-fuchsia-100">
              MAIN LED CENTER
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </div>
          <span className="font-mono text-[9px] text-neutral-200">
            1536×768 · EDGE BLEND
          </span>
        </div>
        <div className="col-span-3 flex flex-col justify-between rounded-lg border border-cyan-300/45 bg-neutral-950/45 p-2">
          <span className="font-mono text-[9px] text-cyan-200">SLICE R</span>
          <span className="font-mono text-[9px] text-neutral-300">512×768</span>
        </div>
      </div>

      <div className="relative flex items-center justify-between border-t border-white/15 pt-2 font-mono text-[10px] text-neutral-200">
        <span>PIXEL MAP: CALIBRATED</span>
        <span>TEST PATTERN READY</span>
      </div>
    </div>
  );
}

const DECK_ICONS = [Disc3, TvMinimalPlay, Monitor];

export function LiveVisualSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalDeckIndex, setModalDeckIndex] = useState<number | null>(null);
  const { lang, t } = useLanguage();
  const { tokens } = useStageTheme();

  const decks = getVjShowreel(lang);
  const activeDeck = decks[activeIndex] ?? decks[0];
  const detailModalItem =
    modalDeckIndex !== null ? decks[modalDeckIndex] ?? null : null;

  useEffect(() => {
    if (modalDeckIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalDeckIndex(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [modalDeckIndex]);

  return (
    <section
      id="live-visuals"
      className="relative py-20 sm:py-28 scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="max-w-2xl">
            <p
              className={`font-mono text-xs uppercase tracking-[0.2em] ${tokens.accentText}`}
            >
              03 // {t.liveVisuals.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tighter text-neutral-100 sm:text-4xl lg:text-[2.6rem] leading-[1.08]">
              <EditorialTitle
                key={`live-title-${lang}`}
                text={t.liveVisuals.title}
                accent={t.liveVisuals.titleAccent}
              />
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-neutral-400">
              {t.liveVisuals.subtitle}
            </p>
          </div>

          <div className="inline-flex items-center gap-2.5 self-start rounded-full border border-rose-500/30 bg-rose-500/10 px-3.5 py-1.5 font-mono text-xs font-medium text-rose-200">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-rose-500" />
            </span>
            <span>{t.liveVisuals.liveBadge}</span>
          </div>
        </motion.div>

        {/* Media Deck / Switcher Console Chassis */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-10 overflow-hidden rounded-3xl border border-white/10 bg-neutral-900/60 backdrop-blur-md shadow-[0_24px_70px_-18px_rgba(0,0,0,0.85)]"
        >
          {/* Ambient Console Lighting */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full blur-[120px] transition-colors duration-700 ${tokens.glowPrimary}`}
          />

          {/* Console Top Transport & Telemetry Bar */}
          <div className="relative flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-neutral-950/75 px-5 py-3.5 sm:px-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-neutral-200">
                <Sliders className={`h-3.5 w-3.5 ${tokens.accentText}`} />
                {t.liveVisuals.consoleTitle}
              </span>
              <span className="hidden sm:inline-block h-3.5 w-px bg-white/10" />
              <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-neutral-300">
                {t.liveVisuals.pgmBusPrefix} 0{activeIndex + 1}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] text-neutral-400">
              <span className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-1">
                1080p 60fps
              </span>
              <span className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-1">
                NDI / HDMI
              </span>
              <span className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-1">
                RTMP STREAM
              </span>
            </div>
          </div>

          {/* Main Switcher Split Layout */}
          <div className="relative grid grid-cols-1 gap-6 p-5 sm:p-7 lg:grid-cols-12">
            {/* Left: Program Monitor + Inline Setup Pipeline (lg:col-span-7) */}
            <div className="flex flex-col justify-between gap-5 lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${lang}-${activeDeck.title}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-5"
                >
                  {/* Simulated Live Program Monitor */}
                  <DeckVisualMonitor
                    deckIndex={activeIndex}
                    accentDotClass={tokens.swatchDot}
                  />

                  {/* Active Deck Title, Description & Specs */}
                  <div className="rounded-2xl border border-white/10 bg-neutral-950/60 p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/30 bg-rose-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-rose-300">
                            <Radio className="h-3 w-3" />
                            {t.liveVisuals.onAirBadge}
                          </span>
                          <span className="font-mono text-xs text-neutral-400">
                            {activeDeck.tool} · {activeDeck.category}
                          </span>
                        </div>
                        <h3 className="mt-2.5 text-xl font-semibold tracking-tight text-neutral-100 sm:text-2xl">
                          {activeDeck.title}
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={() => setModalDeckIndex(activeIndex)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2 text-xs font-medium text-neutral-200 transition-colors hover:border-white/30 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                        <span>{t.liveVisuals.detailSetupBtn}</span>
                      </button>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-neutral-300">
                      {activeDeck.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {activeDeck.specs.map((spec) => (
                        <span
                          key={spec}
                          className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-neutral-200"
                        >
                          <Zap className={`h-3 w-3 ${tokens.accentText}`} />
                          {spec}
                        </span>
                      ))}
                    </div>

                    {/* Signal Routing Setup Pipeline Preview */}
                    {activeDeck.setupDetails && (
                      <div className="mt-5 border-t border-white/10 pt-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-neutral-400">
                          <span className="inline-flex items-center gap-1.5 text-neutral-200">
                            <Activity className="h-3.5 w-3.5 text-emerald-400" />
                            {t.liveVisuals.signalPipelineLabel}
                          </span>
                          <span>{activeDeck.setupDetails.resolution}</span>
                        </div>

                        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {activeDeck.setupDetails.pipeline.map((node, i) => (
                            <div
                              key={node.stage}
                              className="rounded-xl border border-white/[0.08] bg-neutral-900/75 p-3"
                            >
                              <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                                0{i + 1} · {node.stage}
                              </p>
                              <p className="mt-1 text-xs leading-relaxed text-neutral-200">
                                {node.detail}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right: Switcher Deck / Channel Cards (lg:col-span-5) */}
            <div className="flex flex-col justify-between gap-3.5 lg:col-span-5">
              <div className="flex items-center justify-between px-1">
                <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-400">
                  {t.liveVisuals.switcherDecksLabel} ({decks.length})
                </span>
                <span className="font-mono text-[10px] text-neutral-500">
                  {t.liveVisuals.clickToSwitchHint}
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-3">
                {decks.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  const Icon = DECK_ICONS[idx % DECK_ICONS.length];

                  return (
                    <div
                      key={item.title}
                      className={`group relative flex flex-1 flex-col justify-between rounded-2xl border p-4 sm:p-5 transition-all duration-200 ${
                        isActive
                          ? `${tokens.accentBorder} bg-neutral-950/90 shadow-[0_0_28px_-10px_rgba(34,211,238,0.28)]`
                          : "border-white/10 bg-neutral-950/55 hover:border-white/20 hover:bg-neutral-950/80"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="activeDeckBar"
                          transition={{
                            type: "spring",
                            stiffness: 360,
                            damping: 30,
                          }}
                          className={`absolute inset-y-4 left-0 w-1 rounded-r-full ${tokens.swatchDot}`}
                        />
                      )}

                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex min-w-0 flex-1 items-center gap-2.5">
                            <span
                              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                                isActive
                                  ? `${tokens.accentBorder} bg-white/[0.08] text-white`
                                  : "border-white/10 bg-white/[0.03] text-neutral-300"
                              }`}
                            >
                              <Icon className="h-4 w-4" />
                            </span>
                            <div className="min-w-0">
                              <span className="block truncate font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                                DECK 0{idx + 1} · {item.tool}
                              </span>
                              <h4 className="text-sm sm:text-base font-semibold text-neutral-100 leading-snug">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setActiveIndex(idx);
                                    setModalDeckIndex(idx);
                                  }}
                                  aria-pressed={isActive}
                                  className="text-left focus:outline-none after:absolute after:inset-0 focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-md"
                                >
                                  {item.title}
                                </button>
                              </h4>
                            </div>
                          </div>

                          <span
                            className={`shrink-0 rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                              isActive
                                ? "border-rose-500/40 bg-rose-500/15 text-rose-300"
                                : "border-white/10 bg-white/[0.04] text-neutral-500"
                            }`}
                          >
                            {isActive
                              ? t.liveVisuals.onAirBadge
                              : t.liveVisuals.standbyBadge}
                          </span>
                        </div>

                        <p className="mt-3 text-xs leading-relaxed text-neutral-400 line-clamp-2">
                          {item.description}
                        </p>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] pt-3">
                        <div className="flex flex-wrap gap-1.5">
                          {item.specs.slice(0, 2).map((spec) => (
                            <span
                              key={spec}
                              className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-neutral-300"
                            >
                              {spec}
                            </span>
                          ))}
                        </div>
                        <span
                          className={`inline-flex items-center gap-1 font-mono text-[11px] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 ${
                            isActive
                              ? tokens.accentText
                              : "text-neutral-400 group-hover:text-neutral-200"
                          }`}
                        >
                          <span>{t.liveVisuals.setupTag}</span>
                          <ArrowRight className="h-3 w-3 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-45" />
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Production Setup Detail Modal */}
      <AnimatePresence>
        {detailModalItem && (
          <motion.div
            key="vj-setup-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalDeckIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 sm:p-6 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="vj-setup-title"
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-neutral-950/95 p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/35 bg-rose-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-rose-300">
                      <Radio className="h-3 w-3" />
                      {t.liveVisuals.liveSetupModalBadge}
                    </span>
                    <span className="font-mono text-xs text-neutral-400">
                      {detailModalItem.tool}
                    </span>
                  </div>
                  <h3
                    id="vj-setup-title"
                    className="mt-3 text-2xl font-semibold tracking-tight text-neutral-100"
                  >
                    {detailModalItem.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-neutral-400">
                    {detailModalItem.category}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setModalDeckIndex(null)}
                  aria-label={t.liveVisuals.closeModalAria}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-neutral-300 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-5 rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-sm leading-relaxed text-neutral-300">
                {detailModalItem.description}
              </p>

              {detailModalItem.setupDetails && (
                <div className="mt-5 space-y-4">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-white/10 bg-neutral-900/60 p-3.5">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                        {t.liveVisuals.targetOutputLabel}
                      </p>
                      <p className="mt-1 text-sm font-medium text-neutral-100">
                        {detailModalItem.setupDetails.resolution}
                      </p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-neutral-900/60 p-3.5">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                        {t.liveVisuals.controlBusLabel}
                      </p>
                      <p className="mt-1 text-sm font-medium text-neutral-100">
                        {detailModalItem.setupDetails.protocol}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-neutral-900/50 p-4">
                    <p className="font-mono text-xs uppercase tracking-wider text-neutral-300">
                      {t.liveVisuals.productionFlowLabel}
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {detailModalItem.setupDetails.pipeline.map((step, i) => (
                        <li
                          key={step.stage}
                          className="flex items-start gap-3 rounded-xl border border-white/[0.07] bg-neutral-950/75 p-3"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                          <div>
                            <p className="font-mono text-xs font-semibold text-neutral-100">
                              0{i + 1}. {step.stage}
                            </p>
                            <p className="mt-0.5 text-xs leading-relaxed text-neutral-400">
                              {step.detail}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              <div className="mt-5">
                <p className="font-mono text-xs uppercase tracking-wider text-neutral-400">
                  {t.liveVisuals.techSpecsLabel}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {detailModalItem.specs.map((spec) => (
                    <span
                      key={spec}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-neutral-200"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
