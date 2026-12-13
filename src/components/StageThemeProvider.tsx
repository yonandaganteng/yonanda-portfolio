"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useLanguage } from "@/context/LanguageContext";
import {
  getStageThemePresets,
  type StageThemeId,
  type StageThemePreset,
} from "@/data/projects";

export interface StageThemeTokens {
  glowPrimary: string;
  glowSecondary: string;
  glowAmbient: string;
  headlineGradient: string;
  editorialGradient: string;
  editorialGlowFilter: string;
  eyebrowBadge: string;
  primaryButton: string;
  secondaryButton: string;
  secondaryIcon: string;
  navCta: string;
  brandRing: string;
  swatchDot: string;
  swatchPulse: string;
  accentBorder: string;
  accentText: string;
  groupHoverAccentText: string;
  groupHoverAccentBorder: string;
  spotlightRgba: string;
  borderSpotlightRgba: string;
  borderSweepClass: string;
  marqueeDotClass: string;
  glowButtonColors: [string, string];
  variableHeadlineBottomClass: string;
}

const STAGE_THEME_TOKENS: Record<StageThemeId, StageThemeTokens> = {
  "cyber-cyan": {
    glowPrimary: "bg-cyan-500/20",
    glowSecondary: "bg-indigo-500/18",
    glowAmbient: "bg-sky-500/12",
    headlineGradient: "from-cyan-300 via-white to-sky-300",
    editorialGradient: "from-cyan-200 via-cyan-300 to-sky-400",
    editorialGlowFilter:
      "drop-shadow(0 0 18px rgba(34, 211, 238, 0.45)) drop-shadow(0 0 42px rgba(56, 189, 248, 0.22))",
    eyebrowBadge: "border-cyan-500/25 bg-cyan-500/10 text-cyan-300",
    primaryButton:
      "bg-cyan-300 text-neutral-950 hover:bg-cyan-200 hover:shadow-[0_0_32px_rgba(34,211,238,0.42)] focus-visible:ring-cyan-400",
    secondaryButton:
      "hover:border-cyan-400/45 hover:bg-cyan-500/10 focus-visible:ring-cyan-400",
    secondaryIcon: "text-cyan-300",
    navCta:
      "bg-cyan-300 text-neutral-950 hover:bg-cyan-200 hover:shadow-[0_0_24px_rgba(34,211,238,0.35)] focus-visible:ring-cyan-400",
    brandRing: "group-hover:border-cyan-400/50",
    swatchDot: "bg-cyan-400",
    swatchPulse: "bg-cyan-400/40",
    accentBorder: "border-cyan-400/35",
    accentText: "text-cyan-300",
    groupHoverAccentText: "group-hover:text-cyan-300",
    groupHoverAccentBorder: "group-hover:border-cyan-400/50",
    spotlightRgba: "rgba(34, 211, 238, 0.14)",
    borderSpotlightRgba: "rgba(34, 211, 238, 0.65)",
    borderSweepClass: "from-transparent via-cyan-300 to-cyan-500/70",
    marqueeDotClass: "bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.85)]",
    glowButtonColors: ["#06b6d4", "#3b2cff"],
    variableHeadlineBottomClass:
      "text-cyan-400 drop-shadow-[0_0_24px_rgba(34,211,238,0.35)]",
  },
  "resolume-magenta": {
    glowPrimary: "bg-fuchsia-500/22",
    glowSecondary: "bg-purple-600/20",
    glowAmbient: "bg-pink-500/14",
    headlineGradient: "from-fuchsia-300 via-white to-pink-400",
    editorialGradient: "from-fuchsia-200 via-fuchsia-300 to-pink-400",
    editorialGlowFilter:
      "drop-shadow(0 0 18px rgba(232, 121, 249, 0.5)) drop-shadow(0 0 42px rgba(244, 114, 182, 0.24))",
    eyebrowBadge: "border-fuchsia-500/25 bg-fuchsia-500/10 text-fuchsia-300",
    primaryButton:
      "bg-fuchsia-300 text-neutral-950 hover:bg-fuchsia-200 hover:shadow-[0_0_34px_rgba(232,121,249,0.45)] focus-visible:ring-fuchsia-400",
    secondaryButton:
      "hover:border-fuchsia-400/45 hover:bg-fuchsia-500/10 focus-visible:ring-fuchsia-400",
    secondaryIcon: "text-fuchsia-300",
    navCta:
      "bg-fuchsia-300 text-neutral-950 hover:bg-fuchsia-200 hover:shadow-[0_0_26px_rgba(232,121,249,0.38)] focus-visible:ring-fuchsia-400",
    brandRing: "group-hover:border-fuchsia-400/50",
    swatchDot: "bg-fuchsia-400",
    swatchPulse: "bg-fuchsia-400/40",
    accentBorder: "border-fuchsia-400/35",
    accentText: "text-fuchsia-300",
    groupHoverAccentText: "group-hover:text-fuchsia-300",
    groupHoverAccentBorder: "group-hover:border-fuchsia-400/50",
    spotlightRgba: "rgba(232, 121, 249, 0.15)",
    borderSpotlightRgba: "rgba(232, 121, 249, 0.65)",
    borderSweepClass: "from-transparent via-fuchsia-300 to-pink-500/70",
    marqueeDotClass: "bg-fuchsia-400 shadow-[0_0_10px_rgba(232,121,249,0.85)]",
    glowButtonColors: ["#ec4899", "#8b5cf6"],
    variableHeadlineBottomClass:
      "text-fuchsia-400 drop-shadow-[0_0_24px_rgba(232,121,249,0.38)]",
  },
  "matrix-emerald": {
    glowPrimary: "bg-emerald-500/20",
    glowSecondary: "bg-teal-500/18",
    glowAmbient: "bg-cyan-500/10",
    headlineGradient: "from-emerald-300 via-white to-teal-300",
    editorialGradient: "from-emerald-200 via-emerald-300 to-teal-300",
    editorialGlowFilter:
      "drop-shadow(0 0 18px rgba(52, 211, 153, 0.45)) drop-shadow(0 0 42px rgba(45, 212, 191, 0.22))",
    eyebrowBadge: "border-emerald-500/25 bg-emerald-500/10 text-emerald-300",
    primaryButton:
      "bg-emerald-300 text-neutral-950 hover:bg-emerald-200 hover:shadow-[0_0_32px_rgba(52,211,153,0.42)] focus-visible:ring-emerald-400",
    secondaryButton:
      "hover:border-emerald-400/45 hover:bg-emerald-500/10 focus-visible:ring-emerald-400",
    secondaryIcon: "text-emerald-300",
    navCta:
      "bg-emerald-300 text-neutral-950 hover:bg-emerald-200 hover:shadow-[0_0_24px_rgba(52,211,153,0.35)] focus-visible:ring-emerald-400",
    brandRing: "group-hover:border-emerald-400/50",
    swatchDot: "bg-emerald-400",
    swatchPulse: "bg-emerald-400/40",
    accentBorder: "border-emerald-400/35",
    accentText: "text-emerald-300",
    groupHoverAccentText: "group-hover:text-emerald-300",
    groupHoverAccentBorder: "group-hover:border-emerald-400/50",
    spotlightRgba: "rgba(52, 211, 153, 0.14)",
    borderSpotlightRgba: "rgba(52, 211, 153, 0.65)",
    borderSweepClass: "from-transparent via-emerald-300 to-teal-400/70",
    marqueeDotClass: "bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.85)]",
    glowButtonColors: ["#10b981", "#06b6d4"],
    variableHeadlineBottomClass:
      "text-emerald-400 drop-shadow-[0_0_24px_rgba(52,211,153,0.35)]",
  },
};

interface StageThemeContextValue {
  themeId: StageThemeId;
  setThemeId: (id: StageThemeId) => void;
  preset: StageThemePreset;
  presets: StageThemePreset[];
  tokens: StageThemeTokens;
}

const StageThemeContext = createContext<StageThemeContextValue | null>(null);

export function StageThemeProvider({ children }: { children: ReactNode }) {
  const [themeId, setThemeId] = useState<StageThemeId>("cyber-cyan");
  const { lang } = useLanguage();

  const value = useMemo<StageThemeContextValue>(() => {
    const presets = getStageThemePresets(lang);
    const preset = presets.find((p) => p.id === themeId) ?? presets[0];
    return {
      themeId,
      setThemeId,
      preset,
      presets,
      tokens: STAGE_THEME_TOKENS[themeId],
    };
  }, [themeId, lang]);

  return (
    <StageThemeContext.Provider value={value}>
      {children}
    </StageThemeContext.Provider>
  );
}

export function useStageTheme(): StageThemeContextValue {
  const ctx = useContext(StageThemeContext);
  if (!ctx) {
    throw new Error("useStageTheme must be used within StageThemeProvider");
  }
  return ctx;
}
