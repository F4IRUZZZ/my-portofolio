import { Hero } from "@/components/hero";
import { HomeSections } from "@/components/home-sections";
import { getProjects, getSite } from "@/lib/content";

/**
 * Beranda (root = Bahasa Indonesia, PRD §10).
 * Fase 1: hanya hero. getProjects() dipanggil agar kontrak konten §11
 * tervalidasi saat build — loader melempar error bila frontmatter/gambar
 * tidak valid, sehingga build gagal (bukan diam-diam lolos).
 */
export default function Home() {
  const site = getSite();
  const proyek = getProjects();

  return (
    <>
      <Hero site={site} />
      <HomeSections site={site} proyek={proyek} />
    </>
  );
}
