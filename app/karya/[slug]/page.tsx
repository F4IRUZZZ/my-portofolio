import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSite, getProjects } from "@/lib/content";
import type { ProjectFrontmatter } from "@/content/schema";

/** Parse body MDX sederhana (heading, paragraf, list) tanpa dependensi ekstra. */
function renderMDXBody(body: string) {
  const blok = body.split(/\n{2,}/).filter((b) => b.trim().length > 0);
  return blok.map((b, i) => {
    const isi = b.trim();
    if (isi.startsWith("# ")) {
      return <h2 key={i} className="mt-10 font-serif text-3xl leading-[1.1] text-text">{isi.slice(2).trim()}</h2>;
    }
    if (isi.startsWith("## ")) {
      return <h3 key={i} className="mt-8 font-serif text-2xl leading-[1.15] text-text">{isi.slice(3).trim()}</h3>;
    }
    if (isi.startsWith("- ")) {
      const items = isi.split("\n").filter((l) => l.trim().startsWith("- "));
      return (
        <ul key={i} className="mt-4 space-y-2 list-disc pl-6 text-muted leading-[1.7]">
          {items.map((l, j) => (
            <li key={j}>{l.replace(/^- /, "").trim()}</li>
          ))}
        </ul>
      );
    }
    return <p key={i} className="mt-6 text-muted leading-[1.7] max-w-[58ch]">{isi}</p>;
  });
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const semua = getProjects();
  const project = semua.find((d) => d.frontmatter.slug === params.slug);
  const site = getSite();
  if (!project) return {};
  const fm = project.frontmatter;
  return {
    title: `${fm.title} — ${site.name}`,
    description: fm.summary.id,
    openGraph: {
      title: fm.title,
      description: fm.summary.id,
      type: "website",
      images: [
        {
          url: fm.cover,
          width: 1600,
          height: 1000,
          alt: fm.title,
        },
      ],
    },
  };
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const semua = getProjects();
  const project = semua.find((d) => d.frontmatter.slug === params.slug);
  if (!project) notFound();

  const fm = project.frontmatter;
  const indeks = semua.findIndex((d) => d.frontmatter.slug === fm.slug);
  const sebelumnya = indeks > 0 ? semua[indeks - 1] : null;
  const berikutnya = indeks >= 0 && indeks < semua.length - 1 ? semua[indeks + 1] : null;

  return (
    <article className="mx-auto max-w-[1200px] px-4 py-16 md:px-6 md:py-28 lg:py-36">
      <nav className="mb-10 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
        <a href="#karya" className="hover:text-text">
          Semua karya
          <span className="mx-2" aria-hidden="true">›</span>
        </a>
        <span>{fm.title}</span>
      </nav>

      <h1 className="mb-6 mt-2 font-serif text-[clamp(40px,6cqw,80px)] leading-[0.98] font-normal text-text tracking-tight">
        {fm.title}
      </h1>

      <div className="mb-12 flex flex-wrap gap-3">
        <span className="rounded-full border border-line px-3 py-1 font-mono text-[10px] text-muted uppercase">
          {fm.year}
        </span>
        <span className="rounded-full border border-line px-3 py-1 font-mono text-[10px] text-muted uppercase">
          {fm.type}
        </span>
        <span className={`rounded-full border px-3 py-1 font-mono text-[10px] uppercase ${fm.status === "released" ? "border-signal text-signal" : "border-line text-muted"}`}>
          {fm.status}
        </span>
      </div>

      <div className="mb-16 aspect-[16/9] bg-surface-2 border border-line overflow-hidden relative">
        <img
          src={fm.cover}
          alt={fm.title}
          className="w-full h-full object-cover"
          width={1600}
          height={1000}
          loading="eager"
        />
      </div>

      <div className="mb-20 grid gap-12 lg:grid-cols-[1.4fr_0.6fr] lg:gap-16">
        <div className="space-y-12">
          <section>
            <h4 className="mb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-signal">
              Masalah
            </h4>
            <p className="text-muted leading-[1.7] max-w-[58ch]">{fm.problem.id}</p>
          </section>

          <section>
            <h4 className="mb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-signal">
              Pendekatan
            </h4>
            <ul className="space-y-3 text-muted leading-[1.7] max-w-[58ch] list-disc pl-6">
              {fm.approach.map((a) => <li key={a.id}>{a.id}</li>)}
            </ul>
          </section>

          <section>
            <h4 className="mb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-signal">
              Hasil
            </h4>
            <p className="text-muted leading-[1.7] max-w-[58ch]">{fm.outcome.statement.id}</p>
            <div className="mt-6 flex flex-wrap gap-6">
              {fm.outcome.metrics.map((m) => (
                <div key={m.label.id} className="text-right">
                  <div className="font-serif text-[44px] leading-none text-text">{m.value}</div>
                  <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                    {m.label.id}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {project.content.trim().length > 0 && (
            <section className="mt-12 border-t border-line pt-8">
              <h4 className="mb-4 font-mono text-[10px] uppercase tracking-[0.14em] text-signal">
                Rincian teknis
              </h4>
              {renderMDXBody(project.content)}
            </section>
          )}
        </div>

        <aside className="border-l border-line pl-8 md:pl-12">
          <div className="mb-12">
            <h5 className="mb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">Stack</h5>
            <div className="flex flex-wrap gap-2">
              {fm.stack.map((s) => (
                <span key={s} className="rounded-full border border-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                  {s}
                </span>
              ))}
            </div>
          </div>

          {(fm.links.live || fm.links.repo) && (
            <div className="mb-12 border-b border-line pb-8">
              <h5 className="mb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">Tautan</h5>
              <div className="space-y-3">
                {fm.links.live && (
                  <a href={fm.links.live} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-2 font-mono text-[13px] text-text hover:text-signal border-b border-transparent hover:border-signal pb-1">
                    <span>Situs langsung</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
                {fm.links.repo && (
                  <a href={fm.links.repo} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-2 font-mono text-[13px] text-text hover:text-signal border-b border-transparent hover:border-signal pb-1">
                    <span>Repositori</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </div>
          )}

          <div>
            <h5 className="mb-3 mt-8 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">Peran</h5>
            <div className="text-muted leading-[1.6] max-w-[34ch]">{fm.role.id}</div>
          </div>
        </aside>
      </div>

      {(sebelumnya != null || berikutnya != null) && (
        <nav className="mt-20 border-t border-line pt-10 grid grid-cols-2 gap-0">
          {sebelumnya ? (
            <a
              href={`/karya/${sebelumnya.frontmatter.slug}`}
              className="flex flex-col gap-2 hover:text-text"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                Sebelumnya
              </span>
              <span className="font-serif text-3xl text-text">{sebelumnya.frontmatter.title}</span>
            </a>
          ) : null}
          {berikutnya ? (
            <a
              href={`/karya/${berikutnya.frontmatter.slug}`}
              className="flex flex-col gap-2 items-end text-right hover:text-text"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                Berikutnya
              </span>
              <span className="font-serif text-3xl text-text">{berikutnya.frontmatter.title}</span>
            </a>
          ) : null}
        </nav>
      )}

      <a href="#karya" className="mt-20 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-text hover:text-signal border-b border-transparent hover:border-signal pb-1">
        ← Kembali ke semua karya
      </a>
    </article>
  );
}
