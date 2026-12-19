import type { ReactNode } from "react";
import type { Site } from "@/content/schema";
import type { Locale } from "@/lib/i18n";
import { text } from "@/lib/i18n";

/**
 * Hero sesuai PRD §7.1: satu-satunya <h1> (nama), peran tepat di bawahnya,
 * pil status dengan titik --signal, dua tombol, dan panel metadata 5 baris.
 * Teks tampil tanpa animasi penunda (tidak ada fade-in -> LCP adalah teks nama).
 */
export function Hero({ site, locale = "id" }: { site: Site; locale?: Locale }) {
  const t = text(locale);
  const baris: { label: string; nilai: ReactNode }[] = [
    { label: locale === "en" ? "Location" : "Lokasi", nilai: site.location },
    { label: locale === "en" ? "Institution" : "Institusi", nilai: site.institution },
    { label: locale === "en" ? "Focus" : "Fokus", nilai: site.focus[locale] },
    { label: locale === "en" ? "Learning" : "Sedang mempelajari", nilai: site.learning[locale] },
    {
      label: "Email",
      nilai: (
        <a
          href={`mailto:${site.email}`}
          className="break-all transition-colors duration-[160ms] ease-out hover:text-signal"
        >
          {site.email}
        </a>
      ),
    },
  ];

  return (
    <section id="beranda" className="relative overflow-hidden">
      <div className="hero-noise pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-[1200px] gap-12 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5">
            <span className="h-2 w-2 rounded-full bg-signal" aria-hidden="true" />
            <span className="meta-label text-muted">{site.status.id}</span>
          </p>

          <h1 className="mt-8 font-serif text-[clamp(2.75rem,8vw,7rem)] leading-[0.95] font-normal text-text">
            {site.name}
          </h1>

          <p className="mt-5 font-sans text-xl font-medium text-text md:text-2xl">{site.role}</p>

          <p className="mt-5 max-w-[60ch] text-base leading-[1.65] text-muted md:text-[17px]">
            {site.positioning[locale]}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#karya"
              className="inline-flex h-12 items-center gap-2 rounded-[2px] bg-signal px-6 font-sans text-base font-semibold text-on-signal transition-transform duration-[160ms] ease-out hover:-translate-y-px"
            >
              {t.view}
              <span className="font-mono" aria-hidden="true">
                →
              </span>
            </a>
            <a
              href={site.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-[2px] border border-line px-6 font-sans text-base font-medium text-text transition-colors duration-[160ms] ease-out hover:border-signal hover:text-signal"
            >
              {t.cv}
              <span className="font-mono" aria-hidden="true">
                →
              </span>
            </a>
          </div>
        </div>

        <aside className="self-start rounded-[2px] border border-line bg-surface p-6 lg:col-span-5 lg:mt-16">
          <h2 className="sr-only">Profil singkat</h2>
          <dl className="divide-y divide-line">
            {baris.map((b) => (
              <div key={b.label} className="grid gap-1 py-3.5 first:pt-1 last:pb-1 sm:grid-cols-[172px_1fr] sm:gap-4">
                <dt className="meta-label text-muted">{b.label}</dt>
                <dd className="font-sans text-sm leading-[1.6] text-text md:text-base">{b.nilai}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}
