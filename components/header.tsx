import { getSite } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { text } from "@/lib/i18n";
import { LangToggle } from "./lang-toggle";
import { ThemeToggle } from "./theme-toggle";

const KEYS = ["home", "projects", "skills", "journey", "about", "contact"] as const;
const HREFS = ["#beranda", "#karya", "#keahlian", "#perjalanan", "#tentang", "#kontak"];

/** Header menempel (PRD §7.7) — perilaku mengecil/sembunyi saat scroll di Fase 5. */
export function Header({ locale = "id" }: { locale?: Locale }) {
  const site = getSite();
  const t = text(locale);
  const labels = [t.home, t.projects, t.skills, t.journey, t.about, t.contact];
  const prefix = locale === "en" ? "/en" : "";
  const homeHref = prefix || "/";
  const hrefs = HREFS.map((href) => `${prefix}/${href.slice(1)}`);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-[6px]">
      <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-4 px-4 md:h-[72px] md:px-6">
        <a
          href={homeHref}
          className="meta-label text-text transition-colors duration-[160ms] ease-out hover:text-signal"
        >
          {site.name}
        </a>

        <nav aria-label={locale === "en" ? "Page sections" : "Bagian halaman"} className="hidden items-center gap-7 lg:flex">
          {labels.map((label, i) => (
            <a
              key={hrefs[i]}
              href={hrefs[i]}
              className="meta-label text-muted transition-colors duration-[160ms] ease-out hover:text-text"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LangToggle />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
