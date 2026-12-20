import type { Site } from "./schema";

/**
 * Data asli pemilik (Fase 6, issue #13) — disusun dari dokumentasi sertifikat,
 * piagam, dan repositori publik pemilik. Koreksi pemilik tetap dimungkinkan
 * (lokasi, status, dan teks manifesto adalah draf yang perlu ditinjau).
 */
export const DATA_CONTOH = false;

export const site: Site = {
  name: "Alfairuz Atthariq Satria",
  role: "Junior Software Engineer / Fullstack Developer",
  positioning: {
    id: "Membangun aplikasi web yang rapi, cepat, dan mudah dirawat untuk kebutuhan nyata",
    en: "Building tidy, fast web applications that stay easy to maintain for real needs",
  },
  status: {
    id: "Terbuka untuk magang dan proyek freelance",
    en: "Open to internships and freelance projects",
  },
  location: "Surabaya, Jawa Timur",
  institution: "SMKN 10 Surabaya — Rekayasa Perangkat Lunak",
  focus: {
    id: "Aplikasi web fullstack",
    en: "Fullstack web applications",
  },
  learning: {
    id: "Kecerdasan buatan dan pembelajaran mesin",
    en: "Artificial intelligence and machine learning",
  },
  email: "alfairuzatthariqs@gmail.com",
  cv: "/cv/alfairuz-atthariq-satria-2026.pdf",
  socials: [
    {
      label: "GitHub",
      url: "https://github.com/F4IRUZZZ",
      handle: "@F4IRUZZZ",
    },
  ],
  pillars: [
    {
      title: { id: "Web", en: "Web" },
      desc: {
        id: "Antarmuka Next.js dan PHP yang ringan dan terbaca jelas di semua ukuran layar.",
        en: "Lightweight Next.js and PHP interfaces that stay clear on every screen size.",
      },
    },
    {
      title: { id: "Data", en: "Data" },
      desc: {
        id: "CRUD dan alur layanan yang sederhana, tervalidasi, dan gampang diubah.",
        en: "CRUD flows and service processes that are simple, validated, and easy to change.",
      },
    },
    {
      title: { id: "AI", en: "AI" },
      desc: {
        id: "Eksperimen kecerdasan buatan tingkat kota: klasifikasi dan otomasi tugas berulang.",
        en: "City-level AI experiments: classification and automation of repetitive tasks.",
      },
    },
  ],
  manifesto: {
    id: "Kode yang baik dibaca manusia dulu, mesin kemudian.",
    en: "Good code is read by humans first, machines second.",
  },
  about: {
    paragraphs: [
      "Saya siswa Rekayasa Perangkat Lunak di SMKN 10 Surabaya. Pada awal 2026 saya menjalani PKL di Direktorat Pendidikan Sarjana dan Pascasarjana ITS, mengerjakan layanan KTM pengganti berbasis PHP CRUD untuk kebutuhan akademik nyata.",
      "Di luar sekolah saya membangun FamVault untuk keuangan keluarga dan Izin Satset untuk layanan perizinan bangunan. Bagian yang paling saya sukai adalah merapikan alur sampai orang lain bisa memakainya tanpa diajari.",
    ],
    facts: [
      { label: "Lokasi", value: "Surabaya, Jawa Timur" },
      { label: "Institusi", value: "SMKN 10 Surabaya — RPL" },
      { label: "Sedang belajar", value: "Kecerdasan buatan" },
    ],
  },
  skills: [
    { name: "Bahasa & Framework", context: "Fondasi aplikasi web", items: ["TypeScript", "Next.js", "React", "PHP"] },
    { name: "Antarmuka & Data", context: "Tampilan dan alur layanan", items: ["Tailwind CSS", "Dashboard", "CRUD"] },
    { name: "Alat & Alur Kerja", context: "Pekerjaan yang bisa ditelusuri", items: ["Git", "GitHub", "Vercel"] },
    { name: "Sedang Dipelajari", context: "Menambah kedalaman teknis", items: ["Kecerdasan buatan", "Pengujian otomatis"] },
  ],
  journey: [
    { year: 2026, title: "Juara 3 LKS Artificial Intelligence", organization: "LKS Dikmen Kota Surabaya · tingkat kota", description: "Finalis tiga besar bidang kecerdasan buatan pada Lomba Kompetensi Siswa Dikmen Kota Surabaya 2026." },
    { year: 2026, title: "Aplikasi FamVault", organization: "Proyek pribadi · Next.js · famvault-next.vercel.app", description: "Dashboard keuangan keluarga dengan transaksi, produk, hutang, dan rekap saldo mingguan." },
    { year: 2026, title: "PKL di ITS", organization: "Direktorat Pendidikan Sarjana & Pascasarjana ITS · Feb–Apr 2026", description: "Mengerjakan layanan KTM hilang/rusak berbasis PHP CRUD dan layanan akademik mahasiswa." },
  ],
  awards: [
    {
      rank: "Juara 3",
      field: "Artificial Intelligence",
      competition: {
        id: "Lomba Kompetensi Siswa (LKS) Dikmen Kota Surabaya",
        en: "Surabaya Student Competency Competition (LKS) Dikmen",
      },
      organizer: "MKKS Kota Surabaya",
      date: { id: "14–16 Desember 2026", en: "14–16 December 2026" },
      number: "50.500.5.7.10 / 6667 / 101.6.25 / 2026",
      year: 2026,
      image: "/img/awards/piagam-lks-desember-2026.jpg",
      width: 2000,
      height: 1414,
      alt: {
        id: "Piagam penghargaan Juara 3 Artificial Intelligence LKS Dikmen Kota Surabaya, Desember 2026",
        en: "Certificate for 3rd place in Artificial Intelligence at the Surabaya LKS Dikmen competition, December 2026",
      },
      description: {
        id: "Piagam penghargaan Juara 3 bidang Artificial Intelligence untuk SMKN 10 Surabaya pada LKS Dikmen Kota Surabaya, diterbitkan di Surabaya pada 16 Desember 2026.",
        en: "Certificate of 3rd place in Artificial Intelligence for SMKN 10 Surabaya at the Surabaya LKS Dikmen competition, issued in Surabaya on 16 December 2026.",
      },
    },
    {
      rank: "Juara 3",
      field: "Artificial Intelligence",
      competition: {
        id: "Lomba Kompetensi Siswa (LKS) Dikmen Kota Surabaya",
        en: "Surabaya Student Competency Competition (LKS) Dikmen",
      },
      organizer: "MKKS Kota Surabaya",
      date: { id: "9–11 Februari 2026", en: "9–11 February 2026" },
      number: "29 / 000.6.5.6 / 0720 / 101.6.25 / 2026",
      year: 2026,
      image: "/img/awards/piagam-lks-februari-2026.jpg",
      width: 2027,
      height: 1475,
      alt: {
        id: "Foto piagam penghargaan Juara 3 Artificial Intelligence LKS Dikmen Kota Surabaya, Februari 2026",
        en: "Photo of the 3rd place Artificial Intelligence certificate from the Surabaya LKS Dikmen competition, February 2026",
      },
      description: {
        id: "Piagam penghargaan Juara 3 bidang Artificial Intelligence untuk SMKN 10 Surabaya pada LKS Dikmen Kota Surabaya, diterbitkan di Surabaya pada 11 Februari 2026.",
        en: "Certificate of 3rd place in Artificial Intelligence for SMKN 10 Surabaya at the Surabaya LKS Dikmen competition, issued in Surabaya on 11 February 2026.",
      },
    },
  ],
};
