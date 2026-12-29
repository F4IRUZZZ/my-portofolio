# Portofolio Alfairuz (Next.js + React + TypeScript)

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Yang perlu kamu lengkapi

| Apa | Taruh di mana |
|---|---|
| CV (PDF) | `public/cv/alfairuz-atthariq-satria-2026.pdf` (tombol unduh muncul otomatis) |
| Sertifikat PKL halaman 1 dan 2 | `public/images/awards/sertif-its-1.webp` dan `sertif-its-2.webp` |
| Kunci formulir kontak | daftar di web3forms.com, isi `NEXT_PUBLIC_WEB3FORMS_KEY` di `.env.local` dan di Vercel, lalu deploy ulang |

Selama belum dilengkapi: CV bisa dicetak/disimpan PDF dari popup, gambar PKL memakai link
sementara lama, dan formulir membuka aplikasi email (tidak mengaku "terkirim").

## Mengubah isi

- Proyek: `src/data/exhibits.ts`
- Sertifikat: `src/data/certs.ts`
- Linimasa: `src/data/milestones.ts`
- Teks Indonesia/Inggris: `src/data/i18n.ts`
- Keahlian: `src/data/domains.ts`

Saat menambah proyek, sesuaikan juga angka pada label filter katalog (`wc_f_*` di `i18n.ts`) dan
tinggi scroll `#work` di `src/app/globals.css` (`7 * 55svh` = jumlah proyek dikurangi satu).
