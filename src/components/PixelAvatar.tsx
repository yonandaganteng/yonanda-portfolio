"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import type { StageThemeId } from "@/data/projects";
import { useStageTheme } from "./StageThemeProvider";

const DIALOG_MESSAGES = [
  "Hello world!",
  "Ready for PM & System Analysis!",
  "Resolume & vMix synced!",
] as const;

const PIXEL_THEME_COLORS: Record<
  StageThemeId,
  {
    primary: string;
    light: string;
    deep: string;
    borderClass: string;
    frameGlow: string;
    glowStyle: string;
    textClass: string;
  }
> = {
  "cyber-cyan": {
    primary: "#22d3ee",
    light: "#a5f3fc",
    deep: "#0891b2",
    borderClass: "border-cyan-400",
    frameGlow: "bg-cyan-500/20",
    glowStyle: "rgba(34, 211, 238, 0.30)",
    textClass: "text-cyan-300",
  },
  "resolume-magenta": {
    primary: "#e879f9",
    light: "#f5d0fe",
    deep: "#c026d3",
    borderClass: "border-fuchsia-400",
    frameGlow: "bg-fuchsia-500/22",
    glowStyle: "rgba(232, 121, 249, 0.34)",
    textClass: "text-fuchsia-300",
  },
  "matrix-emerald": {
    primary: "#34d399",
    light: "#a7f3d0",
    deep: "#059669",
    borderClass: "border-emerald-400",
    frameGlow: "bg-emerald-500/20",
    glowStyle: "rgba(52, 211, 153, 0.30)",
    textClass: "text-emerald-300",
  },
};

