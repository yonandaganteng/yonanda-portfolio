"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useStageTheme } from "./StageThemeProvider";

export const EDITORIAL_EASE = [0.16, 1, 0.3, 1] as const;

interface MaskedTextRevealProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  delay?: number;
  duration?: number;
  trigger?: "mount" | "inView";
  as?: "span" | "div";
}

/**
 * Wraps text lines in an overflow-hidden clip mask and slides content up
 * from beneath the baseline using the editorial [0.16, 1, 0.3, 1] ease curve.
 */
export function MaskedTextReveal({
  children,
  className = "",
  innerClassName = "",
  delay = 0,
  duration = 0.8,
  trigger = "inView",
  as = "span",
}: MaskedTextRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const MotionWrapper = as === "div" ? motion.div : motion.span;
  const MotionInner = as === "div" ? motion.div : motion.span;

  const hiddenState = prefersReducedMotion
    ? { opacity: 0, y: 0 }
    : { opacity: 0.001, y: "110%" };

  const visibleState = {
    opacity: 1,
    y: "0%",
    transition: {
      duration: prefersReducedMotion ? 0.25 : duration,
      delay,
      ease: EDITORIAL_EASE,
    },
  };

  // Observe the non-transformed outer wrapper so the translated inner element
  // never stays clipped outside the IntersectionObserver viewport check.
  return (
    <MotionWrapper
      initial="hidden"
      {...(trigger === "mount"
        ? { animate: "visible" }
        : {
            whileInView: "visible",
            viewport: { once: true, amount: "some" },
          })}
      className={`block overflow-hidden py-[0.06em] -my-[0.06em] px-[0.04em] -mx-[0.04em] ${className}`}
    >
      <MotionInner
        variants={{
          hidden: hiddenState,
          visible: visibleState,
        }}
        className={`block will-change-transform ${innerClassName}`}
      >
        {children}
      </MotionInner>
    </MotionWrapper>
  );
}

interface EditorialAccentProps {
  children: ReactNode;
  className?: string;
}

/**
 * Renders Instrument Serif Italic keywords illuminated by the active StageThemeProvider preset.
 */
export function EditorialAccent({
  children,
  className = "",
}: EditorialAccentProps) {
  const { tokens } = useStageTheme();

  return (
    <span
      style={{ filter: tokens.editorialGlowFilter }}
      className={`inline-block font-serif italic font-normal tracking-normal bg-gradient-to-r bg-clip-text text-transparent pr-[0.1em] transition-all duration-700 ${tokens.editorialGradient} ${className}`}
    >
      {children}
    </span>
  );
}

interface EditorialTitleProps {
  text: string;
  accent?: string;
  trigger?: "mount" | "inView";
  delay?: number;
  className?: string;
  accentClassName?: string;
}

/**
 * Combines bold geometric Syne display type (tracking-tighter) with an
 * Instrument Serif Italic stage-lit keyword inside a MaskedTextReveal clip.
 */
export function EditorialTitle({
  text,
  accent,
  trigger = "inView",
  delay = 0.04,
  className = "",
  accentClassName = "",
}: EditorialTitleProps) {
  const renderSegmentedText = () => {
    if (!accent) return text;

    const matchIndex = text.indexOf(accent);
    if (matchIndex === -1) return text;

    const prefix = text.slice(0, matchIndex);
    const suffix = text.slice(matchIndex + accent.length);

    return (
      <>
        {prefix}
        <EditorialAccent className={`text-[1.14em] leading-[0.95] ${accentClassName}`}>
          {accent}
        </EditorialAccent>
        {suffix}
      </>
    );
  };

  return (
    <MaskedTextReveal trigger={trigger} delay={delay} className={className}>
      {renderSegmentedText()}
    </MaskedTextReveal>
  );
}
