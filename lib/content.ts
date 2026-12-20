import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";
import { DATA_CONTOH, site as siteMentah } from "@/content/site";
import {
  projectSchema,
  siteSchema,
  type ProjectFrontmatter,
  type Site,
} from "@/content/schema";

/**
 * Loader konten manual (keputusan pemilik: tanpa contentlayer2).
 * Membaca frontmatter MDX dari disk, memvalidasinya dengan zod, dan
 * MELEMPAR error sehingga build gagal bila ada field wajib kosong,
 * slug tidak cocok nama berkas, atau gambar cover/galeri hilang (PRD §11.5).
 */

const ROOT = process.cwd();

export interface ProjectDoc {
  frontmatter: ProjectFrontmatter;
  content: string;
}

/** Validasi site.ts; build rilis (MYPORT_RELEASE=1) menolak data contoh. */
export function getSite(): Site {
  const hasil = siteSchema.safeParse(siteMentah);
  if (!hasil.success) {
    throw new Error(
      `content/site.ts tidak valid:\n${hasil.error.issues
        .map((i) => `- ${i.path.join(".")}: ${i.message}`)
        .join("\n")}`,
    );
  }
  if (process.env.MYPORT_RELEASE === "1" && DATA_CONTOH) {
    throw new Error(
      "Build rilis ditolak: content/site.ts masih DATA_CONTOH. Ganti dengan data asli dan set DATA_CONTOH = false.",
    );
  }
  return hasil.data;
}

function assertGambarAda(src: string, slug: string) {
  const fisik = join(ROOT, "public", src.replace(/^\//, ""));
  if (!existsSync(fisik)) {
    throw new Error(
      `Gambar hilang untuk proyek "${slug}": ${src} tidak ditemukan di public/.`,
    );
  }
}

/** Ambil satu dokumen proyek menurut slug; undefined bila tidak ada. */
export function getProject(slug: string): ProjectDoc | undefined {
  return getProjects().find((d) => d.frontmatter.slug === slug);
}

export function getProjects(): ProjectDoc[] {
  const dir = join(ROOT, "content", "projects");
  const berkas = readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .sort();

  const docs: ProjectDoc[] = [];
  const slugTerpakai = new Set<string>();
  const orderTerpakai = new Set<number>();
  let featuredCount = 0;

  for (const namaBerkas of berkas) {
    const slugBerkas = namaBerkas.replace(/\.mdx$/, "");
    const mentah = readFileSync(join(dir, namaBerkas), "utf8");
    const { data, content } = matter(mentah);

    const hasil = projectSchema.safeParse(data);
    if (!hasil.success) {
      throw new Error(
        `Frontmatter tidak valid di content/projects/${namaBerkas}:\n${hasil.error.issues
          .map((i) => `- ${i.path.join(".") || "(root)"}: ${i.message}`)
          .join("\n")}`,
      );
    }
    const fm = hasil.data;

    if (fm.slug !== slugBerkas) {
      throw new Error(
        `Slug frontmatter "${fm.slug}" tidak sama dengan nama berkas "${slugBerkas}" di content/projects/${namaBerkas}.`,
      );
    }
    if (slugTerpakai.has(fm.slug)) {
      throw new Error(`Slug proyek ganda: "${fm.slug}".`);
    }
    if (orderTerpakai.has(fm.order)) {
      throw new Error(`Urutan proyek (order) ganda: ${fm.order} di "${fm.slug}".`);
    }
    slugTerpakai.add(fm.slug);
    orderTerpakai.add(fm.order);
    if (fm.featured) featuredCount += 1;

    assertGambarAda(fm.cover, fm.slug);
    for (const g of fm.gallery) assertGambarAda(g.src, fm.slug);

    docs.push({ frontmatter: fm, content: content.trim() });
  }

  if (featuredCount > 6) {
    throw new Error(`Proyek featured maksimal 6, ditemukan ${featuredCount}.`);
  }

  return docs.sort((a, b) => a.frontmatter.order - b.frontmatter.order);
}
