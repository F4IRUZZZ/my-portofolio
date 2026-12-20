import type { ProjectDoc } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import type { Site } from "@/content/schema";

export function NotesPage({ projects, locale }: { projects: ProjectDoc[]; locale: Locale }) {
  const en = locale === "en";
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-16 md:px-6 md:py-28">
      <p className="meta-label text-signal">{en ? "NOTES" : "CATATAN"}</p>
      <h1 className="mt-4 max-w-3xl font-serif text-[clamp(3rem,8vw,7rem)] leading-[0.9] text-text">
        {en ? "Notes from building real things." : "Catatan dari membangun sesuatu yang nyata."}
      </h1>
      <div className="mt-16 grid gap-5 md:grid-cols-2">
        {projects.map(({ frontmatter: project }) => (
          <article key={project.slug} className="border border-line bg-surface p-6 transition-colors hover:border-signal md:p-8">
            <p className="meta-label text-muted">{project.year} · {en ? project.type : project.type}</p>
            <h2 className="mt-4 font-serif text-3xl text-text">{project.title}</h2>
            <p className="mt-4 text-muted">{project.summary[locale]}</p>
            <a className="motion-underline mt-8 inline-block font-semibold text-text hover:text-signal" href={`${en ? "/en/work" : "/karya"}/${project.slug}`}>
              {en ? "Read project →" : "Baca proyek →"}
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}

export function CertificatesPage({ site, locale }: { site: Site; locale: Locale }) {
  const en = locale === "en";
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-16 md:px-6 md:py-28">
      <p className="meta-label text-signal">{en ? "CERTIFICATES" : "SERTIFIKAT"}</p>
      <h1 className="mt-4 max-w-3xl font-serif text-[clamp(3rem,8vw,7rem)] leading-[0.9] text-text">
        {en ? "Proof of work and learning." : "Bukti karya dan pembelajaran."}
      </h1>
      <div className="mt-16 grid gap-8 md:grid-cols-2">
        {site.awards.map((award) => (
          <article key={award.number} className="border border-line bg-surface p-6 md:p-8">
            <img src={award.image} alt={award.alt[locale]} width={award.width} height={award.height} className="aspect-[10/7] w-full object-cover" />
            <p className="meta-label mt-6 text-signal">{award.rank} · {award.year}</p>
            <h2 className="mt-3 font-serif text-3xl text-text">{award.competition[locale]}</h2>
            <p className="mt-3 text-muted">{award.field} · {award.organizer}</p>
            <p className="mt-4 text-sm text-muted">{award.description[locale]}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
