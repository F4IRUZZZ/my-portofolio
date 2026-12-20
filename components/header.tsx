"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import type { Site } from "@/content/schema";
import type { Locale } from "@/lib/i18n";
import { text } from "@/lib/i18n";
import { LangToggle } from "./lang-toggle";
import { ThemeToggle } from "./theme-toggle";

const KEYS = ["home", "projects", "skills", "journey", "about", "contact"] as const;
const HREFS = ["#beranda", "#karya", "#keahlian", "#perjalanan", "#tentang", "#kontak"];

/** Header menempel (PRD §7.7) — perilaku mengecil/sembunyi saat scroll di Fase 5. */
export function Header({ site, locale: requestedLocale }: { site: Site; locale?: Locale }) {
  const pathname = usePathname();
  const locale = requestedLocale ?? (pathname === "/en" || pathname.startsWith("/en/") ? "en" : "id");
  const t = text(locale);
  const [menuOpen, setMenuOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let previous = window.scrollY;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const current = window.scrollY;
        setCompact(current > 80);
        setHidden(current > 80 && current > previous + 4);
        if (current < previous - 4) setHidden(false);
        previous = current;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", onScroll); };
  }, []);

  useEffect(() => {
    const sections = HREFS.map((href) => document.getElementById(href.slice(1))).filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: "-20% 0px -60% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (menuOpen) menuButton.current?.focus();
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [menuOpen]);
  
  const labels = [t.home, t.projects, t.skills, t.journey, t.about, t.contact];
  const prefix = locale === "en" ? "/en" : "";
  const homeHref = prefix || "/";
  const isHome = locale === "en" ? pathname === "/en" : pathname === "/";
  const hrefs = HREFS.map((href) => (isHome ? href : `${prefix}/${href}`));

  return (
    <header className={`sticky top-0 z-40 border-b border-line bg-bg/95 transition-transform duration-[240ms] ease-in-out ${hidden ? "-translate-y-full" : "translate-y-0"}`}>
      <div className={`mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 transition-[height] duration-[240ms] ease-in-out md:px-6 ${compact ? "h-14" : "h-14 md:h-[72px]"}`}>
        <a
          href={homeHref}
          className="meta-label text-text transition-colors duration-[160ms] ease-out hover:text-signal"
        >
          {site.name}
        </a>

        <nav aria-label={locale === "en" ? "Page sections" : "Bagian halaman"} className="hidden items-center gap-7 lg:flex">
          {labels.map((label, i) => <a key={hrefs[i]} href={hrefs[i]} className={`meta-label transition-colors duration-[160ms] ease-out ${activeSection === HREFS[i].slice(1) ? "text-signal" : "text-muted hover:text-text"}`}>{label}</a>)}
        </nav>

        <div className="flex items-center gap-2">
          <LangToggle />
          <ThemeToggle />
          <button ref={menuButton} type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)} className="grid h-11 w-11 place-items-center rounded-full border border-line text-text lg:hidden">
            {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>
      {menuOpen && <nav aria-label={locale === "en" ? "Page sections" : "Bagian halaman"} className="mobile-menu border-t border-line px-4 py-8 lg:hidden">
        <div className="mx-auto max-w-[1200px]">
          {labels.map((label, i) => <a key={hrefs[i]} href={hrefs[i]} onClick={() => setMenuOpen(false)} style={{ "--menu-index": i } as CSSProperties} className="mobile-menu-link meta-label block min-h-12 py-4 text-2xl text-muted">{label}</a>)}
        </div>
      </nav>}
    </header>
  );
}
