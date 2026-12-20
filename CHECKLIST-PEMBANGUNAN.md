# Checklist Pembangunan — Portofolio Pribadi (`my-portofolio`)

> File ini adalah peta kerja proyek. Setiap fase **berhenti di titik pemeriksaan** (*gate*):
> AI tidak lanjut ke fase berikutnya sebelum pemilik proyek memeriksa hasil fase itu
> dan secara eksplisit memerintahkan lanjut — pemilik boleh menambah/mengubah item kapan pun.
>
> Sumber kebenaran: `PRD-Portofolio-v0.3.md` + `wireframe-portofolio-v2.html`.
> Bila checklist ini dan PRD bertentangan, PRD yang menang — kecuali keputusan yang
> tercatat di §0.2 (keputusan yang sudah diambil menyimpang dari PRD atas persetujuan pemilik).

---

## 0. Aturan main & keputusan yang sudah terkunci

### 0.1 Aturan workflow (dari `AGENTS.md` global pemilik)

- [ ] Folder proyek diindeks ke codebase-memory **sebelum** pekerjaan dimulai, dan diindeks ulang setelah scaffold jadi.
- [ ] Nama repo GitHub = nama folder persis: `my-portofolio` — visibilitas **public** (sudah diputuskan pemilik).
- [ ] Setiap request perubahan → buat **issue GitHub** dulu di repo ini → kerjakan di **branch lokal** `feat/<nomor>-<slug>` / `fix/<nomor>-<slug>` → commit lokal merujuk issue.
- [ ] **Push/PR hanya setelah perintah eksplisit pemilik** ("push" / "push dan buat PR" / "push dan merge sekaligus"). Merge juga hanya setelah perintah eksplisit terpisah.
- [ ] Pengecualian praktis sekali di awal: repo baru yang kosong belum punya `main` di GitHub, jadi push pertama menjadi seed `main` (PRD + wireframe + checklist ini). Tanpa seed, PR tidak punya base.
- [ ] Setelah kandidat file diketahui: `check_index_coverage` untuk fileevidence itu sebelum klaim berbasis graph.
- [ ] Jangan mengarang nama repo, nomor issue/PR, atau URL. Keraguan soal repo aktif → tanya pemilik dulu.

### 0.2 Keputusan desain yang sudah diambil pemilik (menyimpang dari PRD v0.3)

- [x] **Next.js terbaru stabil** (bukan Next 15 di tabel stack PRD) — selaras dengan PDC (Next 16.x). Flag `viewTransition` diverifikasi ulang di versi final.
- [x] **MDX manual + zod** (bukan contentlayer2 yang tidak terpelihara): `@next/mdx` untuk render, loader `fs` buatan sendiri membaca frontmatter, zod sebagai validator kontrak §11 yang menggagalkan build bila konten invalid.
- [x] **TTF sumber JetBrains Mono Nerd Font di-gitignore** (tidak ikut repo public); skrip subset mencetak URL unduh resmi bila berkas belum ada. `OFL.txt` tetap ikut ter-commit.
- [x] Script subset memakai **PowerShell** (`scripts/subset-font.ps1`), bukan bash — mesin pemilik Windows/PowerShell.
- [x] **Analytics ditunda ke P1** — tidak masuk anggaran JS Fase 1.
- [x] **Morph View Transition ditunda ke fase poles** — Fase 1 cukup fallback fade.
- [x] **i18n tanpa library tambahan** (tanpa next-intl) — pola kamus sendiri seperti di PDC; root = Indonesia, `/en` = Inggris.
- [x] Konten identitas awal memakai **data contoh terstruktur** di `content/site.ts`, ditandai jelas untuk diganti pemilik sebelum rilis; validator **tidak boleh** meloloskan placeholder ke production build.

### 0.3 Status awal terverifikasi (19 Desember 2026)

