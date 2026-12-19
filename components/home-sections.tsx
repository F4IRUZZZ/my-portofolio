"use client";

import { useEffect, useState } from "react";
import { ChevronDown, ExternalLink, ArrowUpRight } from "lucide-react";
import type { Site } from "@/content/schema";
import type { ProjectDoc } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { text } from "@/lib/i18n";

export function HomeSections({ site, proyek, locale = "id" }: { site: Site; proyek: ProjectDoc[]; locale?: Locale }) {
  const [terbuka, setTerbuka] = useState<number | null>(null);
  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) observer.unobserve(entry.target), entry.target.classList.add("is-visible");
    }), { threshold: 0.08 });
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);
  const t = text(locale);
  return (
    <>
      <section data-reveal className="reveal mx-auto max-w-[1200px] border-t border-line px-4 py-16 md:px-6 md:py-28">
        <SectionHead nomor="02" judul={locale === "en" ? "Manifesto" : "Manifesto"} />
        <blockquote className="max-w-[22ch] font-serif text-4xl italic leading-[1.1] text-text md:text-6xl">{site.manifesto[locale]}</blockquote>
        <p className="meta-label mt-5 text-muted">— {site.name}, 2026</p>
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {site.pillars.map((p, i) => <article key={p.title[locale]} className="border-t border-line pt-4"><span className="meta-label text-signal">0{i + 1}</span><h3 className="mt-5 font-serif text-3xl text-text">{p.title[locale]}</h3><p className="mt-3 text-muted">{p.desc[locale]}</p></article>)}
        </div>
      </section>

      <section data-reveal className="reveal mx-auto max-w-[1200px] border-t border-line px-4 py-16 md:px-6 md:py-28" id="karya">
        <SectionHead nomor="03" judul={t.projects} catatan={locale === "en" ? "4 featured projects" : "4 proyek unggulan"} />
        <div className="grid gap-5 md:grid-cols-2">
          {proyek
            .filter((p) => p.frontmatter.featured)
            .map((p) => (
              <a
                href={locale === "en" ? `/en/karya/${p.frontmatter.slug}` : `/karya/${p.frontmatter.slug}`}
                key={p.frontmatter.slug}
                className="group overflow-hidden rounded-[2px] border border-line bg-surface transition-transform duration-[160ms] ease-out hover:-translate-y-0.5 hover:border-signal focus-visible:-translate-y-0.5"
              >
                <div className="flex aspect-[16/10] items-center justify-center bg-surface-2 text-muted transition-transform duration-[400ms] group-hover:scale-[1.03]">
                  <span className="meta-label">▧ &nbsp; {locale === "en" ? "Image 16:10" : "Gambar 16:10"}</span>
                </div>
                <div className="relative bg-surface p-6">
                  <div className="meta-label flex justify-between text-muted">
                    <span>{p.frontmatter.type}</span>
                    <span>{String(p.frontmatter.year)}</span>
                  </div>
                  <h3 className="mt-5 font-serif text-3xl text-text">{p.frontmatter.title}</h3>
                  <p className="mt-3 text-muted">{p.frontmatter.summary[locale]}</p>
                  <span className="mt-7 inline-flex items-center gap-2 font-sans text-sm font-semibold text-text">
                    {locale === "en" ? "View project" : "Lihat proyek"} <ArrowUpRight size={16} aria-hidden="true" />
                  </span>
                </div>
              </a>
            ))}
        </div>
      </section>

      <section data-reveal className="reveal mx-auto max-w-[1200px] border-t border-line px-4 py-16 md:px-6 md:py-28" id="keahlian">
        <SectionHead nomor="04" judul={t.skills} catatan={locale === "en" ? "4 domains · 15 items" : "4 domain · 15 item"} />
        <div className="border-t border-line">{site.skills.map((d, i) => { const buka = terbuka === i; return <div key={d.name} className="border-b border-line"><button type="button" aria-expanded={buka} aria-controls={`domain-${i}`} onClick={() => setTerbuka(buka ? null : i)} className="flex min-h-20 w-full items-center gap-4 text-left"><span className="meta-label text-signal">0{i + 1}</span><span className="flex-1 text-lg font-medium text-text">{d.name}</span><span className="meta-label hidden text-muted sm:block">{String(d.items.length).padStart(2, "0")} item</span><ChevronDown size={20} className={`text-muted transition-transform duration-[240ms] ${buka ? "rotate-180" : ""}`} aria-hidden="true" /></button><div id={`domain-${i}`} hidden={!buka} className="pb-6 pl-10"><p className="mb-4 text-sm text-muted">{d.context}</p><div className="flex flex-wrap gap-2">{d.items.map((x) => <span key={x} className="rounded-full border border-line px-3 py-1.5 text-sm text-muted">{x}</span>)}</div></div></div>; })}</div>
      </section>

      <section data-reveal className="reveal mx-auto max-w-[1200px] border-t border-line px-4 py-16 md:px-6 md:py-28" id="perjalanan"><SectionHead nomor="05" judul={t.journey} /><div className="border-l border-line pl-6 md:ml-6 md:pl-10">{site.journey.map((item) => <article key={`${item.year}-${item.title}`} className="relative border-b border-line py-6 first:pt-0 last:border-0"><span className="absolute -left-[2.05rem] top-7 h-2 w-2 rounded-full bg-signal first:top-1 md:-left-[2.9rem]" /><span className="meta-label text-signal">{item.year}</span><h3 className="mt-2 text-xl text-text">{item.title}</h3><p className="mt-1 text-muted">{item.organization}</p><p className="mt-2 text-sm text-muted">{item.description}</p></article>)}</div></section>

      <section data-reveal className="reveal mx-auto max-w-[1200px] border-t border-line px-4 py-16 md:px-6 md:py-28" id="tentang"><SectionHead nomor="06" judul={t.about} /><div className="grid gap-12 lg:grid-cols-2"><div className="space-y-5 text-lg text-muted">{site.about.paragraphs.map((p) => <p key={p}>{p}</p>)}</div><dl className="divide-y divide-line border-y border-line">{site.about.facts.map((f) => <div key={f.label} className="flex justify-between gap-4 py-4"><dt className="meta-label text-muted">{f.label}</dt><dd className="text-right text-text">{f.value}</dd></div>)}</dl></div></section>

      <section data-reveal className="reveal mx-auto max-w-[1200px] border-t border-line px-4 py-16 md:px-6 md:py-28" id="kontak"><SectionHead nomor="07" judul={t.contact} /><p className="text-muted">{t.contactLead}</p><a href={`mailto:${site.email}`} className="mt-8 block break-all font-serif text-[clamp(2rem,6vw,5rem)] leading-none text-text transition-colors hover:text-signal">{site.email}</a><div className="mt-10 flex flex-wrap gap-5">{site.socials.map((s) => <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-text hover:text-signal"><span>{s.label}</span><ExternalLink size={15} aria-hidden="true" /></a>)}<a href={site.cv} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-text hover:text-signal">{locale === "en" ? "Download CV" : "Unduh CV"} <ArrowUpRight size={15} aria-hidden="true" /></a></div></section>
      <footer className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-4 border-t border-line px-4 py-8 text-sm text-muted md:px-6"><span>{site.name} · 2026</span><span>{locale === "en" ? "Built with Next.js" : "Dibangun dengan Next.js"}</span><a href="#beranda" className="hover:text-text">{t.top}</a></footer>
    </>
  );
}

function SectionHead({ nomor, judul, catatan }: { nomor: string; judul: string; catatan?: string }) { return <div className="mb-12 flex items-baseline gap-4"><span className="meta-label text-signal">{nomor}</span><h2 className="font-serif text-5xl font-normal leading-none text-text md:text-6xl">{judul}</h2>{catatan && <span className="meta-label ml-auto text-muted">{catatan}</span>}</div>; }
