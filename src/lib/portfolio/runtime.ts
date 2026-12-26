import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

declare global {
  interface Window {
    __portfolioCleanup?: () => void;
    __portfolioRuntimeActive?: boolean;
  }
}

export type Lang = 'en' | 'id';

export interface LocalizedText {
  en: string;
  id: string;
}

export interface LocalizedList {
  en: string[];
  id: string[];
}

export interface SkillItem {
  name: string;
  level: number;
  tag: string;
}

export interface SkillDomain {
  eyebrow: string;
  count: string;
  title: LocalizedText;
  desc: LocalizedText;
  items: SkillItem[];
}

export interface Exhibit {
  index: string;
  counter: string;
  year: string;
  category: string;
  status: string;
  cover: string;
  title: string;
  summary: LocalizedText;
  highlights: LocalizedList;
  stack: string[];
  url: string;
}

export interface Milestone {
  id: string;
  category: string;
  typeLabel: LocalizedText;
  date: LocalizedText;
  shortDate: string;
  title: LocalizedText;
  org: string;
  summary: LocalizedText;
  outcomes: LocalizedList;
  tags: string[];
  link: string;
  linkType: string;
}

export function initPortfolioRuntime(): () => void {
  // Guard anti init ganda (mis. StrictMode dev): listener & bunyi tidak berlipat.
  if (window.__portfolioRuntimeActive) return () => {};
  window.__portfolioRuntimeActive = true;
  gsap.registerPlugin(ScrollTrigger);

      const i18n: Record<Lang, Record<string, string>> = {
        en: {
          nav_person: 'Person', nav_craft: 'Craft', nav_work: 'Project', nav_timeline: 'Timeline', nav_connect: 'Connect',
          nav_cta: 'Say hello', back_home: 'Overview', open_timeline: 'Open interactive timeline',
          hero_status: 'Open to part-time & internships',
          hero_subtitle: 'Grade-12 Software Engineering (RPL) Student · Web & AI Developer',
          hero_lead: 'Building lightweight Next.js and PHP interfaces, validated service workflows, and practical AI experiments from Surabaya.',
          hero_cta_projects: 'View projects', hero_cta_cv: 'Download CV',
          spec_inst_label: 'Institution', spec_honours_label: 'Honours',
          spec_honours_val: '2× 3rd Place LKS AI Surabaya (2026)',
          copy_btn: 'Copy', copied_btn: 'Copied',
          person_tag: 'INDEX & MANIFESTO',
          manifesto_quote: '“Good code is read by humans first, machines second.”',
          person_bio_1: 'I am a Grade-12 Software Engineering (XII RPL 1) student at SMKN 10 Surabaya. At school I focus on building reliable web applications, structuring clean data flows, and writing code that teammates can read without lengthy explanations.',
          person_bio_2: 'Outside class, I explore artificial intelligence and machine learning—earning 3rd Place twice at the 2026 Surabaya LKS AI competition—alongside two industry internships at ITS and PT. Daksa Indonesia Konsultan.',
          pillar_1_title: 'Interfaces', pillar_1_desc: 'Lightweight Next.js and PHP interfaces that stay clear and responsive on every screen size.',
          pillar_2_title: 'Workflows', pillar_2_desc: 'CRUD flows and public service processes that are simple, validated, and easy to maintain.',
          pillar_3_title: 'Experiments', pillar_3_desc: 'City-level AI experiments: classification models and automation of repetitive tasks.',
          craft_heading: 'Systems, Languages & Capabilities',
          craft_desc: 'Select any domain index below to inspect the active stack, frameworks, and tools used across school, internship, and personal builds.',
          dom_0: 'Languages & Core', dom_1: 'Frameworks & UI', dom_2: 'Data & Backend', dom_3: 'Tools & Workflow', dom_4: 'Artificial Intelligence',
          exhibit_spec_label: 'ENGINEERING SPECIFICATION', exhibit_highlights_label: 'KEY HIGHLIGHTS', exhibit_cta: 'View project',
          exhibit_inspect: 'Quick inspect', inspect_overlay: 'QUICK INSPECT ↗', work_scroll_hint: 'SCROLL TO TRANSITION · 5 PROJECTS', work_heading: '03 // THE PROJECT',
          ov_tl_heading: 'Internships, Competitions & Education',
          ov_f_all: 'All', ov_f_intern: 'Internships', ov_f_award: 'Awards', ov_f_edu: 'Education',
          award_1_title: '3rd Place — LKS Artificial Intelligence',
          award_1_desc: 'Surabaya Student Competency Competition (LKS) Dikmen for SMKN 10 Surabaya, earned with one teammate.',
          award_2_title: '3rd Place — LKS Artificial Intelligence',
          award_2_desc: 'First 2026 city-level LKS Dikmen podium in Artificial Intelligence for SMKN 10 Surabaya, earned with one teammate.',
          view_cert: 'View certificate', view_proj: 'View project',
          connect_tag: 'AN OPEN INVITATION', connect_heading: 'Let’s begin a conversation.',
          connect_lead: 'Have a part-time role, internship, or web project in mind? One short paragraph is enough.',
          form_title: 'Send a note', form_topic: 'Topic', form_name: 'Name *', form_email: 'Your email', form_msg: 'Message *',
          form_direct: 'Direct — no intermediaries', form_submit: 'Transmit note', back_top: 'Back to top',
          err_name_req: 'Please enter your name or team.', err_name_min: 'Name must be at least 2 characters.',
          err_email_req: 'Please enter your email address.', err_email_inv: 'Enter a valid email (e.g. name@company.com).',
          err_msg_req: 'Please write a short message.', err_msg_min: 'Message must be at least 10 characters.',
          form_sending: 'Transmitting...', form_success_title: 'Note received & queued.',
          form_success_desc: 'Thanks for reaching out! Your message summary is logged below and ready for direct email dispatch.',
          form_success_reset: 'Send another note', form_success_mailto: 'Open in mail app',
          tl_title: 'Experience, Internships & Milestones',
          tl_lead: 'A chronological index of industry internships, city-level AI competition awards, and independent software engineering milestones from SMKN 10 Surabaya.',
          stat_interns: 'Internships', stat_awards: 'LKS AI Awards', stat_records: 'Records',
          f_all: 'All (06)', f_intern: 'Internships (02)', f_award: 'Awards (02)', f_edu: 'Education & Projects (02)',
          insp_deliverables: 'KEY OUTCOMES & DETAILS'
        },
        id: {
          nav_person: 'Profil', nav_craft: 'Keahlian', nav_work: 'Proyek', nav_timeline: 'Linimasa', nav_connect: 'Kontak',
          nav_cta: 'Sapa saya', back_home: 'Beranda', open_timeline: 'Buka linimasa interaktif',
          hero_status: 'Terbuka untuk part-time & magang',
          hero_subtitle: 'Siswa Kelas XII RPL · Pengembang Web & AI',
          hero_lead: 'Membangun antarmuka Next.js dan PHP yang ringan, alur layanan tervalidasi, serta eksperimen AI terapan dari Surabaya.',
          hero_cta_projects: 'Lihat proyek', hero_cta_cv: 'Unduh CV',
          spec_inst_label: 'Institusi', spec_honours_label: 'Prestasi',
          spec_honours_val: '2× Juara 3 LKS AI Surabaya (2026)',
          copy_btn: 'Salin', copied_btn: 'Tersalin',
          person_tag: 'INDEKS & MANIFESTO',
          manifesto_quote: '“Kode yang baik dibaca oleh manusia terlebih dahulu, baru oleh mesin.”',
          person_bio_1: 'Saya siswa kelas XII Rekayasa Perangkat Lunak (XII RPL 1) di SMKN 10 Surabaya. Di sekolah saya fokus membangun aplikasi web yang rapi, merancang alur data terstruktur, dan menulis kode yang mudah dibaca rekan tim.',
          person_bio_2: 'Di luar jam sekolah, saya mendalami AI dan machine learning—meraih Juara 3 dua kali di LKS AI Kota Surabaya 2026—serta menjalani dua periode PKL di ITS dan PT. Daksa Indonesia Konsultan.',
          pillar_1_title: 'Antarmuka', pillar_1_desc: 'Antarmuka Next.js dan PHP yang ringan, jernih, dan responsif di setiap ukuran layar.',
          pillar_2_title: 'Alur Data', pillar_2_desc: 'Alur CRUD dan layanan publik yang sederhana, tervalidasi, dan mudah dikembangkan.',
          pillar_3_title: 'Eksperimen AI', pillar_3_desc: 'Eksperimen AI tingkat kota: model klasifikasi dan otomasi tugas berulang.',
          craft_heading: 'Sistem, Bahasa & Kapabilitas',
          craft_desc: 'Pilih domain di bawah untuk memeriksa stack, framework, dan alat yang digunakan di proyek sekolah, PKL, dan riset pribadi.',
          dom_0: 'Bahasa & Inti', dom_1: 'Framework & Antarmuka', dom_2: 'Data & Backend', dom_3: 'Alat & Alur Kerja', dom_4: 'Kecerdasan Buatan',
          exhibit_spec_label: 'SPESIFIKASI REKAYASA', exhibit_highlights_label: 'SOROTAN UTAMA', exhibit_cta: 'Lihat proyek',
          exhibit_inspect: 'Pratinjau cepat', inspect_overlay: 'PRATINJAU CEPAT ↗', work_scroll_hint: 'SCROLL UNTUK TRANSISI · 5 PROYEK', work_heading: '03 // PROYEK',
          ov_tl_heading: 'Pengalaman PKL, Kompetisi & Pendidikan',
          ov_f_all: 'Semua', ov_f_intern: 'PKL', ov_f_award: 'Penghargaan', ov_f_edu: 'Pendidikan',
          award_1_title: 'Juara 3 — LKS Artificial Intelligence',
          award_1_desc: 'Lomba Kompetensi Siswa (LKS) Dikmen Kota Surabaya untuk SMKN 10 Surabaya, diraih bersama satu rekan tim.',
          award_2_title: 'Juara 3 — LKS Artificial Intelligence',
          award_2_desc: 'Podium LKS Dikmen tingkat Kota Surabaya pertama pada 2026 di bidang Artificial Intelligence bersama satu rekan tim.',
          view_cert: 'Lihat sertifikat', view_proj: 'Lihat proyek',
          connect_tag: 'UNDANGAN TERBUKA', connect_heading: 'Mari mulai percakapan.',
          connect_lead: 'Ada peluang magang, kerja part-time, atau proyek web? Satu paragraf singkat sudah cukup.',
          form_title: 'Kirim catatan', form_topic: 'Topik', form_name: 'Nama *', form_email: 'Email Anda *', form_msg: 'Pesan *',
          form_direct: 'Langsung — tanpa perantara', form_submit: 'Kirim catatan', back_top: 'Kembali ke atas',
          err_name_req: 'Masukkan nama atau tim Anda.', err_name_min: 'Nama minimal 2 karakter.',
          err_email_req: 'Masukkan alamat email Anda.', err_email_inv: 'Format email tidak valid (contoh: nama@perusahaan.com).',
          err_msg_req: 'Tulis pesan singkat terlebih dahulu.', err_msg_min: 'Pesan minimal 10 karakter.',
          form_sending: 'Mengirim...', form_success_title: 'Catatan diterima & siap dikirim.',
          form_success_desc: 'Terima kasih sudah menghubungi! Ringkasan pesan Anda tercatat di bawah dan siap dikirim langsung via email.',
          form_success_reset: 'Kirim catatan lain', form_success_mailto: 'Buka di aplikasi email',
          tl_title: 'Pengalaman, PKL & Linimasa',
          tl_lead: 'Indeks kronologis pengalaman PKL industri, prestasi LKS AI tingkat kota, serta pencapaian rekayasa perangkat lunak dari SMKN 10 Surabaya.',
          stat_interns: 'Periode PKL', stat_awards: 'Juara LKS AI', stat_records: 'Catatan',
          f_all: 'Semua (06)', f_intern: 'PKL (02)', f_award: 'Penghargaan (02)', f_edu: 'Pendidikan & Proyek (02)',
          insp_deliverables: 'HASIL UTAMA & RINCIAN'
        }
      };

      const domains: SkillDomain[] = [
        { eyebrow: 'DOMAIN SPEC // FRAGMENT 01', count: '04 ENTRIES', title: { en: 'Languages & Core', id: 'Bahasa & Inti' }, desc: { en: 'Foundation languages for web apps, academic services, and AI scripting.', id: 'Bahasa fondasi untuk aplikasi web, layanan akademik, dan skrip AI.' }, items: [{ name: 'TypeScript', level: 88, tag: 'PROD' }, { name: 'PHP', level: 85, tag: 'PROD' }, { name: 'Python', level: 82, tag: 'AI/ML' }, { name: 'Dart', level: 74, tag: 'MOBILE' }] },
        { eyebrow: 'DOMAIN SPEC // FRAGMENT 02', count: '04 ENTRIES', title: { en: 'Frameworks & UI', id: 'Framework & Antarmuka' }, desc: { en: 'Web and mobile interface frameworks for responsive, structured products.', id: 'Framework web dan mobile untuk antarmuka yang responsif dan terstruktur.' }, items: [{ name: 'Next.js', level: 90, tag: 'CORE' }, { name: 'React', level: 88, tag: 'CORE' }, { name: 'Flutter', level: 75, tag: 'MOBILE' }, { name: 'Tailwind CSS', level: 92, tag: 'UI' }] },
        { eyebrow: 'DOMAIN SPEC // FRAGMENT 03', count: '04 ENTRIES', title: { en: 'Data & Backend', id: 'Data & Backend' }, desc: { en: 'Relational databases, validated CRUD flows, and clean API integration.', id: 'Basis data relasional, alur CRUD tervalidasi, dan integrasi REST API.' }, items: [{ name: 'MySQL', level: 86, tag: 'DB' }, { name: 'Dashboard', level: 88, tag: 'SYSTEM' }, { name: 'CRUD', level: 92, tag: 'FLOW' }, { name: 'REST API', level: 84, tag: 'API' }] },
        { eyebrow: 'DOMAIN SPEC // FRAGMENT 04', count: '03 ENTRIES', title: { en: 'Tools & Workflow', id: 'Alat & Alur Kerja' }, desc: { en: 'Traceable version control and continuous deployment workflows.', id: 'Kontrol versi yang dapat ditelusuri dan alur deployment berkelanjutan.' }, items: [{ name: 'Git', level: 88, tag: 'VCS' }, { name: 'GitHub', level: 90, tag: 'REPO' }, { name: 'Vercel', level: 86, tag: 'DEPLOY' }] },
        { eyebrow: 'DOMAIN SPEC // FRAGMENT 05', count: '03 ENTRIES', title: { en: 'Artificial Intelligence', id: 'Kecerdasan Buatan' }, desc: { en: 'Applied AI/ML exploration — proven twice at Surabaya LKS AI 2026.', id: 'Eksplorasi AI/ML terapan — dibuktikan dua kali di LKS AI Surabaya 2026.' }, items: [{ name: 'AI / ML Concepts', level: 84, tag: 'LKS 3RD' }, { name: 'Classification', level: 82, tag: 'MODEL' }, { name: 'Task Automation', level: 80, tag: 'AGENT' }] }
      ];

      const exhibits: Exhibit[] = [
        { index: 'EXHIBIT // 01', counter: '01 / 05', year: '2026', category: 'WEB · 2026', status: 'IN PROGRESS', cover: '/images/projects/layanan-ktm-pengganti.webp', title: 'Layanan KTM Pengganti', summary: { en: 'Replacement student ID requests (lost/damaged) for ITS academic services — no login required, just the student number.', id: 'Layanan permohonan KTM pengganti (hilang/rusak) untuk layanan akademik ITS — tanpa login, cukup masukkan NRP mahasiswa.' }, highlights: { en: ['Built during ITS internship for Directorate of Academic Services', 'Zero-friction student lookup via student ID number', 'Validated PHP & MySQL CRUD pipeline'], id: ['Dibangun saat PKL di Direktorat Pendidikan ITS', 'Pencarian mahasiswa langsung menggunakan NRP tanpa login', 'Alur CRUD PHP & MySQL yang tervalidasi'] }, stack: ['PHP', 'CRUD', 'MySQL'], url: 'https://alfairuz-portofolio.vercel.app/en/work/layanan-ktm-pengganti' },
        { index: 'EXHIBIT // 02', counter: '02 / 05', year: '2026', category: 'WEB · 2026', status: 'RELEASED', cover: '/images/projects/famvault.webp', title: 'FamVault — Keuangan Keluarga', summary: { en: 'Family finance dashboard: transactions, products, debts, and weekly balance in one unified view.', id: 'Dashboard keuangan keluarga: transaksi, produk, hutang, dan rekap saldo mingguan dalam satu tampilan.' }, highlights: { en: ['Weekly balance recap & debt tracking in one interface', 'Strongly typed Next.js & TypeScript architecture', 'Deployed live on Vercel (famvault-next.vercel.app)'], id: ['Rekap saldo mingguan dan pencatatan hutang dalam satu layar', 'Arsitektur Next.js & TypeScript yang terstruktur', 'Aktif di Vercel (famvault-next.vercel.app)'] }, stack: ['Next.js', 'TypeScript', 'React'], url: 'https://alfairuz-portofolio.vercel.app/en/work/famvault' },
        { index: 'EXHIBIT // 03', counter: '03 / 05', year: '2026', category: 'WEB · 2026', status: 'RELEASED', cover: '/images/projects/izin-satset.webp', title: 'Izin Satset — Perizinan Bangunan', summary: { en: 'Building permit (PBG) consultancy website: a guided process with tidy, measurable documentation.', id: 'Website konsultasi perizinan bangunan (PBG): alur terpandu dengan dokumentasi yang rapi dan terukur.' }, highlights: { en: ['Step-by-step permit guidance for clients', 'Clean responsive layout with Tailwind CSS', 'Production-ready Next.js & TypeScript build'], id: ['Panduan langkah demi langkah untuk kebutuhan perizinan klien', 'Tata letak responsif dengan Tailwind CSS', 'Build produksi menggunakan Next.js & TypeScript'] }, stack: ['Next.js', 'TypeScript', 'Tailwind CSS'], url: 'https://alfairuz-portofolio.vercel.app/en/work/izin-satset' },
        { index: 'EXHIBIT // 04', counter: '04 / 05', year: '2026', category: 'AI & WEB · 2026', status: 'PROTOTYPE', cover: '/images/projects/project-develop-center.webp', title: 'Project Develop Center — AI Command', summary: { en: 'A personal command center for monitoring AI agents across multiple GitHub projects in one dashboard.', id: 'Command center pribadi untuk memantau agen AI di banyak proyek GitHub dalam satu dashboard.' }, highlights: { en: ['Centralized multi-repo agent status monitoring', 'Designed for rapid developer triage', 'Modular Next.js & TypeScript component architecture'], id: ['Pemantauan status agen lintas repositori GitHub secara terpusat', 'Dirancang untuk triase pengembang yang cepat', 'Arsitektur komponen Next.js & TypeScript modular'] }, stack: ['Next.js', 'TypeScript', 'Tailwind CSS'], url: 'https://alfairuz-portofolio.vercel.app/en/work/project-develop-center' },
        { index: 'EXHIBIT // 05', counter: '05 / 05', year: '2025', category: 'WEB · 2025', status: 'PROTOTYPE', cover: '/images/projects/kedai-seruni.webp', title: 'Kedai Seruni — Website Kopi Surabaya', summary: { en: 'Migrated from native HTML/CSS/JS to Next.js — data-driven menu, interactive cart, and WhatsApp checkout.', id: 'Website Kedai Seruni dimigrasi dari HTML/CSS/JS ke Next.js — berbasis data, dengan keranjang dan checkout WhatsApp.' }, highlights: { en: ['Full migration from static HTML to data-driven Next.js', 'Interactive cart state with direct WhatsApp order summary', 'Built for local Surabaya coffee shop brand'], id: ['Migrasi penuh dari HTML statis ke Next.js berbasis data', 'Keranjang interaktif dengan ringkasan pesanan langsung ke WhatsApp', 'Dirancang untuk kedai kopi lokal Surabaya'] }, stack: ['Next.js', 'React', 'TypeScript'], url: 'https://alfairuz-portofolio.vercel.app/en/work/kedai-seruni' }
      ];

      const milestones: Milestone[] = [
        { id: 'lks-dec-2026', category: 'award', typeLabel: { en: 'AWARD', id: 'PENGHARGAAN' }, date: { en: '14–16 DECEMBER 2026', id: '14–16 DESEMBER 2026' }, shortDate: 'DEC 2026', title: { en: '3rd Place — LKS Artificial Intelligence', id: 'Juara 3 — LKS Artificial Intelligence' }, org: 'MKKS Kota Surabaya · SMKN 10 Surabaya', summary: { en: 'Second 2026 podium in Artificial Intelligence at the Surabaya Student Competency Competition (LKS Dikmen), earned with one teammate.', id: 'Meraih Juara 3 bidang Kecerdasan Buatan untuk kedua kalinya pada 2026 di LKS Dikmen Kota Surabaya bersama satu rekan tim.' }, outcomes: { en: ['Certificate No. 50.500.5.7.10 / 6667 / 101.6.25 / 2026', 'Applied machine learning classification & task automation under competition constraints', 'Represented SMKN 10 Surabaya at city-level Dikmen competition'], id: ['Nomor Piagam: 50.500.5.7.10 / 6667 / 101.6.25 / 2026', 'Penerapan klasifikasi machine learning & otomasi tugas di bawah batas waktu lomba', 'Mewakili SMKN 10 Surabaya di tingkat LKS Dikmen Kota Surabaya'] }, tags: ['Artificial Intelligence', 'Classification', 'LKS Surabaya'], link: '/images/awards/piagam-lks-desember-2026.webp', linkType: 'cert' },
        { id: 'pkl-daksa-2026', category: 'internship', typeLabel: { en: 'INTERNSHIP', id: 'PKL INDUSTRI' }, date: { en: '29 JULY – 16 OCTOBER 2026', id: '29 JULI – 16 OKTOBER 2026' }, shortDate: 'JUL – OCT 2026', title: { en: 'Internship — PT. Daksa Indonesia Konsultan', id: 'PKL — PT. Daksa Indonesia Konsultan' }, org: 'Jl. Ngagel Jaya Tengah VI No.11, Surabaya', summary: { en: 'Second industry internship period at a consulting firm in Surabaya, following the earlier academic systems internship at ITS.', id: 'Periode praktik kerja lapangan kedua di perusahaan konsultan di Surabaya, setelah menyelesaikan PKL pertama di ITS.' }, outcomes: { en: ['Built and refined consultancy web workflows in a professional team environment', 'Collaborated on client-facing documentation and structured UI delivery', 'Completed 11-week on-site engineering placement in Surabaya'], id: ['Mengembangkan dan merapikan alur kerja web perusahaan konsultan dalam tim profesional', 'Berkolaborasi pada dokumentasi klien dan pengiriman antarmuka terstruktur', 'Menyelesaikan penempatan PKL 11 minggu di Surabaya'] }, tags: ['Web Development', 'Consultancy', 'Surabaya'], link: 'https://alfairuz-portofolio.vercel.app/en#perjalanan', linkType: 'proj' },
        { id: 'lks-feb-2026', category: 'award', typeLabel: { en: 'AWARD', id: 'PENGHARGAAN' }, date: { en: '9–11 FEBRUARY 2026', id: '9–11 FEBRUARI 2026' }, shortDate: 'FEB 2026', title: { en: '3rd Place — LKS Artificial Intelligence', id: 'Juara 3 — LKS Artificial Intelligence' }, org: 'MKKS Kota Surabaya · SMKN 10 Surabaya', summary: { en: 'First 2026 city-level LKS Dikmen podium in Artificial Intelligence for SMKN 10 Surabaya, earned alongside one teammate.', id: 'Podium pertama pada 2026 di LKS Dikmen Kota Surabaya bidang Kecerdasan Buatan untuk SMKN 10 Surabaya bersama satu rekan tim.' }, outcomes: { en: ['Certificate No. 29 / 000.6.5.6 / 0720 / 101.6.25 / 2026', 'Validated foundational Python & AI/ML problem solving in competitive evaluation', 'Issued 11 February 2026 by MKKS Kota Surabaya'], id: ['Nomor Piagam: 29 / 000.6.5.6 / 0720 / 101.6.25 / 2026', 'Membuktikan penguasaan Python & pemecahan masalah AI/ML dalam evaluasi kompetitif', 'Diterbitkan 11 Februari 2026 oleh MKKS Kota Surabaya'] }, tags: ['Python', 'AI / ML', 'LKS Surabaya'], link: '/images/awards/piagam-lks-februari-2026.webp', linkType: 'cert' },
        { id: 'pkl-its-2026', category: 'internship', typeLabel: { en: 'INTERNSHIP', id: 'PKL INDUSTRI' }, date: { en: '2 FEBRUARY – 30 APRIL 2026', id: '2 FEBRUARI – 30 APRIL 2026' }, shortDate: 'FEB – APR 2026', title: { en: 'Internship — Institut Teknologi Sepuluh Nopember', id: 'PKL — Institut Teknologi Sepuluh Nopember (ITS)' }, org: 'Direktorat Pendidikan Sarjana & Pascasarjana ITS', summary: { en: 'Engineered the Layanan KTM Pengganti web application for lost or damaged student ID requests using PHP, MySQL, and validated CRUD flows.', id: 'Membangun aplikasi web Layanan KTM Pengganti (hilang/rusak) untuk layanan akademik mahasiswa ITS berbasis PHP, MySQL, dan CRUD tervalidasi.' }, outcomes: { en: ['Designed zero-login student request flow using student ID number (NRP)', 'Built structured MySQL schema & PHP CRUD handlers for academic staff', 'Delivered practical campus service tooling during 3-month placement'], id: ['Merancang alur permohonan mahasiswa tanpa login cukup dengan NRP', 'Membangun skema MySQL dan handler CRUD PHP untuk staf akademik', 'Menghadirkan layanan kampus yang praktis selama 3 bulan PKL'] }, tags: ['PHP', 'MySQL', 'CRUD', 'ITS Surabaya'], link: 'https://alfairuz-portofolio.vercel.app/en/work/layanan-ktm-pengganti', linkType: 'proj' },
        { id: 'famvault-ai-2026', category: 'education', typeLabel: { en: 'BUILD & STUDY', id: 'KARYA & RISET' }, date: { en: '2026 · PERSONAL', id: '2026 · MANDIRI' }, shortDate: '2026', title: { en: 'FamVault & Independent AI/ML Exploration', id: 'Aplikasi FamVault & Belajar AI/ML Mandiri' }, org: 'Personal Projects · Next.js & Python', summary: { en: 'Shipped FamVault (family finance dashboard with weekly balance, products, and debts) while studying AI & machine learning outside school hours.', id: 'Merilis FamVault (dashboard keuangan keluarga dengan saldo mingguan, produk, dan hutang) sembari mendalami AI & machine learning di luar jam sekolah.' }, outcomes: { en: ['Deployed FamVault with Next.js, TypeScript, and React (famvault-next.vercel.app)', 'Built Project Develop Center for monitoring AI agents across GitHub repos', 'Maintained active GitHub workflow alongside school and internships'], id: ['Merilis FamVault menggunakan Next.js, TypeScript, dan React (famvault-next.vercel.app)', 'Membangun Project Develop Center untuk memantau agen AI lintas repositori GitHub', 'Menjaga alur kerja GitHub aktif di sela sekolah dan PKL'] }, tags: ['Next.js', 'TypeScript', 'AI/ML'], link: 'https://alfairuz-portofolio.vercel.app/en/work/famvault', linkType: 'proj' },
        { id: 'smkn10-2024', category: 'education', typeLabel: { en: 'EDUCATION', id: 'PENDIDIKAN' }, date: { en: '2024 – 2026', id: '2024 – 2026' }, shortDate: '2024 – 2026', title: { en: 'SMKN 10 Surabaya — XII RPL 1', id: 'SMKN 10 Surabaya — XII RPL 1' }, org: 'Software Engineering (Rekayasa Perangkat Lunak)', summary: { en: 'Vocational Software Engineering track: building web interfaces, structuring relational databases, and writing readable, maintainable code.', id: 'Jurusan Rekayasa Perangkat Lunak: membangun antarmuka web, merapikan basis data relasional, dan menulis kode yang mudah dibaca.' }, outcomes: { en: ['Core languages: TypeScript, PHP, Python, Dart', 'Web & mobile frameworks: Next.js, React, Flutter, Tailwind CSS', 'Planning university study alongside part-time software engineering work'], id: ['Bahasa utama: TypeScript, PHP, Python, Dart', 'Framework web & mobile: Next.js, React, Flutter, Tailwind CSS', 'Berencana melanjutkan kuliah sambil bekerja part-time di bidang perangkat lunak'] }, tags: ['RPL', 'Fullstack', 'SMKN 10 Surabaya'], link: 'https://alfairuz-portofolio.vercel.app/en', linkType: 'proj' }
      ];

      // Frasa rotasi typewriter hero (frasa pertama = role statis sebelumnya).
      const HERO_ROLES: Record<Lang, string[]> = {
        id: [
          'Siswa Kelas XII RPL · Pengembang Web & AI',
          'Membangun antarmuka Next.js & PHP yang ringan',
          'Membangun alur layanan akademik ITS',
          'Eksperimen AI & Machine Learning',
          'Juara 3 LKS AI Kota Surabaya 2026'
        ],
        en: [
          'Grade-12 Software Engineering (RPL) Student · Web & AI Developer',
          'Building lightweight Next.js & PHP interfaces',
          'Building ITS academic service workflows',
          'AI & Machine Learning experiments',
          '3rd Place — LKS AI Surabaya 2026'
        ]
      };

      let currentLang: Lang = 'id';
      let currentDomain = 0;
      let currentExhibit = 0;
      let currentFilter = 'all';
      let selectedId = milestones[0].id;

      const mobileToggle = document.getElementById('mobile-menu-toggle');
      const mobileDrawer = document.getElementById('mobile-nav-drawer');
      if (mobileToggle && mobileDrawer) {
        mobileToggle.addEventListener('click', () => {
          const isHidden = mobileDrawer.hidden;
          mobileDrawer.hidden = !isHidden;
          mobileToggle.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
          mobileToggle.textContent = isHidden ? 'CLOSE' : 'MENU';
        });
      }

      function switchView(view, scrollTarget?: string) {
        const overview = document.getElementById('view-overview');
        const timeline = document.getElementById('view-timeline');
        const tlBtn = document.getElementById('nav-timeline-btn');
        if (mobileDrawer && !mobileDrawer.hidden) {
          mobileDrawer.hidden = true;
          if (mobileToggle) {
            mobileToggle.setAttribute('aria-expanded', 'false');
            mobileToggle.textContent = 'MENU';
          }
        }
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (view === 'timeline') {
          overview.hidden = true;
          timeline.hidden = false;
          tlBtn.classList.add('is-active');
          tlBtn.classList.remove('text-dark-outline');
          // Refresh pill nav setelah view berganti (listener di init nav).
          requestAnimationFrame(() => window.dispatchEvent(new Event('portfolio:viewchange')));
          if (gsap && !reduced) {
            gsap.fromTo(timeline, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.32, ease: 'power3.out', clearProps: 'transform,opacity' });
          }
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          timeline.hidden = true;
          overview.hidden = false;
          tlBtn.classList.remove('is-active');
          tlBtn.classList.add('text-dark-outline');
          requestAnimationFrame(() => window.dispatchEvent(new Event('portfolio:viewchange')));
          if (gsap && !reduced && !scrollTarget) {
            gsap.fromTo(overview, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.32, ease: 'power3.out', clearProps: 'transform,opacity' });
          }
          if (scrollTarget) {
            const el = document.querySelector(scrollTarget);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }
      }

      document.querySelectorAll<HTMLButtonElement>('.nav-link').forEach(btn => {
        btn.addEventListener('click', () => switchView(btn.dataset.nav, btn.dataset.scroll));
      });
      document.getElementById('brand-home').addEventListener('click', () => switchView('overview'));
      document.getElementById('open-timeline-cta').addEventListener('click', () => switchView('timeline'));
      document.getElementById('back-to-overview').addEventListener('click', () => switchView('overview'));
      document.getElementById('back-top-btn').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

      function renderDomain(idx, animate) {
        currentDomain = idx;
        const d = domains[idx];
        document.getElementById('tray-eyebrow').textContent = d.eyebrow;
        document.getElementById('tray-count').textContent = d.count;
        document.getElementById('tray-title').textContent = d.title[currentLang];
        document.getElementById('tray-desc').textContent = d.desc[currentLang];
        const trayEl = document.getElementById('tray-items');
        trayEl.innerHTML = d.items.map((item, i) => `
          <div class="spotlight-card group rounded-sm bg-dark-surface-low border border-dark-outline-variant p-4 flex flex-col gap-3">
            <div class="flex items-center justify-between gap-2">
              <span class="font-body text-body-md text-dark-primary group-hover:text-dark-accent transition-colors">${item.name}</span>
              <span class="font-mono text-mono-sm text-dark-outline tabular-nums">0${i + 1}</span>
            </div>
            <div class="flex items-center justify-between gap-2 font-mono text-mono-sm uppercase">
              <span class="text-dark-accent">${item.tag}</span>
              <span class="text-dark-outline tabular-nums">${item.level}%</span>
            </div>
            <div class="w-full h-1 bg-dark-outline-variant rounded-full overflow-hidden">
              <div class="skill-bar-fill h-full bg-dark-accent origin-left" style="width: ${item.level}%"></div>
            </div>
          </div>
        `).join('');
        if (animate && gsap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          gsap.fromTo(trayEl.children, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.28, stagger: 0.05, ease: 'power2.out', clearProps: 'transform,opacity' });
          gsap.fromTo(trayEl.querySelectorAll('.skill-bar-fill'), { scaleX: 0 }, { scaleX: 1, duration: 0.5, stagger: 0.06, ease: 'power3.out', clearProps: 'transform' });
        }
        document.querySelectorAll<HTMLButtonElement>('.domain-tab').forEach((btn, i) => {
          const active = i === idx;
          btn.setAttribute('aria-selected', active ? 'true' : 'false');
          btn.className = active
            ? 'domain-tab btn-tactile px-4 py-2.5 rounded-sm bg-dark-accent text-dark-on-accent font-mono text-mono-sm uppercase'
            : 'domain-tab btn-tactile px-4 py-2.5 rounded-sm bg-dark-surface border border-dark-outline-variant text-dark-on-surface-variant hover:border-dark-accent font-mono text-mono-sm uppercase';
        });
      }

      function applyExhibitDom(idx) {
        currentExhibit = (idx + exhibits.length) % exhibits.length;
        const ex = exhibits[currentExhibit];
        // Layout selang-seling per exhibit: ganjil visual kiri + spec kanan,
        // genap visual kanan + spec kiri. Class is-reverse diatur di sini
        // (CSS di globals.css hanya berlaku di desktop >=1024px).
        const stageEl = document.getElementById('exhibit-stage');
        if (stageEl && stageEl.children.length >= 2) {
          stageEl.children[0].classList.add('exhibit-visual');
          stageEl.children[1].classList.add('exhibit-spec');
          stageEl.classList.toggle('is-reverse', currentExhibit % 2 === 1);
          stageEl.dataset.exhibitIndex = String(currentExhibit);
        }
        document.getElementById('exhibit-index-badge').textContent = ex.index;
        document.getElementById('exhibit-status-text').textContent = ex.status;
        document.getElementById('exhibit-category').textContent = ex.category;
        document.getElementById('exhibit-display-title').textContent = ex.title;
        document.getElementById('exhibit-counter').textContent = ex.counter;
        const counterRight = document.getElementById('exhibit-counter-right');
        if (counterRight) counterRight.textContent = ex.counter;
        document.getElementById('exhibit-year').textContent = ex.year;
        document.getElementById('exhibit-summary').textContent = ex.summary[currentLang];
        document.getElementById('exhibit-highlights').innerHTML = ex.highlights[currentLang]
          .map(h => `<li class="flex items-start gap-2"><span class="font-mono text-mono-sm text-dark-accent mt-0.5">—</span><span>${h}</span></li>`)
          .join('');
        document.getElementById('exhibit-stack').innerHTML = ex.stack
          .map(s => `<span class="px-2.5 py-1 rounded-sm bg-dark-surface border border-dark-outline-variant font-mono text-mono-sm uppercase text-dark-on-surface-variant hover:border-dark-accent hover:text-dark-accent transition-colors">${s}</span>`)
          .join('');
        document.querySelector<HTMLAnchorElement>('#exhibit-link').href = ex.url;
        document.querySelector<HTMLImageElement>('#exhibit-cover').src = ex.cover;
        document.querySelector<HTMLImageElement>('#exhibit-cover').alt = ex.title;
        document.getElementById('seq-current').textContent = '0' + (currentExhibit + 1);
        document.getElementById('seq-bar').style.width = ((currentExhibit + 1) / exhibits.length * 100) + '%';
        document.querySelectorAll<HTMLButtonElement>('.exhibit-pill').forEach((pill, i) => {
          const active = i === currentExhibit;
          pill.className = active
            ? 'exhibit-pill btn-tactile px-3.5 py-2 rounded-sm bg-dark-accent text-dark-on-accent font-mono text-mono-sm uppercase'
            : 'exhibit-pill btn-tactile px-3.5 py-2 rounded-sm bg-dark-surface-low border border-dark-outline-variant text-dark-on-surface-variant font-mono text-mono-sm uppercase hover:border-dark-accent';
        });
      }

      function renderExhibit(idx, animate, isScrub = false) {
        const nextIdx = (idx + exhibits.length) % exhibits.length;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const stage = document.getElementById('exhibit-stage');
        if (isScrub) {
          applyExhibitDom(nextIdx);
          if (gsap && stage) {
            gsap.killTweensOf(stage);
            gsap.set(stage, { opacity: 1, x: 0, scale: 1, clearProps: 'opacity,transform' });
          }
          return;
        }
        if (animate && nextIdx !== currentExhibit && gsap && !reduced) {
          const dir = nextIdx > currentExhibit ? 1 : -1;
          gsap.killTweensOf(stage);
          if (stage) {
            gsap.killTweensOf(stage.querySelectorAll('.exhibit-visual, .exhibit-spec'));
            // Matikan transisi CSS card selama GSAP berjalan (anti-lag), cabut setelah animasi selesai.
            stage.classList.add('exhibit-animating');
            gsap.delayedCall(1.15, () => stage.classList.remove('exhibit-animating'));
          }
          gsap.to(stage, {
            opacity: 0.5,
            x: dir * -20,
            scale: 0.992,
            duration: 0.2,
            ease: 'power2.inOut',
            overwrite: 'auto',
            onComplete: () => {
              applyExhibitDom(nextIdx);
              // Kedua card masuk dari sisi layout barunya (visual/spec saling
              // bertukar kiri-kanan) sehingga perpindahan terasa menyapu
              // mengikuti arah exhibit berikutnya, bukan sekadar fade.
              const visualCard = stage ? stage.querySelector('.exhibit-visual') : null;
              const specCard = stage ? stage.querySelector('.exhibit-spec') : null;
              const reverse = currentExhibit % 2 === 1;
              if (visualCard) {
                gsap.fromTo(visualCard,
                  { opacity: 0.35, x: reverse ? 64 : -64, scale: 0.985 },
                  { opacity: 1, x: 0, scale: 1, duration: 0.85, ease: 'power4.out', overwrite: 'auto', clearProps: 'transform,opacity' }
                );
              }
              if (specCard) {
                gsap.fromTo(specCard,
                  { opacity: 0.35, x: reverse ? -64 : 64, scale: 0.985 },
                  { opacity: 1, x: 0, scale: 1, duration: 0.85, delay: 0.08, ease: 'power4.out', overwrite: 'auto', clearProps: 'transform,opacity' }
                );
              }
              gsap.fromTo(stage,
                { opacity: 0.62, x: dir * 14, scale: 0.995 },
                { opacity: 1, x: 0, scale: 1, duration: 0.42, ease: 'power3.out', overwrite: 'auto', clearProps: 'transform,opacity' }
              );
              gsap.fromTo('#exhibit-highlights > li, #exhibit-stack > span',
                { opacity: 0, y: 10 },
                { opacity: 1, y: 0, duration: 0.34, stagger: 0.045, delay: 0.18, ease: 'power2.out', clearProps: 'transform,opacity' }
              );
            }
          });
        } else {
          applyExhibitDom(nextIdx);
          if (gsap && stage) {
            gsap.set(stage, { opacity: 1, clearProps: 'opacity' });
          }
        }
      }

      function getFiltered() {
        return currentFilter === 'all' ? milestones : milestones.filter(m => m.category === currentFilter);
      }

      function renderTimeline() {
        const list = getFiltered();
        if (!list.some(m => m.id === selectedId) && list.length > 0) selectedId = list[0].id;
        document.getElementById('visible-count').textContent = currentLang === 'id' ? `MENAMPILKAN 0${list.length} CATATAN` : `SHOWING 0${list.length} RECORDS`;
        document.getElementById('timeline-list').innerHTML = list.map(m => {
          const active = m.id === selectedId;
          return `
            <button type="button" role="option" aria-selected="${active ? 'true' : 'false'}" data-id="${m.id}" class="timeline-item btn-tactile w-full text-left rounded-sm p-5 border flex flex-col gap-2 ${active ? 'bg-dark-surface border-dark-accent' : 'bg-dark-surface-low border-dark-outline-variant hover:border-dark-accent'}">
              <div class="flex items-center justify-between gap-4">
                <span class="font-mono text-mono-sm uppercase text-dark-outline tabular-nums">${m.shortDate}</span>
                <span class="font-mono text-mono-sm uppercase ${active ? 'text-dark-accent' : 'text-dark-outline'}">${m.typeLabel[currentLang]}</span>
              </div>
              <h3 class="font-title text-title-md text-dark-primary">${m.title[currentLang]}</h3>
              <p class="font-body text-body-sm text-dark-on-surface-variant">${m.org}</p>
            </button>
          `;
        }).join('');
        document.querySelectorAll<HTMLButtonElement>('.timeline-item').forEach(btn => {
          btn.addEventListener('click', () => {
            selectedId = btn.dataset.id;
            renderTimeline();
            renderInspector(true);
          });
        });
      }

      function renderInspector(animate) {
        const list = getFiltered();
        const idx = Math.max(0, list.findIndex(m => m.id === selectedId));
        const m = list[idx] || milestones[0];
        document.getElementById('insp-ref').textContent = `RECORD // 0${idx + 1}`;
        document.getElementById('insp-type').textContent = m.typeLabel[currentLang];
        document.getElementById('insp-date').textContent = m.date[currentLang];
        document.getElementById('insp-title').textContent = m.title[currentLang];
        document.getElementById('insp-org').textContent = m.org;
        document.getElementById('insp-summary').textContent = m.summary[currentLang];
        document.getElementById('insp-counter').textContent = `0${idx + 1} / 0${list.length}`;
        document.getElementById('insp-outcomes').innerHTML = m.outcomes[currentLang].map(item => `<li class="flex items-start gap-2"><span class="font-mono text-mono-sm text-dark-accent mt-0.5">—</span><span>${item}</span></li>`).join('');
        document.getElementById('insp-tags').innerHTML = m.tags.map(t => `<span class="px-3 py-1 rounded-sm bg-dark-surface-low border border-dark-outline-variant font-mono text-mono-sm uppercase text-dark-on-surface-variant">${t}</span>`).join('');
        document.querySelector<HTMLAnchorElement>('#insp-link').href = m.link;
        document.getElementById('insp-link-label').textContent = m.linkType === 'cert' ? i18n[currentLang].view_cert : i18n[currentLang].view_proj;
        if (animate && gsap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          const card = document.getElementById('inspector-card');
          if (card) gsap.fromTo(card, { opacity: 0.4, y: 8 }, { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out', clearProps: 'transform,opacity' });
        }
      }

      let heroTypeTimer: ReturnType<typeof setTimeout> | null = null;
      function startHeroTypewriter() {
        const textEl = document.getElementById('hero-typewriter-text');
        if (!textEl) return;
        if (heroTypeTimer) { clearTimeout(heroTypeTimer); heroTypeTimer = null; }
        const phrases = HERO_ROLES[currentLang];
        const caret = document.querySelector('.hero-caret') as HTMLElement | null;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          textEl.textContent = phrases[0];
          if (caret) caret.style.display = 'none';
          return;
        }
        if (caret) caret.style.display = '';
        let phraseIdx = 0;
        let charIdx = 0;
        let deleting = false;
        const step = () => {
          const phrase = phrases[phraseIdx];
          if (!deleting) {
            charIdx++;
            textEl.textContent = phrase.slice(0, charIdx);
            if (charIdx === phrase.length) {
              deleting = true;
              heroTypeTimer = setTimeout(step, 1700);
              return;
            }
            heroTypeTimer = setTimeout(step, 45);
          } else {
            charIdx--;
            textEl.textContent = phrase.slice(0, charIdx);
            if (charIdx === 0) {
              deleting = false;
              phraseIdx = (phraseIdx + 1) % phrases.length;
              heroTypeTimer = setTimeout(step, 350);
              return;
            }
            heroTypeTimer = setTimeout(step, 22);
          }
        };
        textEl.textContent = '';
        heroTypeTimer = setTimeout(step, 400);
      }

      // --- Sound effects (WebAudio, tanpa asset) ---
      // Konteks audio hanya dibuat setelah gestur pengguna pertama (kebijakan
      // autoplay browser). Default ON, bisa dimatikan lewat toggle di header;
      // preferensi disimpan di localStorage.
      let audioCtx: AudioContext | null = null;
      let soundEnabled = true;
      try {
        soundEnabled = window.localStorage.getItem('portfolio-sound') !== 'off';
      } catch {
        soundEnabled = true;
      }
      function ensureAudioContext(): AudioContext | null {
        if (!soundEnabled) return null;
        try {
          if (!audioCtx) {
            const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
            if (!AC) return null;
            audioCtx = new AC();
          }
          if (audioCtx.state === 'suspended') void audioCtx.resume();
          return audioCtx;
        } catch {
          return null;
        }
      }
      function tone(freq: number, endFreq: number, dur: number, vol: number, delay = 0, type: OscillatorType = 'triangle') {
        const ctx = ensureAudioContext();
        if (!ctx) return;
        const t0 = ctx.currentTime + delay;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, t0);
        if (endFreq !== freq) osc.frequency.exponentialRampToValueAtTime(Math.max(30, endFreq), t0 + dur);
        gain.gain.setValueAtTime(0.0001, t0);
        gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t0);
        osc.stop(t0 + dur + 0.02);
      }
      function playSfx(kind: 'tick' | 'tab' | 'lang' | 'open' | 'close' | 'success' | 'error') {
        if (!soundEnabled) return;
        switch (kind) {
          case 'tab':
            tone(620, 620, 0.06, 0.04);
            tone(930, 930, 0.08, 0.04, 0.06);
            break;
          case 'lang':
            tone(520, 520, 0.06, 0.045);
            tone(780, 780, 0.09, 0.045, 0.07);
            break;
          case 'open':
            tone(320, 720, 0.18, 0.05, 0, 'sine');
            break;
          case 'close':
            tone(640, 240, 0.14, 0.045, 0, 'sine');
            break;
          case 'success':
            tone(660, 660, 0.07, 0.045);
            tone(880, 880, 0.07, 0.045, 0.07);
            tone(1320, 1320, 0.12, 0.045, 0.14);
            break;
          case 'error':
            tone(180, 140, 0.14, 0.05, 0, 'square');
            break;
          default:
            tone(740, 740, 0.05, 0.032);
        }
      }
      function syncSoundToggleUI() {
        const btn = document.getElementById('sound-toggle');
        if (!btn) return;
        const onIcon = document.getElementById('sound-icon-on');
        const offIcon = document.getElementById('sound-icon-off');
        if (onIcon) onIcon.hidden = !soundEnabled;
        if (offIcon) offIcon.hidden = soundEnabled;
        btn.setAttribute('aria-pressed', String(soundEnabled));
        btn.setAttribute('aria-label', soundEnabled ? 'Sound effects on' : 'Sound effects off');
      }

      // --- Click FX: retakan menyebar dari titik klik (canvas overlay) ---
      interface CrackBranch { pts: { x: number; y: number }[]; gold: boolean }
      interface Burst {
        x: number; y: number; t0: number; life: number; scale: number;
        branches: CrackBranch[];
        shards: { x: number; y: number; vx: number; vy: number; size: number; gold: boolean }[];
      }
      let fxCanvas: HTMLCanvasElement | null = null;
      let fxCtx: CanvasRenderingContext2D | null = null;
      let fxBursts: Burst[] = [];
      let fxRaf: number | null = null;
      let fxLastTs = 0;
      function ensureFxCanvas(): CanvasRenderingContext2D | null {
        if (!fxCanvas) {
          fxCanvas = document.createElement('canvas');
          fxCanvas.id = 'click-fx-canvas';
          fxCanvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:90;';
          document.body.appendChild(fxCanvas);
          fxCtx = fxCanvas.getContext('2d');
          const resizeFx = () => {
            if (!fxCanvas || !fxCtx) return;
            const dpr = Math.min(2, window.devicePixelRatio || 1);
            fxCanvas.width = window.innerWidth * dpr;
            fxCanvas.height = window.innerHeight * dpr;
            fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
          };
          resizeFx();
          window.addEventListener('resize', resizeFx);
        }
        return fxCtx;
      }
      function spawnClickFx(x: number, y: number, scale: number) {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const ctx = ensureFxCanvas();
        if (!ctx) return;
        const branchCount = scale >= 1.4 ? 12 : 9;
        const branches: CrackBranch[] = [];
        for (let i = 0; i < branchCount; i++) {
          const angle = (i / branchCount) * Math.PI * 2 + Math.random() * 0.6;
          const totalLen = (70 + Math.random() * 70) * scale;
          const segs = 5;
          const pts = [{ x, y }];
          let cx = x;
          let cy = y;
          for (let sIdx = 0; sIdx < segs; sIdx++) {
            const stepLen = (totalLen / segs) * (0.7 + Math.random() * 0.6);
            const jitter = (Math.random() - 0.5) * 10;
            cx += Math.cos(angle) * stepLen + Math.cos(angle + Math.PI / 2) * jitter;
            cy += Math.sin(angle) * stepLen + Math.sin(angle + Math.PI / 2) * jitter;
            pts.push({ x: cx, y: cy });
          }
          branches.push({ pts, gold: i % 3 === 0 });
        }
        const shards = Array.from({ length: 7 }, (_, i) => {
          const a = (i / 7) * Math.PI * 2 + Math.random() * 0.8;
          const sp = (40 + Math.random() * 90) * scale;
          return { x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 30, size: 1 + Math.random() * 2, gold: i % 2 === 0 };
        });
        fxBursts.push({ x, y, t0: performance.now(), life: 750, scale, branches, shards });
        if (!fxRaf) {
          fxLastTs = performance.now();
          fxRaf = requestAnimationFrame(drawClickFx);
        }
      }
      function drawClickFx(now: number) {
        const ctx = fxCtx;
        fxRaf = null;
        if (!ctx || !fxCanvas) return;
        const dt = Math.min(0.05, (now - fxLastTs) / 1000);
        fxLastTs = now;
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        fxBursts = fxBursts.filter(b => now - b.t0 < b.life);
        for (const b of fxBursts) {
          // Timestamp frame bisa mendahului waktu spawn — clamp wajib agar radius tidak negatif.
          const p = Math.max(0, Math.min(1, (now - b.t0) / b.life));
          const alpha = Math.max(0, 1 - p);
          const reveal = Math.min(1, p * 2.4);
          for (const br of b.branches) {
            const visible = Math.max(2, Math.floor(br.pts.length * reveal));
            ctx.beginPath();
            ctx.moveTo(br.pts[0].x, br.pts[0].y);
            for (let i = 1; i < visible; i++) ctx.lineTo(br.pts[i].x, br.pts[i].y);
            ctx.strokeStyle = br.gold ? `rgba(224,177,92,${0.85 * alpha})` : `rgba(240,238,233,${0.7 * alpha})`;
            ctx.lineWidth = 1.2;
            ctx.stroke();
          }
          const ringR = (8 + 62 * b.scale) * (1 - Math.pow(1 - p, 3));
          ctx.beginPath();
          ctx.arc(b.x, b.y, ringR, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(224,177,92,${0.55 * alpha})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
          for (const sh of b.shards) {
            sh.x += sh.vx * dt;
            sh.y += sh.vy * dt;
            sh.vy += 520 * dt;
            ctx.fillStyle = sh.gold ? `rgba(224,177,92,${alpha})` : `rgba(240,238,233,${alpha})`;
            ctx.fillRect(sh.x, sh.y, sh.size, sh.size);
          }
        }
        if (fxBursts.length > 0) {
          fxRaf = requestAnimationFrame(drawClickFx);
        } else {
          fxRaf = null;
          ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        }
      }
      function handleClickFx(e: MouseEvent) {
        const target = (e.target as HTMLElement).closest('button, a') as HTMLElement | null;
        if (!target) return;
        let x = e.clientX;
        let y = e.clientY;
        if (!x && !y) {
          const r = target.getBoundingClientRect();
          x = r.left + r.width / 2;
          y = r.top + r.height / 2;
        }
        const isBig = !!target.closest('.bg-dark-accent') || !!target.closest('[data-scroll="#connect"]');
        spawnClickFx(x, y, isBig ? 1.5 : 1);
      }

      function setLangCore(lang: Lang) {
        currentLang = lang;
        document.documentElement.lang = lang;
        document.querySelectorAll('[data-i18n]').forEach(el => {
          const key = el.getAttribute('data-i18n');
          if (i18n[lang][key]) el.textContent = i18n[lang][key];
        });
        document.getElementById('lang-en').className = lang === 'en' ? 'btn-tactile px-2.5 py-1 rounded-full font-mono text-mono-sm uppercase bg-dark-accent text-dark-on-accent' : 'btn-tactile px-2.5 py-1 rounded-full font-mono text-mono-sm uppercase text-dark-outline hover:text-dark-primary';
        document.getElementById('lang-id').className = lang === 'id' ? 'btn-tactile px-2.5 py-1 rounded-full font-mono text-mono-sm uppercase bg-dark-accent text-dark-on-accent' : 'btn-tactile px-2.5 py-1 rounded-full font-mono text-mono-sm uppercase text-dark-outline hover:text-dark-primary';
        renderDomain(currentDomain, false);
        renderExhibit(currentExhibit, false);
        renderTimeline();
        renderInspector(false);
        startHeroTypewriter();
      }

      document.getElementById('sound-toggle')?.addEventListener('click', () => {
        soundEnabled = !soundEnabled;
        try {
          window.localStorage.setItem('portfolio-sound', soundEnabled ? 'on' : 'off');
        } catch {
          // penyimpanan tidak tersedia — preferensi hanya berlaku sesi ini
        }
        syncSoundToggleUI();
        if (soundEnabled) playSfx('lang');
      });
      syncSoundToggleUI();

      // Delegasi bunyi klik: satu listener mouse/keyboard-click untuk semua
      // kontrol. Urutan khusus ditangani lebih dulu; handler spesifik
      // (salin email, submit form) mengecualikan dirinya dari delegasi ini.
      document.addEventListener('click', e => {
        const target = (e.target as HTMLElement).closest('button, a') as HTMLElement | null;
        if (!target) return;
        if (target.closest('#sound-toggle')) return;
        if (target.id === 'lang-id' || target.id === 'lang-en') { playSfx('lang'); return; }
        if (target.closest('#copy-hero-email') || target.closest('#copy-footer-email')) return;
        if (target.closest('#form-submit-btn')) return;
        if (target.closest('#modal-prev') || target.closest('#modal-next')) return;
        if (target.closest('#open-project-modal') || target.closest('#exhibit-cover-trigger')) { playSfx('open'); return; }
        if (target.closest('#close-project-modal')) { playSfx('close'); return; }
        if (target.closest('.domain-tab') || target.closest('.exhibit-pill') || target.closest('.filter-chip')
          || target.closest('.ov-filter-chip') || target.closest('.topic-chip')
          || target.closest('#insp-prev') || target.closest('#insp-next')) { playSfx('tab'); return; }
        playSfx('tick');
      });

      document.addEventListener('click', handleClickFx);

      document.getElementById('lang-en').addEventListener('click', () => setLang('en'));
      document.getElementById('lang-id').addEventListener('click', () => setLang('id'));
      document.querySelectorAll<HTMLButtonElement>('.domain-tab').forEach(btn => btn.addEventListener('click', () => renderDomain(Number(btn.dataset.domain), true)));
      // Issue #55: di mode sticky desktop, pill/prev/next menggeser posisi
      // scroll ke segmen exhibit tujuan agar tidak "balik" saat user scroll.
      // Di luar mode itu (mobile/layar pendek) perilakunya tetap render langsung.
      function isStickyWorkMode() {
        return window.matchMedia('(min-width: 1024px)').matches
          && window.matchMedia('(min-height: 601px)').matches;
      }
      // Issue #55 (revisi): pendorong transisi exhibit saat scrolling adalah
      // listener scroll NATIVE (rAF-throttled), bukan ScrollTrigger. Alasannya:
      // ScrollTrigger bergantung pada CDN GSAP termuat tepat waktu dan pada
      // start/end yang dihitung saat refresh — bila salah satu meleset,
      // exhibit tidak pernah berganti saat scroll. Listener native hanya
      // membaca posisi #work yang sticky diukur langsung dari layout.
      const workScrollEl = document.getElementById('work');
      let workScrollTicking = false;
      // Parallax cover terikat progres scroll: target diambil dari posisi
      // scroll saat ini, nilai tampil mengejarnya (damped follow) sehingga
      // gerakan kontinu & halus, dan berbalik arah secara alami saat user
      // scroll kembali ke atas — bukan animasi sekali jalan per perpindahan.
      let workTargetFrac = 0;
      let workShownFrac = 0;
      let workParallaxRaf = null;
      function applyWorkParallax() {
        workShownFrac += (workTargetFrac - workShownFrac) * 0.16;
        if (Math.abs(workTargetFrac - workShownFrac) < 0.001) workShownFrac = workTargetFrac;
        const coverImg = document.querySelector<HTMLImageElement>('#exhibit-cover');
        if (coverImg) {
          coverImg.style.transform = `scale(1.14) translateX(${((workShownFrac - 0.5) * -16).toFixed(2)}px)`;
        }
        // Lanjut selama section Work masih menutupi viewport (mode sticky).
        if (workScrollEl && isStickyWorkMode()) {
          const r = workScrollEl.getBoundingClientRect();
          if (r.top <= 64 && r.bottom >= window.innerHeight - 64) {
            workParallaxRaf = requestAnimationFrame(applyWorkParallax);
            return;
          }
        }
        workParallaxRaf = null;
      }
      function updateWorkExhibitOnScroll() {
        workScrollTicking = false;
        if (!workScrollEl || !isStickyWorkMode()) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const modalEl = document.getElementById('project-modal');
        if (modalEl && !modalEl.hidden) return;
        const rect = workScrollEl.getBoundingClientRect();
        const scrollable = workScrollEl.offsetHeight - window.innerHeight;
        if (scrollable <= 0) return;
        // Hanya saat wrap sedang sticky (section menutupi viewport).
        if (rect.top > 64 || rect.bottom < window.innerHeight - 64) {
          const coverImg = document.querySelector<HTMLImageElement>('#exhibit-cover');
          if (coverImg) coverImg.style.transform = '';
          return;
        }
        const progress = Math.max(0, Math.min(1, (64 - rect.top) / scrollable));
        const rail = document.getElementById('work-scroll-rail');
        if (rail) rail.style.transform = `scaleX(${Math.max(0.2, progress).toFixed(3)})`;
        const segmentFloat = progress * exhibits.length;
        const targetIdx = Math.min(exhibits.length - 1, Math.floor(segmentFloat));
        workTargetFrac = segmentFloat - targetIdx;
        if (!workParallaxRaf) workParallaxRaf = requestAnimationFrame(applyWorkParallax);
        if (targetIdx !== currentExhibit) renderExhibit(targetIdx, true);
      }
      window.addEventListener('scroll', () => {
        if (!workScrollTicking) {
          workScrollTicking = true;
          requestAnimationFrame(updateWorkExhibitOnScroll);
        }
      }, { passive: true });
      window.addEventListener('resize', updateWorkExhibitOnScroll);
      function goToExhibit(idx) {
        const target = (idx + exhibits.length) % exhibits.length;
        const workEl = document.getElementById('work');
        if (isStickyWorkMode() && workEl) {
          const start = workEl.offsetTop;
          const scrollable = Math.max(1, workEl.offsetHeight - window.innerHeight);
          const y = start + (target / exhibits.length) * scrollable + 2;
          window.scrollTo({ top: y, behavior: 'smooth' });
          // Listener scroll native akan merender exhibit selama scroll; fallback bila belum aktif.
          setTimeout(() => { if (currentExhibit !== target) renderExhibit(target, true); }, 450);
        } else {
          renderExhibit(target, true);
        }
      }
      document.querySelectorAll<HTMLButtonElement>('.exhibit-pill').forEach(pill => pill.addEventListener('click', () => goToExhibit(Number(pill.dataset.exhibit))));
      document.getElementById('exhibit-prev').addEventListener('click', () => goToExhibit(currentExhibit - 1));
      document.getElementById('exhibit-next').addEventListener('click', () => goToExhibit(currentExhibit + 1));

      document.addEventListener('keydown', e => {
        if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement).tagName)) return;
        const overview = document.getElementById('view-overview');
        if (overview && !overview.hidden) {
          if (e.key === 'ArrowRight') goToExhibit(currentExhibit + 1);
          if (e.key === 'ArrowLeft') goToExhibit(currentExhibit - 1);
        }
      });

      document.querySelectorAll<HTMLButtonElement>('.filter-chip').forEach(chip => {
        chip.addEventListener('click', () => {
          currentFilter = chip.dataset.filter;
          document.querySelectorAll<HTMLButtonElement>('.filter-chip').forEach(c => {
            const active = c === chip;
            c.setAttribute('aria-selected', active ? 'true' : 'false');
            c.className = active
              ? 'filter-chip btn-tactile inline-flex items-center px-4 py-2 rounded-sm bg-dark-accent border border-dark-accent text-dark-on-accent font-mono text-mono-sm uppercase'
              : 'filter-chip btn-tactile inline-flex items-center px-4 py-2 rounded-sm bg-dark-surface-low border border-dark-outline-variant text-dark-on-surface-variant font-mono text-mono-sm uppercase hover:border-dark-accent hover:text-dark-primary';
          });
          renderTimeline();
          renderInspector(true);
        });
      });

      document.getElementById('insp-prev').addEventListener('click', () => {
        const list = getFiltered();
        const idx = list.findIndex(m => m.id === selectedId);
        selectedId = list[(idx - 1 + list.length) % list.length].id;
        renderTimeline();
        renderInspector(true);
      });
      document.getElementById('insp-next').addEventListener('click', () => {
        const list = getFiltered();
        const idx = list.findIndex(m => m.id === selectedId);
        selectedId = list[(idx + 1) % list.length].id;
        renderTimeline();
        renderInspector(true);
      });

      let toastTimer = null;
      function showToast(msg) {
        const banner = document.getElementById('toast-banner');
        const text = document.getElementById('toast-text');
        if (!banner || !text) return;
        text.textContent = msg;
        banner.hidden = false;
        clearTimeout(toastTimer);
        if (gsap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          gsap.fromTo(banner, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out', clearProps: 'transform,opacity' });
        }
        toastTimer = setTimeout(() => { banner.hidden = true; }, 2400);
      }

      function handleCopy(btn) {
        playSfx('success');
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText('alfairuzatthariqs@gmail.com').catch(() => {});
        }
        const span = btn.querySelector('[data-i18n]');
        if (span) {
          span.textContent = i18n[currentLang].copied_btn;
          setTimeout(() => { span.textContent = i18n[currentLang].copy_btn; }, 1800);
        }
        showToast(currentLang === 'id' ? 'EMAIL DISALIN // alfairuzatthariqs@gmail.com' : 'COPIED // alfairuzatthariqs@gmail.com');
      }
      document.getElementById('copy-hero-email').addEventListener('click', e => handleCopy(e.currentTarget));
      document.getElementById('copy-footer-email').addEventListener('click', e => handleCopy(e.currentTarget));

      let selectedTopic = 'Internship / Part-time';
      document.querySelectorAll<HTMLButtonElement>('.topic-chip').forEach(chip => {
        chip.addEventListener('click', () => {
          selectedTopic = chip.dataset.topic || 'General';
          document.querySelectorAll<HTMLButtonElement>('.topic-chip').forEach(c => {
            c.className = c === chip
              ? 'topic-chip btn-tactile px-3 py-1.5 rounded-sm bg-dark-accent border border-dark-accent text-dark-on-accent font-mono text-mono-sm uppercase'
              : 'topic-chip btn-tactile px-3 py-1.5 rounded-sm bg-dark-surface border border-dark-outline-variant text-dark-on-surface-variant font-mono text-mono-sm uppercase hover:border-dark-accent';
          });
        });
      });

      const noteForm = document.querySelector<HTMLFormElement>('#note-form');
      const nameEl = document.querySelector<HTMLInputElement>('#note-name');
      const emailEl = document.querySelector<HTMLInputElement>('#note-email');
      const msgEl = document.querySelector<HTMLTextAreaElement>('#note-message');
      const countEl = document.getElementById('msg-count');
      const errNameEl = document.getElementById('err-name');
      const errEmailEl = document.getElementById('err-email');
      const errMsgEl = document.getElementById('err-message');
      const submitBtn = document.querySelector<HTMLButtonElement>('#form-submit-btn');
      const submitLabel = document.getElementById('form-submit-label');
      const successState = document.getElementById('form-success-state');
      const resetBtn = document.getElementById('form-reset-btn');

      function setFieldState(inputEl, errEl, msg) {
        if (msg) {
          inputEl.classList.remove('border-dark-outline-variant', 'border-status-active/60');
          inputEl.classList.add('border-red-400');
          inputEl.setAttribute('aria-invalid', 'true');
          errEl.textContent = msg;
          errEl.hidden = false;
          return false;
        }
        inputEl.classList.remove('border-red-400');
        inputEl.classList.add('border-dark-outline-variant');
        inputEl.removeAttribute('aria-invalid');
        errEl.textContent = '';
        errEl.hidden = true;
        return true;
      }

      function validateName() {
        const val = nameEl.value.trim();
        if (!val) return setFieldState(nameEl, errNameEl, i18n[currentLang].err_name_req);
        if (val.length < 2) return setFieldState(nameEl, errNameEl, i18n[currentLang].err_name_min);
        return setFieldState(nameEl, errNameEl, '');
      }

      function validateEmail() {
        const val = emailEl.value.trim();
        const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!val) return setFieldState(emailEl, errEmailEl, i18n[currentLang].err_email_req);
        if (!emailRe.test(val)) return setFieldState(emailEl, errEmailEl, i18n[currentLang].err_email_inv);
        return setFieldState(emailEl, errEmailEl, '');
      }

      function validateMessage() {
        const val = msgEl.value.trim();
        if (!val) return setFieldState(msgEl, errMsgEl, i18n[currentLang].err_msg_req);
        if (val.length < 10) return setFieldState(msgEl, errMsgEl, i18n[currentLang].err_msg_min);
        return setFieldState(msgEl, errMsgEl, '');
      }

      nameEl.addEventListener('blur', validateName);
      emailEl.addEventListener('blur', validateEmail);
      msgEl.addEventListener('blur', validateMessage);

      nameEl.addEventListener('input', () => { if (!errNameEl.hidden) validateName(); });
      emailEl.addEventListener('input', () => { if (!errEmailEl.hidden) validateEmail(); });
      msgEl.addEventListener('input', () => {
        const len = msgEl.value.trim().length;
        countEl.textContent = len >= 10 ? `${len} ✓` : `${len} / 10+`;
        countEl.classList.toggle('text-status-active', len >= 10);
        countEl.classList.toggle('text-dark-outline', len < 10);
        if (!errMsgEl.hidden) validateMessage();
      });

      noteForm.addEventListener('submit', e => {
        e.preventDefault();
        const okName = validateName();
        const okEmail = validateEmail();
        const okMsg = validateMessage();
        if (!okName || !okEmail || !okMsg) {
          const firstBad = !okName ? nameEl : (!okEmail ? emailEl : msgEl);
          firstBad.focus();
          playSfx('error');
          showToast(currentLang === 'id' ? 'PERIKSA KOLOM // VALIDASI GAGAL' : 'CHECK FIELDS // VALIDATION ERROR');
          return;
        }

        submitBtn.disabled = true;
        submitLabel.textContent = i18n[currentLang].form_sending;

        setTimeout(() => {
          const nameVal = nameEl.value.trim();
          const emailVal = emailEl.value.trim();
          const msgVal = msgEl.value.trim();
          const now = new Date();
          const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

          document.getElementById('success-timestamp').textContent = `LOGGED ${timeStr}`;
          document.getElementById('success-topic').textContent = selectedTopic;
          document.getElementById('success-sender').textContent = `${nameVal} (${emailVal})`;
          document.getElementById('success-message').textContent = msgVal;

          const subject = encodeURIComponent(`[${selectedTopic}] Note from ${nameVal}`);
          const body = encodeURIComponent(`From: ${nameVal} <${emailVal}>\nTopic: ${selectedTopic}\n\n${msgVal}`);
          document.querySelector<HTMLAnchorElement>('#form-mailto-btn').href = `mailto:alfairuzatthariqs@gmail.com?subject=${subject}&body=${body}`;

          noteForm.hidden = true;
          successState.hidden = false;
          submitBtn.disabled = false;
          submitLabel.textContent = i18n[currentLang].form_submit;

          if (gsap) {
            gsap.fromTo(successState, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' });
          }
          playSfx('success');
          showToast(currentLang === 'id' ? 'CATATAN TERKIRIM // 200 OK' : 'NOTE TRANSMITTED // 200 OK');
        }, 320);
      });

      resetBtn.addEventListener('click', () => {
        noteForm.reset();
        countEl.textContent = '0 / 10+';
        countEl.classList.remove('text-status-active');
        countEl.classList.add('text-dark-outline');
        setFieldState(nameEl, errNameEl, '');
        setFieldState(emailEl, errEmailEl, '');
        setFieldState(msgEl, errMsgEl, '');
        successState.hidden = true;
        noteForm.hidden = false;
        if (gsap) {
          gsap.fromTo(noteForm, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' });
        }
        nameEl.focus();
      });

      document.addEventListener('pointermove', e => {
        const card = (e.target as HTMLElement).closest('.spotlight-card') as HTMLElement | null;
        if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
        card.style.setProperty('--my', (e.clientY - rect.top) + 'px');
      });

      let ovFilter = 'all';
      function renderOverviewTimeline(animate) {
        const listEl = document.getElementById('overview-timeline-list');
        if (!listEl) return;
        const items = ovFilter === 'all' ? milestones : milestones.filter(m => m.category === ovFilter);
        listEl.innerHTML = items.map(m => `
          <div class="ov-tl-row relative group">
            <span data-dot-id="${m.id}" class="ov-tl-dot absolute -left-[20.5px] md:-left-[24.5px] top-[25px] w-2.5 h-2.5 rounded-full bg-dark-surface border-2 border-dark-accent group-hover:bg-dark-accent transition-all duration-300" aria-hidden="true"></span>
            <button type="button" data-ov-id="${m.id}" class="ov-tl-card spotlight-card btn-tactile w-full text-left rounded-sm bg-dark-surface border border-dark-outline-variant p-5 flex flex-col gap-2">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="font-mono text-mono-sm uppercase text-dark-accent tabular-nums">${m.date[currentLang]}</span>
                <span class="font-mono text-mono-sm uppercase px-2.5 py-0.5 rounded-sm bg-dark-surface-low border border-dark-outline-variant text-dark-on-surface-variant">${m.typeLabel[currentLang]}</span>
              </div>
              <h4 class="font-title text-title-md text-dark-primary group-hover:text-dark-accent transition-colors">${m.title[currentLang]}</h4>
              <p class="font-body text-body-sm text-dark-on-surface-variant">${m.org}</p>
              <p class="font-body text-body-sm text-dark-outline">${m.summary[currentLang]}</p>
            </button>
          </div>
        `).join('');
        listEl.querySelectorAll<HTMLButtonElement>('.ov-tl-card').forEach(btn => {
          btn.addEventListener('click', () => {
            selectedId = btn.dataset.ovId;
            renderTimeline();
            renderInspector(false);
            switchView('timeline');
          });
        });
        if (animate && gsap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          gsap.fromTo(listEl.children, { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.28, stagger: 0.05, ease: 'power2.out', clearProps: 'transform,opacity' });
        }
        bindTimelineDots();
      }

      // Titik timeline: state terisi mengikuti posisi row terhadap viewport.
      // Di-bind ulang setelah setiap render (filter/ganti bahasa membuat ulang
      // elemen) — sebelumnya trigger hanya dibuat sekali saat init sehingga
      // titik pada render berikutnya kehilangan state-nya.
      function bindTimelineDots() {
        if (!ScrollTrigger) return;
        document.querySelectorAll('.ov-tl-row').forEach(row => {
          const dot = row.querySelector<HTMLElement>('.ov-tl-dot');
          if (!dot) return;
          const dotId = dot.dataset ? dot.dataset.dotId : null;
          const triggerId = dotId ? 'ov-dot-' + dotId : null;
          if (triggerId) {
            const existing = ScrollTrigger.getById(triggerId);
            if (existing) existing.kill();
          }
          dot.classList.remove('bg-dark-accent', 'scale-125');
          dot.classList.add('bg-dark-surface');
          ScrollTrigger.create({
            id: triggerId || undefined,
            trigger: row,
            start: 'top 72%',
            // Tukar class secara eksplisit: bg-dark-surface + bg-dark-accent
            // bersamaan membuat yang menang urutan di stylesheet, bukan urutan class.
            onEnter: () => { dot.classList.remove('bg-dark-surface'); dot.classList.add('bg-dark-accent', 'scale-125'); },
            onLeaveBack: () => { dot.classList.remove('bg-dark-accent', 'scale-125'); dot.classList.add('bg-dark-surface'); }
          });
        });
      }

      document.querySelectorAll<HTMLButtonElement>('.ov-filter-chip').forEach(chip => {
        chip.addEventListener('click', () => {
          ovFilter = chip.dataset.ovFilter;
          document.querySelectorAll<HTMLButtonElement>('.ov-filter-chip').forEach(c => {
            const active = c === chip;
            c.className = active
              ? 'ov-filter-chip btn-tactile px-3 py-1.5 rounded-sm bg-dark-accent border border-dark-accent text-dark-on-accent font-mono text-mono-sm uppercase'
              : 'ov-filter-chip btn-tactile px-3 py-1.5 rounded-sm bg-dark-surface border border-dark-outline-variant text-dark-on-surface-variant font-mono text-mono-sm uppercase hover:border-dark-accent';
          });
          renderOverviewTimeline(true);
        });
      });

      const modalEl = document.getElementById('project-modal');
      const modalCard = document.getElementById('project-modal-card');
      function populateModal(idx) {
        const ex = exhibits[(idx + exhibits.length) % exhibits.length];
        document.getElementById('modal-index').textContent = ex.index;
        document.getElementById('modal-status').textContent = ex.status;
        document.getElementById('modal-category').textContent = ex.category;
        document.getElementById('modal-title').textContent = ex.title;
        document.getElementById('modal-summary').textContent = ex.summary[currentLang];
        document.querySelector<HTMLImageElement>('#modal-cover').src = ex.cover;
        document.querySelector<HTMLImageElement>('#modal-cover').alt = ex.title;
        document.getElementById('modal-counter').textContent = ex.counter;
        document.querySelector<HTMLAnchorElement>('#modal-link').href = ex.url;
        document.getElementById('modal-highlights').innerHTML = ex.highlights[currentLang].map(h => `<li class="flex items-start gap-2"><span class="font-mono text-mono-sm text-dark-accent mt-0.5">—</span><span>${h}</span></li>`).join('');
        document.getElementById('modal-stack').innerHTML = ex.stack.map(s => `<span class="px-3 py-1 rounded-sm bg-dark-surface border border-dark-outline-variant font-mono text-mono-sm uppercase text-dark-on-surface-variant hover:border-dark-accent hover:text-dark-accent transition-colors">${s}</span>`).join('');
      }
      function openProjectModal() {
        if (!modalEl) return;
        populateModal(currentExhibit);
        modalEl.hidden = false;
        if (gsap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          gsap.fromTo(modalEl, { opacity: 0 }, { opacity: 1, duration: 0.22, ease: 'power2.out', clearProps: 'opacity' });
          gsap.fromTo(modalCard, { opacity: 0, scale: 0.94, y: 18 }, { opacity: 1, scale: 1, y: 0, duration: 0.34, ease: 'power3.out', clearProps: 'transform,opacity' });
          gsap.fromTo('#modal-title, #modal-summary, #modal-highlights > li, #modal-stack > span',
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.28, stagger: 0.03, delay: 0.08, ease: 'power2.out', clearProps: 'transform,opacity' }
          );
        }
      }
      function closeProjectModal() {
        if (!modalEl || modalEl.hidden) return;
        if (gsap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          gsap.to(modalCard, { opacity: 0, scale: 0.96, y: 10, duration: 0.18, ease: 'power2.in' });
          gsap.to(modalEl, {
            opacity: 0,
            duration: 0.18,
            ease: 'power2.in',
            onComplete: () => {
              modalEl.hidden = true;
              gsap.set([modalEl, modalCard], { clearProps: 'transform,opacity' });
            }
          });
        } else {
          modalEl.hidden = true;
        }
      }
      function cycleModal(step) {
        playSfx('tab');
        const next = (currentExhibit + step + exhibits.length) % exhibits.length;
        renderExhibit(next, true);
        if (gsap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          gsap.to(modalCard, {
            opacity: 0.65,
            x: step * -12,
            duration: 0.14,
            ease: 'power2.in',
            onComplete: () => {
              populateModal(next);
              gsap.fromTo(modalCard, { opacity: 0.65, x: step * 12 }, { opacity: 1, x: 0, duration: 0.26, ease: 'power3.out', clearProps: 'transform,opacity' });
            }
          });
        } else {
          populateModal(next);
        }
      }
      const coverTrig = document.getElementById('exhibit-cover-trigger');
      if (coverTrig) coverTrig.addEventListener('click', openProjectModal);
      const openModalBtn = document.getElementById('open-project-modal');
      if (openModalBtn) openModalBtn.addEventListener('click', openProjectModal);
      document.getElementById('close-project-modal').addEventListener('click', closeProjectModal);
      modalEl.addEventListener('click', e => { if (e.target === modalEl) closeProjectModal(); });
      document.getElementById('modal-prev').addEventListener('click', () => cycleModal(-1));
      document.getElementById('modal-next').addEventListener('click', () => cycleModal(1));
      document.addEventListener('keydown', e => {
        if (!modalEl || modalEl.hidden) return;
        if (e.key === 'Escape') closeProjectModal();
        if (e.key === 'ArrowLeft') cycleModal(-1);
        if (e.key === 'ArrowRight') cycleModal(1);
      });

      function setLang(lang: Lang) {
        setLangCore(lang);
        renderOverviewTimeline(false);
        if (modalEl && !modalEl.hidden) populateModal(currentExhibit);
      };

      setLang('id');

      function initPortfolioAnimations() {
        const headerEl = document.getElementById('site-header');
        const updateHeaderScroll = () => {
          if (headerEl) headerEl.classList.toggle('is-scrolled', window.scrollY > 24);
        };
        updateHeaderScroll();
        window.addEventListener('scroll', updateHeaderScroll, { passive: true });

        const primaryNav = document.getElementById('primary-nav');
        const navPill = document.getElementById('nav-pill-bg');
        const primaryNavLinks = primaryNav ? Array.from(primaryNav.querySelectorAll('.nav-link')) : [];
        function moveNavPill(targetBtn) {
          if (!primaryNav || !navPill) return;
          if (!targetBtn) {
            navPill.style.opacity = '0';
            return;
          }
          // offsetLeft/offsetWidth relatif ke padding box nav (pill memakai
          // left:0 di padding box yang sama) — selisih rect lama menggeser
          // pill 3,2px ke kiri dari tombol, terlihat jelas di ujung kanan.
          if (!targetBtn.offsetWidth) return;
          navPill.style.width = targetBtn.offsetWidth + 'px';
          navPill.style.transform = `translateX(${targetBtn.offsetLeft}px)`;
          navPill.style.opacity = '1';
        }
        if (primaryNav && navPill) {
          primaryNavLinks.forEach(btn => {
            btn.addEventListener('mouseenter', () => moveNavPill(btn));
            btn.addEventListener('focus', () => moveNavPill(btn));
          });
          primaryNav.addEventListener('mouseleave', () => {
            const active = primaryNav.querySelector('.nav-link.is-active');
            moveNavPill(active);
          });
          window.addEventListener('resize', () => {
            const active = primaryNav.querySelector('.nav-link.is-active');
            moveNavPill(active);
          });
        }

        const navSections = ['#person', '#craft', '#work', '#archive', '#connect'].map(s => document.querySelector(s)).filter(Boolean);
        const navBtns = Array.from(document.querySelectorAll<HTMLButtonElement>('.nav-link[data-scroll]'));
        function updateActiveNav() {
          const tlBtnEl = document.getElementById('nav-timeline-btn');
          const timelineViewEl = document.getElementById('view-timeline');
          const inTimelineView = !!(timelineViewEl && !timelineViewEl.hidden);
          // Di view Timeline penuh, tombol 04 LINIMASA selalu aktif (pill emas),
          // sama seperti state aktif menu lain saat section-nya terlihat.
          if (inTimelineView) {
            navBtns.forEach(b => b.classList.remove('is-active'));
            if (tlBtnEl) tlBtnEl.classList.add('is-active');
            const activeTl = primaryNav ? primaryNav.querySelector('.nav-link.is-active') : null;
            if (primaryNav && !primaryNav.matches(':hover')) moveNavPill(activeTl);
            return;
          }
          let activeId = null;
          if (window.scrollY > 80) {
            const anchorY = 160;
            for (const sec of navSections) {
              const r = sec.getBoundingClientRect();
              if (r.top <= anchorY && r.bottom > 80) {
                activeId = '#' + sec.id;
              }
            }
            if (!activeId && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
              activeId = '#connect';
            }
          }
          navBtns.forEach(b => b.classList.toggle('is-active', b.dataset.scroll === activeId));
          // Section Archive adalah rumah bagi preview linimasa di overview,
          // jadi 04 LINIMASA yang aktif saat #archive berada di viewport.
          if (tlBtnEl) {
            const archiveActive = activeId === '#archive';
            tlBtnEl.classList.toggle('is-active', archiveActive);
            tlBtnEl.classList.toggle('text-dark-outline', !archiveActive);
          }
          const activeNav = primaryNav ? primaryNav.querySelector('.nav-link.is-active') : null;
          if (primaryNav && !primaryNav.matches(':hover')) moveNavPill(activeNav);
        }
        window.addEventListener('portfolio:viewchange', updateActiveNav);
        updateActiveNav();
        window.addEventListener('scroll', updateActiveNav, { passive: true });
        window.addEventListener('resize', updateActiveNav, { passive: true });

        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!reduced && window.matchMedia('(pointer: fine)').matches) {
          document.querySelectorAll<HTMLElement>('a.btn-tactile.bg-dark-accent, button.btn-tactile.bg-dark-accent').forEach(btn => {
            btn.addEventListener('pointermove', e => {
              const r = btn.getBoundingClientRect();
              const dx = ((e.clientX - r.left) / r.width - 0.5) * 6;
              const dy = ((e.clientY - r.top) / r.height - 0.5) * 4;
              btn.style.transform = `translate(${dx.toFixed(1)}px, ${(dy - 2).toFixed(1)}px)`;
            });
            btn.addEventListener('pointerleave', () => {
              btn.style.transform = '';
            });
          });

          const trayItemsEl = document.getElementById('tray-items');
          if (trayItemsEl) {
            trayItemsEl.addEventListener('pointermove', (e: PointerEvent) => {
              const card = (e.target as HTMLElement).closest('.spotlight-card') as HTMLElement | null;
              if (!card) return;
              const r = card.getBoundingClientRect();
              const rx = (((e.clientY - r.top) / r.height) - 0.5) * -6;
              const ry = (((e.clientX - r.left) / r.width) - 0.5) * 6;
              card.style.transform = `perspective(700px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`;
            });
            trayItemsEl.addEventListener('pointerout', e => {
              const card = (e.target as HTMLElement).closest('.spotlight-card') as HTMLElement | null;
              if (card && !card.contains(e.relatedTarget as Node)) {
                card.style.transform = '';
              }
            });
          }
        }

        if (reduced) return;
        if (!gsap || !ScrollTrigger) {
          let attempts = 0;
          const waitTimer = setInterval(() => {
            attempts += 1;
            if (gsap && ScrollTrigger) {
              clearInterval(waitTimer);
              initGsapAnimations();
            } else if (attempts >= 50) {
              clearInterval(waitTimer);
            }
          }, 100);
          window.__portfolioCleanup = () => clearInterval(waitTimer);
          return;
        }
        initGsapAnimations();
      }
      function initGsapAnimations() {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!gsap || !ScrollTrigger || reduced) return;
        window.__portfolioCleanup = () => {
          ScrollTrigger.getAll().forEach(t => t.kill());
        };
        gsap.registerPlugin(ScrollTrigger);
        ScrollTrigger.config({ ignoreMobileResize: true });
        gsap.from('#hero h1, #hero .spotlight-card', {
          y: 14,
          duration: 0.52,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform'
        });
        // Audit fix (issue #53): fade hero ke opacity 0 saat scroll meninggalkan
        // hero menyisakan area hitam kosong sebelum section berikutnya masuk.
        // Diubah menjadi drift halus tanpa menyentuh opacity.
        gsap.to('.hero-scroll-inner', {
          y: -18,
          scale: 0.99,
          ease: 'none',
          scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: 'bottom 18%',
            scrub: 0.4
          }
        });
        gsap.to('#scroll-progress', {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { trigger: 'body', start: 'top top', end: 'bottom bottom', scrub: 0.2 }
        });
        gsap.fromTo('#tray-items .skill-bar-fill',
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.65,
            stagger: 0.05,
            ease: 'power2.out',
            clearProps: 'transform',
            scrollTrigger: { trigger: '#craft', start: 'top 75%', toggleActions: 'play none none reverse' }
          }
        );
        // Audit fix (issue #53): ScrollTrigger pin pada #work membuat section
        // menjadi fixed + pin-spacer 1600px. Saat pin aktif sebelum posisi
        // sticky header tercapai, stage terdorong keluar viewport sehingga
        // muncul area hitam kosong besar di atas header "03 // THE WORK".
        // Issue #55: kini sticky ditangani CSS murni (lihat globals.css) dan
        // ScrollTrigger hanya membaca progres untuk mengganti exhibit saat
        // scrolling (transisi slide/fade di renderExhibit) + rail. Tanpa pin,
        // tanpa fixed, tanpa pin-spacer — void hitam tidak bisa muncul lagi.
        // Di luar mode sticky (mobile/layar pendek) perilaku lama dipertahankan:
        // rail saja, exhibit diganti lewat pill/prev/next/keyboard/modal.
        // Di mode sticky, exhibit + rail digerakkan listener scroll native
        // (lihat updateWorkExhibitOnScroll di atas) — ScrollTrigger di sini
        // hanya menggerakkan rail untuk mode non-sticky.
        const mmWork = gsap.matchMedia();
        mmWork.add('(max-width: 1023px), (max-height: 600px)', () => {
          const st = ScrollTrigger.create({
            trigger: '#work',
            start: 'top 80%',
            end: 'bottom 25%',
            scrub: true,
            onUpdate: self => {
              const rail = document.getElementById('work-scroll-rail');
              if (rail) rail.style.transform = `scaleX(${Math.max(0.2, self.progress).toFixed(3)})`;
            }
          });
          return () => st.kill();
        });
        gsap.to('#overview-timeline-rail', {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: '#overview-timeline-list', start: 'top 80%', end: 'bottom 65%', scrub: 0.3 }
        });
        gsap.utils.toArray<HTMLElement>('#overview-timeline-list .ov-tl-row').forEach(row => {
          const card = row.querySelector('.ov-tl-card');
          const dot = row.querySelector<HTMLElement>('.ov-tl-dot');
          if (card) {
            gsap.fromTo(card,
              { x: 18, y: 12, scale: 0.985 },
              {
                x: 0,
                y: 0,
                scale: 1,
                duration: 0.48,
                ease: 'power3.out',
                clearProps: 'transform',
                scrollTrigger: { trigger: row, start: 'top 90%', end: 'bottom 8%', toggleActions: 'play reverse play reverse' }
              }
            );
          }
        });
        // Trigger titik dibuat/di-refresh lewat bindTimelineDots (dipakai juga
        // setelah re-render filter/bahasa).
        bindTimelineDots();

        let scrollFadesInitialized = false;
        function activateScrollFades() {
          if (scrollFadesInitialized) return;
          scrollFadesInitialized = true;

          gsap.utils.toArray<HTMLElement>('.scroll-fade-item').forEach(el => {
            // Audit fix (issue #53): tween fade-out terakhir (opacity -> 0 saat
            // `bottom 6%`) membuat section yang sedang meninggalkan viewport
            // tak terlihat total, menyisakan void hitam sebelum #work.
            // Sekarang animasi hanya masuk (top 94% -> top 30%) dan bertahan.
            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: el,
                start: 'top 94%',
                end: 'top 30%',
                scrub: 0.45
              }
            });
            tl.fromTo(el,
              { opacity: 0, y: 34, scale: 0.975, filter: 'blur(4px)' },
              { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', duration: 1, ease: 'power2.out' }
            );

            const cards = el.querySelectorAll('.spotlight-card');
            if (cards.length > 1) {
              gsap.fromTo(cards,
                { y: 18, scale: 0.98 },
                {
                  y: 0,
                  scale: 1,
                  duration: 0.45,
                  stagger: 0.06,
                  ease: 'power3.out',
                  clearProps: 'transform',
                  scrollTrigger: {
                    trigger: el,
                    start: 'top 88%',
                    end: 'bottom 10%',
                    toggleActions: 'play reverse play reverse'
                  }
                }
              );
            }
          });

          gsap.set('#work-pin-wrap', { opacity: 1, clearProps: 'opacity,transform,filter' });

          gsap.utils.toArray<HTMLElement>('.connect-fade-item').forEach(el => {
            gsap.fromTo(el,
              { opacity: 0, y: 30, scale: 0.975, filter: 'blur(4px)' },
              {
                opacity: 1,
                y: 0,
                scale: 1,
                filter: 'blur(0px)',
                ease: 'power2.out',
                scrollTrigger: {
                  trigger: el,
                  start: 'top 95%',
                  end: 'top 62%',
                  scrub: 0.4
                }
              }
            );
          });

          gsap.utils.toArray<HTMLElement>('#overview-timeline-list .ov-tl-row .ov-tl-card').forEach(card => {
            gsap.fromTo(card,
              { opacity: 0 },
              {
                opacity: 1,
                duration: 0.38,
                ease: 'power2.out',
                scrollTrigger: {
                  trigger: card,
                  start: 'top 90%',
                  end: 'bottom 8%',
                  toggleActions: 'play reverse play reverse'
                }
              }
            );
          });

          ScrollTrigger.refresh();
        }
        activateScrollFades();

        requestAnimationFrame(() => ScrollTrigger.refresh());
        if (document.fonts && document.fonts.ready) {
          document.fonts.ready.then(() => ScrollTrigger.refresh());
        }
      }
      if (document.readyState === 'loading') {
        window.addEventListener('DOMContentLoaded', initPortfolioAnimations, { once: true });
      } else {
        initPortfolioAnimations();
      }

  return () => {
    window.__portfolioRuntimeActive = false;
    if (fxRaf) cancelAnimationFrame(fxRaf);
    fxRaf = null;
    fxBursts = [];
    if (fxCanvas) { fxCanvas.remove(); fxCanvas = null; fxCtx = null; }
    if (audioCtx) { void audioCtx.close().catch(() => {}); audioCtx = null; }
    if (heroTypeTimer) clearTimeout(heroTypeTimer);
    if (typeof window.__portfolioCleanup === 'function') {
      window.__portfolioCleanup();
      window.__portfolioCleanup = undefined;
    }
    ScrollTrigger.getAll().forEach(t => t.kill());
  };
}