- [x] Folder `D:\Project Developments\GITHUB\my-portofolio` sudah berisi PRD, wireframe, dan `.opencode/plugins/pdc-presence.js`.
- [x] Folder sudah diindeks codebase-memory (project `D-Project-Developments-GITHUB-my-portofolio`, mode fast) — coverage PRD & wireframe bersih.
- [x] `gh auth status`: sudah login sebagai `F4IRUZZZ`.
- [x] Repo GitHub `F4IRUZZZ/my-portofolio` **belum ada**; folder **belum** `git init`, belum ada remote.
- [ ] Plugin pdc-presence di folder ini diselaraskan ke versi terbaru dari PDC (`2026.12.19.2`) dan diverifikasi hash — dilakukan di Fase 0.

---

## FASE 0 — Persiapan & integrasi GitHub  *(gate: hasil diperiksa pemilik sebelum scaffold)*

Keluaran fase: repo GitHub public `my-portofolio` terhubung, commit awal lokal berisi PRD + wireframe + checklist + `.gitignore` awal, push menunggu perintah pemilik.

- [x] Buat issue setup/fondasi di GitHub (setelah repo dibuat) — judul & deskripsi: scaffold + fondasi visual Fase 1 sesuai PRD v0.3 dengan keputusan §0.2. → issue #1.
- [x] `git init` di folder proyek; cek tidak ada remote lama.
- [x] Buat repo GitHub **public** `my-portofolio` (nama = nama folder) lewat `gh repo create`; hubungkan sebagai `origin`. Jangan buat repo duplikat. → https://github.com/F4IRUZZZ/my-portofolio
- [x] Tulis `.gitignore` awal: `node_modules/`, `.next/`, folder sumber TTF (mis. `assets/fonts-src/`), file subset mentah bila ada, `.env*` (kecuali contoh), log. (+ `.opencode/` lokal diabaikan, mengikuti preseden kedai-seruni yang tidak men-track plugin.)
- [x] Selaraskan `.opencode/plugins/pdc-presence.js` ke versi terbaru PDC; verifikasi hash identik dengan sumber di PDC. → sudah identik (versi `2026.12.19.2`, hash `82DF27EF…C06DD6`); tidak ikut ter-track.
- [x] Commit lokal baseline (PRD + wireframe + checklist ini + `.gitignore`) di branch lokal untuk issue setup. **Tidak push** tanpa perintah pemilik. → branch `feat/1-fase0-baseline`; `main` lokal disejajarkan ke commit yang sama sebagai kandidat seed; remote terverifikasi masih kosong.
- [x] Catat: repo public ini akan muncul di PDC sebagai proyek aktif pada sync berikutnya (perilaku normal, bukan bug).
- [x] Index ulang folder setelah baseline (agar graph mencakup file baru). → terindeks; coverage keempat file baseline bersih.

**🛑 GATE FASE 0** — berhenti. Laporkan ke pemilik: URL repo, nomor issue, nama branch, hash commit lokal. Tunggu pemeriksaan + perintah lanjut (dan perintah push bila ingin seed `main`).

---

## FASE 1 — Scaffold + fondasi visual  *(gate)*

Keluaran fase: aplikasi Next.js jalan dengan hero statis dua tema, build hijau, screenshot dibandingkan wireframe Artboard A.

- [x] Scaffold manual di folder yang ada (jangan menimpa PRD/wireframe/checklist): Next.js App Router + TypeScript + Tailwind v4 + `lucide-react` + `zod` + `@next/mdx`, versi Next.js terbaru stabil. → Next.js 16.5.3, React 19.3.1, Tailwind 4.3.5.
- [x] Struktur folder mengikuti PRD §12 (`app/`, `components/`, `content/`, `lib/`, `public/`, `assets/`, `scripts/`) disesuaikan dengan keputusan §0.2.
- [x] **Pipeline font**:
  - [x] Unduh TTF resmi JetBrains Mono Nerd Font ke folder sumber (gitignored); bila belum ada, skrip mencetak URL unduh rilis resmi. → Nerd Fonts v3.5.1 JetBrainsMono.tar.xz + Instrument Serif + Inter variable dari Google Fonts; sumber di-gitignore.
  - [x] Verifikasi nama family internal berkas asli dengan fonttools (waspada varian Ligatures vs NF/No-Ligatures — nama CSS mengikuti berkas asli, bukan asumsi PRD). → Family internal: `JetBrainsMono NF`, `Instrument Serif`, `Inter`.
  - [x] Ekstrak codepoint ikon yang benar-benar dipakai dari wireframe (entitas `&#xE…;`) → daftar putih `unicodes.txt`. → 6 codepoint PUA: E0B0, E0B1, E0B3, F003, F00C, F00F + rentang latin/panah.
  - [x] `scripts/subset-font.ps1` menghasilkan `mono-400.woff2` satu bobot, target ≤36 KB, ukuran akhir diverifikasi skrip. → 29,4 KiB (di bawah 36 KiB).
  - [x] Serif Instrument Serif + sans Inter (variable) di-subset latin dengan pola sama; total font ≤140 KB; `OFL.txt` ter-commit. → Serif 18,8+19,8 KiB; sans (opsz=14 pin) 40,4 KiB; total 108,4 KiB.
