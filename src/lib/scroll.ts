/**
 * Smoothly scrolls to a section element by id or hash, respecting reduced-motion settings.
 */
export function scrollToSection(hrefOrId: string): void {
  const id = hrefOrId.replace(/^#/, "");
  const target = document.getElementById(id);
  if (!target) return;

  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  target.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
}
