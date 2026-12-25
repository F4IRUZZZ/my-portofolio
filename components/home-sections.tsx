"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { ChevronDown, ExternalLink, ArrowUpRight } from "lucide-react";
import { useLenis } from "lenis/react";
import type { Site } from "@/content/schema";
import type { ProjectDoc } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { text } from "@/lib/i18n";

/** Pin horizontal hanya di desktop; tablet 640–1023 memakai grid 2 kolom. */
const PIN_QUERY = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

const SECTION = "scroll-section mx-auto max-w-[1200px] border-t border-line px-4 py-14 md:px-6 md:py-20 lg:py-24";

export function HomeSections({ site, proyek, locale = "id" }: { site: Site; proyek: ProjectDoc[]; locale?: Locale }) {
  const lenis = useLenis();
  const proyekUnggulan = proyek.filter((p) => p.frontmatter.featured);
  const totalKarya = proyekUnggulan.length;
  const [terbuka, setTerbuka] = useState<number | null>(null);
  const [karyaAktif, setKaryaAktif] = useState(0);
  const karyaSectionRef = useRef<HTMLElement>(null);
  const karyaTrackRef = useRef<HTMLDivElement>(null);
  const karyaAktifRef = useRef(0);

  // Saat kartu karya menerima fokus (keyboard/klik kartu non-aktif), geser scroll
  // vertikal agar kartu itu menjadi kartu aktif di showcase horizontal.
  const fokusKarya = (indeks: number) => {
    const section = karyaSectionRef.current;
    if (!section || totalKarya < 2) return;
    if (!window.matchMedia(PIN_QUERY).matches) return;
    const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
    const top = section.getBoundingClientRect().top + window.scrollY + (indeks / (totalKarya - 1)) * scrollable;
    if (lenis) lenis.scrollTo(top, { duration: 0.8 });
    else window.scrollTo({ top, behavior: "smooth" });
    // Browser ikut menggeser scrollLeft viewport saat fokus masuk; kembalikan ke 0
    // karena posisi horizontal hanya diatur transform track.
    const viewportEl = karyaTrackRef.current?.parentElement;
    if (viewportEl) viewportEl.scrollLeft = 0;
    requestAnimationFrame(() => { if (viewportEl) viewportEl.scrollLeft = 0; });
  };

  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>("[data-reveal], [data-stagger], .section-rule");
    const sections = document.querySelectorAll<HTMLElement>("[data-scroll-section]");
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      entry.target.classList.toggle("is-visible", entry.isIntersecting);
    }), { threshold: 0.12 });
    items.forEach((item) => observer.observe(item));

    let frame = 0;
    let travelTerakhir = -1;
    const updateProgress = () => {
      frame = 0;
      const viewport = window.innerHeight;
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const progress = Math.max(0, Math.min(1, (viewport - rect.top) / (viewport + rect.height)));
        section.style.setProperty("--scroll-progress", progress.toFixed(3));
      });

      // Showcase Karya: scroll vertikal native menggerakkan track horizontal (sticky pin).
      const sectionKarya = karyaSectionRef.current;
      const trackKarya = karyaTrackRef.current;
      if (sectionKarya && trackKarya) {
        const pinAktif = window.matchMedia(PIN_QUERY).matches;
        const viewportTrack = trackKarya.parentElement?.clientWidth ?? viewport;
        const travel = Math.max(0, trackKarya.scrollWidth - viewportTrack);
        if (pinAktif && travel > 0) {
          const viewportEl = trackKarya.parentElement;
          if (viewportEl && viewportEl.scrollLeft !== 0) viewportEl.scrollLeft = 0;
          if (Math.abs(travel - travelTerakhir) > 1) {
            travelTerakhir = travel;
            sectionKarya.style.setProperty("--karya-height", `${Math.round(viewport + travel)}px`);
          }
          const scrollable = Math.max(1, sectionKarya.offsetHeight - viewport);
          const rect = sectionKarya.getBoundingClientRect();
          const progress = Math.max(0, Math.min(1, -rect.top / scrollable));
          sectionKarya.style.setProperty("--karya-progress", progress.toFixed(4));
          sectionKarya.style.setProperty("--karya-x", `${(-progress * travel).toFixed(1)}px`);
          const indeks = totalKarya > 1 ? Math.round(progress * (totalKarya - 1)) : 0;
          if (indeks !== karyaAktifRef.current) {
            karyaAktifRef.current = indeks;
            setKaryaAktif(indeks);
          }
        } else {
          sectionKarya.style.removeProperty("--karya-height");
          sectionKarya.style.setProperty("--karya-progress", "0");
          sectionKarya.style.setProperty("--karya-x", "0px");
          travelTerakhir = -1;
        }
      }
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(updateProgress); };
    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const t = text(locale);
  const statusLabel = { released: t.statusReleased, client: t.statusClient, prototype: t.statusPrototype, wip: t.statusWip } as const;

  return (
    <>
      {/* 02 — Manifesto */}
      <section data-reveal data-scroll-section className={SECTION}>
        <SectionHead nomor="02" judul={t.manifesto} />
        <blockquote className="max-w-[22ch] text-balance font-serif text-[clamp(1.75rem,4.4vw,3.25rem)] italic leading-[1.12] text-text">
          {site.manifesto[locale]}
        </blockquote>
        <p className="meta-label mt-4 text-muted">— {site.name}, 2026</p>
        <div data-stagger className="mt-10 grid gap-6 md:mt-12 md:grid-cols-3 md:gap-8">
          {site.pillars.map((p, i) => (
            <article key={p.title[locale]} style={{ "--stagger-index": i } as CSSProperties} className="min-w-0 border-t border-line pt-4">
              <span className="meta-label text-signal">0{i + 1}</span>
              <h3 className="mt-4 text-balance font-serif text-2xl text-text md:text-3xl">{p.title[locale]}</h3>
              <p className="mt-2.5 text-muted">{p.desc[locale]}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 03 — Karya: grid 1 kolom (<640), grid 2 kolom (640–1023), pin horizontal (>=1024) */}
      <section
        ref={karyaSectionRef}
        data-reveal
        data-scroll-section
        className="karya-section scroll-section border-t border-line"
        id="karya"
        aria-label={t.projects}
      >
        <div className="karya-sticky">
          <div className="karya-shell mx-auto w-full max-w-[1200px] px-4 md:px-6">
            <div className="karya-head">
              <SectionHead
                nomor="03"
                judul={t.projects}
                catatan={locale === "en" ? `${totalKarya} featured projects` : `${totalKarya} proyek unggulan`}
              />
            </div>

            <div className="karya-viewport">
              <div ref={karyaTrackRef} className="karya-track">
                {proyekUnggulan.map((p, i) => (
                  <a
                    href={locale === "en" ? `/en/work/${p.frontmatter.slug}` : `/karya/${p.frontmatter.slug}`}
                    key={p.frontmatter.slug}
                    onFocus={() => fokusKarya(i)}
                    aria-label={`${t.viewProject}: ${p.frontmatter.title}`}
                    className={`karya-card group ${i === karyaAktif ? "is-active" : ""}`}
                  >
                    <div className="karya-card-inner">
                      <div className="karya-media relative">
                        <img
                          src={p.frontmatter.cover}
                          alt=""
                          width={1600}
                          height={1000}
                          loading={i === 0 ? "eager" : "lazy"}
                          decoding="async"
                          className="h-full w-full object-cover"
                        />
                        <span className="meta-label absolute left-3 top-3 rounded-full bg-bg/80 px-2.5 py-1 text-text/90 backdrop-blur-sm">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>

                      <div className="karya-copy min-w-0">
                        <div className="meta-label flex items-center justify-between gap-3 text-muted">
                          <span className="min-w-0 truncate">{p.frontmatter.type}</span>
                          <span className="shrink-0">{String(p.frontmatter.year)}</span>
                        </div>

                        <h3 className="text-balance break-words font-serif text-2xl leading-[1.15] text-text lg:text-[1.9rem] lg:leading-[1.1]">
                          {p.frontmatter.title}
                        </h3>

                        <p className="line-clamp-2 text-sm leading-relaxed text-muted lg:line-clamp-3">
                          {p.frontmatter.summary[locale]}
                        </p>

                        <div className="flex flex-wrap gap-1.5">
                          {p.frontmatter.stack.slice(0, 3).map((s) => (
                            <span key={s} className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                              {s}
                            </span>
                          ))}
                        </div>

                        <p className="meta-label flex items-center gap-2 text-muted">
                          <span
                            className={`h-1.5 w-1.5 shrink-0 rounded-full ${p.frontmatter.status === "released" ? "bg-signal" : "bg-muted/50"}`}
                            aria-hidden="true"
                          />
                          {statusLabel[p.frontmatter.status]}
                        </p>

                        <span className="karya-cta">
                          {t.viewProject}
                          <ArrowUpRight size={15} aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="karya-foot" aria-hidden="true">
              <span className="karya-counter meta-label text-muted">
                <span className="text-signal">{String(karyaAktif + 1).padStart(2, "0")}</span> / {String(totalKarya).padStart(2, "0")}
              </span>
              <span className="karya-progress"><span className="karya-progress-fill" /></span>
              <span className="karya-hint meta-label text-muted">{locale === "en" ? "Keep scrolling" : "Lanjutkan scroll"}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 04 — Keahlian */}
      <section data-reveal data-scroll-section className={SECTION} id="keahlian">
        <SectionHead nomor="04" judul={t.skills} catatan={locale === "en" ? "4 domains · 15 items" : "4 domain · 15 item"} />
        <div className="border-t border-line">
          {site.skills.map((d, i) => {
            const buka = terbuka === i;
            return (
              <div key={d.name} className="border-b border-line">
                <button
                  type="button"
                  aria-expanded={buka}
                  aria-controls={`domain-${i}`}
                  onClick={() => setTerbuka(buka ? null : i)}
                  className="flex min-h-16 w-full items-center gap-3 py-3 text-left md:min-h-[72px] md:gap-4"
                >
                  <span className="meta-label w-6 shrink-0 text-signal">0{i + 1}</span>
                  <span className="min-w-0 flex-1 truncate text-base font-medium text-text md:text-lg">{d.name}</span>
                  <span className="meta-label shrink-0 text-muted">{String(d.items.length).padStart(2, "0")}</span>
                  <ChevronDown size={20} className={`shrink-0 text-muted transition-transform duration-[240ms] ${buka ? "rotate-180" : ""}`} aria-hidden="true" />
                </button>
                <div id={`domain-${i}`} role="region" className="accordion-panel" data-open={buka}>
                  <div>
                    <div className="pb-5 pl-9 md:pb-6 md:pl-10">
                      <p className="mb-3 text-sm text-muted">{d.context}</p>
                      <div className="flex flex-wrap gap-2">
                        {d.items.map((x) => (
                          <span key={x} className="rounded-full border border-line px-3 py-1.5 text-sm text-muted">{x}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 05 — Perjalanan */}
      <section data-reveal data-scroll-section className={SECTION} id="perjalanan">
        <SectionHead nomor="05" judul={t.journey} />
        <div className="timeline-line border-l border-line pl-6 md:ml-6 md:pl-10">
          {site.journey.map((item, idx) => (
            <article
              key={`${item.year}-${item.title}`}
              style={{ "--journey-index": idx } as CSSProperties}
              className="journey-item group relative border-b border-line py-5 first:pt-0 last:border-0"
            >
              <span className="journey-dot absolute left-[-1.5rem] top-[1.625rem] h-2 w-2 -translate-x-1/2 rounded-full bg-signal md:left-[-2.5rem]" aria-hidden="true" />
              <p className="font-serif text-xl leading-none text-signal">{item.year}</p>
              <h3 className="mt-1.5 break-words text-xl text-text transition-colors duration-200 group-hover:text-signal">{item.title}</h3>
              <p className="mt-1 text-muted">{item.organization}</p>
              <p className="mt-1.5 max-w-[62ch] text-sm text-muted">{item.description}</p>
              {item.title.includes("LKS") && (
                <a href="#penghargaan" className="motion-underline mt-2.5 inline-flex items-center gap-1.5 text-sm font-semibold text-text transition-colors duration-200 hover:text-signal">
                  {t.viewCertificate} <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* 06 — Penghargaan */}
      <section data-reveal data-scroll-section className={SECTION} id="penghargaan">
        <SectionHead nomor="06" judul={t.awards} catatan={locale === "en" ? `${site.awards.length} awards · 2026` : `${site.awards.length} penghargaan · 2026`} />
        <div className="grid gap-10 lg:gap-14">
          {site.awards.map((a) => (
            <article key={a.number} className="award-item grid items-center gap-6 border-t border-line pt-8 first:border-t-0 first:pt-0 md:grid-cols-12 md:gap-10">
              <a
                href={a.image}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t.viewCertificate}: ${a.rank} — ${a.field} (${a.year})`}
                className="award-media glass-surface group relative block aspect-[16/10] overflow-hidden rounded-2xl md:col-span-7"
              >
                <img src={a.image} alt={a.alt[locale]} width={a.width} height={a.height} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                <span className="meta-label absolute left-4 top-4 bg-bg/85 px-2.5 py-1.5 text-signal">{a.rank}</span>
              </a>
              <div className="min-w-0 md:col-span-5">
                <p className="meta-label text-signal">{a.rank} · {a.year}</p>
                <h3 className="mt-2.5 break-words font-serif text-2xl text-text md:text-3xl">{a.field}</h3>
                <p className="mt-1.5 break-words text-lg text-text">{a.competition[locale]}</p>
                <p className="mt-3 text-muted">{a.description[locale]}</p>
                <dl className="mt-5 divide-y divide-line border-y border-line text-sm">
                  <div className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="meta-label shrink-0 text-muted">{t.awardOrganizer}</dt>
                    <dd className="min-w-0 break-words text-right text-text">{a.organizer}</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="meta-label shrink-0 text-muted">{t.awardDate}</dt>
                    <dd className="text-right text-text">{a.date[locale]}</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="meta-label shrink-0 text-muted">{t.awardNumber}</dt>
                    <dd className="min-w-0 break-words text-right font-mono text-[13px] text-text">{a.number}</dd>
                  </div>
                </dl>
                <a
                  href={a.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline mt-5"
                >
                  {t.viewCertificate} <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 07 — Tentang */}
      <section data-reveal data-scroll-section className={SECTION} id="tentang">
        <SectionHead nomor="07" judul={t.about} />
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
          <div data-stagger className="min-w-0 space-y-4 text-base text-muted md:text-lg">
            {site.about.paragraphs.map((p, i) => (
              <p key={p} style={{ "--stagger-index": i } as CSSProperties}>{p}</p>
            ))}
            <p className="flex flex-wrap items-center gap-x-2.5 gap-y-2 pt-1 text-base text-text">
              <span className="hero-status-dot h-2 w-2 rounded-full bg-signal" aria-hidden="true" />
              {site.status[locale]}
              <a href="#kontak" className="motion-underline inline-flex items-center gap-1 font-semibold text-text transition-colors duration-200 hover:text-signal">
                {t.contact} <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </p>
          </div>
          <dl className="min-w-0 divide-y divide-line border-y border-line">
            {site.about.facts.map((f) => (
              <div key={f.label} className="flex justify-between gap-4 py-3.5">
                <dt className="meta-label shrink-0 text-muted">{f.label}</dt>
                <dd className="min-w-0 break-words text-right text-text">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 08 — Kontak */}
      <section data-reveal data-scroll-section className={SECTION} id="kontak">
        <SectionHead nomor="08" judul={t.contact} />
        <p className="max-w-[52ch] text-muted">{t.contactLead}</p>
        <a
          href={`mailto:${site.email}`}
          className="motion-underline mt-6 block max-w-full break-words font-serif text-[clamp(1.5rem,4.6vw,3.25rem)] leading-[1.05] text-text"
        >
          {site.email}
        </a>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          {site.socials.map((s) => (
            <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" className="link-chip">
              <span>{s.label}</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          ))}
          <a href={site.cv} target="_blank" rel="noopener noreferrer" className="btn-outline">
            {t.downloadCV} <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </section>

      <footer className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-6 text-sm text-muted md:px-6">
        <span>{site.name} · 2026</span>
        <span>{t.builtWith}</span>
        <a href="#beranda" className="inline-flex min-h-11 items-center rounded-full border border-line px-4 text-text transition-colors duration-200 hover:border-signal hover:text-signal">
          {t.top}
        </a>
      </footer>
    </>
  );
}

function SectionHead({ nomor, judul, catatan }: { nomor: string; judul: string; catatan?: string }) {
  return (
    <div className="section-heading mb-8 flex flex-wrap items-baseline gap-x-4 gap-y-1.5 md:mb-10">
      <span className="section-number meta-label shrink-0 text-signal">{nomor}</span>
      <h2 className="section-title min-w-0 text-balance font-serif text-[clamp(2rem,4.5vw,3.5rem)] font-normal leading-[0.95] text-text">
        {judul}
      </h2>
      {catatan && <span className="section-heading-note meta-label ml-auto text-muted">{catatan}</span>}
    </div>
  );
}
