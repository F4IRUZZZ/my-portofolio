// @ts-nocheck -- runtime DOM hasil konversi dari code.html; belum diberi tipe.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function initPortfolioRuntime(): () => void {
  gsap.registerPlugin(ScrollTrigger);

  // Listener global & timer dicatat agar bisa dibersihkan saat unmount.
  const cleanups: Array<() => void> = [];
  const on = (target, type, fn, opts) => {
    target.addEventListener(type, fn, opts);
    cleanups.push(() => target.removeEventListener(type, fn, opts));
  };
  const timers = new Set<number>();
  const setTimeout = (fn, ms) => { const id = window.setTimeout(fn, ms); timers.add(id); return id; };
  const setInterval = (fn, ms) => { const id = window.setInterval(fn, ms); timers.add(id); return id; };

      const i18n = {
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

      const domains = [
        { eyebrow: 'DOMAIN SPEC // FRAGMENT 01', count: '04 ENTRIES', title: { en: 'Languages & Core', id: 'Bahasa & Inti' }, desc: { en: 'Foundation languages for web apps, academic services, and AI scripting.', id: 'Bahasa fondasi untuk aplikasi web, layanan akademik, dan skrip AI.' }, items: [{ name: 'TypeScript', level: 88, tag: 'PROD' }, { name: 'PHP', level: 85, tag: 'PROD' }, { name: 'Python', level: 82, tag: 'AI/ML' }, { name: 'Dart', level: 74, tag: 'MOBILE' }] },
        { eyebrow: 'DOMAIN SPEC // FRAGMENT 02', count: '04 ENTRIES', title: { en: 'Frameworks & UI', id: 'Framework & Antarmuka' }, desc: { en: 'Web and mobile interface frameworks for responsive, structured products.', id: 'Framework web dan mobile untuk antarmuka yang responsif dan terstruktur.' }, items: [{ name: 'Next.js', level: 90, tag: 'CORE' }, { name: 'React', level: 88, tag: 'CORE' }, { name: 'Flutter', level: 75, tag: 'MOBILE' }, { name: 'Tailwind CSS', level: 92, tag: 'UI' }] },
        { eyebrow: 'DOMAIN SPEC // FRAGMENT 03', count: '04 ENTRIES', title: { en: 'Data & Backend', id: 'Data & Backend' }, desc: { en: 'Relational databases, validated CRUD flows, and clean API integration.', id: 'Basis data relasional, alur CRUD tervalidasi, dan integrasi REST API.' }, items: [{ name: 'MySQL', level: 86, tag: 'DB' }, { name: 'Dashboard', level: 88, tag: 'SYSTEM' }, { name: 'CRUD', level: 92, tag: 'FLOW' }, { name: 'REST API', level: 84, tag: 'API' }] },
        { eyebrow: 'DOMAIN SPEC // FRAGMENT 04', count: '03 ENTRIES', title: { en: 'Tools & Workflow', id: 'Alat & Alur Kerja' }, desc: { en: 'Traceable version control and continuous deployment workflows.', id: 'Kontrol versi yang dapat ditelusuri dan alur deployment berkelanjutan.' }, items: [{ name: 'Git', level: 88, tag: 'VCS' }, { name: 'GitHub', level: 90, tag: 'REPO' }, { name: 'Vercel', level: 86, tag: 'DEPLOY' }] },
        { eyebrow: 'DOMAIN SPEC // FRAGMENT 05', count: '03 ENTRIES', title: { en: 'Artificial Intelligence', id: 'Kecerdasan Buatan' }, desc: { en: 'Applied AI/ML exploration — proven twice at Surabaya LKS AI 2026.', id: 'Eksplorasi AI/ML terapan — dibuktikan dua kali di LKS AI Surabaya 2026.' }, items: [{ name: 'AI / ML Concepts', level: 84, tag: 'LKS 3RD' }, { name: 'Classification', level: 82, tag: 'MODEL' }, { name: 'Task Automation', level: 80, tag: 'AGENT' }] }
      ];

      const exhibits = [
        { index: 'EXHIBIT // 01', counter: '01 / 05', year: '2026', category: 'WEB · 2026', status: 'IN PROGRESS', cover: '/images/projects/layanan-ktm-pengganti.webp', title: 'Layanan KTM Pengganti', summary: { en: 'Replacement student ID requests (lost/damaged) for ITS academic services — no login required, just the student number.', id: 'Layanan permohonan KTM pengganti (hilang/rusak) untuk layanan akademik ITS — tanpa login, cukup masukkan NRP mahasiswa.' }, highlights: { en: ['Built during ITS internship for Directorate of Academic Services', 'Zero-friction student lookup via student ID number', 'Validated PHP & MySQL CRUD pipeline'], id: ['Dibangun saat PKL di Direktorat Pendidikan ITS', 'Pencarian mahasiswa langsung menggunakan NRP tanpa login', 'Alur CRUD PHP & MySQL yang tervalidasi'] }, stack: ['PHP', 'CRUD', 'MySQL'], url: 'https://alfairuz-portofolio.vercel.app/en/work/layanan-ktm-pengganti' },
        { index: 'EXHIBIT // 02', counter: '02 / 05', year: '2026', category: 'WEB · 2026', status: 'RELEASED', cover: '/images/projects/famvault.webp', title: 'FamVault — Keuangan Keluarga', summary: { en: 'Family finance dashboard: transactions, products, debts, and weekly balance in one unified view.', id: 'Dashboard keuangan keluarga: transaksi, produk, hutang, dan rekap saldo mingguan dalam satu tampilan.' }, highlights: { en: ['Weekly balance recap & debt tracking in one interface', 'Strongly typed Next.js & TypeScript architecture', 'Deployed live on Vercel (famvault-next.vercel.app)'], id: ['Rekap saldo mingguan dan pencatatan hutang dalam satu layar', 'Arsitektur Next.js & TypeScript yang terstruktur', 'Aktif di Vercel (famvault-next.vercel.app)'] }, stack: ['Next.js', 'TypeScript', 'React'], url: 'https://alfairuz-portofolio.vercel.app/en/work/famvault' },
        { index: 'EXHIBIT // 03', counter: '03 / 05', year: '2026', category: 'WEB · 2026', status: 'RELEASED', cover: '/images/projects/izin-satset.webp', title: 'Izin Satset — Perizinan Bangunan', summary: { en: 'Building permit (PBG) consultancy website: a guided process with tidy, measurable documentation.', id: 'Website konsultasi perizinan bangunan (PBG): alur terpandu dengan dokumentasi yang rapi dan terukur.' }, highlights: { en: ['Step-by-step permit guidance for clients', 'Clean responsive layout with Tailwind CSS', 'Production-ready Next.js & TypeScript build'], id: ['Panduan langkah demi langkah untuk kebutuhan perizinan klien', 'Tata letak responsif dengan Tailwind CSS', 'Build produksi menggunakan Next.js & TypeScript'] }, stack: ['Next.js', 'TypeScript', 'Tailwind CSS'], url: 'https://alfairuz-portofolio.vercel.app/en/work/izin-satset' },
        { index: 'EXHIBIT // 04', counter: '04 / 05', year: '2026', category: 'AI & WEB · 2026', status: 'PROTOTYPE', cover: '/images/projects/project-develop-center.webp', title: 'Project Develop Center — AI Command', summary: { en: 'A personal command center for monitoring AI agents across multiple GitHub projects in one dashboard.', id: 'Command center pribadi untuk memantau agen AI di banyak proyek GitHub dalam satu dashboard.' }, highlights: { en: ['Centralized multi-repo agent status monitoring', 'Designed for rapid developer triage', 'Modular Next.js & TypeScript component architecture'], id: ['Pemantauan status agen lintas repositori GitHub secara terpusat', 'Dirancang untuk triase pengembang yang cepat', 'Arsitektur komponen Next.js & TypeScript modular'] }, stack: ['Next.js', 'TypeScript', 'Tailwind CSS'], url: 'https://alfairuz-portofolio.vercel.app/en/work/project-develop-center' },
        { index: 'EXHIBIT // 05', counter: '05 / 05', year: '2025', category: 'WEB · 2025', status: 'PROTOTYPE', cover: '/images/projects/kedai-seruni.webp', title: 'Kedai Seruni — Website Kopi Surabaya', summary: { en: 'Migrated from native HTML/CSS/JS to Next.js — data-driven menu, interactive cart, and WhatsApp checkout.', id: 'Website Kedai Seruni dimigrasi dari HTML/CSS/JS ke Next.js — berbasis data, dengan keranjang dan checkout WhatsApp.' }, highlights: { en: ['Full migration from static HTML to data-driven Next.js', 'Interactive cart state with direct WhatsApp order summary', 'Built for local Surabaya coffee shop brand'], id: ['Migrasi penuh dari HTML statis ke Next.js berbasis data', 'Keranjang interaktif dengan ringkasan pesanan langsung ke WhatsApp', 'Dirancang untuk kedai kopi lokal Surabaya'] }, stack: ['Next.js', 'React', 'TypeScript'], url: 'https://alfairuz-portofolio.vercel.app/en/work/kedai-seruni' }
      ];

      const milestones = [
        { id: 'lks-dec-2026', category: 'award', typeLabel: { en: 'AWARD', id: 'PENGHARGAAN' }, date: { en: '14–16 DECEMBER 2026', id: '14–16 DESEMBER 2026' }, shortDate: 'DEC 2026', title: { en: '3rd Place — LKS Artificial Intelligence', id: 'Juara 3 — LKS Artificial Intelligence' }, org: 'MKKS Kota Surabaya · SMKN 10 Surabaya', summary: { en: 'Second 2026 podium in Artificial Intelligence at the Surabaya Student Competency Competition (LKS Dikmen), earned with one teammate.', id: 'Meraih Juara 3 bidang Kecerdasan Buatan untuk kedua kalinya pada 2026 di LKS Dikmen Kota Surabaya bersama satu rekan tim.' }, outcomes: { en: ['Certificate No. 50.500.5.7.10 / 6667 / 101.6.25 / 2026', 'Applied machine learning classification & task automation under competition constraints', 'Represented SMKN 10 Surabaya at city-level Dikmen competition'], id: ['Nomor Piagam: 50.500.5.7.10 / 6667 / 101.6.25 / 2026', 'Penerapan klasifikasi machine learning & otomasi tugas di bawah batas waktu lomba', 'Mewakili SMKN 10 Surabaya di tingkat LKS Dikmen Kota Surabaya'] }, tags: ['Artificial Intelligence', 'Classification', 'LKS Surabaya'], link: '/images/awards/piagam-lks-desember-2026.webp', linkType: 'cert' },
        { id: 'pkl-daksa-2026', category: 'internship', typeLabel: { en: 'INTERNSHIP', id: 'PKL INDUSTRI' }, date: { en: '29 JULY – 16 OCTOBER 2026', id: '29 JULI – 16 OKTOBER 2026' }, shortDate: 'JUL – OCT 2026', title: { en: 'Internship — PT. Daksa Indonesia Konsultan', id: 'PKL — PT. Daksa Indonesia Konsultan' }, org: 'Jl. Ngagel Jaya Tengah VI No.11, Surabaya', summary: { en: 'Second industry internship period at a consulting firm in Surabaya, following the earlier academic systems internship at ITS.', id: 'Periode praktik kerja lapangan kedua di perusahaan konsultan di Surabaya, setelah menyelesaikan PKL pertama di ITS.' }, outcomes: { en: ['Built and refined consultancy web workflows in a professional team environment', 'Collaborated on client-facing documentation and structured UI delivery', 'Completed 11-week on-site engineering placement in Surabaya'], id: ['Mengembangkan dan merapikan alur kerja web perusahaan konsultan dalam tim profesional', 'Berkolaborasi pada dokumentasi klien dan pengiriman antarmuka terstruktur', 'Menyelesaikan penempatan PKL 11 minggu di Surabaya'] }, tags: ['Web Development', 'Consultancy', 'Surabaya'], link: 'https://alfairuz-portofolio.vercel.app/en#perjalanan', linkType: 'proj' },
        { id: 'lks-feb-2026', category: 'award', typeLabel: { en: 'AWARD', id: 'PENGHARGAAN' }, date: { en: '9–11 FEBRUARY 2026', id: '9–11 FEBRUARI 2026' }, shortDate: 'FEB 2026', title: { en: '3rd Place — LKS Artificial Intelligence', id: 'Juara 3 — LKS Artificial Intelligence' }, org: 'MKKS Kota Surabaya · SMKN 10 Surabaya', summary: { en: 'First 2026 city-level LKS Dikmen podium in Artificial Intelligence for SMKN 10 Surabaya, earned alongside one teammate.', id: 'Podium pertama pada 2026 di LKS Dikmen Kota Surabaya bidang Kecerdasan Buatan untuk SMKN 10 Surabaya bersama satu rekan tim.' }, outcomes: { en: ['Certificate No. 29 / 000.6.5.6 / 0720 / 101.6.25 / 2026', 'Validated foundational Python & AI/ML problem solving in competitive evaluation', 'Issued 11 February 2026 by MKKS Kota Surabaya'], id: ['Nomor Piagam: 29 / 000.6.5.6 / 0720 / 101.6.25 / 2026', 'Membuktikan penguasaan Python & pemecahan masalah AI/ML dalam evaluasi kompetitif', 'Diterbitkan 11 Februari 2026 oleh MKKS Kota Surabaya'] }, tags: ['Python', 'AI / ML', 'LKS Surabaya'], link: '/images/awards/piagam-lks-februari-2026.webp', linkType: 'cert' },
        { id: 'pkl-its-2026', category: 'internship', typeLabel: { en: 'INTERNSHIP', id: 'PKL INDUSTRI' }, date: { en: '2 FEBRUARY – 30 APRIL 2026', id: '2 FEBRUARI – 30 APRIL 2026' }, shortDate: 'FEB – APR 2026', title: { en: 'Internship — Institut Teknologi Sepuluh Nopember', id: 'PKL — Institut Teknologi Sepuluh Nopember (ITS)' }, org: 'Direktorat Pendidikan Sarjana & Pascasarjana ITS', summary: { en: 'Engineered the Layanan KTM Pengganti web application for lost or damaged student ID requests using PHP, MySQL, and validated CRUD flows.', id: 'Membangun aplikasi web Layanan KTM Pengganti (hilang/rusak) untuk layanan akademik mahasiswa ITS berbasis PHP, MySQL, dan CRUD tervalidasi.' }, outcomes: { en: ['Designed zero-login student request flow using student ID number (NRP)', 'Built structured MySQL schema & PHP CRUD handlers for academic staff', 'Delivered practical campus service tooling during 3-month placement'], id: ['Merancang alur permohonan mahasiswa tanpa login cukup dengan NRP', 'Membangun skema MySQL dan handler CRUD PHP untuk staf akademik', 'Menghadirkan layanan kampus yang praktis selama 3 bulan PKL'] }, tags: ['PHP', 'MySQL', 'CRUD', 'ITS Surabaya'], link: 'https://alfairuz-portofolio.vercel.app/en/work/layanan-ktm-pengganti', linkType: 'proj' },
        { id: 'famvault-ai-2026', category: 'education', typeLabel: { en: 'BUILD & STUDY', id: 'KARYA & RISET' }, date: { en: '2026 · PERSONAL', id: '2026 · MANDIRI' }, shortDate: '2026', title: { en: 'FamVault & Independent AI/ML Exploration', id: 'Aplikasi FamVault & Belajar AI/ML Mandiri' }, org: 'Personal Projects · Next.js & Python', summary: { en: 'Shipped FamVault (family finance dashboard with weekly balance, products, and debts) while studying AI & machine learning outside school hours.', id: 'Merilis FamVault (dashboard keuangan keluarga dengan saldo mingguan, produk, dan hutang) sembari mendalami AI & machine learning di luar jam sekolah.' }, outcomes: { en: ['Deployed FamVault with Next.js, TypeScript, and React (famvault-next.vercel.app)', 'Built Project Develop Center for monitoring AI agents across GitHub repos', 'Maintained active GitHub workflow alongside school and internships'], id: ['Merilis FamVault menggunakan Next.js, TypeScript, dan React (famvault-next.vercel.app)', 'Membangun Project Develop Center untuk memantau agen AI lintas repositori GitHub', 'Menjaga alur kerja GitHub aktif di sela sekolah dan PKL'] }, tags: ['Next.js', 'TypeScript', 'AI/ML'], link: 'https://alfairuz-portofolio.vercel.app/en/work/famvault', linkType: 'proj' },
        { id: 'smkn10-2024', category: 'education', typeLabel: { en: 'EDUCATION', id: 'PENDIDIKAN' }, date: { en: '2024 – 2026', id: '2024 – 2026' }, shortDate: '2024 – 2026', title: { en: 'SMKN 10 Surabaya — XII RPL 1', id: 'SMKN 10 Surabaya — XII RPL 1' }, org: 'Software Engineering (Rekayasa Perangkat Lunak)', summary: { en: 'Vocational Software Engineering track: building web interfaces, structuring relational databases, and writing readable, maintainable code.', id: 'Jurusan Rekayasa Perangkat Lunak: membangun antarmuka web, merapikan basis data relasional, dan menulis kode yang mudah dibaca.' }, outcomes: { en: ['Core languages: TypeScript, PHP, Python, Dart', 'Web & mobile frameworks: Next.js, React, Flutter, Tailwind CSS', 'Planning university study alongside part-time software engineering work'], id: ['Bahasa utama: TypeScript, PHP, Python, Dart', 'Framework web & mobile: Next.js, React, Flutter, Tailwind CSS', 'Berencana melanjutkan kuliah sambil bekerja part-time di bidang perangkat lunak'] }, tags: ['RPL', 'Fullstack', 'SMKN 10 Surabaya'], link: 'https://alfairuz-portofolio.vercel.app/en', linkType: 'proj' }
      ];

      let currentLang = 'id';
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

      function switchView(view, scrollTarget) {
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
          if (gsap && !reduced) {
            gsap.fromTo(timeline, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.32, ease: 'power3.out', clearProps: 'transform,opacity' });
          }
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          timeline.hidden = true;
          overview.hidden = false;
          tlBtn.classList.remove('is-active');
          tlBtn.classList.add('text-dark-outline');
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

      document.querySelectorAll('.nav-link').forEach(btn => {
        btn.addEventListener('click', () => switchView(btn.dataset.nav, btn.dataset.scroll));
      });
      document.getElementById('brand-home').addEventListener('click', () => switchView('overview'));
      document.getElementById('open-timeline-cta').addEventListener('click', () => switchView('timeline'));
      document.getElementById('back-to-overview').addEventListener('click', () => switchView('overview'));
      document.getElementById('back-top-btn').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

      function bindSkillStages(trayEl, domainIdx) {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const readout = document.getElementById('craft-live-readout');
        const defaultMsg = `FRAGMENT 0${domainIdx + 1} // READY`;

        const getPinnedLabel = () => {
          const pinned = trayEl.querySelector('.skill-stage.is-pinned');
          if (!pinned) return defaultMsg;
          return `PINNED // ${pinned.dataset.skillName.toUpperCase()} · ${pinned.dataset.skillTag} · ${pinned.dataset.skillLevel}%`;
        };

        trayEl.querySelectorAll('.skill-stage').forEach(card => {
          const head = card.querySelector('.skill-layer-head');
          const meta = card.querySelector('.skill-layer-meta');
          const bar = card.querySelector('.skill-layer-bar');
          const gridBg = card.querySelector('.manifesto-grid-bg');
          const pctEl = card.querySelector('.skill-pct');
          const targetLvl = Number(card.dataset.skillLevel || 0);
          let rafId = null;
          let lastEvent = null;
          let tickTimer = null;

          const applyTilt = () => {
            rafId = null;
            if (!lastEvent || reduced) return;
            const rect = card.getBoundingClientRect();
            if (!rect.width || !rect.height) return;
            const nx = Math.max(-1, Math.min(1, ((lastEvent.clientX - rect.left) / rect.width) * 2 - 1));
            const ny = Math.max(-1, Math.min(1, ((lastEvent.clientY - rect.top) / rect.height) * 2 - 1));

            card.style.transform = `perspective(780px) rotateX(${(-ny * 9.5).toFixed(2)}deg) rotateY(${(nx * 11).toFixed(2)}deg) translate3d(${(nx * 4).toFixed(1)}px, ${(ny * 3.5).toFixed(1)}px, 0)`;
            if (head) head.style.transform = `translate3d(${(nx * 9).toFixed(1)}px, ${(ny * 6).toFixed(1)}px, 18px)`;
            if (meta) meta.style.transform = `translate3d(${(nx * 7).toFixed(1)}px, ${(ny * 5).toFixed(1)}px, 14px)`;
            if (bar) bar.style.transform = `translate3d(${(nx * 5).toFixed(1)}px, ${(ny * 3).toFixed(1)}px, 10px)`;
            if (gridBg) gridBg.style.transform = `translate3d(${(-nx * 6).toFixed(1)}px, ${(-ny * 6).toFixed(1)}px, 0)`;
          };

          card.addEventListener('pointerenter', () => {
            card.classList.add('is-interacting');
            if (readout) {
              readout.textContent = `INSPECT // ${card.dataset.skillName.toUpperCase()} · ${targetLvl}%`;
            }
            if (!reduced && pctEl && targetLvl > 0) {
              clearInterval(tickTimer);
              let cur = Math.max(0, targetLvl - 12);
              pctEl.textContent = `${cur}%`;
              tickTimer = setInterval(() => {
                cur += 2;
                if (cur >= targetLvl) {
                  pctEl.textContent = `${targetLvl}%`;
                  clearInterval(tickTimer);
                } else {
                  pctEl.textContent = `${cur}%`;
                }
              }, 16);
            }
          });

          card.addEventListener('pointermove', (e) => {
            if (reduced) return;
            lastEvent = e;
            if (!rafId) rafId = requestAnimationFrame(applyTilt);
          });

          card.addEventListener('pointerleave', () => {
            lastEvent = null;
            if (rafId) {
              cancelAnimationFrame(rafId);
              rafId = null;
            }
            clearInterval(tickTimer);
            if (pctEl) pctEl.textContent = `${targetLvl}%`;
            card.classList.remove('is-interacting');
            card.style.transform = '';
            if (head) head.style.transform = '';
            if (meta) meta.style.transform = '';
            if (bar) bar.style.transform = '';
            if (gridBg) gridBg.style.transform = '';
            if (readout) readout.textContent = getPinnedLabel();
          });

          card.addEventListener('click', () => {
            const wasPinned = card.classList.contains('is-pinned');
            trayEl.querySelectorAll('.skill-stage.is-pinned').forEach(c => c.classList.remove('is-pinned'));
            if (!wasPinned) {
              card.classList.add('is-pinned');
            }
            if (readout) readout.textContent = getPinnedLabel();
          });
        });
      }

      function renderDomain(idx, animate) {
        currentDomain = idx;
        const d = domains[idx];
        document.getElementById('tray-eyebrow').textContent = d.eyebrow;
        document.getElementById('tray-count').textContent = d.count;
        document.getElementById('tray-title').textContent = d.title[currentLang];
        document.getElementById('tray-desc').textContent = d.desc[currentLang];
        const readout = document.getElementById('craft-live-readout');
        if (readout) {
          readout.textContent = animate ? `LOADED // FRAGMENT 0${idx + 1}` : `FRAGMENT 0${idx + 1} // READY`;
        }
        const trayEl = document.getElementById('tray-items');
        trayEl.innerHTML = d.items.map((item, i) => `
          <div class="skill-stage spotlight-card group relative rounded-sm bg-dark-surface-low border border-dark-outline-variant p-4 flex flex-col gap-3 cursor-crosshair" data-skill-name="${item.name}" data-skill-tag="${item.tag}" data-skill-level="${item.level}">
            <div class="manifesto-grid-bg pointer-events-none absolute inset-0" aria-hidden="true"></div>
            <span class="manifesto-corner pointer-events-none absolute top-1.5 left-1.5 w-2 h-2 border-t border-l border-dark-outline-variant" aria-hidden="true"></span>
            <span class="manifesto-corner pointer-events-none absolute top-1.5 right-1.5 w-2 h-2 border-t border-r border-dark-outline-variant" aria-hidden="true"></span>
            <span class="manifesto-corner pointer-events-none absolute bottom-1.5 left-1.5 w-2 h-2 border-b border-l border-dark-outline-variant" aria-hidden="true"></span>
            <span class="manifesto-corner pointer-events-none absolute bottom-1.5 right-1.5 w-2 h-2 border-b border-r border-dark-outline-variant" aria-hidden="true"></span>
            <div class="skill-layer-head relative flex items-center justify-between gap-2">
              <span class="font-body text-body-md text-dark-primary group-hover:text-dark-accent transition-colors">${item.name}</span>
              <span class="font-mono text-mono-sm text-dark-outline tabular-nums">0${i + 1}</span>
            </div>
            <div class="skill-layer-meta relative flex items-center justify-between gap-2 font-mono text-mono-sm uppercase">
              <span class="text-dark-accent">${item.tag}</span>
              <span class="skill-pct text-dark-outline group-hover:text-dark-primary tabular-nums transition-colors">${item.level}%</span>
            </div>
            <div class="skill-layer-bar relative w-full h-1 bg-dark-outline-variant rounded-full overflow-hidden">
              <div class="skill-bar-fill h-full bg-dark-accent origin-left" style="width: ${item.level}%"></div>
            </div>
          </div>
        `).join('');
        bindSkillStages(trayEl, idx);
        if (animate && gsap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          gsap.fromTo(trayEl.children, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.28, stagger: 0.05, ease: 'power2.out', clearProps: 'transform,opacity' });
          gsap.fromTo(trayEl.querySelectorAll('.skill-bar-fill'), { scaleX: 0 }, { scaleX: 1, duration: 0.5, stagger: 0.06, ease: 'power3.out', clearProps: 'transform' });
        }
        document.querySelectorAll('.domain-tab').forEach((btn, i) => {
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
          .map(h => `<li class="exhibit-highlight-item flex items-start gap-2"><span class="font-mono text-mono-sm text-dark-accent mt-0.5">—</span><span>${h}</span></li>`)
          .join('');
        document.getElementById('exhibit-stack').innerHTML = ex.stack
          .map(s => `<span role="button" tabindex="0" class="exhibit-stack-chip px-2.5 py-1 rounded-sm bg-dark-surface border border-dark-outline-variant font-mono text-mono-sm uppercase text-dark-on-surface-variant">${s}</span>`)
          .join('');
        document.getElementById('exhibit-link').href = ex.url;
        document.getElementById('exhibit-cover').src = ex.cover;
        document.getElementById('exhibit-cover').alt = ex.title;
        document.getElementById('seq-current').textContent = '0' + (currentExhibit + 1);
        document.getElementById('seq-bar').style.width = ((currentExhibit + 1) / exhibits.length * 100) + '%';
        document.querySelectorAll('.exhibit-pill').forEach((pill, i) => {
          const active = i === currentExhibit;
          pill.className = active
            ? 'exhibit-pill btn-tactile px-3.5 py-2 rounded-sm bg-dark-accent text-dark-on-accent font-mono text-mono-sm uppercase'
            : 'exhibit-pill btn-tactile px-3.5 py-2 rounded-sm bg-dark-surface-low border border-dark-outline-variant text-dark-on-surface-variant font-mono text-mono-sm uppercase hover:border-dark-accent';
        });
        const visualCard = document.getElementById('exhibit-visual-card');
        const specCard = document.getElementById('exhibit-spec-card');
        if (visualCard && specCard) {
          const isReversed = currentExhibit % 2 === 1;
          visualCard.classList.toggle('lg:order-1', !isReversed);
          visualCard.classList.toggle('lg:order-2', isReversed);
          specCard.classList.toggle('lg:order-2', !isReversed);
          specCard.classList.toggle('lg:order-1', isReversed);
        }
      }

      let titleDecodeTimer = null;
      function decodeExhibitTitle(finalText) {
        const el = document.getElementById('exhibit-display-title');
        if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        clearInterval(titleDecodeTimer);
        const glyphs = '01#*/_@%';
        let frame = 0;
        const maxFrames = 6;
        titleDecodeTimer = setInterval(() => {
          frame++;
          if (frame >= maxFrames) {
            el.textContent = finalText;
            clearInterval(titleDecodeTimer);
            return;
          }
          const revealCount = Math.floor((frame / maxFrames) * finalText.length);
          el.textContent = Array.from(finalText).map((ch, idx) => {
            if (ch === ' ' || idx < revealCount) return ch;
            return glyphs[Math.floor(Math.random() * glyphs.length)];
          }).join('');
        }, 28);
      }

      function renderExhibit(idx, animate) {
        const nextIdx = (idx + exhibits.length) % exhibits.length;
        if (animate && nextIdx !== currentExhibit && gsap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          const dir = nextIdx > currentExhibit ? 1 : -1;
          const stage = document.getElementById('exhibit-stage');
          const visualCard = document.getElementById('exhibit-visual-card');
          const specCard = document.getElementById('exhibit-spec-card');
          gsap.killTweensOf([stage, visualCard, specCard]);

          const visualBefore = visualCard ? visualCard.getBoundingClientRect().left : 0;
          const specBefore = specCard ? specCard.getBoundingClientRect().left : 0;

          gsap.to([visualCard, specCard], {
            opacity: 0.35,
            scale: 0.98,
            duration: 0.16,
            ease: 'power2.in',
            onComplete: () => {
              applyExhibitDom(nextIdx);
              decodeExhibitTitle(exhibits[nextIdx].title);

              const visualAfter = visualCard ? visualCard.getBoundingClientRect().left : 0;
              const specAfter = specCard ? specCard.getBoundingClientRect().left : 0;
              const dxVisual = visualBefore - visualAfter;
              const dxSpec = specBefore - specAfter;
              const swapped = Math.abs(dxVisual) > 40;

              if (visualCard && specCard) {
                gsap.fromTo(visualCard,
                  { x: swapped ? dxVisual : dir * 24, opacity: 0.35, scale: 0.98 },
                  { x: 0, opacity: 1, scale: 1, duration: swapped ? 0.56 : 0.34, ease: 'power3.out', clearProps: 'transform,opacity' }
                );
                gsap.fromTo(specCard,
                  { x: swapped ? dxSpec : dir * 24, opacity: 0.35, scale: 0.98 },
                  { x: 0, opacity: 1, scale: 1, duration: swapped ? 0.56 : 0.34, ease: 'power3.out', clearProps: 'transform,opacity' }
                );
              }
              gsap.fromTo('#exhibit-highlights > li, #exhibit-stack > span',
                { opacity: 0, y: 8 },
                { opacity: 1, y: 0, duration: 0.26, stagger: 0.035, ease: 'power2.out', clearProps: 'transform,opacity' }
              );
            }
          });
        } else {
          applyExhibitDom(nextIdx);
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
        document.querySelectorAll('.timeline-item').forEach(btn => {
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
        document.getElementById('insp-link').href = m.link;
        document.getElementById('insp-link-label').textContent = m.linkType === 'cert' ? i18n[currentLang].view_cert : i18n[currentLang].view_proj;
        if (animate && gsap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          const card = document.getElementById('inspector-card');
          if (card) gsap.fromTo(card, { opacity: 0.4, y: 8 }, { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out', clearProps: 'transform,opacity' });
        }
      }

      function setLang(lang) {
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
        if (typeof window.__resetHeroTypewriter === 'function') {
          window.__resetHeroTypewriter(lang);
        }
      }

      document.getElementById('lang-en').addEventListener('click', () => setLang('en'));
      document.getElementById('lang-id').addEventListener('click', () => setLang('id'));
      document.querySelectorAll('.domain-tab').forEach(btn => btn.addEventListener('click', () => renderDomain(Number(btn.dataset.domain), true)));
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
        const coverImg = document.querySelector('#exhibit-cover');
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
          const coverImg = document.querySelector('#exhibit-cover');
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
      on(window, 'scroll', () => {
        if (!workScrollTicking) {
          workScrollTicking = true;
          requestAnimationFrame(updateWorkExhibitOnScroll);
        }
      }, { passive: true });
      on(window, 'resize', updateWorkExhibitOnScroll);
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
      document.querySelectorAll('.exhibit-pill').forEach(pill => pill.addEventListener('click', () => goToExhibit(Number(pill.dataset.exhibit))));
      document.getElementById('exhibit-prev').addEventListener('click', () => goToExhibit(currentExhibit - 1));
      document.getElementById('exhibit-next').addEventListener('click', () => goToExhibit(currentExhibit + 1));

      on(document, 'keydown', e => {
        if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
        const overview = document.getElementById('view-overview');
        if (overview && !overview.hidden) {
          if (e.key === 'ArrowRight') goToExhibit(currentExhibit + 1);
          if (e.key === 'ArrowLeft') goToExhibit(currentExhibit - 1);
        }
      });

      document.querySelectorAll('.filter-chip').forEach(chip => {
        chip.addEventListener('click', () => {
          currentFilter = chip.dataset.filter;
          document.querySelectorAll('.filter-chip').forEach(c => {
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
      document.querySelectorAll('.topic-chip').forEach(chip => {
        chip.addEventListener('click', () => {
          selectedTopic = chip.dataset.topic || 'General';
          document.querySelectorAll('.topic-chip').forEach(c => {
            c.className = c === chip
              ? 'topic-chip btn-tactile px-3 py-1.5 rounded-sm bg-dark-accent border border-dark-accent text-dark-on-accent font-mono text-mono-sm uppercase'
              : 'topic-chip btn-tactile px-3 py-1.5 rounded-sm bg-dark-surface border border-dark-outline-variant text-dark-on-surface-variant font-mono text-mono-sm uppercase hover:border-dark-accent';
          });
        });
      });

      const noteForm = document.getElementById('note-form');
      const nameEl = document.getElementById('note-name');
      const emailEl = document.getElementById('note-email');
      const msgEl = document.getElementById('note-message');
      const countEl = document.getElementById('msg-count');
      const errNameEl = document.getElementById('err-name');
      const errEmailEl = document.getElementById('err-email');
      const errMsgEl = document.getElementById('err-message');
      const submitBtn = document.getElementById('form-submit-btn');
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
          document.getElementById('form-mailto-btn').href = `mailto:alfairuzatthariqs@gmail.com?subject=${subject}&body=${body}`;

          noteForm.hidden = true;
          successState.hidden = false;
          submitBtn.disabled = false;
          submitLabel.textContent = i18n[currentLang].form_submit;

          if (gsap) {
            gsap.fromTo(successState, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' });
          }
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

      on(document, 'pointermove', e => {
        const card = e.target.closest('.spotlight-card');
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
        listEl.innerHTML = items.map((m, idx) => {
          const catDot = m.category === 'internship'
            ? 'bg-status-active'
            : (m.category === 'award' ? 'bg-dark-accent' : 'bg-dark-outline');
          const outcomeCount = (m.outcomes[currentLang] || []).length;
          const inspectCta = currentLang === 'id' ? 'BUKA DETAIL' : 'INSPECT RECORD';
          const outcomeLabel = currentLang === 'id' ? `0${outcomeCount} CAPAIAN` : `0${outcomeCount} OUTCOMES`;
          const tagsHtml = (m.tags || []).slice(0, 4).map(t =>
            `<span class="ov-tl-tag px-2 py-0.5 rounded-sm bg-dark-surface-low border border-dark-outline-variant font-mono text-mono-sm uppercase text-dark-outline">${t}</span>`
          ).join('');
          return `
          <div class="ov-tl-row relative group">
            <span class="ov-tl-dot absolute -left-[16px] md:-left-[20px] -translate-x-1/2 top-7 w-3 h-3 rounded-full bg-dark-surface border-2 border-dark-accent transition-all duration-300 z-10" aria-hidden="true"></span>
            <span class="ov-tl-arm absolute -left-[16px] md:-left-[20px] top-[33px] w-4 md:w-5 h-[1.5px] bg-dark-outline-variant transition-colors duration-300" aria-hidden="true"></span>
            <button type="button" data-ov-id="${m.id}" class="ov-tl-card spotlight-card btn-tactile w-full text-left rounded-sm bg-dark-surface border border-dark-outline-variant p-5 pl-6 flex flex-col gap-3 overflow-hidden">
              <span class="ov-tl-accent-bar" aria-hidden="true"></span>
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex items-center gap-2.5">
                  <span class="font-mono text-mono-sm uppercase text-dark-outline tabular-nums">NODE // 0${idx + 1}</span>
                  <span class="text-dark-outline-variant" aria-hidden="true">·</span>
                  <span class="font-mono text-mono-sm uppercase text-dark-accent tabular-nums">${m.date[currentLang]}</span>
                </div>
                <span class="inline-flex items-center gap-1.5 font-mono text-mono-sm uppercase px-2.5 py-0.5 rounded-sm bg-dark-surface-low border border-dark-outline-variant text-dark-on-surface-variant group-hover:border-dark-accent/50 transition-colors">
                  <span class="w-1.5 h-1.5 rounded-full ${catDot}" aria-hidden="true"></span>
                  <span>${m.typeLabel[currentLang]}</span>
                </span>
              </div>
              <div class="flex flex-col gap-1">
                <h4 class="font-title text-title-md text-dark-primary group-hover:text-dark-accent transition-colors">${m.title[currentLang]}</h4>
                <p class="font-body text-body-sm text-dark-on-surface-variant">${m.org}</p>
              </div>
              <p class="font-body text-body-sm text-dark-outline leading-relaxed">${m.summary[currentLang]}</p>
              <div class="pt-2 border-t border-dark-outline-variant/60 flex flex-wrap items-center justify-between gap-3">
                <div class="flex flex-wrap items-center gap-1.5">${tagsHtml}</div>
                <span class="inline-flex items-center gap-1.5 font-mono text-mono-sm uppercase text-dark-outline group-hover:text-dark-accent transition-colors tabular-nums">
                  <span>${outcomeLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>${inspectCta}</span>
                  <span class="inline-block transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span>
                </span>
              </div>
            </button>
          </div>
          `;
        }).join('');
        listEl.querySelectorAll('.ov-tl-card').forEach(btn => {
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
      }

      document.querySelectorAll('.ov-filter-chip').forEach(chip => {
        chip.addEventListener('click', () => {
          ovFilter = chip.dataset.ovFilter;
          document.querySelectorAll('.ov-filter-chip').forEach(c => {
            const active = c === chip;
            c.className = active
              ? 'ov-filter-chip btn-tactile px-3 py-1.5 rounded-sm bg-dark-accent border border-dark-accent text-dark-on-accent font-mono text-mono-sm uppercase'
              : 'ov-filter-chip btn-tactile px-3 py-1.5 rounded-sm bg-dark-surface border border-dark-outline-variant text-dark-on-surface-variant font-mono text-mono-sm uppercase hover:border-dark-accent';
          });
          renderOverviewTimeline(true);
          if (typeof window.updateOverviewTimelineProgress === 'function') {
            requestAnimationFrame(() => window.updateOverviewTimelineProgress());
          }
          if (ScrollTrigger) ScrollTrigger.refresh();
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
        document.getElementById('modal-cover').src = ex.cover;
        document.getElementById('modal-cover').alt = ex.title;
        document.getElementById('modal-counter').textContent = ex.counter;
        document.getElementById('modal-link').href = ex.url;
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
      on(document, 'keydown', e => {
        if (!modalEl || modalEl.hidden) return;
        if (e.key === 'Escape') closeProjectModal();
        if (e.key === 'ArrowLeft') cycleModal(-1);
        if (e.key === 'ArrowRight') cycleModal(1);
      });

      const origSetLang = setLang;
      setLang = function (lang) {
        origSetLang(lang);
        renderOverviewTimeline(false);
        if (modalEl && !modalEl.hidden) populateModal(currentExhibit);
      };

      setLang('id');

      const initPortfolioAnimations = () => {
        const headerEl = document.getElementById('site-header');
        const updateHeaderScroll = () => {
          if (headerEl) headerEl.classList.toggle('is-scrolled', window.scrollY > 24);
        };
        updateHeaderScroll();
        on(window, 'scroll', updateHeaderScroll, { passive: true });

        const primaryNav = document.getElementById('primary-nav');
        const navPill = document.getElementById('nav-pill-bg');
        const primaryNavLinks = primaryNav ? Array.from(primaryNav.querySelectorAll('.nav-link')) : [];
        function moveNavPill(targetBtn) {
          if (!primaryNav || !navPill) return;
          if (!targetBtn) {
            navPill.style.opacity = '0';
            return;
          }
          const navRect = primaryNav.getBoundingClientRect();
          const btnRect = targetBtn.getBoundingClientRect();
          if (btnRect.width === 0) return;
          navPill.style.width = btnRect.width + 'px';
          navPill.style.transform = `translateX(${(btnRect.left - navRect.left - 4).toFixed(1)}px)`;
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
          on(window, 'resize', () => {
            const active = primaryNav.querySelector('.nav-link.is-active');
            moveNavPill(active);
          });
        }

        const navSections = ['#person', '#craft', '#work', '#archive', '#connect'].map(s => document.querySelector(s)).filter(Boolean);
        const navBtns = Array.from(document.querySelectorAll('.nav-link[data-scroll]'));
        function updateActiveNav() {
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
          const activeNav = primaryNav ? primaryNav.querySelector('.nav-link.is-active') : null;
          if (primaryNav && !primaryNav.matches(':hover')) moveNavPill(activeNav);
        }
        updateActiveNav();
        on(window, 'scroll', updateActiveNav, { passive: true });
        on(window, 'resize', updateActiveNav, { passive: true });

        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!reduced && window.matchMedia('(pointer: fine)').matches) {
          document.querySelectorAll('a.btn-tactile.bg-dark-accent, button.btn-tactile.bg-dark-accent').forEach(btn => {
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
            trayItemsEl.addEventListener('pointermove', e => {
              const card = e.target.closest('.spotlight-card');
              if (!card) return;
              const r = card.getBoundingClientRect();
              const rx = (((e.clientY - r.top) / r.height) - 0.5) * -6;
              const ry = (((e.clientX - r.left) / r.width) - 0.5) * 6;
              card.style.transform = `perspective(700px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`;
            });
            trayItemsEl.addEventListener('pointerout', e => {
              const card = e.target.closest('.spotlight-card');
              if (card && !card.contains(e.relatedTarget)) {
                card.style.transform = '';
              }
            });
          }
        }

        if (!gsap || !ScrollTrigger || reduced) return;
        gsap.registerPlugin(ScrollTrigger);
        gsap.from('#hero h1, #hero .spotlight-card', {
          y: 14,
          duration: 0.52,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform'
        });
        gsap.to('.hero-scroll-inner', {
          opacity: 0,
          y: -32,
          scale: 0.97,
          filter: 'blur(4px)',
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
        window.updateOverviewTimelineProgress = function updateOverviewTimelineProgress() {
          const list = document.getElementById('overview-timeline-list');
          const track = document.getElementById('overview-timeline-track');
          const rail = document.getElementById('overview-timeline-rail');
          const beacon = document.getElementById('overview-timeline-beacon');
          const pctEl = document.getElementById('ov-track-progress');
          const barFill = document.getElementById('ov-track-bar-fill');
          if (!list || !track) return;

          const rect = list.getBoundingClientRect();
          const vh = window.innerHeight || 800;
          const startY = vh * 0.72;
          const endY = vh * 0.38;
          const total = Math.max(1, rect.height + (startY - endY));
          const p = Math.max(0, Math.min(1, (startY - rect.top) / total));

          if (rail) rail.style.transform = `scaleY(${p.toFixed(4)})`;
          if (barFill) barFill.style.transform = `scaleX(${p.toFixed(4)})`;
          if (beacon) {
            beacon.style.top = `${(p * 100).toFixed(2)}%`;
            beacon.style.opacity = (p > 0.008 && p < 0.995) ? '1' : '0';
          }
          if (pctEl) pctEl.textContent = `${String(Math.round(p * 100)).padStart(2, '0')}%`;

          const railRect = track.getBoundingClientRect();
          const fillBottom = railRect.top + railRect.height * p;
          list.querySelectorAll('.ov-tl-row').forEach(row => {
            const dot = row.querySelector('.ov-tl-dot');
            const arm = row.querySelector('.ov-tl-arm');
            if (!dot) return;
            const dotRect = dot.getBoundingClientRect();
            const dotCenter = dotRect.top + dotRect.height * 0.5;
            const isPassed = p > 0.008 && dotCenter <= fillBottom + 2;
            dot.classList.toggle('is-passed', isPassed);
            dot.style.backgroundColor = isPassed ? '#E0B15C' : '';
            dot.style.borderColor = isPassed ? '#E0B15C' : '';
            dot.style.boxShadow = isPassed ? '0 0 12px rgba(224, 177, 92, 0.7)' : '';
            if (arm) {
              arm.classList.toggle('is-passed', isPassed);
              arm.style.backgroundColor = isPassed ? '#E0B15C' : '';
              arm.style.boxShadow = isPassed ? '0 0 8px rgba(224, 177, 92, 0.45)' : '';
            }
          });
        };

        let ovProgressRaf = 0;
        const scheduleOvProgress = () => {
          if (ovProgressRaf) return;
          ovProgressRaf = requestAnimationFrame(() => {
            ovProgressRaf = 0;
            window.updateOverviewTimelineProgress();
          });
        };
        on(window, 'scroll', scheduleOvProgress, { passive: true });
        on(window, 'resize', scheduleOvProgress, { passive: true });
        window.updateOverviewTimelineProgress();
        gsap.utils.toArray('#overview-timeline-list .ov-tl-row').forEach(row => {
          const arm = row.querySelector('.ov-tl-arm');
          const dot = row.querySelector('.ov-tl-dot');
          if (arm) {
            gsap.fromTo(arm,
              { scaleX: 0, transformOrigin: 'left center' },
              {
                scaleX: 1,
                ease: 'power2.out',
                scrollTrigger: { trigger: row, start: 'top 92%', end: 'top 70%', scrub: 0.35 }
              }
            );
          }
          if (dot) {
            ScrollTrigger.create({
              trigger: row,
              start: 'top 64%',
              end: 'bottom 34%',
              onEnter: () => { row.classList.add('is-in-view'); dot.classList.add('bg-dark-accent', 'scale-125'); },
              onLeave: () => { row.classList.remove('is-in-view'); dot.classList.remove('bg-dark-accent', 'scale-125'); },
              onEnterBack: () => { row.classList.add('is-in-view'); dot.classList.add('bg-dark-accent', 'scale-125'); },
              onLeaveBack: () => { row.classList.remove('is-in-view'); dot.classList.remove('bg-dark-accent', 'scale-125'); }
            });
          }
        });

        let scrollFadesInitialized = false;
        function activateScrollFades() {
          if (scrollFadesInitialized) return;
          scrollFadesInitialized = true;

          gsap.utils.toArray('.scroll-fade-item').forEach(el => {
            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: el,
                start: 'top 94%',
                end: 'bottom 6%',
                scrub: 0.45
              }
            });
            tl.fromTo(el,
              { opacity: 0, y: 34, scale: 0.975, filter: 'blur(4px)' },
              { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', duration: 0.22, ease: 'power2.out' }
            )
              .to(el, { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', duration: 0.56 })
              .to(el, { opacity: 0, y: -26, scale: 0.98, filter: 'blur(3px)', duration: 0.22, ease: 'power2.in' });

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

          gsap.fromTo('#work-pin-wrap',
            { opacity: 0, y: 28, scale: 0.98, filter: 'blur(4px)' },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              filter: 'blur(0px)',
              ease: 'power2.out',
              scrollTrigger: {
                trigger: '#work',
                start: 'top 94%',
                end: 'top 58%',
                scrub: 0.4
              }
            }
          );

          gsap.utils.toArray('.connect-fade-item').forEach(el => {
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

          const awardLeft = document.getElementById('archive-award-left');
          const awardRight = document.getElementById('archive-award-right');
          if (awardLeft) {
            gsap.fromTo(awardLeft,
              { opacity: 0.15, x: -28, y: 20, scale: 0.97 },
              {
                opacity: 1,
                x: 0,
                y: 0,
                scale: 1,
                ease: 'power2.out',
                scrollTrigger: { trigger: awardLeft, start: 'top 94%', end: 'top 66%', scrub: 0.45 }
              }
            );
          }
          if (awardRight) {
            gsap.fromTo(awardRight,
              { opacity: 0.15, x: 28, y: 20, scale: 0.97 },
              {
                opacity: 1,
                x: 0,
                y: 0,
                scale: 1,
                ease: 'power2.out',
                scrollTrigger: { trigger: awardRight, start: 'top 94%', end: 'top 66%', scrub: 0.45 }
              }
            );
          }

          gsap.utils.toArray('#overview-timeline-list .ov-tl-row').forEach(row => {
            const card = row.querySelector('.ov-tl-card');
            if (!card) return;
            gsap.fromTo(card,
              { opacity: 0, x: 34, y: 22, scale: 0.975, filter: 'blur(3px)' },
              {
                opacity: 1,
                x: 0,
                y: 0,
                scale: 1,
                filter: 'blur(0px)',
                ease: 'power2.out',
                scrollTrigger: {
                  trigger: row,
                  start: 'top 94%',
                  end: 'top 66%',
                  scrub: 0.42
                }
              }
            );
          });

          ScrollTrigger.refresh();
        }
        if (window.scrollY > 0) {
          activateScrollFades();
        } else {
          on(window, 'scroll', activateScrollFades, { passive: true, once: true });
        }

        ScrollTrigger.refresh();
        if (document.fonts && document.fonts.ready) {
          document.fonts.ready.then(() => ScrollTrigger.refresh());
        }
      };
      initPortfolioAnimations();

      // 1. Hero Subtitle Typewriter Loop (ID & EN)
      (function initHeroTypewriter() {
        const textEl = document.getElementById('hero-typewriter-text');
        if (!textEl) return;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const phrases = {
          id: [
            'Siswa Kelas XII RPL · Pengembang Web & AI',
            '2× Juara 3 LKS AI Surabaya · SMKN 10',
            'Pengembang Next.js, PHP & Eksperimen AI',
            'Eks-Magang ITS & PT. Daksa Konsultan'
          ],
          en: [
            'Grade-12 Software Engineering (RPL) Student · Web & AI Developer',
            '2× 3rd Place LKS AI Surabaya · SMKN 10',
            'Next.js, PHP & Practical AI Developer',
            'Former Intern at ITS & PT. Daksa Konsultan'
          ]
        };
        let activeLang = currentLang || 'id';
        let phraseIdx = 0;
        let charIdx = (phrases[activeLang][0] || '').length;
        let isDeleting = false;
        let timer = null;

        function tick() {
          const list = phrases[activeLang] || phrases.id;
          const full = list[phraseIdx % list.length];
          if (isDeleting) {
            charIdx = Math.max(0, charIdx - 1);
            textEl.textContent = full.slice(0, charIdx);
            if (charIdx === 0) {
              isDeleting = false;
              phraseIdx = (phraseIdx + 1) % list.length;
              timer = setTimeout(tick, 280);
            } else {
              timer = setTimeout(tick, 24);
            }
          } else {
            charIdx = Math.min(full.length, charIdx + 1);
            textEl.textContent = full.slice(0, charIdx);
            if (charIdx === full.length) {
              isDeleting = true;
              timer = setTimeout(tick, 2300);
            } else {
              timer = setTimeout(tick, 42);
            }
          }
        }

        window.__resetHeroTypewriter = function (lang) {
          clearTimeout(timer);
          activeLang = phrases[lang] ? lang : 'id';
          phraseIdx = 0;
          const first = phrases[activeLang][0];
          charIdx = first.length;
          textEl.textContent = first;
          isDeleting = true;
          if (!reduced) {
            timer = setTimeout(tick, 2200);
          }
        };

        if (!reduced) {
          isDeleting = true;
          timer = setTimeout(tick, 2200);
        }
      })();

      // 2. Web Audio API Tactile Sound Effects + Signature Click Animations
      (function initSfxAndClickFx() {
        let sfxEnabled = true;
        try { sfxEnabled = window.localStorage.getItem('portfolio-sound') !== 'off'; } catch {}
        let audioCtx = null;
        const fxOverlay = document.getElementById('fx-overlay');
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        function getAudioCtx() {
          if (!sfxEnabled) return null;
          const Ctx = window.AudioContext || window.webkitAudioContext;
          if (!Ctx) return null;
          if (!audioCtx) audioCtx = new Ctx();
          if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
          return audioCtx;
        }

        function playSfx(type) {
          const ctx = getAudioCtx();
          if (!ctx) return;
          const now = ctx.currentTime;

          if (type === 'tick') {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(1050, now);
            osc.frequency.exponentialRampToValueAtTime(380, now + 0.04);
            gain.gain.setValueAtTime(0.08, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now);
            osc.stop(now + 0.05);
          } else if (type === 'switch') {
            [560, 840].forEach((freq, i) => {
              const osc = ctx.createOscillator();
              const gain = ctx.createGain();
              osc.type = 'sine';
              osc.frequency.setValueAtTime(freq, now + i * 0.035);
              gain.gain.setValueAtTime(0.075, now + i * 0.035);
              gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.035 + 0.07);
              osc.connect(gain);
              gain.connect(ctx.destination);
              osc.start(now + i * 0.035);
              osc.stop(now + i * 0.035 + 0.075);
            });
          } else if (type === 'inspect') {
            [440, 660, 990].forEach((freq, i) => {
              const osc = ctx.createOscillator();
              const gain = ctx.createGain();
              osc.type = 'sine';
              osc.frequency.setValueAtTime(freq, now + i * 0.032);
              gain.gain.setValueAtTime(0.07, now + i * 0.032);
              gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.032 + 0.12);
              osc.connect(gain);
              gain.connect(ctx.destination);
              osc.start(now + i * 0.032);
              osc.stop(now + i * 0.032 + 0.13);
            });
          } else if (type === 'copy') {
            [880, 1320].forEach((freq, i) => {
              const osc = ctx.createOscillator();
              const gain = ctx.createGain();
              osc.type = 'sine';
              osc.frequency.setValueAtTime(freq, now + i * 0.045);
              gain.gain.setValueAtTime(0.07, now + i * 0.045);
              gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.045 + 0.1);
              osc.connect(gain);
              gain.connect(ctx.destination);
              osc.start(now + i * 0.045);
              osc.stop(now + i * 0.045 + 0.11);
            });
          } else if (type === 'transmit') {
            [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
              const osc = ctx.createOscillator();
              const gain = ctx.createGain();
              osc.type = 'triangle';
              osc.frequency.setValueAtTime(freq, now + i * 0.05);
              gain.gain.setValueAtTime(0.065, now + i * 0.05);
              gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.05 + 0.18);
              osc.connect(gain);
              gain.connect(ctx.destination);
              osc.start(now + i * 0.05);
              osc.stop(now + i * 0.05 + 0.19);
            });
          } else if (type === 'shatter' || type === 'shatterSoft') {
            const isSoft = type === 'shatterSoft';
            const dur = isSoft ? 0.09 : 0.14;
            const bufSize = Math.floor(ctx.sampleRate * dur);
            const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
            const data = buf.getChannelData(0);
            for (let i = 0; i < bufSize; i++) {
              data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufSize * 0.24));
            }
            const noise = ctx.createBufferSource();
            noise.buffer = buf;
            const filter = ctx.createBiquadFilter();
            filter.type = 'highpass';
            filter.frequency.setValueAtTime(isSoft ? 2800 : 2200, now);
            const nGain = ctx.createGain();
            nGain.gain.setValueAtTime(isSoft ? 0.09 : 0.16, now);
            nGain.gain.exponentialRampToValueAtTime(0.001, now + dur);
            noise.connect(filter);
            filter.connect(nGain);
            nGain.connect(ctx.destination);
            noise.start(now);

            const freqs = isSoft ? [2900, 3950] : [2450, 3380, 4210];
            freqs.forEach((freq, i) => {
              const osc = ctx.createOscillator();
              const gain = ctx.createGain();
              osc.type = 'sine';
              osc.frequency.setValueAtTime(freq, now + i * 0.012);
              osc.frequency.exponentialRampToValueAtTime(freq * 0.88, now + (isSoft ? 0.11 : 0.16));
              gain.gain.setValueAtTime(isSoft ? 0.032 : 0.05, now + i * 0.012);
              gain.gain.exponentialRampToValueAtTime(0.001, now + (isSoft ? 0.12 : 0.18));
              osc.connect(gain);
              gain.connect(ctx.destination);
              osc.start(now + i * 0.012);
              osc.stop(now + (isSoft ? 0.13 : 0.19));
            });
          }
        }

        function triggerRippleSpark(x, y) {
          if (!fxOverlay || reduced || (!x && !y)) return;
          const ring = document.createElement('span');
          ring.className = 'fx-ring';
          ring.style.left = x + 'px';
          ring.style.top = y + 'px';
          fxOverlay.appendChild(ring);
          setTimeout(() => ring.remove(), 460);
        }

        function triggerHudReticle(targetEl) {
          if (!fxOverlay || reduced || !targetEl) return;
          const r = targetEl.getBoundingClientRect();
          const ret = document.createElement('div');
          ret.className = 'fx-reticle';
          ret.style.left = (r.left - 4) + 'px';
          ret.style.top = (r.top - 4) + 'px';
          ret.style.width = (r.width + 8) + 'px';
          ret.style.height = (r.height + 8) + 'px';
          fxOverlay.appendChild(ret);
          setTimeout(() => ret.remove(), 520);
        }

        function triggerGlassCrack(x, y, targetEl, isMini) {
          if (targetEl && !reduced) {
            targetEl.classList.remove('fx-shake');
            void targetEl.offsetWidth;
            targetEl.classList.add('fx-shake');
            setTimeout(() => targetEl.classList.remove('fx-shake'), 320);
          }
          if (!fxOverlay || reduced) return;
          const cx = x || (targetEl ? targetEl.getBoundingClientRect().left + targetEl.getBoundingClientRect().width / 2 : window.innerWidth - 80);
          const cy = y || (targetEl ? targetEl.getBoundingClientRect().top + targetEl.getBoundingClientRect().height / 2 : 32);

          const crack = document.createElement('div');
          crack.className = 'fx-glass-crack';
          if (isMini) {
            crack.style.width = '110px';
            crack.style.height = '110px';
          }
          crack.style.left = cx + 'px';
          crack.style.top = cy + 'px';
          const rotDeg = Math.floor(Math.random() * 360);
          crack.innerHTML = `
            <svg viewBox="0 0 120 120" fill="none" class="w-full h-full" style="transform: rotate(${rotDeg}deg)">
              <path d="M60 60 L18 22 M60 60 L44 10 M60 60 L82 14 M60 60 L108 38 M60 60 L104 82 M60 60 L72 110 M60 60 L26 102 M60 60 L10 64" stroke="#F5F4F0" stroke-width="1.35" stroke-linecap="round" opacity="0.92"/>
              <path d="M60 60 L34 38 L22 46 M60 60 L74 34 L92 26 M60 60 L82 72 L96 66 M60 60 L42 82 L30 78" stroke="#E0B15C" stroke-width="1.15" stroke-linecap="round" opacity="0.85"/>
              <polygon points="60,60 44,42 54,32" fill="rgba(224,177,92,0.22)"/>
              <polygon points="60,60 78,44 82,58" fill="rgba(245,244,240,0.18)"/>
              <polygon points="60,60 48,78 64,84" fill="rgba(224,177,92,0.18)"/>
            </svg>
          `;
          fxOverlay.appendChild(crack);
          setTimeout(() => crack.remove(), 700);

          const shardCount = isMini ? 5 : 9;
          for (let i = 0; i < shardCount; i++) {
            const shard = document.createElement('span');
            shard.className = 'fx-shard';
            const angle = (Math.PI * 2 * i) / shardCount + (Math.random() - 0.5) * 0.45;
            const dist = (isMini ? 24 : 34) + Math.random() * (isMini ? 32 : 48);
            shard.style.left = cx + 'px';
            shard.style.top = cy + 'px';
            shard.style.setProperty('--tx', Math.cos(angle) * dist + 'px');
            shard.style.setProperty('--ty', Math.sin(angle) * dist + 'px');
            shard.style.setProperty('--rot', (Math.random() * 260 - 130).toFixed(0) + 'deg');
            fxOverlay.appendChild(shard);
            setTimeout(() => shard.remove(), 600);
          }
        }

        const sfxBtn = document.getElementById('sfx-toggle');
        const sfxOnIcon = document.getElementById('sfx-icon-on');
        const sfxOffIcon = document.getElementById('sfx-icon-off');
        function syncSfxUi() {
          if (!sfxBtn) return;
            sfxBtn.setAttribute('aria-pressed', sfxEnabled ? 'true' : 'false');
            sfxBtn.title = sfxEnabled ? 'Sound Effects: ON' : 'Sound Effects: OFF';
            sfxBtn.classList.toggle('text-dark-accent', sfxEnabled);
            sfxBtn.classList.toggle('text-dark-outline', !sfxEnabled);
            if (sfxOnIcon) sfxOnIcon.classList.toggle('hidden', !sfxEnabled);
            if (sfxOffIcon) sfxOffIcon.classList.toggle('hidden', sfxEnabled);
        }
        if (sfxBtn) {
          syncSfxUi();
          sfxBtn.addEventListener('click', e => {
            sfxEnabled = !sfxEnabled;
            try { window.localStorage.setItem('portfolio-sound', sfxEnabled ? 'on' : 'off'); } catch {}
            syncSfxUi();
            if (sfxEnabled) playSfx('switch');
            triggerGlassCrack(e.clientX, e.clientY, sfxBtn, true);
          });
        }

        on(document, 'click', e => {
          const btn = e.target.closest('button, a, .skill-stage');
          if (!btn || btn.id === 'sfx-toggle') return;

          const rect = btn.getBoundingClientRect();
          const cx = e.clientX || (rect.left + rect.width / 2);
          const cy = e.clientY || (rect.top + rect.height / 2);

          const isPrimaryCta =
            btn.id === 'nav-say-hello' ||
            btn.id === 'open-project-modal' ||
            btn.id === 'exhibit-cover-trigger' ||
            btn.id === 'open-timeline-cta' ||
            btn.id === 'exhibit-link' ||
            btn.id === 'modal-link' ||
            btn.id === 'form-submit-btn' ||
            btn.id === 'copy-hero-email' ||
            btn.id === 'copy-footer-email' ||
            btn.getAttribute('href') === '#work' ||
            (btn.getAttribute('href') || '').includes('alfairuz-atthariq-satria-2026.pdf');

          if (btn.classList.contains('skill-stage')) {
            playSfx('inspect');
            triggerHudReticle(btn);
            triggerGlassCrack(cx, cy, btn, true);
          } else if (btn.id === 'nav-say-hello') {
            playSfx('shatter');
            triggerGlassCrack(cx, cy, btn, false);
          } else if (btn.id === 'open-project-modal' || btn.id === 'exhibit-cover-trigger' || btn.id === 'open-timeline-cta') {
            playSfx('inspect');
            triggerHudReticle(btn);
            triggerGlassCrack(cx, cy, btn, false);
          } else if (btn.id === 'copy-hero-email' || btn.id === 'copy-footer-email') {
            playSfx('copy');
            triggerGlassCrack(cx, cy, btn, false);
          } else if (btn.id === 'form-submit-btn') {
            playSfx('transmit');
            triggerGlassCrack(cx, cy, btn, false);
          } else if (isPrimaryCta) {
            playSfx('shatter');
            triggerGlassCrack(cx, cy, btn, false);
          } else if (btn.id === 'lang-id' || btn.id === 'lang-en') {
            playSfx('switch');
            triggerGlassCrack(cx, cy, btn, true);
          } else {
            playSfx('shatterSoft');
            triggerGlassCrack(cx, cy, btn, true);
          }
        });
      })();

      // 3. Expressive Kinetic Hovers (Hero Name Per-Char Wave + Scramble & Marquee Items)
      (function initExpressiveHovers() {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const heroName = document.getElementById('hero-name');
        if (heroName && !reduced) {
          const raw = heroName.textContent.trim();
          const words = raw.split(/\s+/);
          const chars = [];
          heroName.innerHTML = words.map(word => {
            const spans = Array.from(word).map(ch => {
              return `<span class="hero-char" data-orig="${ch}">${ch}</span>`;
            }).join('');
            return `<span class="inline-block whitespace-nowrap">${spans}</span>`;
          }).join(' ');

          const charEls = Array.from(heroName.querySelectorAll('.hero-char'));
          const glyphs = '01#*/_@%$';
          let lastHotIdx = -1;

          charEls.forEach((el, idx) => {
            el.addEventListener('pointerenter', () => {
              if (lastHotIdx !== idx) {
                lastHotIdx = idx;
                const orig = el.dataset.orig || el.textContent;
                let step = 0;
                clearInterval(el._scrambleTimer);
                el._scrambleTimer = setInterval(() => {
                  step++;
                  if (step <= 3) {
                    el.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
                  } else {
                    el.textContent = orig;
                    clearInterval(el._scrambleTimer);
                  }
                }, 36);
              }

              charEls.forEach((c, j) => {
                const dist = Math.abs(j - idx);
                c.classList.remove('is-hot', 'is-warm');
                if (dist === 0) {
                  c.classList.add('is-hot');
                  c.style.transform = 'translateY(-7px) scale(1.14)';
                } else if (dist === 1) {
                  c.classList.add('is-warm');
                  c.style.transform = 'translateY(-4px) scale(1.06)';
                } else if (dist === 2) {
                  c.style.transform = 'translateY(-2px) scale(1.02)';
                } else {
                  c.style.transform = '';
                }
              });
            });
          });

          heroName.addEventListener('pointerleave', () => {
            lastHotIdx = -1;
            charEls.forEach(c => {
              clearInterval(c._scrambleTimer);
              c.textContent = c.dataset.orig || c.textContent;
              c.classList.remove('is-hot', 'is-warm');
              c.style.transform = '';
            });
          });
        }

        document.querySelectorAll('.marquee-track > span, .marquee-track-reverse > span').forEach(span => {
          if (span.textContent.trim() === '•') {
            span.classList.add('marquee-dot');
          } else {
            span.classList.add('marquee-item');
          }
        });
      })();

      // 4. Interactive 3D Tilt & Multi-Layer Parallax on 01 // THE PERSON Stages
      (function initInteractiveStages() {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduced) return;

        const formatCoord = (val) => {
          const n = Math.round(val * 24);
          const sign = n >= 0 ? '+' : '-';
          return `${sign}${String(Math.abs(n)).padStart(2, '0')}`;
        };

        const bindStage = (stage, opts) => {
          if (!stage) return;
          const gridBg = stage.querySelector('.manifesto-grid-bg');
          const coordsEl = opts.coordsSelector ? stage.querySelector(opts.coordsSelector) : null;
          const layers = opts.layers.map(l => ({
            el: stage.querySelector(l.selector),
            mx: l.mx,
            my: l.my,
            mz: l.mz
          }));

          let rafId = null;
          let lastEvent = null;

          const applyTilt = () => {
            rafId = null;
            if (!lastEvent) return;
            const rect = stage.getBoundingClientRect();
            if (!rect.width || !rect.height) return;

            const nx = Math.max(-1, Math.min(1, ((lastEvent.clientX - rect.left) / rect.width) * 2 - 1));
            const ny = Math.max(-1, Math.min(1, ((lastEvent.clientY - rect.top) / rect.height) * 2 - 1));

            const rotX = (-ny * opts.maxRotX).toFixed(2);
            const rotY = (nx * opts.maxRotY).toFixed(2);
            const moveX = (nx * opts.maxMoveX).toFixed(1);
            const moveY = (ny * opts.maxMoveY).toFixed(1);

            stage.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translate3d(${moveX}px, ${moveY}px, 0)`;

            layers.forEach(layer => {
              if (layer.el) {
                layer.el.style.transform = `translate3d(${(nx * layer.mx).toFixed(1)}px, ${(ny * layer.my).toFixed(1)}px, ${layer.mz}px)`;
              }
            });
            if (gridBg) {
              gridBg.style.transform = `translate3d(${(-nx * opts.gridShift).toFixed(1)}px, ${(-ny * opts.gridShift).toFixed(1)}px, 0)`;
            }
            if (coordsEl) {
              coordsEl.textContent = `X:${formatCoord(nx)} Y:${formatCoord(ny)}`;
            }
          };

          stage.addEventListener('pointerenter', () => {
            stage.classList.add('is-interacting');
          });

          stage.addEventListener('pointermove', (e) => {
            lastEvent = e;
            if (!rafId) {
              rafId = requestAnimationFrame(applyTilt);
            }
          });

          stage.addEventListener('pointerleave', () => {
            lastEvent = null;
            if (rafId) {
              cancelAnimationFrame(rafId);
              rafId = null;
            }
            stage.classList.remove('is-interacting');
            stage.style.transform = '';
            layers.forEach(layer => {
              if (layer.el) layer.el.style.transform = '';
            });
            if (gridBg) gridBg.style.transform = '';
            if (coordsEl) coordsEl.textContent = 'X:+00 Y:+00';
          });
        };

        bindStage(document.getElementById('manifesto-stage'), {
          coordsSelector: '#manifesto-coords',
          maxRotX: 7.5,
          maxRotY: 9,
          maxMoveX: 6,
          maxMoveY: 5,
          gridShift: 8,
          layers: [
            { selector: '.manifesto-layer-quote', mx: 14, my: 10, mz: 24 },
            { selector: '.manifesto-layer-author', mx: 9, my: 7, mz: 16 },
            { selector: '.manifesto-layer-hud', mx: 6, my: 4, mz: 12 }
          ]
        });

        document.querySelectorAll('.pillar-stage').forEach(card => {
          bindStage(card, {
            coordsSelector: '.stage-coords',
            maxRotX: 9,
            maxRotY: 10.5,
            maxMoveX: 5,
            maxMoveY: 4,
            gridShift: 7,
            layers: [
              { selector: '.pillar-layer-hud', mx: 5, my: 3, mz: 10 },
              { selector: '.pillar-layer-title', mx: 12, my: 8, mz: 22 },
              { selector: '.pillar-layer-desc', mx: 8, my: 6, mz: 15 }
            ]
          });
        });
      })();

      // 5. 03 // THE WORK: Optical Scanner, Loupe Pan, Stack Chip Focus & Keyboard Nav
      (function initExhibitInteractions() {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const trigger = document.getElementById('exhibit-cover-trigger');
        const coverImg = document.getElementById('exhibit-cover');
        const opticalHud = document.getElementById('exhibit-optical-hud');
        const stackWrap = document.getElementById('exhibit-stack');
        const workSection = document.getElementById('work');

        if (trigger && coverImg && !reduced) {
          let rafId = null;
          let lastEvt = null;

          const updateScanner = () => {
            rafId = null;
            if (!lastEvt) return;
            const rect = trigger.getBoundingClientRect();
            if (!rect.width || !rect.height) return;

            const rx = Math.max(0, Math.min(1, (lastEvt.clientX - rect.left) / rect.width));
            const ry = Math.max(0, Math.min(1, (lastEvt.clientY - rect.top) / rect.height));
            const px = Math.round(rx * 100);
            const py = Math.round(ry * 100);

            trigger.style.setProperty('--scan-x', `${px}%`);
            trigger.style.setProperty('--scan-y', `${py}%`);

            const panX = ((0.5 - rx) * 4.5).toFixed(2);
            const panY = ((0.5 - ry) * 4.5).toFixed(2);
            coverImg.style.transform = `scale(1.075) translate3d(${panX}%, ${panY}%, 0)`;

            if (opticalHud) {
              opticalHud.textContent = `OPTICAL LOCK · ${String(px).padStart(2, '0')}% / ${String(py).padStart(2, '0')}%`;
            }
          };

          trigger.addEventListener('pointerenter', () => {
            trigger.classList.add('is-scanning');
          });

          trigger.addEventListener('pointermove', (e) => {
            lastEvt = e;
            if (!rafId) rafId = requestAnimationFrame(updateScanner);
          });

          trigger.addEventListener('pointerleave', () => {
            lastEvt = null;
            if (rafId) {
              cancelAnimationFrame(rafId);
              rafId = null;
            }
            trigger.classList.remove('is-scanning');
            coverImg.style.transform = '';
            if (opticalHud) opticalHud.textContent = 'OPTICAL LOCK · 50% / 50%';
          });
        }

        if (stackWrap) {
          const toggleChip = (chip) => {
            if (!chip) return;
            const wasFocused = chip.classList.contains('is-focused');
            stackWrap.querySelectorAll('.exhibit-stack-chip.is-focused').forEach(c => c.classList.remove('is-focused'));
            if (!wasFocused) chip.classList.add('is-focused');
          };

          stackWrap.addEventListener('click', (e) => {
            const chip = e.target.closest('.exhibit-stack-chip');
            if (chip) toggleChip(chip);
          });

          stackWrap.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              const chip = e.target.closest('.exhibit-stack-chip');
              if (chip) {
                e.preventDefault();
                toggleChip(chip);
              }
            }
          });
        }

        if (workSection) {
          let workHovered = false;
          workSection.addEventListener('pointerenter', () => { workHovered = true; });
          workSection.addEventListener('pointerleave', () => { workHovered = false; });

          on(document, 'keydown', (e) => {
            if (!workHovered && !workSection.contains(document.activeElement)) return;
            if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
            if (e.key === 'ArrowRight') {
              const nextBtn = document.getElementById('exhibit-next');
              if (nextBtn) nextBtn.click();
            } else if (e.key === 'ArrowLeft') {
              const prevBtn = document.getElementById('exhibit-prev');
              if (prevBtn) prevBtn.click();
            }
          });
        }
      })();

      // 6. 05 // CONNECT: Live Surabaya Clock, Topic-Aware Prompts, Preset Chips & Form Readiness Gauge
      (function initConnectInteractions() {
        const wibEl = document.getElementById('connect-wib-clock');
        const updateWibClock = () => {
          if (!wibEl) return;
          try {
            const now = new Date();
            const fmt = new Intl.DateTimeFormat('en-GB', {
              timeZone: 'Asia/Jakarta',
              hour: '2-digit',
              minute: '2-digit',
              hour12: false
            }).format(now);
            wibEl.textContent = `SURABAYA · ${fmt} WIB`;
          } catch (_) {
            wibEl.textContent = 'SURABAYA · WIB';
          }
        };
        updateWibClock();
        setInterval(updateWibClock, 30000);

        const noteCard = document.getElementById('connect-note-card');
        const nameInput = document.getElementById('note-name');
        const emailInput = document.getElementById('note-email');
        const msgInput = document.getElementById('note-message');
        const msgCount = document.getElementById('msg-count');
        const readinessBar = document.getElementById('form-readiness-bar');
        const readinessLabel = document.getElementById('form-readiness-label');
        const submitBtn = document.getElementById('form-submit-btn');
        const dotName = document.getElementById('dot-name');
        const dotEmail = document.getElementById('dot-email');
        const dotMsg = document.getElementById('dot-msg');
        const packetPreview = document.getElementById('connect-packet-preview');

        let activeTopic = document.querySelector('.topic-chip.is-active')?.dataset.topic || 'Internship / Part-time';

        if (noteCard) {
          noteCard.addEventListener('pointerenter', () => noteCard.classList.add('is-active-form'));
          noteCard.addEventListener('pointerleave', () => {
            if (!noteCard.contains(document.activeElement)) {
              noteCard.classList.remove('is-active-form');
            }
          });
          noteCard.addEventListener('focusin', () => noteCard.classList.add('is-active-form'));
          noteCard.addEventListener('focusout', () => {
            requestAnimationFrame(() => {
              if (!noteCard.contains(document.activeElement)) {
                noteCard.classList.remove('is-active-form');
              }
            });
          });
        }

        const topicPlaceholders = {
          'Internship / Part-time': {
            id: 'Ceritakan peran magang/part-time, tim, atau jadwal yang tersedia...',
            en: 'Share a brief summary of your internship or part-time role and timeline...'
          },
          'New Project': {
            id: 'Jelaskan singkat tujuan proyek web/AI, fitur utama, dan target rilisnya...',
            en: 'Describe your web or AI project goal, core features, and target timeline...'
          },
          'Collaboration': {
            id: 'Bagikan ide kolaborasi, LKS/hackathon, atau riset yang ingin dikerjakan bersama...',
            en: 'Share the collaboration, hackathon, or build idea you want to team up on...'
          },
          'Just Hello': {
            id: 'Sapa saja atau tinggalkan catatan singkat di sini...',
            en: 'Say hello or leave a quick note here...'
          }
        };

        const presetSnippets = {
          timeline: {
            id: 'Target waktu: mulai dalam 2–4 minggu ke depan.',
            en: 'Target timeline: kicking off within the next 2–4 weeks.'
          },
          scope: {
            id: 'Fokus utama: front-end UI interaktif + integrasi API / AI workflow.',
            en: 'Core scope: interactive front-end UI + API / AI workflow integration.'
          },
          intro: {
            id: 'Halo Alfairuz, saya tertarik berdiskusi lebih lanjut mengenai peluang ini.',
            en: 'Hi Alfairuz, I would love to discuss this opportunity further.'
          }
        };

        const updateReadiness = () => {
          if (!nameInput || !emailInput || !msgInput) return;
          const rawName = nameInput.value.trim();
          const hasName = rawName.length > 0;
          const hasEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim());
          const msgLen = msgInput.value.trim().length;
          const hasMsg = msgLen >= 10;

          let score = 0;
          if (hasName) score += 30;
          if (hasEmail) score += 35;
          if (hasMsg) score += 35;
          else if (msgLen > 0) score += Math.round((msgLen / 10) * 20);

          if (dotName) {
            dotName.classList.toggle('bg-status-active', hasName);
            dotName.classList.toggle('bg-dark-outline-variant', !hasName);
          }
          if (dotEmail) {
            dotEmail.classList.toggle('bg-status-active', hasEmail);
            dotEmail.classList.toggle('bg-dark-outline-variant', !hasEmail);
          }
          if (dotMsg) {
            dotMsg.classList.toggle('bg-status-active', hasMsg);
            dotMsg.classList.toggle('bg-dark-outline-variant', !hasMsg);
          }

          if (readinessBar) {
            readinessBar.style.transform = `scaleX(${(score / 100).toFixed(2)})`;
            readinessBar.classList.toggle('bg-status-active', score === 100);
            readinessBar.classList.toggle('bg-dark-accent', score < 100);
          }
          if (readinessLabel) {
            readinessLabel.textContent = score === 100 ? '100% // READY TO TRANSMIT' : `${score}% // REPLY IN 24–48H`;
            readinessLabel.classList.toggle('text-status-active', score === 100);
            readinessLabel.classList.toggle('text-dark-outline', score < 100);
          }
          if (msgCount) {
            msgCount.textContent = `${msgLen} / 10+`;
            msgCount.classList.toggle('text-status-active', hasMsg);
            msgCount.classList.toggle('text-dark-outline', !hasMsg);
          }
          if (submitBtn) {
            submitBtn.style.boxShadow = score === 100 ? '0 0 22px rgba(224, 177, 92, 0.32)' : '';
          }
          if (packetPreview) {
            const senderTag = hasName ? rawName.toUpperCase().slice(0, 18) : 'ANON';
            const statusTag = score === 100 ? 'READY' : `${score}%`;
            packetPreview.textContent = `PACKET // ${activeTopic.toUpperCase()} · ${senderTag} · ${statusTag}`;
            packetPreview.classList.toggle('text-status-active', score === 100);
            packetPreview.classList.toggle('border-status-active/40', score === 100);
            packetPreview.classList.toggle('text-dark-outline', score < 100);
          }
        };

        document.querySelectorAll('.topic-chip').forEach(chip => {
          chip.addEventListener('click', () => {
            activeTopic = chip.dataset.topic || 'Internship / Part-time';
            if (msgInput) {
              const lang = currentLang === 'id' ? 'id' : 'en';
              const nextPh = topicPlaceholders[activeTopic]?.[lang];
              if (nextPh) msgInput.placeholder = nextPh;
            }
            updateReadiness();
          });
        });

        document.querySelectorAll('.msg-preset-chip').forEach(btn => {
          btn.addEventListener('click', () => {
            if (!msgInput) return;
            const key = btn.dataset.preset;
            const lang = currentLang === 'id' ? 'id' : 'en';
            const snippet = presetSnippets[key]?.[lang];
            if (!snippet) return;
            const current = msgInput.value.trim();
            msgInput.value = current ? `${current}\n${snippet}` : snippet;
            msgInput.focus();
            if (typeof playSfx === 'function') playSfx('switch');
            updateReadiness();
          });
        });

        [nameInput, emailInput, msgInput].forEach(el => {
          if (!el) return;
          el.addEventListener('input', updateReadiness);
          el.addEventListener('focus', () => {
            const labelSpan = el.closest('label')?.querySelector('span');
            if (labelSpan) labelSpan.classList.add('text-dark-accent');
          });
          el.addEventListener('blur', () => {
            const labelSpan = el.closest('label')?.querySelector('span');
            if (labelSpan) labelSpan.classList.remove('text-dark-accent');
          });
        });

        updateReadiness();
      })();
    
  return () => {
    cleanups.forEach(fn => fn());
    timers.forEach(id => { window.clearTimeout(id); window.clearInterval(id); });
    ScrollTrigger.getAll().forEach(t => t.kill());
    gsap.globalTimeline.clear();
  };
}