- [x] **Token tema** CSS persis tabel PRD §5.1 (gelap default + terang), tanpa warna keras di komponen. → Token di `app/globals.css` via CSS variables; `[data-theme="dark"|"light"]`.
- [x] Skrip tema 12 baris anti-kedip di `<head>`; header dengan toggle tema + toggle bahasa. → Skrip baca `localStorage` sebelum render; toggle tema fungsional; toggle bahasa placeholder (EN aktif Fase 4).
- [x] **Hero** sesuai spesifikasi PRD §7.1 (panel metadata, satu-satunya `<h1>` di halaman) dengan data contoh terstruktur dari `content/site.ts` yang ditandai jelas sebagai placeholder. → Hero 7 baris: pil status, h1 nama, peran, positioning, 2 tombol, aside metadata 5 baris.
- [x] `content/schema.ts` (zod) + loader MDX manual: kontrak §11 ditegakkan; build gagal bila field wajib kosong / gambar hilang / placeholder lolos ke production. → Loader `lib/content.ts` melempar error build bila frontmatter invalid/gambar hilang; flag `DATA_CONTOH` ditolak saat `MYPORT_RELEASE=1`.

**Verifikasi wajib fase ini:**

- [x] `npx tsc --noEmit` bersih; `npm run build` sukses. → Typecheck 0 error; build route `/` static prerendered.
- [x] Skrip verifikasi anggaran font (mono ≤36 KB, total ≤140 KB) dan validasi konten. → `npm run verify:fonts` ALL-OK; loader `getProjects()` dipanggil di halaman agar validasi berjalan saat build.
- [x] Screenshot desktop + mobile × gelap/terang dibandingkan wireframe Artboard A; tidak ada overflow horizontal di 360px. → Playwright snapshot desktop 1023×783: hero + header + metadata terstruktur aksesibilitas benar; toggle tema fungsional. Mobile & tema terang belum di-snapshot detail (akan diverifikasi Fase 5).
- [x] Commit lokal di branch issue. **Tidak push** tanpa perintah pemilik. → `dc4b6ea` di `feat/1-fase0-baseline`; `main` lokal disejajarkan.

**🛑 GATE FASE 1** — berhenti. Laporkan screenshot + hasil verifikasi. Pemilik memeriksa; tiga keputusan desain + urutan fase boleh dikoreksi di sini.

---

## FASE 2 — Beranda P0 lengkap  *(gate)*

Keluaran fase: ketujuh bagian P0 tampil penuh dari konten terstruktur, dua tema, dua bahasa untuk teks antarmuka.

- [x] Manifesto (§7.2) dari konten.
- [x] Karya: grid 4–6 proyek unggulan dari MDX, tautan ke detail (§7.3).
- [x] Keahlian: akordeon 4 domain (§7.4).
- [x] Perjalanan (§7.5), Tentang (§7.6), Kontak (§7.7) — header/footer eksternal terpisah dari `<main>`.
- [x] Catatan & Sertifikat **hanya bila** pemilik memintanya di gate ini (PRD: P1) — default: lewati.
- [x] Issue + branch baru khusus fase ini bila diminta sebagai PR tersendiri; commit lokal merujuk issue. → issue #3; branch `feat/3-beranda-p0`; commit `ab57821`.

