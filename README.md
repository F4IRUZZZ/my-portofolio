# Portofolio Alfairuz (Next.js + React + TypeScript)

<div align="center">
  <img src="./public/og.jpg" width="100%" alt="Pratinjau situs portofolio Alfairuz / Preview of Alfairuz's portfolio site" />
</div>

Website portofolio pribadi dua bahasa (ID/EN) dengan gaya arsip teknis — berisi katalog proyek, sertifikat, linimasa pendidikan & magang, serta profil dan kontak.

*Personal bilingual portfolio website (ID/EN) with a technical-archive style — featuring a project catalog, certificates, education & internship timeline, and profile/contact sections.*

**🌐 Lihat situsnya / Visit the site:** https://alfairuz-portofolio.vercel.app

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-3.15-88CE02?logo=greensock&logoColor=white)

## Fitur / Features

- 🌐 **Dua bahasa (ID/EN)** — seluruh teks situs dapat diganti bahasanya, tersimpan di `src/data/i18n.ts`.
- 📁 **Katalog proyek** — proyek ditampilkan sebagai katalog bergaya arsip dengan modal studi kasus (masalah, solusi, dampak, dan sorotan tiap proyek) dari `src/data/exhibits.ts`.
- 🏅 **Sertifikat & penghargaan** — dapat dibuka sebagai modal dari `src/data/certs.ts`.
- 🕘 **Linimasa interaktif** — magang, kompetisi, dan pendidikan dari `src/data/milestones.ts`.
- 📄 **Modal CV** — unduh CV (PDF) atau cetak/simpan langsung dari popup bila file belum tersedia.
- ✉️ **Formulir kontak** — mengirim pesan melalui Web3Forms (dengan cadangan membuka aplikasi email selama kunci belum diisi).
- ✨ **Animasi & transisi** — efek scroll, transisi halaman, dan animasi GSAP melalui hooks di `src/hooks/`.

## Cara Menjalankan / Getting Started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

Sebelum menjalankan, salin `.env.example` menjadi `.env.local` lalu isi nilainya:

| Variabel | Keterangan |
|---|---|
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Kunci formulir kontak dari [web3forms.com](https://web3forms.com) |
| `NEXT_PUBLIC_SITE_URL` | URL situs, untuk gambar pratinjau saat tautan dibagikan |

## Struktur Folder / Folder Structure

```text
src/
├── app/          # Layout & halaman utama (App Router), globals.css
├── components/   # Hero, katalog proyek, modal, linimasa, kontak, dsb.
├── context/      # PortfolioContext (state global portofolio)
├── data/         # exhibits, certs, milestones, i18n, domains, contact
└── hooks/        # Animasi scroll, transisi, GitHub, jam, dsb.
public/
├── images/projects/  # Sampul proyek
├── images/awards/    # Gambar sertifikat
└── og.jpg            # Gambar pratinjau situs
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
