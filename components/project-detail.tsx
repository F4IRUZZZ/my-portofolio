import type { CSSProperties } from "react";
import type { Metadata } from "next";
import type { ProjectDoc } from "@/lib/content";
import type { Site } from "@/content/schema";
import type { Locale } from "@/lib/i18n";
import { text } from "@/lib/i18n";
import { TransitionLink } from "./link-transition";

function renderMDXBody(body: string) {
  const blok = body.split(/\n{2,}/).filter((b) => b.trim().length > 0);
  return blok.map((b, i) => {
    const isi = b.trim();
    if (isi.startsWith("# ")) {
      return <h2 key={i} className="mt-8 break-words font-serif text-2xl leading-[1.15] text-text md:text-3xl">{isi.slice(2).trim()}</h2>;
    }
    if (isi.startsWith("## ")) {
      return <h3 key={i} className="mt-6 break-words font-serif text-xl leading-[1.2] text-text md:text-2xl">{isi.slice(3).trim()}</h3>;
    }
    if (isi.startsWith("- ")) {
      const items = isi.split("\n").filter((l) => l.trim().startsWith("- "));
      return (
        <ul key={i} className="mt-3 list-disc space-y-2 pl-6 leading-[1.7] text-muted">
          {items.map((l, j) => <li key={j}>{l.replace(/^- /, "").trim()}</li>)}
        </ul>
      );
    }
    return <p key={i} className="mt-4 max-w-[58ch] break-words leading-[1.7] text-muted">{isi}</p>;
  });
}

export function projectMetadata(project: ProjectDoc, site: Site, locale: Locale): Metadata {
  const fm = project.frontmatter;
  const en = locale === "en";
  const path = en ? `/en/work/${fm.slug}` : `/karya/${fm.slug}`;
  const description = fm.summary[locale];
  return {
    title: `${fm.title} — ${site.name}`,
    description,
    alternates: {
      canonical: path,
      languages: { id: `/karya/${fm.slug}`, en: `/en/work/${fm.slug}` },
    },
    openGraph: {
      title: fm.title,
      description,
      type: "article",
      locale: en ? "en_US" : "id_ID",
      url: path,
      images: [{ url: fm.cover, width: 1600, height: 1000, alt: fm.title }],
    },
  };
}

type Props = {
  project: ProjectDoc;
  previous: ProjectDoc | null;
  next: ProjectDoc | null;
  locale: Locale;
};