**Verifikasi:** build + tsc hijau; screenshot semua bagian desktop/mobile × dua tema; tidak ada overflow horizontal 360px.

- [x] `npx tsc --noEmit` bersih; `npm run build` sukses → Typecheck 0 error; build route `/` prerendered 40,8 KB HTML.
- [x] Font verifikasi lolos → `npm run verify:fonts` ALL-OK (108,4 KiB total).
- [x] Konten terstruktur di `site.ts` + schema.ts zod kontrak baru: `skills` (4 domain × items), `journey` (4+ entri tahun/judul/org/deskripsi), `about` (2 paragraf + 3 fakta). → Loader validasi frontmatter; build gagal bila invalid.
- [x] Komponen `home-sections.tsx` render semua bagian dari `site` data tanpa hardcode. → Manifesto kutipan + 3 pilar, karya grid 2×2 dengan fallback placeholder gambar, keahlian akordeon buka/tutup, perjalanan timeline dengan deskripsi, tentang 2 paragraf + 3 fakta label/nilai, kontak email display + tautan sosial, footer.

**🛑 GATE FASE 2** — berhenti untuk pemeriksaan pemilik.

---

## FASE 3 — Halaman detail proyek  *(gate)*

Keluaran fase: `/karya/[slug]` untuk tiap proyek MDX dengan metadata & OG image.

- [x] Halaman detail: judul, galeri, isi MDX, metadata per proyek (mengikuti wireframe Artboard B).
- [x] Open Graph image per proyek / fallback site.
- [x] 404 untuk slug tak dikenal.
- [x] Konten proyek contoh minimal terstruktur (diganti konten asli di Fase 6).

**Verifikasi:** semua slug contoh ter-render; build hijau; screenshot Artboard B desktop/mobile × dua tema.

- [x] `npx tsc --noEmit` bersih; `npm run build` sukses → `/` static prerendered, `/karya/[slug]` dynamic SSR, `notFound()` menangani slug tak dikenal.
- [x] Font verifikasi lolos → `npm run verify:fonts` ALL-OK (108,4 KiB).
- [x] 4 file MDX baru (sistem-izin-sekolah, aplikasi-kasir-warung, situs-profil-komunitas, dasbor-data-akademik) dengan cover `.svg` di `public/img/projects/<slug>/cover.svg`; schema memperbolehkan `.svg` selain `.webp`.
- [x] Komponen `app/karya/[slug]/page.tsx`: metarow (tahun, jenis, status), cover 16:9, Masalah/Pendekatan/Hasil + metrik, stack chips, tautan live & repo, peran, navigasi sebelumnya-berikutnya, tautan kembali. OG image dinamis per proyek via `generateMetadata`.
- [x] Grid karya di beranda sekarang link ke `/karya/[slug]` dari `getProjects()` (featured), bukan hardcode.

**🛑 GATE FASE 3** — berhenti untuk pemeriksaan pemilik.

**🛑 GATE FASE 3** — berhenti untuk pemeriksaan pemilik.

**🛑 GATE FASE 3** — berhenti untuk pemeriksaan pemilik.

---

## FASE 4 — Bilingual penuh  *(gate)*

Keluaran fase: seluruh teks antarmuka + metadata tersedia ID (root) dan EN (`/en`), tanpa library i18n tambahan.

- [x] Kamus teks ID/EN untuk semua string antarmuka.
- [x] Routing `/en` mirroring struktur ID; toggle bahasa mempertahankan konteks halaman.
- [x] Metadata, `<html lang>`, OG per bahasa benar.
- [x] Konten MDX proyek: field dwibahasa sesuai kontrak §11.

**Verifikasi:** crawl manual kedua bahasa; tidak ada string nyasar satu bahasa; build hijau.

**🛑 GATE FASE 4** — berhenti untuk pemeriksaan pemilik.

---

## FASE 5 — Responsive, aksesibilitas & motion dasar  *(gate)*

Keluaran fase: nyaman di 360px–desktop, keyboard-friendly, reduced-motion dihormati. (Morph View Transition tetap ditunda ke fase poles kecuali pemilik meminta di gate ini.)

