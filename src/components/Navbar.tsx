"use client";

import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, ChevronDown, Menu, Sparkles, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { profileData } from "@/data/projects";
import { scrollToSection } from "@/lib/scroll";
import { useStageTheme } from "./StageThemeProvider";
import { GlowButton } from "./ui/glow-button";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [stageMenuOpen, setStageMenuOpen] = useState(false);
  const stageMenuRef = useRef<HTMLDivElement>(null);

  const { lang, setLang, t } = useLanguage();
  const { themeId, setThemeId, preset, presets, tokens } = useStageTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!stageMenuOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        stageMenuRef.current &&
        !stageMenuRef.current.contains(event.target as Node)
      ) {
        setStageMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setStageMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [stageMenuOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
    setStageMenuOpen(false);
  };

  const handleHireClick = () => {
    handleLinkClick();
    scrollToSection("#contact");
  };

  return (
    <header className="fixed top-4 inset-x-0 z-40 px-4 sm:px-6 pointer-events-none">
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        aria-label={t.nav.ariaLabel}
        className="mx-auto max-w-6xl pointer-events-auto"
      >
        <div
          className={`flex items-center justify-between gap-3 rounded-2xl border px-3.5 py-2.5 sm:px-5 transition-all duration-300 backdrop-blur-md ${
            isScrolled
              ? "border-white/15 bg-neutral-900/85 shadow-[0_16px_40px_-12px_rgba(0,0,0,0.85)]"
              : "border-white/10 bg-neutral-900/65 shadow-[0_8px_30px_-10px_rgba(0,0,0,0.6)]"
          }`}
        >
          {/* Brand / Name */}
          <a
            href="#hero"
            onClick={handleLinkClick}
            className="group flex items-center gap-2.5 rounded-lg shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
          >
            <span
              className={`relative flex h-8 w-8 items-center justify-center rounded-xl border border-white/15 bg-gradient-to-br from-white/[0.08] via-neutral-900 to-white/[0.03] font-mono text-xs font-semibold text-neutral-100 transition-colors ${tokens.brandRing}`}
            >
              {profileData.monogram}
              <span
                className={`absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full ring-2 ring-neutral-950 transition-colors duration-300 ${tokens.swatchDot}`}
              />
            </span>
            <div className="flex flex-col">
              <span className="text-sm font-semibold tracking-tight text-neutral-100 whitespace-nowrap">
                {profileData.name}
              </span>
              <span className="hidden xl:block font-mono text-[10px] uppercase tracking-wider text-neutral-400 whitespace-nowrap">
                {profileData.shortTitle}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex items-center gap-0.5 xl:gap-1">
            {t.nav.items.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="whitespace-nowrap rounded-xl px-2.5 xl:px-3 py-2 text-[13px] xl:text-sm text-neutral-300 transition-colors hover:bg-white/[0.06] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right: Language Toggle + Stage Switcher + CTA + Mobile Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Compact ID | EN Language Toggle (Desktop & Tablet) */}
            <div
              role="group"
              aria-label={t.nav.languageAria}
              className="hidden sm:inline-flex items-center rounded-xl border border-white/10 bg-white/[0.04] p-0.5 font-mono text-[11px]"
            >
              {(["id", "en"] as const).map((code) => {
                const isActive = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    aria-pressed={isActive}
                    className={`rounded-lg px-2 py-1.5 uppercase tracking-wider transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                      isActive
                        ? "bg-white/15 font-semibold text-white shadow-sm"
                        : "text-neutral-400 hover:text-neutral-200"
                    }`}
                  >
                    {code.toUpperCase()}
                  </button>
                );
              })}
            </div>

            {/* Stage Mode Switcher (Desktop & Tablet) */}
            <div ref={stageMenuRef} className="relative hidden sm:block">
              <button
                type="button"
                onClick={() => setStageMenuOpen((prev) => !prev)}
                aria-expanded={stageMenuOpen}
                aria-haspopup="listbox"
                aria-label={`${t.nav.stageMode}: ${preset.name}`}
                className={`inline-flex items-center gap-2 rounded-xl border bg-white/[0.04] px-2.5 lg:px-3 py-2 text-xs font-medium text-neutral-200 transition-all hover:bg-white/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 ${
                  stageMenuOpen ? tokens.accentBorder : "border-white/10"
                }`}
              >
                <span className="relative flex h-2.5 w-2.5">
                  <span
                    className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${tokens.swatchPulse}`}
                  />
                  <span
                    className={`relative inline-flex h-2.5 w-2.5 rounded-full transition-colors duration-300 ${tokens.swatchDot}`}
                  />
                </span>
                <span className="hidden xl:inline whitespace-nowrap">
                  {t.nav.stageMode}
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-neutral-400 transition-transform duration-200 ${
                    stageMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {stageMenuOpen && (
                  <motion.div
                    role="listbox"
                    aria-label={t.nav.stagePickerAria}
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute right-0 mt-2.5 w-60 rounded-2xl border border-white/15 bg-neutral-900/95 p-2 backdrop-blur-xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.9)]"
                  >
                    <div className="flex items-center justify-between px-2.5 py-1.5">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                        <Sparkles className="h-3 w-3" />
                        {t.nav.stageLighting}
                      </span>
                      <span className="font-mono text-[10px] text-neutral-500">
                        {t.nav.dmxPreset}
                      </span>
                    </div>

                    <div className="mt-1 flex flex-col gap-1">
                      {presets.map((item) => {
                        const isSelected = themeId === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            role="option"
                            aria-selected={isSelected}
                            onClick={() => {
                              setThemeId(item.id);
                              setStageMenuOpen(false);
                            }}
                            className={`flex items-center justify-between gap-3 rounded-xl px-2.5 py-2 text-left transition-colors ${
                              isSelected
                                ? "bg-white/10 text-white"
                                : "text-neutral-300 hover:bg-white/[0.05] hover:text-white"
                            }`}
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <span
                                className={`h-3 w-3 shrink-0 rounded-full ring-2 ring-white/15 ${item.swatchClass}`}
                              />
                              <div className="min-w-0">
                                <p className="text-xs font-medium leading-tight truncate">
                                  {item.name}
                                </p>
                                <p className="font-mono text-[10px] text-neutral-400 truncate">
                                  {item.tagline}
                                </p>
                              </div>
                            </div>
                            {isSelected && (
                              <Check className="h-3.5 w-3.5 shrink-0 text-white" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Hire / Collaborate CTA */}
            <div className="hidden sm:inline-flex shrink-0">
              <GlowButton
                type="button"
                trigger="hover"
                colors={tokens.glowButtonColors}
                onClick={handleHireClick}
                className="text-xs px-4 py-2"
              >
                <span>{t.nav.hireCta}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </GlowButton>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? t.nav.closeMenuAria : t.nav.openMenuAria}
              className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-neutral-200 transition-colors hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2 rounded-2xl border border-white/10 bg-neutral-900/95 p-3.5 backdrop-blur-xl shadow-2xl lg:hidden"
            >
              <ul className="flex flex-col gap-1">
                {t.nav.items.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={handleLinkClick}
                      className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-neutral-200 transition-colors hover:bg-white/[0.07] hover:text-white"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-neutral-500" />
                    </a>
                  </li>
                ))}
              </ul>

              {/* Mobile Language Switcher ID | EN */}
              <div className="mt-3 border-t border-white/10 pt-3">
                <p className="px-1 font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                  {t.nav.languageLabel}
                </p>
                <div
                  role="group"
                  aria-label={t.nav.languageAria}
                  className="mt-2 grid grid-cols-2 gap-1.5 font-mono text-xs"
                >
                  {(
                    [
                      { code: "id", label: "ID · Indonesia" },
                      { code: "en", label: "EN · English" },
                    ] as const
                  ).map((item) => {
                    const isActive = lang === item.code;
                    return (
                      <button
                        key={item.code}
                        type="button"
                        onClick={() => setLang(item.code)}
                        aria-pressed={isActive}
                        className={`rounded-xl border px-3 py-2 text-center transition-colors ${
                          isActive
                            ? "border-white/25 bg-white/15 font-semibold text-white"
                            : "border-white/10 bg-white/[0.02] text-neutral-400 hover:text-neutral-200"
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Mobile Stage Lighting Presets */}
              <div className="mt-3 border-t border-white/10 pt-3">
                <p className="px-1 font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                  {t.nav.mobileStageLabel}
                </p>
                <div className="mt-2 grid grid-cols-3 gap-1.5">
                  {presets.map((item) => {
                    const isSelected = themeId === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setThemeId(item.id)}
                        className={`flex flex-col items-center gap-1.5 rounded-xl border p-2 text-center transition-colors ${
                          isSelected
                            ? "border-white/25 bg-white/10 text-white"
                            : "border-white/10 bg-white/[0.02] text-neutral-400 hover:text-neutral-200"
                        }`}
                      >
                        <span
                          className={`h-3 w-3 rounded-full ${item.swatchClass}`}
                        />
                        <span className="text-[11px] font-medium leading-tight">
                          {item.name.split(" ")[1] ?? item.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-3 border-t border-white/10 pt-3">
                <a
                  href="#contact"
                  onClick={handleLinkClick}
                  className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${tokens.navCta}`}
                >
                  <span>{t.nav.hireCta}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
}
