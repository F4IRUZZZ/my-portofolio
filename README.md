# Alfairuz Atthariq Satria — Next.js Portfolio v2 (Responsive)

Proyek ini adalah gabungan dari kedua versi di `my-portofolio-2.0.zip` (`portofolio_v2_jetbrains_mono_nerd` dan `portofolio_v2_mobile_390px`) menjadi **satu proyek Next.js (App Router)** yang responsif untuk mobile maupun desktop.

## Cara Menjalankan

1. Ekstrak file zip ini.
2. Masuk ke folder proyek:
   ```bash
   cd nextjs-portfolio-v2-responsive
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Jalankan server development:
   ```bash
   npm run dev
   ```
5. Buka `http://localhost:3000` di browser.

## Catatan Penggabungan

- Kedua file `code.html` (desktop & mobile 390px) sudah memiliki layout Tailwind responsif (`md:`, `lg:`) yang identik — perbedaan aslinya hanya pada tag `<title>` dan `min-h-[1024px]` vs `min-h-[884px]`.
- Pada versi Next.js ini, container utama diubah menjadi `min-h-screen` dan `body` diberi `overflow-x-hidden` agar nyaman di layar mobile maupun desktop.
- Aset gambar `images/image_1.png` sudah disertakan di `public/images/image_1.png`.