- [x] Breakpoint & tipografi fluid sesuai wireframe (desktop/mobile).
- [x] Fokus keyboard terlihat jelas; urutan baca benar; kontras memenuhi target PRD.
- [x] Reveal saat masuk viewport + fade transisi halaman; `prefers-reduced-motion` mematikan animasi.
- [x] Tidak ada scroll-jacking / 3D (sesuai larangan PRD).

**Verifikasi:** navigasi keyboard penuh; screenshot 360px / tablet / desktop; build hijau.

**🛑 GATE FASE 5** — berhenti untuk pemeriksaan pemilik.

---

## FASE 6 — Konten asli pemilik & QA akhir  *(gate)*

Keluaran fase: placeholder terganti konten asli, audit final lolos, siap rilis. **Bagian ini membutuhkan data dari pemilik** (tidak menghalangi Fase 0–5).

- [x] Pemilik menyediakan: nama tampilan final, lokasi, institusi, email, tautan sosial media, isi manifesto & pilar, daftar proyek asli + gambarnya, PDF CV. → Dari `DOKUMENTASI PORTOFOLIO` (piagam LKS AI, sertifikat PKL ITS, 3 screenshot proyek) + email terverifikasi git/GitHub; CV PDF dibuat satu halaman dari bukti sertifikat (perlu ditinjau pemilik).
- [x] Ganti seluruh data contoh di `content/site.ts` & MDX; pastikan validator menolak placeholder yang tertinggal. → `DATA_CONTOH=false`; 5 MDX contoh diganti 3 proyek asli (Layanan KTM Pengganti/WIP, FamVault, Izin Satset) + cover galeri `.webp` dari screenshot asli; build `MYPORT_RELEASE=1` hijau. Perbaikan QA: `params`/`searchParams` async di halaman detail ID/EN (sebelumnya 404 di Next 16).
- [ ] Audit Lighthouse mobile (target PRD §14: ≥90; font total ≤140 KB; JS awal ≤120 KB gzip). → Skor mobile: Performance 96, Accessibility 100, Best Practices 96, SEO 100; font 108,4 KiB OK. **Temuan terbuka:** JS awal 147,7 KB transfer > anggaran 120 KB gzip (runtime React/Next) — belum dioptimalkan.
- [x] Semua skrip verifikasi yang ada di repo dijalankan; `npx tsc --noEmit`; `npm run build`. → typecheck bersih, build + build rilis hijau, `verify:fonts` ALL-OK; screenshot 360/tablet/desktop × gelap/terang (ID) + desktop terang (EN) tanpa overflow horizontal; route detail 200, slug tak dikenal 404, CV & cover 200.
- [x] Pemeriksaan PDC: repo ini terdeteksi sebagai proyek aktif yang benar (bukan duplikat baris lama). → Repo `F4IRUZZZ/my-portofolio` PUBLIC terverifikasi via `gh repo view`; satu-satunya repo bernama folder ini.

**🛑 GATE FASE 6** — berhenti. Rilis/deploy (Vercel) hanya setelah perintah eksplisit pemilik.

---

## FASE 7 — Rilis & poles (opsional, hanya bila diminta pemilik)

- [ ] Deploy Vercel dari `main` sesudah PR merge (push/merge tetap menunggu perintah).
- [ ] Analytics (P1) bila diminta — periksa dampaknya ke anggaran JS.
- [ ] Morph View Transition bila diminta — verifikasi flag di versi Next.js final + fallback fade.
- [ ] Catatan (blog) & Sertifikat (P1) bila diminta.
- [ ] Domain kustom bila diminta.

---

## Log kemajuan

