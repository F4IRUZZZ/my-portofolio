import type { Site } from "./schema";

/**
 * ⚠️ DATA CONTOH — bukan identitas asli.
 * File ini sengaja berisi data contoh terstruktur untuk Fase 1 (fondasi).
 * Sebelum rilis (Fase 6), ganti SELURUH isinya dengan data asli pemilik
 * lalu set DATA_CONTOH = false. Loader menolak build rilis
 * (MYPORT_RELEASE=1) selama flag ini masih true.
 */
export const DATA_CONTOH = true;

export const site: Site = {
  name: "Nama Kamu",
  role: "Junior Software Engineer / Fullstack Developer",
  positioning: {
    id: "Membangun aplikasi web yang rapi, cepat, dan mudah dirawat.",
    en: "Building web applications that are tidy, fast, and easy to maintain.",
  },
  status: {
    id: "Terbuka untuk magang dan proyek freelance",
    en: "Open to internships and freelance projects",
  },
  location: "Kota, Provinsi",
  institution: "Institusi Pendidikan — Jurusan, Angkatan 20XX",
  focus: {
    id: "Aplikasi web fullstack",
    en: "Fullstack web applications",
  },
  learning: {
    id: "PostgreSQL dan pengujian otomatis",
    en: "PostgreSQL and automated testing",
  },
  email: "halo@domainkamu.id",
  cv: "/cv/nama-kamu-2026.pdf",
  socials: [
    {
      label: "GitHub",
      url: "https://github.com/F4IRUZZZ",
      handle: "@F4IRUZZZ",
    },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/",
      handle: "nama-kamu",
    },
  ],
  pillars: [
    {
      title: { id: "Web", en: "Web" },
      desc: {
        id: "Antarmuka Next.js yang ringan dan terbaca jelas di semua ukuran layar.",
        en: "Lightweight Next.js interfaces that stay clear on every screen size.",
      },
    },
    {
      title: { id: "Data", en: "Data" },
      desc: {
        id: "Model data dan SQL yang sederhana, tervalidasi, dan gampang diubah.",
        en: "Simple data models and SQL that are validated and easy to change.",
      },
    },
    {
      title: { id: "Alur", en: "Flow" },
      desc: {
        id: "Git, issue, dan pull request rapi agar pekerjaan bisa ditelusuri.",
        en: "Tidy Git, issues, and pull requests so work stays traceable.",
      },
    },
  ],
  manifesto: {
    id: "Kode yang baik dibaca manusia dulu, mesin kemudian.",
    en: "Good code is read by humans first, machines second.",
  },
  about: {
    paragraphs: [
      "Saya belajar rekayasa perangkat lunak dan mengerjakan situs untuk kebutuhan nyata: sekolah, komunitas, dan warung di sekitar.",
      "Bagian yang paling saya sukai bukan menulis kode pertama, melainkan merapikan alur sampai orang lain bisa memakainya tanpa diajari.",
    ],
    facts: [
      { label: "Lokasi", value: "Kota, Provinsi" },
      { label: "Fokus", value: "Fullstack web" },
      { label: "Sedang belajar", value: "Pengujian & CI" },
    ],
  },
  skills: [
    { name: "Bahasa & Framework", context: "Fondasi aplikasi web", items: ["Next.js", "TypeScript", "React", "Tailwind CSS", "Node.js", "PHP"] },
    { name: "Basis Data", context: "Data yang terstruktur", items: ["PostgreSQL", "MySQL", "Prisma"] },
    { name: "Alat & Alur Kerja", context: "Kerja yang bisa ditelusuri", items: ["Git", "GitHub", "Figma", "Vercel"] },
    { name: "Sedang Dipelajari", context: "Menambah kedalaman teknis", items: ["Docker", "Pengujian otomatis"] },
  ],
  journey: [
    { year: 2026, title: "Magang pengembangan web", organization: "PT Contoh · 3 bulan · tim produk", description: "Mengerjakan fitur web dari basis data sampai antarmuka." },
    { year: 2025, title: "Proyek klien pertama", organization: "Sistem izin sekolah · 6 minggu", description: "Mengganti rekap manual dengan alur persetujuan digital." },
    { year: 2025, title: "Juara harapan lomba web design", organization: "Tingkat kabupaten", description: "Menyusun antarmuka informasi dengan fokus keterbacaan." },
    { year: 2024, title: "Mulai belajar rekayasa perangkat lunak", organization: "Sekolah · Jurusan RPL", description: "Membangun dasar pemrograman, basis data, dan Git." },
  ],
};
