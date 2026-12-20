"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import type { Site } from "@/content/schema";
import type { Locale } from "@/lib/i18n";
import { text } from "@/lib/i18n";
import { LangToggle } from "./lang-toggle";
import { ThemeToggle } from "./theme-toggle";

const KEYS = ["home", "projects", "skills", "journey", "awards", "about", "contact"] as const;
const HREFS = ["#beranda", "#karya", "#keahlian", "#perjalanan", "#penghargaan", "#tentang", "#kontak"];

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
    let frame = 0;
    const updateActive = () => {
      frame = 0;
      const sections = HREFS.map((href) => document.getElementById(href.slice(1))).filter((s): s is HTMLElement => s !== null);
      if (sections.length === 0) return;
      const line = window.innerHeight * 0.35;
      const doc = document.documentElement;
      const atBottom = window.innerHeight + window.scrollY >= doc.scrollHeight - 4;
      let current = sections[0].id;
      if (atBottom) {
        current = sections[sections.length - 1].id;
      } else {
        for (const section of sections) {
          if (section.getBoundingClientRect().top <= line) current = section.id;
        }
      }
      setActiveSection((prev) => (prev === current ? prev : current));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(updateActive); };
    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  useEffect(() => {
    if (menuOpen) menuButton.current?.focus();
  }, [menuOpen]);

  // Tutup menu mobile saat viewport melebar ke desktop agar state tidak menggantung.
  useEffect(() => {
    if (!menuOpen) return;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = (event: MediaQueryListEvent) => { if (event.matches) setMenuOpen(false); };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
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
  
  const labels = [t.home, t.projects, t.skills, t.journey, t.awards, t.about, t.contact];
  const prefix = locale === "en" ? "/en" : "";
  const homeHref = prefix || "/";
  const isHome = locale === "en" ? pathname === "/en" : pathname === "/";
  const hrefs = HREFS.map((href) => (isHome ? href : `${prefix}/${href}`));

  return (
    <header className={`sticky top-0 z-40 border-b border-line bg-bg/70 backdrop-blur-xl transition-transform duration-[240ms] ease-in-out ${hidden ? "-translate-y-full" : "translate-y-0"}`}>
      <div className={`mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 transition-[height] duration-[240ms] ease-in-out md:px-6 ${compact ? "h-14" : "h-14 md:h-[72px]"}`}>
        <a
          href={homeHref}
          className="meta-label text-text transition-colors duration-[160ms] ease-out hover:text-signal"
        >
          {site.name}
        </a>

        <nav aria-label={locale === "en" ? "Page sections" : "Bagian halaman"} className="hidden items-center gap-4 lg:flex xl:gap-5">
          {labels.map((label, i) => {
            const aktif = activeSection === HREFS[i].slice(1);
            return (
              <a
                key={hrefs[i]}
                href={hrefs[i]}
                aria-current={aktif ? "true" : undefined}
                className={`nav-link meta-label ${aktif ? "is-active" : ""}`}
              >
                <span className="nav-link-mark" aria-hidden="true">→</span>
                <span className="nav-link-text">{label}</span>
              </a>
            );
          })}
        </nav>

        <nav aria-label={locale === "en" ? "Resources" : "Lainnya"} className="hidden items-center gap-4 lg:flex">
          <Link href={locale === "en" ? "/en/notes" : "/catatan"} className="nav-link meta-label">{locale === "en" ? "Notes" : "Catatan"}</Link>
          <Link href={locale === "en" ? "/en/certificates" : "/sertifikat"} className="nav-link meta-label">{locale === "en" ? "Certificates" : "Sertifikat"}</Link>
        </nav>
        <div className="flex items-center gap-2">
          <LangToggle />
          <ThemeToggle />
          <button ref={menuButton} type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="menu-mobile" onClick={() => setMenuOpen(!menuOpen)} className={`nav-menu-button grid h-11 w-11 place-items-center rounded-full border border-line text-text lg:hidden ${menuOpen ? "is-open" : ""}`}>
            {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>
      {menuOpen && <nav id="menu-mobile" aria-label={locale === "en" ? "Page sections" : "Bagian halaman"} className="mobile-menu border-t border-line px-4 py-8 lg:hidden">
        <div className="mx-auto max-w-[1200px]">
          {labels.map((label, i) => {
            const aktif = activeSection === HREFS[i].slice(1);
            return (
              <a
                key={hrefs[i]}
                href={hrefs[i]}
                onClick={() => setMenuOpen(false)}
                aria-current={aktif ? "true" : undefined}
                style={{ "--menu-index": i } as CSSProperties}
                className={`mobile-menu-link meta-label flex min-h-12 items-center gap-3 py-4 text-2xl ${aktif ? "is-active text-signal" : "text-muted"}`}
              >
                <span className="mobile-menu-mark" aria-hidden="true">→</span>
                {label}
              </a>
            );
          })}
        </div>
      </nav>}
    </header>
  );
}
