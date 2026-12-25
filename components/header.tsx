"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useLenis } from "lenis/react";
import type { Site } from "@/content/schema";
import type { Locale } from "@/lib/i18n";
import { text } from "@/lib/i18n";
import { LangToggle } from "./lang-toggle";
import { ThemeToggle } from "./theme-toggle";
import { TransitionLink } from "./link-transition";

const IDS = ["beranda", "karya", "keahlian", "perjalanan", "penghargaan", "tentang", "kontak"] as const;
const HREFS = IDS.map((id) => `#${id}`);

/**
 * Header menempel.
 * - Mengecil setelah 80 px, sembunyi saat scroll turun kumulatif > 40 px.
 * - Menu mobile berupa overlay (tidak mendorong layout), mengunci scroll,
 *   menutup dengan Escape / klik di luar / melebar ke desktop, fokus terjebak di dalam header.

 */
export function Header({ site, locale: requestedLocale }: { site: Site; locale?: Locale }) {
  const pathname = usePathname();
  const lenis = useLenis();
  const locale: Locale =
    requestedLocale ?? (pathname === "/en" || pathname.startsWith("/en/") ? "en" : "id");
  const en = locale === "en";
  const t = text(locale);

  const [menuOpen, setMenuOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  /* 1) Perilaku scroll: kompak > 80 px, sembunyi berbasis akumulasi arah */
  useEffect(() => {
    let previous = window.scrollY;
    let acc = 0;
    let frame = 0;

    const update = () => {
      frame = 0;
      const current = window.scrollY;
      const delta = current - previous;
      previous = current;

      if (current <= 80) {
        acc = 0;
        setCompact(false);
        setHidden(false);
        return;
      }
      setCompact(true);

      if (delta === 0) return;
      acc = Math.sign(delta) === Math.sign(acc) ? acc + delta : delta;

      // Jangan sembunyikan header saat fokus keyboard berada di dalamnya.
      if (headerRef.current?.contains(document.activeElement)) {
        setHidden(false);
        return;
      }
      if (acc > 40) setHidden(true);
      else if (acc < -40) setHidden(false);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  /* 2) Section aktif untuk aria-current */
  useEffect(() => {
    let frame = 0;
    const updateActive = () => {
      frame = 0;
      const sections = IDS.map((id) => document.getElementById(id)).filter(
        (el): el is HTMLElement => el !== null,
      );
      if (sections.length === 0) {
        setActiveSection("");
        return;
      }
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
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(updateActive);
    };
    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  /* 3) Kunci scroll selama menu terbuka (Lenis + fallback CSS) */
  useEffect(() => {
    if (!menuOpen) return;
    lenis?.stop();
    document.documentElement.dataset.menuOpen = "true";
    return () => {
      lenis?.start();
      delete document.documentElement.dataset.menuOpen;
    };
  }, [menuOpen, lenis]);

  /* 4) Pindahkan fokus ke tautan pertama saat menu dibuka */
  useEffect(() => {
    if (!menuOpen) return;
    const first = headerRef.current?.querySelector<HTMLElement>("#menu-mobile a, #menu-mobile button");
    first?.focus({ preventScroll: true });
  }, [menuOpen]);

  /* 5) Tutup menu saat viewport melebar ke desktop */
  useEffect(() => {
    if (!menuOpen) return;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false);
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, [menuOpen]);

  /* 6) Escape, klik di luar header, dan focus trap di dalam menu */
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;
      const root = headerRef.current;
      if (!root) return;
      const items = Array.from(
        root.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
      ).filter((el) => el.offsetParent !== null);
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen]);

  const labels = [t.home, t.projects, t.skills, t.journey, t.awards, t.about, t.contact];
  const prefix = en ? "/en" : "";
  const homeHref = prefix || "/";
  const isHome = en ? pathname === "/en" : pathname === "/";
  const hrefs = HREFS.map((href) => (isHome ? href : `${prefix}/${href}`));

  const toggleMenu = () => {
    setHidden(false);
    setMenuOpen((v) => !v);
  };

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-40 border-b border-line bg-bg/70 backdrop-blur-xl transition-transform duration-[240ms] ease-in-out ${
        menuOpen || !hidden ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div
        className={`mx-auto flex max-w-[1200px] items-center justify-between gap-2 px-4 transition-[height] duration-[240ms] ease-in-out md:gap-4 md:px-6 ${
          compact ? "h-14" : "h-14 md:h-[72px]"
        }`}
      >
        <TransitionLink
          href={homeHref}
          className="meta-label min-w-0 truncate text-text transition-colors duration-[160ms] ease-out hover:text-signal"
        >
          {site.name}
        </TransitionLink>

        <nav
          aria-label={en ? "Page sections" : "Bagian halaman"}
          className="hidden items-center gap-3 lg:flex xl:gap-5"
        >
          {labels.map((label, i) => {
            const aktif = activeSection === IDS[i];
            return (
              <TransitionLink
                key={HREFS[i]}
                href={hrefs[i]}
                aria-current={aktif ? "location" : undefined}
                className={`nav-link meta-label ${aktif ? "is-active" : ""}`}
              >
                <span className="nav-link-mark" aria-hidden="true">→</span>
                <span className="nav-link-text">{label}</span>
              </TransitionLink>
            );
          })}
        </nav>

        <nav
          aria-label={en ? "Resources" : "Lainnya"}
          className="hidden items-center gap-3 lg:flex xl:gap-4"
        >
          <TransitionLink href={en ? "/en/notes" : "/catatan"} className="nav-link meta-label">
            {en ? "Notes" : "Catatan"}
          </TransitionLink>
          <TransitionLink href={en ? "/en/certificates" : "/sertifikat"} className="nav-link meta-label">
            {en ? "Certificates" : "Sertifikat"}
          </TransitionLink>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden sm:block">
            <LangToggle />
          </div>
          <ThemeToggle />
          <button
            ref={menuButtonRef}
            type="button"
            aria-label={en ? (menuOpen ? "Close menu" : "Open menu") : menuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            onClick={toggleMenu}
            className={`nav-menu-button grid h-11 w-11 place-items-center rounded-full border border-line text-text lg:hidden ${
              menuOpen ? "is-open" : ""
            }`}
          >
            {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="menu-mobile"
          aria-label={en ? "Page sections" : "Bagian halaman"}
          data-lenis-prevent
          className="mobile-menu absolute inset-x-0 top-full max-h-[calc(100svh_-_3.5rem)] overflow-y-auto border-t border-line bg-bg/95 px-4 pb-8 pt-3 shadow-[0_28px_48px_-28px_rgba(0,0,0,0.55)] backdrop-blur-xl lg:hidden"
        >
          <div className="mx-auto max-w-[1200px]">
            {labels.map((label, i) => {
              const aktif = activeSection === IDS[i];
              return (
                <TransitionLink
                  key={HREFS[i]}
                  href={hrefs[i]}
                  onClick={() => setMenuOpen(false)}
                  aria-current={aktif ? "location" : undefined}
                  style={{ "--menu-index": i } as CSSProperties}
                  className={`mobile-menu-link group flex min-h-14 items-center gap-3 border-b border-line/60 py-3 ${
                    aktif ? "is-active text-signal" : "text-text"
                  }`}
                >
                  <span className="meta-label w-6 shrink-0 text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <span className="min-w-0 flex-1 truncate font-sans text-lg font-medium">{label}</span>
                  <span
                    className="mobile-menu-mark shrink-0 font-mono text-muted transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </TransitionLink>
              );
            })}

            <p className="meta-label mt-6 text-muted">{en ? "Resources" : "Lainnya"}</p>
            <div className="mt-1">
              <TransitionLink
                href={en ? "/en/notes" : "/catatan"}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-12 items-center justify-between gap-3 text-base font-medium text-text"
              >
                {en ? "Notes" : "Catatan"}
                <span className="font-mono text-muted" aria-hidden="true">→</span>
              </TransitionLink>
              <TransitionLink
                href={en ? "/en/certificates" : "/sertifikat"}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-12 items-center justify-between gap-3 text-base font-medium text-text"
              >
                {en ? "Certificates" : "Sertifikat"}
                <span className="font-mono text-muted" aria-hidden="true">→</span>
              </TransitionLink>
            </div>

            <a
              href={site.cv}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-[2px] bg-signal px-6 font-sans text-base font-semibold text-on-signal"
            >
              {t.cv}
              <span className="font-mono" aria-hidden="true">→</span>
            </a>

            <div className="mt-4 border-t border-line pt-4 sm:hidden">
              <LangToggle />
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}