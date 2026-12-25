import type { Site } from "./schema";

/**
 * Data asli pemilik (Fase 6, issue #13) — disusun dari dokumentasi sertifikat,
 * piagam, dan repositori publik pemilik. Koreksi pemilik tetap dimungkinkan
 * (lokasi, status, dan teks manifesto adalah draf yang perlu ditinjau).
 */
export const DATA_CONTOH = false;

export const site: Site = {
  name: "Alfairuz Atthariq Satria",
  role: "Siswa Kelas XII RPL · Pengembang Web & AI",
  positioning: {
    id: "Siswa RPL yang membangun aplikasi web dan bereksperimen dengan AI untuk kebutuhan nyata",
    en: "An RPL student building web apps and experimenting with AI for real needs",
  },
  status: {
    id: "Siswa kelas XII — terbuka untuk kerja part-time & magang",
    en: "Grade-12 student — open to part-time work & internships",
  },
  location: "Surabaya, Jawa Timur",
  institution: "SMKN 10 Surabaya — RPL · XII RPL 1",
  focus: {
    id: "Aplikasi web fullstack & eksperimen AI",
    en: "Fullstack web apps & AI experiments",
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
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/fairuzzz-undefined-646466419",
      handle: "fairuzzz-undefined",
    },
    {
      label: "Instagram",
      url: "https://www.instagram.com/al_fayruzz",
      handle: "@al_fayruzz",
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
      "Saya Alfairuz Atthariq Satria, siswa kelas XII RPL 1 di SMKN 10 Surabaya. Di sekolah saya belajar rekayasa perangkat lunak: membangun aplikasi web, merapikan alur data, dan menulis kode yang bisa dibaca orang lain tanpa perlu penjelasan panjang.",
      "Di luar kelas saya tertarik pada kecerdasan buatan dan machine learning. Pada 2026 saya dua kali meraih Juara 3 LKS bidang Artificial Intelligence tingkat Kota Surabaya bersama rekan tim — Februari dan Desember — sambil menyambi proyek pribadi kecil-kecilan yang bisa dilihat di GitHub saya.",
      "Saya menjalani PKL di Direktorat Pendidikan Sarjana dan Pascasarjana ITS (2 Februari – 30 April 2026) dan di PT. Daksa Indonesia Konsultan, Surabaya (29 Juli – 16 Oktober 2026). Setelah lulus saya berencana kuliah sambil mencari kerja part-time; di waktu luang saya bermain basket dan bereksplorasi hal baru.",
    ],
    facts: [
      { label: "Lokasi", value: "Surabaya, Jawa Timur" },
      { label: "Institusi", value: "SMKN 10 Surabaya — XII RPL 1" },
      { label: "Sedang belajar", value: "Kecerdasan buatan & machine learning" },
      { label: "Rencana setelah lulus", value: "Kuliah sambil kerja part-time" },
      { label: "Hobi", value: "Basket & eksplorasi hal baru" },
    ],
  },
  skills: [
    { name: "Bahasa & Framework", context: "Fondasi semua aplikasi", items: ["TypeScript", "PHP", "Python", "Dart"] },
    { name: "Framework & Antarmuka", context: "Web dan mobile", items: ["Next.js", "React", "Flutter", "Tailwind CSS"] },
    { name: "Data & Backend", context: "Tampilan dan alur layanan", items: ["MySQL", "Dashboard", "CRUD", "REST API"] },
    { name: "Alat & Alur Kerja", context: "Pekerjaan yang bisa ditelusuri", items: ["Git", "GitHub", "Vercel"] },
    { name: "Kecerdasan Buatan", context: "Sedang dipelajari — dibuktikan dua kali di LKS AI", items: ["Konsep AI/ML", "Klasifikasi", "Otomasi tugas berulang"] },
  ],
  journey: [
    { year: 2026, title: "Juara 3 LKS Artificial Intelligence — Desember 2026", organization: "LKS Dikmen Kota Surabaya · tingkat kota · bersama rekan tim", description: "Juara 3 bidang kecerdasan buatan — untuk kedua kalinya pada 2026 — pada Lomba Kompetensi Siswa Dikmen Kota Surabaya; piagam diterbitkan 16 Desember 2026." },
    { year: 2026, title: "PKL di PT. Daksa Indonesia Konsultan", organization: "Jl. Ngagel Jaya Tengah VI No.11, Surabaya, Jawa Timur, Indonesia · 29 Juli – 16 Oktober 2026", description: "Periode praktik kerja lapangan kedua di perusahaan konsultan di Surabaya, setelah PKL di ITS pada awal tahun." },
    { year: 2026, title: "Juara 3 LKS Artificial Intelligence — Februari 2026", organization: "LKS Dikmen Kota Surabaya · tingkat kota · bersama rekan tim", description: "Juara 3 bidang kecerdasan buatan pada Lomba Kompetensi Siswa Dikmen Kota Surabaya; piagam diterbitkan 11 Februari 2026." },
    { year: 2026, title: "PKL di ITS", organization: "Direktorat Pendidikan Sarjana & Pascasarjana ITS · 2 Feb – 30 Apr 2026", description: "Mengerjakan layanan KTM hilang/rusak berbasis PHP CRUD dan layanan akademik mahasiswa." },
    { year: 2026, title: "Aplikasi FamVault", organization: "Proyek pribadi · Next.js · famvault-next.vercel.app", description: "Dashboard keuangan keluarga dengan transaksi, produk, hutang, dan rekap saldo mingguan." },
    { year: 2026, title: "Belajar AI & machine learning", organization: "Mandiri · sambil mengerjakan proyek pribadi", description: "Mendalami kecerdasan buatan dan pembelajaran mesin di luar jam sekolah, di samping proyek-proyek web pribadi." },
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
        id: "Piagam penghargaan Juara 3 bidang Artificial Intelligence untuk SMKN 10 Surabaya pada LKS Dikmen Kota Surabaya, diraih bersama satu rekan tim dan diterbitkan 16 Desember 2026.",
        en: "Certificate of 3rd place in Artificial Intelligence for SMKN 10 Surabaya at the Surabaya LKS Dikmen competition, earned with one teammate and issued on 16 December 2026.",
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
        id: "Piagam penghargaan Juara 3 bidang Artificial Intelligence untuk SMKN 10 Surabaya pada LKS Dikmen Kota Surabaya, diraih bersama satu rekan tim dan diterbitkan 11 Februari 2026.",
        en: "Certificate of 3rd place in Artificial Intelligence for SMKN 10 Surabaya at the Surabaya LKS Dikmen competition, earned with one teammate and issued on 11 February 2026.",
      },
    },
  ],
};
