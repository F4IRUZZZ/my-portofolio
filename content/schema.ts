import { z } from "zod";

/**
 * Kontrak konten PRD §11 — bentuk kaku agar build gagal bila konten invalid.
 * dwell: semua teks dwibahasa berbentuk { id, en }.
 */

function hitungKata(teks: string): number {
  return teks.trim().split(/\s+/).filter(Boolean).length;
}

/** Objek dwibahasa { id, en } dengan batas kata opsional per bahasa. */
function dwibahasa(maksKata?: number) {
  const dasar = z.object({
    id: z.string().trim().min(1),
    en: z.string().trim().min(1),
  });
  if (maksKata === undefined) return dasar;
  return dasar.refine(
    (v) => hitungKata(v.id) <= maksKata && hitungKata(v.en) <= maksKata,
    { message: `Maksimal ${maksKata} kata per bahasa` },
  );
}

function dwibahasaKarakter(maks: number) {
  return z
    .object({
      id: z.string().trim().min(1).max(maks),
      en: z.string().trim().min(1).max(maks),
    });
}

// ---------------------------------------------------------------------------
// content/site.ts (PRD §11.2)
// ---------------------------------------------------------------------------

export const siteSchema = z.object({
  name: z.string().trim().min(1).max(28),
  role: z.string().trim().min(1),
  positioning: dwibahasa(14),
  status: dwibahasa(),
  location: z.string().trim().min(1),
  institution: z.string().trim().min(1),
  focus: dwibahasa(6),
  learning: dwibahasa(6),
  email: z.email(),
  cv: z.string().regex(/^\/cv\/[\w.-]+\.pdf$/, "Path CV harus /cv/<nama>.pdf"),
  socials: z
    .array(
      z.object({
        label: z.string().trim().min(1),
        url: z.url(),
        handle: z.string().trim().min(1),
      }),
    )
    .max(6),
  pillars: z
    .array(
      z.object({
        title: dwibahasa(),
        desc: dwibahasa(18),
      }),
    )
    .length(3),
  manifesto: dwibahasa(25),
  about: z.object({
    paragraphs: z.array(z.string().trim().min(1)).min(2).max(3),
    facts: z.array(z.object({ label: z.string().trim().min(1), value: z.string().trim().min(1) })).min(3).max(5),
  }),
  skills: z.array(z.object({
    name: z.string().trim().min(1),
    context: z.string().trim().min(1),
    items: z.array(z.string().trim().min(1)).min(1),
  })).min(4).max(5),
  journey: z.array(z.object({
    year: z.number().int().min(1900).max(2100),
    title: z.string().trim().min(1),
    organization: z.string().trim().min(1),
    description: z.string().trim().min(1),
  })).min(1).max(8),
  awards: z.array(z.object({
    rank: z.string().trim().min(1),
    field: z.string().trim().min(1),
    competition: dwibahasa(),
    organizer: z.string().trim().min(1),
    date: dwibahasa(),
    number: z.string().trim().min(1),
    year: z.number().int().min(1900).max(2100),
    image: z.string().regex(/^\/img\/awards\/[\w.-]+\.jpg$/, "Gambar piagam harus /img/awards/<nama>.jpg"),
    width: z.number().int().positive(),
    height: z.number().int().positive(),
    alt: dwibahasa(),
    description: dwibahasa(30),
  })).min(1).max(4),
});

// ---------------------------------------------------------------------------
// content/projects/<slug>.mdx (PRD §11.3)
// ---------------------------------------------------------------------------

const slugProyek = z
  .string()
  .trim()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug: huruf kecil dan tanda hubung saja")
  .max(40);

export const projectSchema = z
  .object({
    slug: slugProyek,
    title: z
      .string()
      .trim()
      .min(1)
      .refine((v) => !/^project \d+$/i.test(v), 'Title tidak boleh generik ("Project 1")'),
    year: z.number().int().min(1900).max(2100),
    type: z.enum(["web", "app", "design", "other"]),
    status: z.enum(["released", "client", "prototype", "wip"]),
    featured: z.boolean(),
    order: z.number().int().min(1),
    summary: dwibahasaKarakter(140),
    problem: z
      .object({
        id: z.string().trim().min(1),
        en: z.string().trim().min(1),
      })
      .refine(
        (v) =>
          hitungKata(v.id) >= 40 &&
          hitungKata(v.id) <= 60 &&
          hitungKata(v.en) >= 40 &&
          hitungKata(v.en) <= 60,
        { message: "problem wajib 40-60 kata per bahasa" },
      ),
    role: dwibahasa(12),
    approach: z.array(dwibahasa(20)).min(3).max(5),
    outcome: z.object({
      statement: dwibahasa(),
      metrics: z
        .array(
          z.object({
            label: dwibahasa(),
            value: z.string().trim().min(1),
          }),
        )
        .max(3),
    }),
    stack: z.array(z.string().trim().min(1)).min(1).max(8),
    links: z.object({
      live: z.url().optional(),
      repo: z.url().optional(),
    }),
    cover: z.string().trim().min(1),
    gallery: z
      .array(
        z.object({
          src: z.string().trim().min(1),
          alt: dwibahasa(),
        }),
      )
      .max(4),
    seoTitle: z.string().trim().min(1).max(60),
  })
  .refine((v) => coverEkstensiDiizinkan.some((ext) => v.cover === `/img/projects/${v.slug}/cover${ext}`), {
    message: "cover harus /img/projects/<slug>/cover.webp atau cover.svg",
    path: ["cover"],
  });

export type Site = z.infer<typeof siteSchema>;
export type ProjectFrontmatter = z.infer<typeof projectSchema>;
export type Dwibahasa = { id: string; en: string };

/** Ekstensi cover yang diizinkan (WebP disarankan; SVG fallback saat gambar belum siap). */
export const coverEkstensiDiizinkan = [".webp", ".svg"] as const;
