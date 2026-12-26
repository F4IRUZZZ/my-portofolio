# Alfairuz Atthariq Satria — Portfolio (Next.js)

Konversi `code.html` terbaru ke Next.js (App Router), struktur sama dengan proyek sebelumnya.

## Menjalankan

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Struktur

- `src/app/` — layout, halaman, dan `globals.css`
- `src/components/portfolioMarkup.ts` — markup dari `code.html`
- `src/components/PortfolioContent.tsx` — memasang markup dan menjalankan runtime
- `src/lib/portfolio/runtime.ts` — interaksi (i18n, animasi GSAP, SFX, form, modal). Memakai `// @ts-nocheck`.
- `public/images/` — cover proyek dan piagam

## Yang dipertahankan dari proyek sebelumnya

Section Proyek memakai sticky CSS (bukan pin GSAP), cover dan piagam lokal, istilah "Project/Proyek", dan preferensi SFX tersimpan.
