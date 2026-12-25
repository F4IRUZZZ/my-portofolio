import type { ProjectDoc } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import type { Site } from "@/content/schema";

export function NotesPage({ projects, locale }: { projects: ProjectDoc[]; locale: Locale }) {
  const en = locale === "en";
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-14 md:px-6 md:py-20 lg:py-24">
      <p className="meta-label text-signal">{en ? "NOTES" : "CATATAN"}</p>
      <h1 className="mt-4 max-w-3xl font-serif text-balance text-[clamp(2rem,5vw,4rem)] leading-[0.95] text-text">
        {en ? "Notes from building real things." : "Catatan dari membangun sesuatu yang nyata."}
      </h1>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:gap-6">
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
    <div className="mx-auto max-w-[1200px] px-4 py-14 md:px-6 md:py-20 lg:py-24">
      <p className="meta-label text-signal">{en ? "CERTIFICATES" : "SERTIFIKAT"}</p>
      <h1 className="mt-4 max-w-3xl font-serif text-balance text-[clamp(2rem,5vw,4rem)] leading-[0.95] text-text">
        {en ? "Proof of work and learning." : "Bukti karya dan pembelajaran."}
      </h1>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:gap-8">
        {site.awards.map((award) => (
          <article key={award.number} className="border border-line bg-surface p-6 md:p-8">
            <img src={award.image} alt={award.alt[locale]} width={award.width} height={award.height} className="aspect-[16/10] h-auto w-full object-cover" />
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
