import { getSite } from "@/lib/content";
import { LangToggle } from "./lang-toggle";
import { ThemeToggle } from "./theme-toggle";

const TAUTAN = [
  { label: "Beranda", href: "#beranda" },
  { label: "Karya", href: "#karya" },
  { label: "Keahlian", href: "#keahlian" },
  { label: "Perjalanan", href: "#perjalanan" },
  { label: "Tentang", href: "#tentang" },
  { label: "Kontak", href: "#kontak" },
];

/** Header menempel (PRD §7.7) — perilaku mengecil/sembunyi saat scroll di Fase 5. */
export function Header() {
  const site = getSite();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-[6px]">
      <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-4 px-4 md:h-[72px] md:px-6">
        <a
          href="#beranda"
          className="meta-label text-text transition-colors duration-[160ms] ease-out hover:text-signal"
        >
          {site.name}
        </a>

        <nav aria-label="Bagian halaman" className="hidden items-center gap-7 lg:flex">
          {TAUTAN.map((t) => (
            <a
              key={t.href}
              href={t.href}
              className="meta-label text-muted transition-colors duration-[160ms] ease-out hover:text-text"
            >
              {t.label}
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
