# Rencana Pengembangan UX — Portfolio v2 (JetBrains Mono Nerd)

Dokumen ini adalah plan pengembangan user experience lanjutan setelah basis
`my-portofolio-2.0` dipasang ke repo `my-portofolio` dan bug section Work/Karya
diperbaiki (issue #52, #53). Acuan desain: `code.html` (referensi Stitch
"Alfairuz Portfolio — Obsidian Editorial", JetBrains Mono Nerd, dark terminal).

## 1. Hasil audit kode saat ini (titik berangkat)

| Area | Kondisi v2 sekarang | Masalah / utang teknis |
| --- | --- | --- |
| Struktur | `src/components/portfolioMarkup.ts` (satu string HTML raksasa) + `dangerouslySetInnerHTML`, runtime di `public/portfolio.js` (vanilla JS global) | Sulit dirawat, tidak typed, tidak ada komponen per section |
| Animasi | GSAP + ScrollTrigger via CDN (`cdnjs`), dimuat dengan `next/script afterInteractive`, cleanup manual di `PortfolioContent.tsx` | Urutan load rapuh, bentrok bila dua dev server jalan (`.next` korup), pin ScrollTrigger menyebabkan void hitam (sudah diperbaiki di #53) |
| Gambar | Cover exhibit semula Hotlink `lh3.googleusercontent.com` (sudah mati) | Sudah diganti aset lokal `public/images/projects/*.webp` di #53; gambar award & CV masih menunjuk domain Vercel lama |
| i18n | Toggle ID/EN in-place di JS (`data-i18n`), tanpa route | Bekerja, tapi string tersebar di `portfolio.js`; belum persisten (localStorage) |
| Halaman | Satu halaman (`/`), view Timeline disembunyikan dengan atribut `hidden` | Belum ada halaman detail proyek; link proyek keluar ke deployment lama |
| Font | JetBrains Mono dari Google Fonts + `@font-face` Nerd Font dari jsDelivr | Dua sumber; Nerd Font via CDN eksternal |

Yang **sudah benar** dan dipertahankan dari `code.html`: palet dark
(`#0D0E10`, aksen emas `#E0B15C`, status `#34D399`), tipografi mono penuh,
header sticky + nav pill + scroll progress bar, hero terminal-editorial +
bento 3 kolom, marquee, pola `spotlight-card` dan `btn-tactile`, exhibit
Work dengan sequence pill + modal "quick inspect", tab domain Craft,
timeline interaktif dengan filter, dan form kontak tervalidasi (mailto).

## 2. Prinsip UX target

1. **Satu halaman, dua view** — Overview dan Timeline sebagai view dalam satu
   halaman (sesuai `code.html`), navigasi terasa instan tanpa reload.
2. **Scroll tidak pernah kosong** — animasi hanya *masuk* saat elemen datang;
   tidak ada fade-out sampai elemen hilang total. Tidak ada `position: fixed`
   hasil pinning GSAP di alur scroll utama.
3. **Karya adalah exhibit interaktif** — urutan proyek hanya berubah lewat
   kontrol eksplisit: sequence pill, tombol prev/next, keyboard ←/→, atau
   (diimplementasikan ulang secara aman) scroll progress section.
4. **Hover = inspeksi, klik = detail** — hover/focus pada cover menampilkan
   overlay "QUICK INSPECT"; klik membuka modal ringkas yang berisi tombol
   lihat proyek dan link GitHub per proyek. Di perangkat sentuh, tombol
   inspeksi selalu terlihat (tanpa hover).
5. **Progress bar khusus Work** — rail di bawah heading "03 // THE WORK" dan
   mini-bar pada sequence bar menunjukkan posisi exhibit (01–05), terpisah
   dari scroll progress global di header.
6. **Aksesibel secara default** — `prefers-reduced-motion` mematikan marquee,
   shine tombol, tilt kartu, dan transisi exhibit; modal bisa ditutup ESC,
   fokus terjebak di dalam modal, semua kontrol punya label ARIA.
7. **Tanpa scroll bar internal** — konten copy exhibit tidak pernah di-scroll
   di dalam kartu; layout dibatasi viewport dengan tipografi dan spacing
   yang terukur, bukan `overflow: auto`.

## 3. Fase pengembangan (urutan PR kecil, satu issue per PR)

### Fase 1 — Fondasi komponen (refactor tanpa mengubah tampilan)
- Pecah `portfolioMarkup.ts` menjadi komponen React per section:
  `SiteHeader`, `Hero`, `Marquee`, `Person`, `Craft`, `Work`,
  `Archive` (award + overview timeline), `Connect`, `TimelineView`,
  `ProjectModal`, `Toast`.
- Pindahkan seluruh data (domain, exhibits, milestones, i18n) ke
  `src/data/*.ts` yang typed; hapus `dangerouslySetInnerHTML`.
- Pindahkan logika `public/portfolio.js` ke hook React
  (`usePortfolioRuntime`) dan module terpisah per fitur
  (nav, tabs, exhibit, modal, form, timeline).
- GSAP dipasang sebagai dependency npm (`gsap`), di-register sekali,
  semua `ScrollTrigger` dibersihkan pada unmount.
- Kriteria selesai: tampilan identik dengan v2 sekarang, build + typecheck
  lulus, tidak ada lagi file JS runtime di `public/`.

### Fase 2 — Work exhibit versi final (pengganti pin GSAP)
- Section Work menjadi area tinggi (mis. `height: calc(var(--total) * 100vh)`
  di desktop) dengan `position: sticky` CSS murni pada inner wrapper —
  perilaku seperti referensi pinned, tanpa `fixed`+pin-spacer GSAP.
- Saat sticky aktif, scroll menentukan exhibit aktif (dibagi rata per
  proyek); transisi antar-exhibit: fade + slide vertikal ringan + blur
  masuk/keluar + scale 0.985, dengan `visibility` agar exhibit nonaktif
  tidak bisa diklik/di-tab.
- Sequence bar sticky di bawah viewport exhibit: pill 01–05 (aktif =
  aksen emas), mini progress bar, counter `01 / 05`, tombol prev/next.
- Progress rail di bawah heading mengikuti progres scroll exhibit.
- Mobile (<768px): tanpa sticky/pin; exhibit tampil berurutan sebagai
  daftar vertikal, tombol inspeksi selalu terlihat.
- Reduced motion: transisi dimatikan, semua exhibit tetap bisa diakses
  lewat pill/modal.
- Kriteria selesai: tidak ada void hitam pada semua posisi scroll
  (dibuktikan screenshot Playwright desktop 1440×900 & mobile 390×844 di
  setiap exhibit), tombol inspeksi tidak pernah tertutup sequence bar.

### Fase 3 — Sistem gerak & mikro-interaksi (sesuai `code.html`)
- Scroll reveal: hanya animasi masuk (`top 94% → top 30%`), tanpa fade-out.
- Hero: drift halus saat scroll keluar, tanpa opacity 0.
- `spotlight-card`: glow mengikuti kursor (throttle `requestAnimationFrame`),
  `btn-tactile`: shine sweep + tekanan `scale(0.96)`.
- Nav: pill aktif mengikuti section yang terlihat (IntersectionObserver),
  header berubah (`is-scrolled`) setelah scroll 24px.
- Marquee berjalan normal, berhenti total pada reduced motion.
- Kriteria selesai: micro-interactions identik dengan `code.html`,
  tidak ada animasi yang menyisakan area kosong.

### Fase 4 — i18n, aksesibilitas, dan view Timeline
- Kamus ID/EN terpusat typed (`src/data/i18n.ts`), bahasa tersimpan di
  `localStorage`, default mengikuti bahasa browser.
- Modal: focus trap, ESC menutup, pengembalian fokus ke tombol pemicu,
  navigasi ←/→ di dalam modal.
- Tab (domain Craft, filter timeline): pola ARIA tabs lengkap
  (↑↓←→, `aria-selected`, `tabpanel`).
- Timeline view: filter Semua/PKL/Penghargaan/Pendidikan, inspector card
  sticky di desktop, daftar di mobile, prev/next milestone.
- Form kontak: validasi per field saat blur & input, counter karakter,
  status sukses "TRANSMITTED // 200 OK" dengan ringkasan payload dan
  tombol mailto.
- Kriteria selesai: audit keyboard penuh (Tab/Shift+Tab/ESC/panah) lulus,
  tidak ada elemen interaktif tak terlihat yang masih bisa di-tab.

### Fase 5 — Aset, konten, dan performa
- Semua aset lokal: cover proyek (selesai di #53), foto piagam award
  (`public/images/awards/`), CV (`public/cv/*.pdf`); hapus semua hotlink
  `lh3.googleusercontent.com` dan domain Vercel lama.
- Font di-host sendiri (subset JetBrains Mono Nerd woff2) dengan
  `font-display: swap`; hapus ketergantungan jsDelivr/Google Fonts.
- Gambar `loading="lazy"` kecuali exhibit pertama; target Lighthouse
  Performance & Accessibility ≥ 90.
- Keputusan halaman detail proyek: putuskan apakah link "Lihat proyek"
  tetap eksternal atau dibangun ulang sebagai route `/karya/[slug]`
  dari data yang sama (pekerjaan terpisah, di luar plan ini).
- Kriteria selesai: tidak ada request eksternal selain font (dan itu pun
  lokal), `npm run build` bersih.

### Fase 6 — Verifikasi & release
- Screenshot regresi visual: desktop 1440×900 dan mobile 390×844 pada
  posisi scroll Hero, Person, Craft, Work (semua exhibit), Archive,
  Connect, Timeline, dan modal terbuka.
- Simulasi `prefers-reduced-motion: reduce` di Playwright untuk
  memastikan tidak ada animasi tersisa.
- `npm run build` lulus; tidak ada error console selain favicon.
- Push branch → PR ke `main` → merge hanya atas perintah eksplisit.

## 4. Di luar cakupan plan ini

- Halaman detail proyek per slug dan routing bilingual `/en/...`
  (keputusan di Fase 5).
- Tema terang / toggle tema — desain `code.html` hanya dark.
- Foto hero — tetap tanpa foto sampai fase UX dinyatakan selesai.
- Migrasi ke Next.js versi terbaru — basis v2 memakai Next.js 14;
  upgrade dilakukan sebagai pekerjaan terpisah bila diperlukan.