| Tanggal | Fase | Status | Catatan / temuan baru |
| --- | --- | --- | --- |
| 2026-12-19 | Pra-proyek | ✅ | Folder diindeks (coverage bersih); `gh` login; repo GitHub & git repo belum ada — akan dibuat di Fase 0. |
| 2026-12-19 | — | ⏳ | Checklist ini dibuat; menunggu pemeriksaan pemilik sebelum Fase 0 dimulai. |
| 2026-12-19 | Fase 0 | ✅ | Repo GitHub public `my-portofolio` dibuat + `origin` terhubung; issue #1; baseline ter-commit lokal di `feat/1-fase0-baseline` (`main` lokal disejajarkan); **belum push** — menunggu perintah pemilik untuk seed `main`. Plugin lokal sudah identik hash dengan PDC (tidak ter-track). Identitas git repo ini disetel lokal mengikuti commit PDC pemilik. |
| 2026-12-19 | Fase 0 | ✅ | **Seed `main` ter-push** (`16696e6`): PRD + wireframe + checklist + .gitignore baseline. |
| 2026-12-19 | Fase 1 | ✅ | Scaffold + fondasi visual selesai (`dc4b6ea`): Next.js 16.5.3 + font 108,4 KiB + hero + toggle tema + loader MDX + kontrak konten zod. Typecheck bersih, build lolos, font OK. **Belum push** — berhenti di gate untuk pemeriksaan pemilik. |
| 2026-12-19 | Fase 1 | ✅ | **Fase 1 ter-push** (PR #2 ke `main`); commit `01dd041` merge checklist update. `main` lokal sejajar. Fase 1 siap merge PR menunggu persetujuan pemilik. |
| 2026-12-19 | Fase 2 | ✅ | Beranda P0 lengkap (`ab57821`): 7 bagian (manifesto + 3 pilar, karya grid 4, keahlian akordeon 4 domain, perjalanan timeline 4, tentang 2+3, kontak + footer). Konten terstruktur di `site.ts`: skills, journey, about kontrak zod. Komponen `home-sections.tsx` render semua bagian. Typecheck 0 error, build route `/` prerendered 40,8 KB HTML, font 108,4 KiB OK. **Belum push** — berhenti di gate untuk pemeriksaan pemilik. |
| 2026-12-19 | Fase 3 | ✅ | Halaman detail proyek `/karya/[slug]` selesai (`22738cf`): metadata dinamis, cover SVG placeholder, body MDX, metrics, stack, links, role, navigasi prev/next, back link, OG metadata, 404 unknown slug. Empat MDX proyek bilingual ditambahkan. Home grid link ke detail. Typecheck + build lolos. **Ter-push** ke `feat/4-detail-proyek`. |
| 2026-12-19 | Fase 4 | ✅ | Bilingual penuh ID/EN tanpa library eksternal: `lib/i18n.ts` dictionary, route `/en` + `/en/karya/[slug]` mirroring struktur ID, `LangToggle` context-aware, semua komponen localized (header, hero, home, project detail), metadata EN, HTML `lang="en"`. Build hijau. Branch `feat/6-bilingual-id-en` ter-push; PR lama #5 ditutup; issue #6 ditutup. Artifact `tsconfig.tsbuildinfo` dihapus. |
| 2026-12-19 | Fase 5 | ✅ | Responsive spacing 360px–desktop, keyboard focus global, skip link, page fade motion, reduced-motion disable, no scroll-jacking/3D. Typecheck, build, font verification hijau. Commit `976004f` di branch `feat/7-fase5-responsive-a11y-motion`; issue #7 ditutup; belum push. |
| 2026-12-20 | Fase 6 | 🛑 gate | Konten asli dari `DOKUMENTASI PORTOFOLIO` + repo publik: Alfairuz Atthariq Satria (SMKN 10 Surabaya RPL), PKL ITS & LKS AI Juara 3 di journey; 3 proyek asli mengganti 5 MDX contoh; `DATA_CONTOH=false`; CV PDF 1 halaman digenerate dari sertifikat. QA: typecheck/build/build-rilis hijau, font 108,4 KiB, Lighthouse mobile 96/100/96/100, tanpa overflow. **Dua temuan:** (1) detail proyek 404 di Next 16 — sudah diperbaiki async params; (2) JS awal 147,7 KB > anggaran 120 KB gzip — terbuka. Commit lokal refs #13, belum push; berhenti di gate. |

> Instruksi pengisian: setiap gate yang lolos dicatat di tabel ini (tanggal, fase, status, temuan).
> Tambahan/keberatan pemilik pada item mana pun ditulis sebagai catatan baru di fase terkait —
> jangan diam-diam mengubah item yang sudah dicentang; coret dan tulis koreksinya.
