"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail, MapPin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { profileData, type SocialLink } from "@/data/projects";
import { EditorialTitle } from "./MaskedTextReveal";
import { useStageTheme } from "./StageThemeProvider";
import { GlowButton } from "./ui/glow-button";

function SocialIcon({ id }: { id: SocialLink["id"] }) {
  switch (id) {
    case "github":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4.5 w-4.5"
        >
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
      );
    case "linkedin":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4.5 w-4.5"
        >
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    case "instagram":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4.5 w-4.5"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
  }
}

export function Footer() {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { lang, t } = useLanguage();
  const { tokens } = useStageTheme();

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(profileData.email);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = profileData.email;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }

      setCopied(true);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${profileData.email}`;
    }
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-white/10 bg-neutral-950 pt-20 pb-12 scroll-mt-24"
    >
      {/* Subtle Ambient Stage Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-72 overflow-hidden"
      >
        <div className="absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-fuchsia-500/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl border border-white/10 bg-neutral-900/50 p-7 sm:p-10 lg:p-12 backdrop-blur-md"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Copy & Email Actions */}
            <div className="lg:col-span-7">
              <div
                className={`inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] uppercase tracking-wider ${tokens.accentText}`}
              >
                <span>04 // {t.footer.eyebrow}</span>
              </div>

              <h2 className="mt-4 font-display text-2xl font-bold tracking-tighter text-neutral-100 sm:text-3xl lg:text-[2.35rem] leading-[1.12]">
                <EditorialTitle
                  key={`footer-title-${lang}`}
                  text={t.footer.title}
                  accent={t.footer.titleAccent}
                />
              </h2>
              <p className="mt-3.5 max-w-xl text-sm sm:text-base leading-relaxed text-neutral-400">
                {t.footer.subtitle}
              </p>

              <div className="mt-5 inline-flex items-center gap-2 text-xs text-neutral-400">
                <MapPin className="h-3.5 w-3.5 text-neutral-500" />
                <span>{t.footer.location}</span>
              </div>

              {/* Email Copy & Mailto Row */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={t.footer.copyEmailAria}
                  className={`group inline-flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    copied
                      ? "border-emerald-400/50 bg-emerald-500/15 text-emerald-200"
                      : "border-white/15 bg-neutral-950/75 text-neutral-100 hover:border-cyan-400/40 hover:bg-neutral-950"
                  }`}
                >
                  <span className="font-mono text-xs sm:text-sm">
                    {profileData.email}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.06] px-2.5 py-1 text-xs">
                    <AnimatePresence mode="wait" initial={false}>
                      {copied ? (
                        <motion.span
                          key="copied"
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          className="inline-flex items-center gap-1 text-emerald-300"
                        >
                          <Check className="h-3.5 w-3.5" />
                          <span>{t.footer.copiedBtn}</span>
                        </motion.span>
                      ) : (
                        <motion.span
                          key="copy"
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          className="inline-flex items-center gap-1 text-neutral-300 group-hover:text-white"
                        >
                          <Copy className="h-3.5 w-3.5" />
                          <span>{t.footer.copyEmailBtn}</span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </span>
                </button>

                <GlowButton
                  type="button"
                  trigger="always"
                  colors={tokens.glowButtonColors}
                  onClick={() => {
                    window.location.href = `mailto:${profileData.email}`;
                  }}
                  aria-label={`${t.footer.sendEmailBtn} (${profileData.email})`}
                  className="text-sm font-semibold"
                >
                  <Mail className="h-4 w-4" />
                  <span>{t.footer.sendEmailBtn}</span>
                </GlowButton>
              </div>
            </div>

            {/* Right Social Links */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/10 bg-neutral-950/60 p-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                  {t.footer.socialChannelsLabel}
                </p>
                <div className="mt-3.5 flex flex-col gap-2.5">
                  {profileData.socials.map((social) => (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-neutral-200 transition-all hover:border-white/20 hover:bg-white/[0.06] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-neutral-900 text-neutral-300 transition-colors group-hover:text-cyan-300">
                          <SocialIcon id={social.id} />
                        </span>
                        <div>
                          <p className="text-sm font-medium text-neutral-100">
                            {social.label}
                          </p>
                          <p className="font-mono text-xs text-neutral-400">
                            {social.handle}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-neutral-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-neutral-200" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Minimal Footer Bottom Strip */}
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/[0.08] pt-7 text-xs text-neutral-500 md:flex-row md:items-center">
          <p>
            © {profileData.copyrightYear}{" "}
            <span className="font-medium text-neutral-300">
              {profileData.name}
            </span>{" "}
            — {profileData.shortTitle}
          </p>
          <span className="font-mono text-[11px] tracking-wider text-neutral-400">
            ÿyoobae
          </span>
          <p className="font-mono text-[11px] text-neutral-500">
            {t.footer.builtWith}
          </p>
        </div>
      </div>
    </footer>
  );
}
