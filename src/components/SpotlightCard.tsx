"use client";

import type { CSSProperties, MouseEvent, ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  type MotionValue,
} from "framer-motion";
import { useStageTheme } from "./StageThemeProvider";

export const SPOTLIGHT_BORDER_MASK_STYLE: CSSProperties = {
  padding: "1px",
  mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
  WebkitMask:
    "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
  WebkitMaskComposite: "xor",
  maskComposite: "exclude",
};

interface CursorSpotlightOptions {
  spotlightSize?: number;
  spotlightRgba?: string;
  borderSpotlightRgba?: string;
}

export function useCursorSpotlight({
  spotlightSize = 420,
  spotlightRgba,
  borderSpotlightRgba,
}: CursorSpotlightOptions = {}) {
  const { tokens } = useStageTheme();
  const mouseX = useMotionValue(-999);
  const mouseY = useMotionValue(-999);

  const effectiveSpotlight = spotlightRgba ?? tokens.spotlightRgba;
  const effectiveBorder = borderSpotlightRgba ?? tokens.borderSpotlightRgba;

  const fillBackground = useMotionTemplate`radial-gradient(${spotlightSize}px circle at ${mouseX}px ${mouseY}px, ${effectiveSpotlight}, transparent 80%)`;
  const borderBackground = useMotionTemplate`radial-gradient(${Math.round(
    spotlightSize * 0.65
  )}px circle at ${mouseX}px ${mouseY}px, ${effectiveBorder}, transparent 75%)`;

  const trackPointer = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const relX = event.clientX - rect.left;
    const relY = event.clientY - rect.top;
    mouseX.set(relX);
    mouseY.set(relY);
    return { relX, relY, width: rect.width, height: rect.height };
  };

  return { fillBackground, borderBackground, trackPointer };
}

interface SpotlightLayersProps {
  fillBackground: MotionValue<string>;
  borderBackground: MotionValue<string>;
  progressiveBorder?: boolean;
  borderSweepClass?: string;
  activeGroupClass?: string;
}

export function SpotlightLayers({
  fillBackground,
  borderBackground,
  progressiveBorder = false,
  borderSweepClass,
  activeGroupClass = "group-hover/spotlight",
}: SpotlightLayersProps) {
  const { tokens } = useStageTheme();
  const effectiveSweep = borderSweepClass ?? tokens.borderSweepClass;
  const opacityClass =
    activeGroupClass === "group-hover"
      ? "group-hover:opacity-100"
      : "group-hover/spotlight:opacity-100";
  const sweepScaleClass =
    activeGroupClass === "group-hover"
      ? "group-hover:scale-x-100"
      : "group-hover/spotlight:scale-x-100";

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ background: fillBackground }}
        className={`pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 ${opacityClass}`}
      />
      <motion.div
        aria-hidden="true"
        style={{ ...SPOTLIGHT_BORDER_MASK_STYLE, background: borderBackground }}
        className={`pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 ${opacityClass}`}
      />
      {progressiveBorder && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r opacity-90 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${sweepScaleClass} ${effectiveSweep}`}
        />
      )}
    </>
  );
}

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  spotlightRgba?: string;
  borderSpotlightRgba?: string;
  progressiveBorder?: boolean;
  borderSweepClass?: string;
  spotlightSize?: number;
}

/**
 * Interactive dark card container with GPU-accelerated radial cursor spotlight,
 * cursor-following 1px border illumination, and optional progressive sweep line.
 */
export function SpotlightCard({
  children,
  className = "",
  spotlightRgba,
  borderSpotlightRgba,
  progressiveBorder = false,
  borderSweepClass,
  spotlightSize = 420,
}: SpotlightCardProps) {
  const { fillBackground, borderBackground, trackPointer } =
    useCursorSpotlight({
      spotlightSize,
      spotlightRgba,
      borderSpotlightRgba,
    });

  return (
    <div
      onMouseMove={trackPointer}
      className={`group/spotlight relative ${className}`}
    >
      <SpotlightLayers
        fillBackground={fillBackground}
        borderBackground={borderBackground}
        progressiveBorder={progressiveBorder}
        borderSweepClass={borderSweepClass}
      />
      {children}
    </div>
  );
}
