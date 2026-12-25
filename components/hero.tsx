import type { ReactNode } from "react";
import type { Site } from "@/content/schema";
import type { Locale } from "@/lib/i18n";
import { Award } from "lucide-react";
import { text } from "@/lib/i18n";

/**
 * Hero sesuai PRD §7.1: satu-satunya <h1> (nama), peran tepat di bawahnya,
 * pil status dengan titik --signal, dua tombol, dan panel metadata 5 baris.
 *
 * Server component: teks utama (nama = LCP) tampil sejak paint pertama tanpa
 * menunggu hidrasi. Animasi masuk hanya pada panel sekunder lewat
 * .animate-hero-panel (globals.css), yang otomatis dimatikan oleh
 * prefers-reduced-motion.
 */
export function Hero({ site, locale = "id" }: { site: Site; locale?: Locale }) {
  const t = text(locale);

  const baris: { label: string; nilai: ReactNode }[] = [
    { label: t.location, nilai: site.location },
    { label: t.institution, nilai: site.institution },
    { label: t.focus, nilai: site.focus[locale] },
    { label: t.learning, nilai: site.learning[locale] },
    {
      label: "Email",
      nilai: (
        <a
          href={`mailto:${site.email}`}
          className="break-words underline decoration-line underline-offset-[3px] transition-colors duration-[160ms] ease-out hover:text-signal hover:decoration-signal"
        >
          {site.email}
        </a>
      ),
    },
  ];

  return (
    <section id="beranda" className="relative overflow-hidden">
      <div className="hero-noise pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-[1200px] gap-10 px-4 pb-16 pt-10 md:gap-12 md:px-6 md:py-20 lg:min-h-[calc(100svh_-_4.5rem)] lg:grid-cols-12 lg:items-center lg:gap-x-12 lg:gap-y-0 lg:py-16">
        {/* Kolom teks utama — tanpa opasitas 0, tanpa penundaan animasi */}
        <div className="min-w-0 lg:col-span-7">
          <p className="glass-surface inline-flex items-center gap-2 rounded-full px-3.5 py-1.5">
            <span className="hero-status-dot h-2 w-2 rounded-full bg-signal" aria-hidden="true" />
            <span className="meta-label text-muted">{site.status[locale]}</span>
          </p>

          <h1 className="mt-7 text-balance break-words font-serif text-[clamp(2.75rem,6.6vw,5.5rem)] font-normal leading-[0.95] tracking-[-0.01em] text-text">
            {site.name}
          </h1>

          <p className="mt-5 font-sans text-xl font-medium leading-snug text-text md:text-2xl">
            {site.role}
          </p>

          <p className="mt-5 max-w-[60ch] text-pretty text-base leading-[1.65] text-muted md:text-[17px]">
            {site.positioning[locale]}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#karya"
              className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-[2px] bg-signal px-6 font-sans text-base font-semibold text-on-signal transition-[transform,background-color] duration-200 ease-out hover:brightness-[1.04] motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[0.98] sm:w-auto"
            >
              {t.view}
              <span
                className="font-mono transition-transform duration-300 ease-out motion-safe:group-hover:translate-x-0.5"
                aria-hidden="true"
              >
                →
              </span>
            </a>
            <a
              href={site.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[2px] border border-line px-6 font-sans text-base font-medium text-text transition-[transform,color,border-color,background-color] duration-200 ease-out hover:border-signal hover:text-signal motion-safe:hover:-translate-y-0.5 active:bg-surface-2 motion-safe:active:scale-[0.98] sm:w-auto"
            >
              {t.cv}
              <span className="font-mono" aria-hidden="true">
                →
              </span>
            </a>
          </div>

          <a
            href="#penghargaan"
            className="motion-underline mt-6 inline-flex items-center gap-2 font-sans text-sm font-semibold text-muted transition-colors duration-200 hover:text-signal"
          >
            <Award size={15} aria-hidden="true" />
            {t.awards} · {site.awards.length} · 2026
          </a>
        </div>

        {/* Panel metadata — satu-satunya elemen yang beranimasi masuk */}
        <aside className="animate-hero-panel glass-surface-strong specimen-panel min-w-0 self-start p-5 sm:p-6 lg:col-span-5">
          <h2 className="sr-only">{t.profileSummary}</h2>
          <dl className="divide-y divide-line">
            {baris.map((b) => (
              <div
                key={b.label}
                className="grid gap-0.5 py-3 first:pt-0.5 last:pb-0.5 sm:grid-cols-[128px_1fr] sm:gap-x-4 sm:gap-y-0 sm:py-3.5"
              >
                <dt className="meta-label pt-0.5 text-muted">{b.label}</dt>
                <dd className="min-w-0 break-words font-sans text-sm leading-[1.6] text-text md:text-base">
                  {b.nilai}
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}