export function PixelAvatar() {
  const avatarRef = useRef<HTMLButtonElement>(null);
  const hideTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [facingLeft, setFacingLeft] = useState(false);
  const [bubbleOpen, setBubbleOpen] = useState(false);
  const [messageIndex, setMessageIndex] = useState<number>(-1);

  const { lang } = useLanguage();
  const { preset, tokens, themeId } = useStageTheme();
  const palette = PIXEL_THEME_COLORS[themeId];

  // Global mousemove cursor tracking to flip avatar left/right
  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const el = avatarRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      setFacingLeft(event.clientX < centerX);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  // Cleanup speech bubble timer on unmount
  useEffect(() => {
    return () => {
      if (hideTimeoutRef.current) {
        clearTimeout(hideTimeoutRef.current);
      }
    };
  }, []);

  const handleAvatarClick = () => {
    setMessageIndex((prev) => (prev + 1) % DIALOG_MESSAGES.length);
    setBubbleOpen(true);

    if (hideTimeoutRef.current) {
      clearTimeout(hideTimeoutRef.current);
    }
    hideTimeoutRef.current = setTimeout(() => {
      setBubbleOpen(false);
    }, 3500);
  };

  const currentMessage =
    messageIndex >= 0
      ? DIALOG_MESSAGES[messageIndex]
      : DIALOG_MESSAGES[0];

  const interactiveHint =
    lang === "id"
      ? "Klik / tap karakter untuk menyapa"
      : "Click / tap character to interact";

  return (
    <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[380px] select-none">
      {/* Stage Frame Card (Backdrops clipped cleanly inside nested layer) */}
      <div className="relative rounded-3xl border border-white/10 bg-neutral-900/60 p-5 sm:p-6 backdrop-blur-md shadow-[0_24px_70px_-18px_rgba(0,0,0,0.85)]">
        {/* Clipped Stage Grid, Scanlines & Dynamic Radial Glow Layer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl"
        >
          <div className="absolute inset-0 bg-engineering-grid opacity-80" />
          <div className="vj-scanlines absolute inset-0 opacity-45" />
          <div
            className={`absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[70px] transition-colors duration-700 ${palette.frameGlow}`}
          />
        </div>

        {/* Stage Top Console HUD */}
        <div className="relative flex items-center justify-between gap-2 border-b border-white/10 pb-3 font-mono text-[10px] uppercase tracking-wider text-neutral-400">
          <span className="inline-flex items-center gap-2 text-neutral-200">
            <span className="relative flex h-2 w-2">
              <span
                className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${tokens.swatchDot}`}
              />
              <span
                className={`relative inline-flex h-2 w-2 rounded-full transition-colors duration-300 ${tokens.swatchDot}`}
              />
            </span>
            <span>STAGE NODE // VJ.01</span>
          </span>
          <span className="rounded-md border border-white/10 bg-neutral-950/75 px-2 py-0.5 text-neutral-300">
            {preset.name}
          </span>
        </div>

        {/* Center Stage Pedestal & Interactive Pixel Avatar */}
        <div className="relative flex flex-col items-center justify-center pt-10 pb-3">
          {/* Retro Pixel Speech Bubble Above Character Head */}
          <AnimatePresence>
            {bubbleOpen && (
              <motion.div
                key={`${messageIndex}-${currentMessage}`}
                role="status"
                aria-live="polite"
                initial={{ opacity: 0, y: 10, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.92 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className={`pointer-events-none absolute top-0 left-1/2 z-20 -translate-x-1/2 w-max max-w-[260px] sm:max-w-[300px] border-2 ${palette.borderClass} bg-neutral-950/95 px-4 py-2 font-mono text-xs sm:text-[13px] leading-snug text-neutral-100 shadow-[5px_5px_0px_0px_rgba(0,0,0,0.9)] backdrop-blur-md`}
              >
                <div className="flex items-start gap-2">
                  <span className={`font-bold ${palette.textClass}`}>&gt;</span>
                  <span>{currentMessage}</span>
                </div>

                {/* Stepped Retro Pixel Tail */}
                <div
                  aria-hidden="true"
                  className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex flex-col items-center"
                >
                  <span
                    className={`h-1.5 w-3 border-x-2 border-b-2 ${palette.borderClass} bg-neutral-950`}
                  />
                  <span
                    className={`h-1 w-1.5 ${palette.textClass} bg-current`}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Interactive Pixel Avatar Button (220px–256px stage size) */}
          <button
            ref={avatarRef}
            type="button"
            onClick={handleAvatarClick}
            aria-label={interactiveHint}
            className="group relative flex h-[220px] w-[220px] sm:h-[252px] sm:w-[252px] items-center justify-center rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 active:scale-[0.98] transition-transform"
          >
            {/* Stage Spotlight Halo Behind Character */}
            <span
              aria-hidden="true"
              style={{ backgroundColor: palette.glowStyle }}
              className="pointer-events-none absolute inset-6 rounded-full blur-2xl opacity-55 transition-opacity duration-300 group-hover:opacity-90"
            />

            {/* Subtle Retro Pedestal Shadow */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 h-4 w-36 rounded-full bg-black/70 blur-sm"
            />

            {/* Idle Breathing & Floating Motion + Cursor Tracking Horizontal Flip */}
            <motion.div
              animate={{
                y: [0, -7, 0],
                scaleY: [1, 1.022, 1],
              }}
              transition={{
                duration: 3.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative h-full w-full p-2"
            >
              <motion.div
                animate={{ scaleX: facingLeft ? -1 : 1 }}
                transition={{ type: "spring", stiffness: 360, damping: 24 }}
                className="h-full w-full"
              >
                {/* 20x20 Retro 8-bit/16-bit Pixel Art Developer & VJ Sprite */}
                <svg
                  viewBox="0 0 20 20"
                  shapeRendering="crispEdges"
                  className="h-full w-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.75)]"
                  aria-hidden="true"
                >
                  {/* Headset Top Band */}
                  <rect x="5" y="1" width="10" height="1" fill="#334155" />
                  <rect x="4" y="2" width="1" height="3" fill="#334155" />
                  <rect x="14" y="2" width="1" height="2" fill="#334155" />
                  {/* Headset Top Stage LED */}
                  <rect x="9" y="1" width="2" height="1" fill={palette.primary} />

                  {/* Hair Base & Swept Fringe */}
                  <rect x="5" y="2" width="9" height="3" fill="#1e1b4b" />
                  <rect x="4" y="3" width="1" height="3" fill="#1e1b4b" />
                  <rect x="14" y="3" width="2" height="2" fill="#1e1b4b" />
                  {/* Hair Highlight */}
                  <rect x="7" y="2" width="4" height="1" fill="#3730a3" />
                  <rect x="12" y="3" width="2" height="1" fill="#3730a3" />

                  {/* Face / Skin */}
                  <rect x="5" y="5" width="10" height="7" fill="#fed7aa" />
                  {/* Subtle Skin Shading */}
                  <rect x="5" y="5" width="1" height="7" fill="#fdba74" />
                  <rect x="6" y="11" width="8" height="1" fill="#fdba74" />

                  {/* Modern Tech/VJ Visor Glasses (facing right) */}
                  <rect x="6" y="6" width="10" height="3" fill="#0f172a" />
                  {/* Left & Right Glowing Lenses */}
                  <rect x="7" y="7" width="3" height="2" fill={palette.deep} />
                  <rect x="12" y="7" width="3" height="2" fill={palette.deep} />
                  <rect x="7" y="7" width="2" height="1" fill={palette.primary} />
                  <rect x="12" y="7" width="2" height="1" fill={palette.primary} />
                  {/* Lens Specular Pixels */}
                  <rect x="8" y="7" width="1" height="1" fill={palette.light} />
                  <rect x="13" y="7" width="1" height="1" fill={palette.light} />

                  {/* Headset Ear Cup + Glowing Rim */}
                  <rect x="3" y="5" width="2" height="5" fill="#1e293b" />
                  <rect x="2" y="6" width="1" height="3" fill={palette.primary} />
                  {/* Headset Mic Boom */}
                  <rect x="4" y="10" width="2" height="1" fill="#475569" />
                  <rect x="6" y="11" width="3" height="1" fill="#475569" />
                  <rect x="9" y="11" width="1" height="1" fill={palette.primary} />

                  {/* Subtle Smile */}
                  <rect x="11" y="10" width="2" height="1" fill="#c2410c" />

                  {/* Tech Hoodie / Collar & Torso */}
                  <rect x="4" y="13" width="12" height="6" fill="#18181b" />
                  <rect x="3" y="14" width="1" height="5" fill="#18181b" />
                  <rect x="16" y="14" width="1" height="5" fill="#18181b" />
                  {/* Collar & Shoulder Accents */}
                  <rect x="6" y="12" width="8" height="1" fill="#27272a" />
                  <rect x="7" y="13" width="6" height="1" fill="#27272a" />
                  {/* Hoodie Accent Trim & Stage Cue Badge */}
                  <rect x="8" y="14" width="1" height="4" fill={palette.deep} />
                  <rect x="11" y="14" width="1" height="4" fill={palette.deep} />
                  <rect x="13" y="15" width="2" height="1" fill={palette.primary} />
                  <rect x="5" y="15" width="2" height="1" fill="#3f3f46" />
                </svg>
              </motion.div>
            </motion.div>
          </button>
        </div>

        {/* Stage Bottom Prompt Strip */}
        <div className="relative flex items-center justify-between gap-2 border-t border-white/10 pt-3 font-mono text-[10px] text-neutral-400">
          <span>{interactiveHint}</span>
          <span className={palette.textClass}>8-BIT // LIVE</span>
        </div>
      </div>
    </div>
  );
}