export function ProjectDetail({ project, previous, next, locale }: Props) {
  const t = text(locale);
  const en = locale === "en";
  const fm = project.frontmatter;

  const hrefKarya = (slug: string) => (en ? `/en/work/${slug}` : `/karya/${slug}`);
  const hrefBerandaKarya = en ? "/en/#karya" : "/#karya";

  const statusLabel = {
    released: t.statusReleased,
    client: t.statusClient,
    prototype: t.statusPrototype,
    wip: t.statusWip,
  } as const;

  return (
    <article className="mx-auto max-w-[1200px] px-4 py-12 md:px-6 md:py-16 lg:py-20">
      <nav
        aria-label={en ? "Breadcrumb" : "Remah roti"}
        className="mb-8 flex min-w-0 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-muted"
      >
        <TransitionLink href={hrefBerandaKarya} className="shrink-0 transition-colors hover:text-text">
          {t.all}
        </TransitionLink>
        <span aria-hidden="true" className="shrink-0">›</span>
        <span className="min-w-0 truncate text-text">{fm.title}</span>
      </nav>

      <h1 className="project-title mb-5 break-words font-serif text-[clamp(2.25rem,5.5vw,4.5rem)] font-normal leading-[0.98] tracking-tight text-text">
        {fm.title}
      </h1>

      <div className="project-metadata mb-8 flex flex-wrap gap-2.5">
        <span className="rounded-full border border-line px-3 py-1 font-mono text-[10px] uppercase text-muted">{fm.year}</span>
        <span className="rounded-full border border-line px-3 py-1 font-mono text-[10px] uppercase text-muted">{fm.type}</span>
        <span className={`rounded-full border px-3 py-1 font-mono text-[10px] uppercase ${fm.status === "released" ? "border-signal text-signal" : "border-line text-muted"}`}>
          {statusLabel[fm.status]}
        </span>
      </div>

      <div className="project-cover relative mb-10 aspect-[16/10] overflow-hidden border border-line bg-surface-2">
        <img
          src={fm.cover}
          alt={fm.title}
          width={1600}
          height={1000}
          loading="eager"
          decoding="async"
          className="project-cover-image h-full w-full object-cover"
        />
      </div>

      <div className="mb-14 grid gap-10 lg:grid-cols-[1.4fr_0.6fr] lg:gap-14">
        <div className="min-w-0 space-y-10">
          <section>
            <h2 className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-signal">{t.problem}</h2>
            <p className="max-w-[58ch] break-words leading-[1.7] text-muted">{fm.problem[locale]}</p>
          </section>

          <section>
            <h2 className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-signal">{t.approach}</h2>
            <ul className="max-w-[58ch] list-disc space-y-2.5 pl-6 leading-[1.7] text-muted">
              {fm.approach.map((a) => <li key={a.id} className="break-words">{a[locale]}</li>)}
            </ul>
          </section>

          <section>
            <h2 className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-signal">{t.outcome}</h2>
            <p className="max-w-[58ch] break-words leading-[1.7] text-muted">{fm.outcome.statement[locale]}</p>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-5">
              {fm.outcome.metrics.map((m, idx) => (
                <div key={m.label.id} className="project-metric" style={{ "--metric-index": idx } as CSSProperties}>
                  <div className="metric-value font-serif text-[clamp(2rem,4vw,2.75rem)] leading-none text-text">{m.value}</div>
                  <div className="mt-2 max-w-[22ch] font-mono text-[10px] uppercase leading-snug tracking-[0.08em] text-muted">
                    {m.label[locale]}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {project.content.trim().length > 0 && (
            <section className="border-t border-line pt-8">
              <h2 className="mb-4 font-mono text-[10px] uppercase tracking-[0.14em] text-signal">{t.details}</h2>
              {renderMDXBody(project.content)}
            </section>
          )}
        </div>

        <aside className="min-w-0 border-t border-line pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
          <div className="mb-10">
            <h2 className="mb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">{t.stack}</h2>
            <div className="flex flex-wrap gap-2">
              {fm.stack.map((s, idx) => (
                <span
                  key={s}
                  className="project-stack-chip rounded-full border border-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-muted"
                  style={{ "--chip-index": idx } as CSSProperties}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          {(fm.links.live || fm.links.repo) && (
            <div className="mb-10 border-b border-line pb-8">
              <h2 className="mb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">{t.links}</h2>
              <div className="space-y-2.5">
                {fm.links.live && (
                  <a href={fm.links.live} target="_blank" rel="noopener noreferrer" className="project-link flex min-h-11 items-center justify-between gap-2 border-b border-transparent pb-1 font-mono text-[13px] text-text transition-colors hover:border-signal hover:text-signal">
                    <span>{t.live}</span><span aria-hidden="true">↗</span>
                  </a>
                )}
                {fm.links.repo && (
                  <a href={fm.links.repo} target="_blank" rel="noopener noreferrer" className="project-link flex min-h-11 items-center justify-between gap-2 border-b border-transparent pb-1 font-mono text-[13px] text-text transition-colors hover:border-signal hover:text-signal">
                    <span>{t.repo}</span><span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </div>
          )}

          <div>
            <h2 className="mb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">{t.role}</h2>
            <p className="max-w-[34ch] break-words leading-[1.6] text-muted">{fm.role[locale]}</p>
          </div>
        </aside>
      </div>

      {(previous || next) && (
        <nav aria-label={en ? "Other projects" : "Proyek lain"} className="project-navigation grid gap-6 border-t border-line pt-8 sm:grid-cols-2 sm:gap-0">
          {previous ? (
            <TransitionLink href={hrefKarya(previous.frontmatter.slug)} className="project-nav-link group flex min-w-0 flex-col gap-1.5 sm:pr-6">
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">← {t.previous}</span>
              <span className="break-words font-serif text-2xl text-text transition-colors group-hover:text-signal md:text-3xl">
                {previous.frontmatter.title}
              </span>
            </TransitionLink>
          ) : null}
          {next ? (
            <TransitionLink href={hrefKarya(next.frontmatter.slug)} className="project-nav-link group flex min-w-0 flex-col gap-1.5 sm:items-end sm:border-l sm:border-line sm:pl-6 sm:text-right">
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">{t.next} →</span>
              <span className="break-words font-serif text-2xl text-text transition-colors group-hover:text-signal md:text-3xl">
                {next.frontmatter.title}
              </span>
            </TransitionLink>
          ) : null}
        </nav>
      )}

      <TransitionLink href={hrefBerandaKarya} className="mt-12 inline-flex min-h-11 items-center gap-2 border-b border-transparent pb-1 font-mono text-[10px] uppercase tracking-[0.1em] text-text transition-colors hover:border-signal hover:text-signal">
        ← {t.back}
      </TransitionLink>
    </article>
  );
}