# Fairuz Portfolio · Next.js

Proyek ini menggabungkan dua implementasi HTML asli ke dalam satu aplikasi Next.js:

- Desktop: `public/desktop/index.html`
- Mobile: `public/mobile/index.html`

Aplikasi memilih versi desktop mulai dari lebar 768px dan versi mobile pada lebar di bawah 768px. Hanya satu dokumen HTML yang dimuat pada satu waktu. Saat ukuran layar melewati breakpoint, aplikasi mengganti dokumen yang aktif.

## Menjalankan proyek

Gunakan Node.js 20.9 atau lebih baru.

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

## Build production

```bash
npm run build
npm run start
```

## Struktur folder

```text
portfolio_nextjs/
├── app/
│   ├── globals.css
│   ├── layout.js
│   └── page.js
├── public/
│   ├── desktop/
│   │   ├── index.html
│   │   └── images/
│   └── mobile/
│       ├── index.html
│       └── images/
├── package.json
├── next.config.mjs
└── README.md
```

## Catatan animasi, transisi, dan scroll

HTML desktop dan mobile dipertahankan sebagai dokumen mandiri agar struktur DOM, CSS, JavaScript, GSAP, ScrollTrigger, transisi, dan interaksinya tetap sama dengan file sumber.

Iframe sengaja selalu setinggi viewport (`100dvh`) dan menggulir kontennya sendiri. Jangan mengubah tinggi iframe mengikuti `scrollHeight` dokumen. GSAP ScrollTrigger, sticky/pin, elemen `position: fixed`, dan animasi berbasis viewport bergantung pada ukuran viewport yang sebenarnya. Menjadikan iframe setinggi seluruh halaman akan mengubah nilai viewport dan merusak perilaku tersebut.

Hanya satu versi HTML yang dimuat. Ini juga mencegah versi yang sedang tersembunyi menginisialisasi animasi dengan ukuran viewport 0.

Kedua dokumen sumber menggunakan Tailwind CDN, GSAP 3.12.5, ScrollTrigger, Google Fonts, dan font JetBrains Mono Nerd Font dari CDN. Koneksi internet diperlukan saat halaman memuat aset tersebut.
