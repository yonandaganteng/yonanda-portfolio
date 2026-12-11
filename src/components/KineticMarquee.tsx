"use client";

import { useEffect, useRef } from "react";
import { useAnimationFrame, useReducedMotion } from "framer-motion";
import { useStageTheme } from "./StageThemeProvider";

const MARQUEE_KEYWORDS = [
  "SYSTEM ANALYSIS",
  "PROJECT MANAGEMENT",
  "QUALITY ASSURANCE",
  "RESOLUME ARENA",
  "vMIX",
  "FULLSTACK WEB",
] as const;

// Two repeats per half guarantee coverage even on 4K ultrawide displays.
const HALF_TRACK_ITEMS = [...MARQUEE_KEYWORDS, ...MARQUEE_KEYWORDS];

/**
 * Thin editorial kinetic marquee strip between Hero and DualCoreExpertise.
 * Smoothly decelerates to a halt when hovered via damped velocity lerping.
 */
export function KineticMarquee() {
  const { tokens } = useStageTheme();
  const prefersReducedMotion = useReducedMotion();

  const trackRef = useRef<HTMLDivElement>(null);
  const firstHalfRef = useRef<HTMLDivElement>(null);

  const isHoveredRef = useRef(false);
  const offsetRef = useRef(0);
  const speedMultiplierRef = useRef(1);
  const halfWidthRef = useRef(0);

  useEffect(() => {
    const el = firstHalfRef.current;
    if (!el) return;

    const measure = () => {
      halfWidthRef.current = el.getBoundingClientRect().width;
    };
    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useAnimationFrame((_, delta) => {
    if (prefersReducedMotion) return;
    const track = trackRef.current;
    const halfWidth = halfWidthRef.current;
    if (!track || halfWidth <= 0) return;

    const safeDelta = Math.min(delta, 50);
    const targetMultiplier = isHoveredRef.current ? 0 : 1;

    // Smooth deceleration/acceleration curve for fluid hover pause
    const smoothing = 1 - Math.exp(-safeDelta * 0.0085);
    speedMultiplierRef.current +=
      (targetMultiplier - speedMultiplierRef.current) * smoothing;

    if (speedMultiplierRef.current < 0.001 && targetMultiplier === 0) {
      speedMultiplierRef.current = 0;
    }

    const basePixelsPerSecond = 44;
    offsetRef.current +=
      (basePixelsPerSecond * speedMultiplierRef.current * safeDelta) / 1000;

    if (offsetRef.current >= halfWidth) {
      offsetRef.current %= halfWidth;
    }

    track.style.transform = `translate3d(-${offsetRef.current.toFixed(3)}px, 0, 0)`;
  });

  const renderTrackItems = (keyPrefix: string) =>
    HALF_TRACK_ITEMS.map((keyword, idx) => (
      <span
        key={`${keyPrefix}-${keyword}-${idx}`}
        className="inline-flex items-center gap-5 sm:gap-7 pr-5 sm:pr-7 whitespace-nowrap"
      >
        <span className="font-mono text-[11px] sm:text-xs font-medium uppercase tracking-[0.22em] text-neutral-300 transition-colors duration-300 group-hover/marquee:text-neutral-100">
          {keyword}
        </span>
        <span
          aria-hidden="true"
          style={{ filter: tokens.editorialGlowFilter }}
          className={`text-sm leading-none transition-colors duration-500 ${tokens.accentText}`}
        >
          •
        </span>
      </span>
    ));

  if (prefersReducedMotion) {
    return (
      <section
        aria-label="Core Expertise Keywords"
        className="border-y border-white/10 bg-neutral-950/90 py-3.5"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-5 gap-y-2 px-4 sm:px-6">
          {MARQUEE_KEYWORDS.map((keyword, idx) => (
            <span
              key={keyword}
              className="inline-flex items-center gap-5 whitespace-nowrap"
            >
              <span className="font-mono text-[11px] sm:text-xs font-medium uppercase tracking-[0.22em] text-neutral-300">
                {keyword}
              </span>
              {idx < MARQUEE_KEYWORDS.length - 1 && (
                <span
                  aria-hidden="true"
                  style={{ filter: tokens.editorialGlowFilter }}
                  className={`text-sm leading-none ${tokens.accentText}`}
                >
                  •
                </span>
              )}
            </span>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label="Core Expertise Keywords"
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
      onFocusCapture={() => {
        isHoveredRef.current = true;
      }}
      onBlurCapture={() => {
        isHoveredRef.current = false;
      }}
      className="group/marquee relative overflow-hidden border-y border-white/10 bg-neutral-950/90 py-3.5 sm:py-4 backdrop-blur-md select-none"
    >
      {/* Subtle stage-lit center sheen */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 left-1/2 w-1/2 -translate-x-1/2 opacity-20 blur-2xl transition-colors duration-700 ${tokens.glowAmbient}`}
      />

      {/* Screen-reader friendly semantic list */}
      <p className="sr-only">{MARQUEE_KEYWORDS.join(" • ")}</p>

      {/* Edge fade mask + infinite kinetic track */}
      <div
        aria-hidden="true"
        className="[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
      >
        <div ref={trackRef} className="flex w-max will-change-transform">
          <div ref={firstHalfRef} className="flex shrink-0 items-center">
            {renderTrackItems("a")}
          </div>
          <div className="flex shrink-0 items-center">
            {renderTrackItems("b")}
          </div>
        </div>
      </div>
    </section>
  );
}
