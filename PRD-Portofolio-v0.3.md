# PRD — Website Portofolio Pribadi

| Field            | Isi                                                                          |
| ---------------- | ---------------------------------------------------------------------------- |
| Versi            | 0.3                                                                          |
| Tanggal          | 19 Desember 2026                                                             |
| Status           | Siap dipakai untuk desain & build                                            |
| Pemilik produk   | *(isi namamu)*                                                               |
| Referensi visual | andypradana.my.id (utama) · diandra-portofolio.vercel.app (pembanding)       |
| Menggantikan     | PRD v0.2                                                                     |
| Perubahan v0.3   | Font mono ditetapkan: **JetBrains Mono Nerd Font**, wajib di-subset (§5.2.1) |

---

## 1. Ringkasan & Tujuan

**Ringkasan.** Portofolio pribadi dua bahasa (Indonesia/Inggris) bergaya arsip teknis: gelap sebagai default, tersedia mode terang, tanpa 3D. Berfungsi sebagai CV interaktif yang bisa dikirim ke perekrut, dengan satu halaman per proyek.

**Tujuan**

1. **Kredibilitas dalam 10 detik.** Peran, fokus, dan status ketersediaan terbaca sebelum scroll.
2. **Bukti, bukan klaim.** Tiap proyek punya konteks: masalah, peran, pendekatan, hasil.
3. **Terasa mulus.** Scroll dan hover harus terasa beratnya "hilang" — tanpa patah-patah, tanpa jeda, di ponsel sekalipun.
4. **Bisa diperbarui tanpa menyentuh kode.** Menambah proyek = menambah satu berkas konten.

**Bukan tujuan (v1)**

- Tidak ada 3D/WebGL, tidak ada scroll-jacking, tidak ada kursor kustom.
- Tidak ada CMS, login, atau komentar.
- Tidak ada blog rutin; bagian catatan (jika ada) bersifat statis.

**Metrik keberhasilan**

| Metrik                                                  | Target                        |
| ------------------------------------------------------- | ----------------------------- |
| Lighthouse Performance (mobile)                         | ≥ 90                          |
| Lighthouse Accessibility (kedua tema)                   | ≥ 95                          |
| LCP (4G tersimulasi)                                    | < 2,5 detik                   |
| CLS                                                     | < 0,05                        |
| INP                                                     | < 200 ms                      |
| Scroll di ponsel kelas menengah (Moto G Power / setara) | tidak ada frame drop terlihat |
| Rasio pengunjung mencapai bagian Karya                  | ≥ 60%                         |
| Klik kanal kontak per 100 pengunjung                    | ≥ 8                           |
| Proyek baru bisa ditambah tanpa menyentuh komponen      | 100%                          |

---

## 2. Log Keputusan

Keputusan di bawah ini sudah final untuk v1. Perubahan hanya lewat persetujuan pemilik.

| #    | Keputusan             | Nilai                                                                   | Alasan                                                         | Yang ditolak                               |
| ---- | --------------------- | ----------------------------------------------------------------------- | -------------------------------------------------------------- | ------------------------------------------ |
| D-01 | Peran                 | Junior Software Engineer / Fullstack Developer                          | Sesuai posisi yang dibidik                                     | —                                          |
| D-02 | Gaya visual           | Arsip teknis: judul serif, label mono kapital, garis tipis, aksen hemat | Mengikuti referensi 2                                          | Gaya editorial terang referensi 1          |
| D-03 | Tema                  | Gelap (default) + terang, bisa diganti                                  | Permintaan pemilik                                             | Gelap saja                                 |
| D-04 | Hero                  | Panel teks + metadata, tanpa foto                                       | Foto belum siap; panel metadata lebih khas arsip               | Potret besar di tengah                     |
| D-05 | Bahasa                | ID (default) + EN, cakupan penuh                                        | Permintaan pemilik                                             | ID saja                                    |
| D-06 | Detail proyek         | Halaman sendiri `/karya/[slug]`                                         | Bisa dibagikan, terindeks, konten panjang lepas                | Modal overlay                              |
| D-07 | 3D / WebGL            | Tidak ada                                                               | Mengorbankan kelancaran di ponsel                              | Scene 3D, kursor kustom                    |
| D-08 | Hosting               | Vercel, subdomain gratis                                                | Biaya nol di awal                                              | Domain beli sekarang                       |
| D-09 | Konten                | Diisi pemilik lewat agennya sendiri                                     | Otonomi pemilik                                                | Konten ditulis di dalam PRD ini            |
| D-10 | Smooth scroll library | Tidak wajib; utamakan scroll native                                     | Scroll native paling ringan & aksesibel                        | Lenis sebagai keharusan                    |
| D-11 | Font mono             | JetBrains Mono Nerd Font (varian Ligatures)                             | Permintaan pemilik; menyediakan glyph ikon PUA                 | Google Fonts CDN, Geist Mono               |
| D-12 | Pengiriman font mono  | Wajib di-subset, satu bobot (400)                                       | Berkas penuh 2,57 MB TTF / 1.022 KB woff2 — mustahil untuk web | Memuat TTF penuh atau seluruh 12.608 glyph |

---

## 3. Pengguna & Kebutuhan

| Persona                | Datang dari            | Dicari dalam 30 detik              | Bikin pergi                                          |
| ---------------------- | ---------------------- | ---------------------------------- | ---------------------------------------------------- |
| Perekrut magang/junior | LinkedIn, email        | Peran, stack, lokasi, kontak, CV   | Tidak jelas posisi yang dilamar; situs terasa kosong |
| Klien freelance kecil  | Rekomendasi, Instagram | Contoh hasil + cara kerja + kontak | Tidak ada bukti proyek                               |
| Teman seprofesi        | GitHub, X, forum       | Cara berpikir, stack, tautan repo  | Isi hanya foto dan kata "passionate"                 |
| Dosen/pembina lomba    | Kampus, sekolah        | Prestasi, sertifikat, timeline     | Klaim tanpa bukti                                    |

**Kebutuhan**

- N-01: Paham peran dan status ketersediaan dalam 10 detik.
- N-02: Melihat minimal 3 karya dengan gambar dan penjelasan singkat.
- N-03: Mengunduh CV dalam satu klik.
- N-04: Menghubungi lewat kanal yang biasa dipakai (email/WhatsApp).
- N-05: Membuka dari ponsel tanpa zoom dan tanpa lag.
- N-06: Membaca dalam bahasa Inggris bila tidak nyaman dengan Indonesia.

---

## 4. Positioning & Nada Bicara

**Posisi:** *Junior Software Engineer / Fullstack Developer* — membangun aplikasi web dari basis data sampai antarmuka, dan menuliskan keputusan teknisnya dengan jelas.

**Struktur hero (teks):**

- Baris meta: `PORTFOLIO · 2026` (mono, kecil)
- Nama: serif, ukuran terbesar di halaman
- Peran: `Junior Software Engineer / Fullstack Developer`
- Satu kalimat positioning (maks 14 kata)
- Status: `Terbuka untuk magang & proyek freelance`
- Dua tombol: `Lihat karya` (utama) · `Unduh CV` (sekunder)
- Panel metadata: lokasi, institusi, fokus, sedang mempelajari, email

**Nada bicara:** orang pertama, tenang, spesifik, tanpa hiperbola.

| Hindari                                           | Pakai                                                             |
| ------------------------------------------------- | ----------------------------------------------------------------- |
| "Passionate developer yang selalu haus teknologi" | "Membangun aplikasi web dengan Next.js dan PostgreSQL sejak 2024" |
| "Solusi inovatif dan seamless"                    | "Memangkas waktu input data dari 5 menit ke 40 detik"             |
| "Berpengalaman di banyak bidang"                  | "3 proyek klien, 1 magang, 6 proyek pribadi"                      |

**Aturan copy:** kalimat maksimal 20 kata; paragraf maksimal 3 baris di desktop; angka lebih baik daripada kata sifat; tidak ada penanda "dalam proses" atau "coming soon" di halaman rilis.

---

## 5. Arah Visual

**Prinsip:** permukaan gelap pekat, tipografi serif yang tenang, metadata mono yang rapat, satu warna sinyal yang dipakai sangat hemat. Kesan yang dicari: berkas arsip yang rapi, bukan poster.

### 5.1 Token warna

| Token         | Gelap                    | Terang                | Pemakaian                       |
| ------------- | ------------------------ | --------------------- | ------------------------------- |
| `--bg`        | `#0B0B0C`                | `#F4F2EC`             | Latar halaman                   |
| `--surface`   | `#141416`                | `#FBFAF6`             | Kartu, panel                    |
| `--surface-2` | `#1C1C1F`                | `#EFEDE4`             | Panel sekunder, hover           |
| `--text`      | `#F2F1EC`                | `#12120F`             | Teks utama                      |
| `--muted`     | `#A6A49D`                | `#55544E`             | Teks sekunder (tetap ≥ 4,5:1)   |
| `--border`    | `rgba(255,255,255,0.14)` | `rgba(18,18,15,0.16)` | Garis 1px                       |
| `--signal`    | `#E0B15C`                | `#8A5A12`             | Nomor bagian, garis aktif, chip |
| `--focus`     | `#7FB4FF`                | `#1F4FD8`             | Cincin fokus keyboard           |

**Aturan kontras:** teks isi minimal 4,5:1; teks besar (≥ 24px) minimal 3:1; `--muted` tidak boleh dipakai di bawah 14px pada tema terang; tidak ada teks abu-abu gelap di atas hitam (kesalahan referensi 2).

**Tekstur:** butiran halus (noise SVG 2–3% opasitas) hanya di latar hero, dimatikan di perangkat `prefers-reduced-motion` dan tidak boleh berupa gambar besar.

### 5.2 Tipografi

| Peran    | Font                                  | Ukuran                            | Catatan                           |
| -------- | ------------------------------------- | --------------------------------- | --------------------------------- |
| Display  | Instrument Serif (atau Newsreader)    | `clamp(2.75rem, 8vw, 7rem)`       | Nama, judul bagian, angka besar   |
| Subjudul | Inter / Geist                         | 20–24px, 500                      | Judul kartu                       |
| Isi      | Inter / Geist                         | 16–17px, line-height 1.65         | Paragraf                          |
| Meta     | **JetBrains Mono Nerd Font** (subset) | 11–12px, kapital, tracking 0.08em | Label, tahun, stack, nomor bagian |

- Maksimal **dua** keluarga font aktif (serif + sans) dan satu mono; self-hosted via `next/font/local`, `font-display: swap`.
- Lebar kolom isi 60–70 karakter.
- Tidak memakai huruf miring untuk paragraf panjang; italik hanya untuk kutipan manifesto.

### 5.2.1 JetBrains Mono Nerd Font — aturan pemakaian

Font mono memakai **JetBrains Mono Nerd Font** (hasil patch Nerd Fonts, varian *Ligatures*). Font ini membawa 12.608 glyph termasuk ribuan ikon di area Private Use, sehingga **tidak boleh dimuat apa adanya**.

**Angka acuan (diukur pada berkas resmi, Regular):**

| Bentuk                             | Ukuran   | Keterangan                          |
| ---------------------------------- | -------- | ----------------------------------- |
| TTF penuh                          | 2.571 KB | 12.608 glyph, tidak layak untuk web |
| woff2 penuh                        | 1.022 KB | Masih 8× di atas anggaran           |
| woff2 subset latin saja            | 28,8 KB  | Tanpa ikon                          |
| woff2 subset latin + 19 glyph ikon | 31,8 KB  | **Target produksi**                 |

**Aturan wajib**

1. **Subset, bukan konversi.** Sumber: `assets/fonts/src/JetBrainsMonoNerdFont-Regular.ttf` (tidak ikut ter-bundle). Hasil: `public/fonts/mono-400.woff2`. Skrip `scripts/subset-fonts.sh` disimpan di repo agar hasilnya bisa diulang.
   ```
   pyftsubset JetBrainsMonoNerdFont-Regular.ttf \
     --unicodes-file=assets/fonts/unicodes.txt \
     --layout-features="kern,liga,calt,tnum" \
     --flavor=woff2 --output-file=public/fonts/mono-400.woff2
   ```
2. **Satu bobot saja (400).** Label mono tidak butuh 500/600; bobot tambahan menggandakan ukuran tanpa manfaat visual yang berarti. Tidak ada versi italic.
3. **Glyph ikon masuk daftar putih.** `assets/fonts/unicodes.txt` berisi: Latin dasar (U+0000–00FF), tanda baca umum (U+2000–206F), panah (U+2190–21FF), dan **hanya** codepoint ikon yang benar-benar dipakai (usulan maksimal 12 ikon). Menambah ikon berarti menambah baris di berkas itu, bukan memuat rentang PUA penuh.
4. **Ikon bermakna tetap SVG.** Glyph Nerd Font hanya untuk tanda dekoratif atau teknis: panah, pemisah, penanda bagian, simbol prompt. Ikon yang membawa arti (menu, tema, tautan eksternal, salin) tetap SVG Lucide — karena glyph bisa gagal tampil saat fallback dan tidak punya nama untuk pembaca layar.
5. **Selalu ada fallback.** `font-family: "JetBrains Mono NF", ui-monospace, SFMono-Regular, Menlo, monospace`. Bila glyph ikon tidak ada di font fallback, yang muncul kotak kosong — karena itu aturan 4.
6. **Ligatur dimatikan di label.** `font-variant-ligatures: none` pada label/meta agar `->`, `=>`, `!=` tidak berubah bentuk di tengah teks UI; biarkan menyala hanya di blok kode.
7. **Lisensi.** JetBrains Mono berlisensi SIL OFL 1.1 tanpa Reserved Font Name, sehingga subsetting dan redistribusi diizinkan selama `OFL.txt` disertakan di repo. Nama family di CSS ditulis `"JetBrains Mono NF"` — nama berkas internal, bukan nama dagang font aslinya.
8. **Tidak lewat CDN.** Google Fonts tidak menyediakan versi Nerd; memuat dari CDN pihak ketiga juga melanggar aturan tanpa pihak ketiga (§13).


### 5.3 Bentuk & ruang

- Radius: 2px untuk panel dan kartu (tegas), 999px hanya untuk pil status/toggle.
- Garis 1px `--border`; garis aktif memakai `--signal`.
- Skala jarak kelipatan 8 (`4, 8, 12, 16, 24, 32, 48, 64, 96, 128`).
- Lebar konten maksimum 1200px, gutter 24px (16px di ponsel).
- Tanpa bayangan lembut; kedalaman dibangun dari perbedaan permukaan dan garis.

---

## 6. Arsitektur Informasi

### 6.1 Urutan bagian beranda

| #  | Bagian     | Isi                                                             | Prioritas |
| -- | ---------- | --------------------------------------------------------------- | --------- |
| 01 | Hero       | Panel teks + metadata (D-04)                                    | P0        |
| 02 | Manifesto  | Satu kutipan + tiga pilar cara kerja                            | P0        |
| 03 | Karya      | 4–6 kartu proyek unggulan, masing-masing menuju halaman sendiri | P0        |
| 04 | Keahlian   | Akordeon per domain; tiap item bisa menaut ke proyek            | P0        |
| 05 | Perjalanan | Timeline pendidikan, magang, organisasi, prestasi               | P0        |
| 06 | Tentang    | Dua paragraf + tiga fakta                                       | P0        |
| 07 | Kontak     | Email besar, tautan sosial, unduh CV                            | P0        |
| 08 | Catatan    | 2–3 tulisan pendek                                              | P1        |
| 09 | Sertifikat | Galeri sertifikat                                               | P1        |

### 6.2 Peta URL

| Halaman                       | ID              | EN                |
| ----------------------------- | --------------- | ----------------- |
| Beranda                       | `/`             | `/en`             |
| Detail proyek                 | `/karya/[slug]` | `/en/work/[slug]` |
| Semua karya (jika > 6 proyek) | `/karya`        | `/en/work`        |

- Slug sama untuk kedua bahasa (`/karya/izinsatset` ↔ `/en/work/izinsatset`) agar tautan konsisten.
- `/en` tanpa garis miring di akhir; `/id` tidak dipakai (Indonesia di root).
- Halaman 404 memuat tautan ke beranda dan tiga proyek teratas.

---

## 7. Spesifikasi Fungsional

Setiap butir P0 wajib punya kriteria "selesai bila".

### 7.1 Hero (P0)

- Satu-satunya `<h1>` di halaman: nama.
- Peran tampil tepat di bawah nama; status ketersediaan memakai pil dengan titik `--signal`.
- Tombol `Lihat karya` menggulir ke bagian 03 dengan offset header; `Unduh CV` membuka PDF di tab baru (`rel="noopener"`).
- Panel metadata: 5 baris (lokasi, institusi, fokus, sedang mempelajari, email), tiap baris label mono + nilai.
- Teks hero tampil tanpa menunggu animasi (tidak ada fade-in yang menunda LCP).
- *Selesai bila:* hero terbaca penuh pada 360×640 tanpa scroll horizontal, dan LCP elemen adalah teks nama.

### 7.2 Manifesto & tiga pilar (P0)

- Kutipan maksimal 25 kata, italic serif, lebar maksimal 20 karakter per baris di desktop (efek tipografi).
- Tiga pilar: nomor, judul satu kata, satu kalimat penjelas (maks 18 kata).
- *Selesai bila:* tinggi bagian tidak lebih dari 90vh di desktop.

### 7.3 Karya (P0)

- Kartu: gambar 16:10, label jenis + tahun (mono), nama proyek, satu kalimat (maks 140 karakter), panah.
- Grid 2 kolom (≥ 1024px), 1 kolom (< 768px).
- Seluruh kartu adalah satu tautan; hover mengangkat kartu 2px, garis tepi menyala, gambar membesar 1,03.
- Filter jenis hanya muncul bila proyek > 6; filter mengubah URL query agar bisa dibagikan.
- Halaman detail: judul, ringkasan, **Masalah / Peran & durasi / Pendekatan / Hasil**, galeri 2–4 gambar (klik memperbesar tanpa keluar halaman), chip stack, tautan live & repo, proyek sebelumnya–berikutnya, tautan kembali ke beranda.
- *Selesai bila:* setiap kartu bisa dibuka dengan keyboard dan Enter; halaman detail punya judul tab serta gambar OG sendiri.

### 7.4 Keahlian (P0)

- Akordeon per domain; tertutup default di semua ukuran; hanya satu domain terbuka pada satu waktu.
- Tiap domain: nama, jumlah item, satu kalimat konteks.
- Tiap item: nama teknologi + tautan ke proyek terkait bila ada.
- Tanpa persentase kemahiran.
- *Selesai bila:* bisa dioperasikan penuh dengan keyboard (`Enter`/`Space`, `aria-expanded`, `aria-controls`).

### 7.5 Perjalanan (P0)

- Timeline vertikal, terbaru di atas, dikelompokkan per tahun.
- Tiap entri: tahun (mono), judul, institusi, satu kalimat.
- Maksimal 8 entri di beranda; sisanya di CV.
- *Selesai bila:* garis timeline tidak menyebabkan overflow horizontal di 360px.

### 7.6 Tentang & kontak (P0)

- Tentang: dua paragraf (maks 70 kata masing-masing) + tiga fakta berlabel.
- Kontak: email sebagai tautan `mailto:` berukuran display; daftar tautan sosial dengan nama platform; tombol unduh CV diulang di sini.
- Formulir kontak tidak dibuat di v1 (email sudah cukup); jika ditambah kemudian, wajib memakai layanan pihak ketiga.
- *Selesai bila:* alamat email bisa disalin dengan satu klik dan tautan sosial benar.

### 7.7 Navigasi & footer (P0)

- Header: nama pendek di kiri, tautan bagian di kanan (desktop), tombol menu (mobile).
- Header menempel; mengecil setelah 80px scroll; sembunyi saat scroll ke bawah, muncul saat scroll ke atas; tidak pernah menutupi judul bagian yang sedang dituju.
- Bagian aktif ditandai garis `--signal`.
- Toggle bahasa dan toggle tema berada di header, selalu terlihat.
- Footer: nama, tahun, "Dibangun dengan Next.js", tautan ke atas, tautan sosial.

---

## 8. Sistem Interaksi & Gerak

Ini bagian yang paling menentukan target "mulus". Aturannya mengikat.

### 8.1 Prinsip

1. **Hanya `transform` dan `opacity`** yang dianimasikan. Warna dan garis boleh berubah, tetapi tanpa `box-shadow` animasi (pakai lapisan semu dengan opacity).
2. **Satu gerakan per elemen, satu kali.** Reveal saat scroll terjadi sekali; tidak berulang saat naik-turun.
3. **Tanpa scroll-jacking.** Posisi scroll sepenuhnya milik pengguna. Tidak ada Lenis/GSAP ScrollTrigger di v1 (D-10).
4. **Tanpa `backdrop-filter` pada area besar.** Panel kaca hanya boleh di elemen kecil (pil header, chip), karena blur besar adalah penyebab utama jank di ponsel.
5. **Tidak ada listener scroll.** Semua pemicu memakai `IntersectionObserver`; bila terpaksa, listener `passive: true` + `requestAnimationFrame`.
6. **Animasi tidak pernah menahan konten.** Elemen yang belum terlihat tetap ada di DOM dan bisa dibaca mesin pencari.

### 8.2 Token gerak

| Token          | Nilai                           | Dipakai untuk             |
| -------------- | ------------------------------- | ------------------------- |
| `--dur-fast`   | 160 ms                          | Hover warna, garis, fokus |
| `--dur-base`   | 240 ms                          | Akordeon, tombol, menu    |
| `--dur-slow`   | 400 ms                          | Reveal, transisi halaman  |
| `--ease-out`   | `cubic-bezier(0.16, 1, 0.3, 1)` | Masuk, buka               |
| `--ease-inout` | `cubic-bezier(0.4, 0, 0.2, 1)`  | Tutup, pindah             |

### 8.3 Daftar interaksi

| Elemen                 | Perilaku                                                                         | Pemicu                  | Durasi         |
| ---------------------- | -------------------------------------------------------------------------------- | ----------------------- | -------------- |
| Judul bagian           | Naik 12px + fade                                                                 | Masuk viewport 15%      | 400 ms, sekali |
| Kartu proyek           | `translateY(-2px)`, garis jadi `--signal`, gambar `scale(1.03)`                  | Hover / fokus keyboard  | 160–500 ms     |
| Daftar item            | Muncul berurutan, jeda 60 ms                                                     | Masuk viewport          | 240 ms         |
| Akordeon               | Tinggi `grid-template-rows` 0fr→1fr + fade isi                                   | Klik                    | 240 ms         |
| Carousel (jika ada)    | Geser dengan `scroll-snap`, tarik di ponsel                                      | Geser / panah / `←` `→` | native         |
| Header                 | Tinggi 72px→56px, latar muncul                                                   | Scroll > 80px           | 240 ms         |
| Menu mobile            | Panel penuh, item berurutan                                                      | Klik                    | 240–400 ms     |
| Ganti tema             | Warna berubah tanpa animasi posisi; ikon berputar 180°                           | Klik                    | 160 ms         |
| Ganti bahasa           | Transisi silang opacity halaman                                                  | Klik                    | 240 ms         |
| Kartu → halaman proyek | Morph gambar kartu ke header proyek (View Transitions API, dengan fallback fade) | Klik                    | 400 ms         |
| Tombol ke atas         | Muncul setelah 60% halaman                                                       | Scroll                  | 160 ms         |

### 8.4 Guard wajib

- `@media (prefers-reduced-motion: reduce)`: matikan reveal, morph, dan marquee; sisakan perubahan warna.
- Hover hanya berlaku pada `@media (hover: hover) and (pointer: fine)` agar tidak "nyangkut" di layar sentuh.
- Fokus keyboard memakai `:focus-visible` dengan cincin 2px `--focus`, tidak dihapus.
- Setiap animasi harus bisa dibatalkan tanpa merusak tata letak (tidak ada `position: absolute` yang bergantung pada state animasi).
- Uji dengan CPU throttle 4× di Chrome DevTools; tidak boleh ada task > 50 ms saat scroll.

---

## 9. Responsif

| Breakpoint | Lebar     | Perilaku kunci                                                                                      |
| ---------- | --------- | --------------------------------------------------------------------------------------------------- |
| `xs`       | 360–639   | 1 kolom; header 56px; menu panel penuh; timeline satu sisi; metadata hero bertumpuk; carousel geser |
| `sm`       | 640–767   | Kartu karya tetap 1 kolom, gambar lebih tinggi; pilar 3 kolom mulai rapat                           |
| `md`       | 768–1023  | Kartu karya 2 kolom; nav tautan tampil; timeline dua sisi                                           |
| `lg`       | 1024–1279 | Grid 12 kolom; panel metadata hero di kanan; efek hover aktif                                       |
| `xl`       | ≥ 1280    | Konten terpusat 1200px; margin besar; tipografi display maksimum                                    |

- Tidak ada horizontal overflow di 320–1920px.
- Target sentuh minimal 44×44px; jarak antar tautan minimal 8px.
- `100dvh` untuk panel menu (bukan `100vh`) agar tidak terpotong bilah browser ponsel.
- Gambar memakai `sizes` dan `srcset`; di ponsel gambar 16:10 tidak boleh lebih dari 90 KB.
- Tabel (jika ada di konten) berubah jadi tumpukan kartu di bawah 768px.

---

## 10. Bilingual (ID/EN)

- Default Indonesia di root; Inggris di `/en`. Deteksi bahasa browser hanya untuk pengunjung pertama yang datang ke `/`, dan tidak memaksa redirect permanen (selalu bisa diganti).
- Toggle di header: `ID | EN`, status aktif jelas, `aria-pressed`.
- Pilihan bahasa disimpan di `localStorage` (`lang`), pilihan tema di `theme`. Keduanya dibaca skrip kecil di `<head>` sebelum render agar tidak berkedip.
- Mengganti bahasa mempertahankan halaman yang sama (slug sama).
- Semua teks berasal dari kamus; tidak ada string bahasa di dalam komponen.
- `<link rel="alternate" hreflang="id|en|x-default">` di setiap halaman; `lang` pada `<html>` ikut berubah.
- **Paritas:** setiap proyek wajib punya versi ID dan EN. Bila EN belum siap, proyek tidak ditayangkan (lebih baik tidak ada daripada setengah).
- Istilah teknis tidak diterjemahkan (Next.js, PostgreSQL, REST, CI/CD); judul bagian diterjemahkan.
- Nama bagian dalam EN: `Work`, `Skills`, `Journey`, `About`, `Contact`, `Notes`.

---

## 11. Kontrak Konten

Karena konten diisi lewat agen, bentuknya harus kaku. Semua berkas ada di `content/`.

### 11.1 Berkas

```
content/
  site.ts                  # identitas, tautan, status
  projects/<slug>.mdx      # satu proyek = satu berkas
  notes/<slug>.mdx         # opsional (P1)
  schema.ts                # tipe + validasi (zod)
```


### 11.2 `site.ts`

| Field         | Tipe         | Aturan                                            |
| ------------- | ------------ | ------------------------------------------------- |
| `name`        | string       | Nama tampilan, maks 28 karakter                   |
| `role`        | string       | `Junior Software Engineer / Fullstack Developer`  |
| `positioning` | `{ id, en }` | Maks 14 kata per bahasa                           |
| `status`      | `{ id, en }` | Contoh: "Terbuka untuk magang & proyek freelance" |
| `location`    | string       | Kota, provinsi                                    |
| `institution` | string       | Sekolah/kampus + jurusan + angkatan               |
| `focus`       | `{ id, en }` | Maks 6 kata                                       |
| `learning`    | `{ id, en }` | Maks 6 kata, diperbarui manual                    |
| `email`       | string       | Wajib valid                                       |
| `cv`          | string       | `/cv/nama-2026.pdf`, maks 1 MB                    |
| `socials`     | array        | `{ label, url, handle }`, maks 6                  |
| `pillars`     | array        | Tepat 3 item: `{ title, desc }` (ID/EN)           |
| `manifesto`   | `{ id, en }` | Kutipan, maks 25 kata                             |

### 11.3 `projects/<slug>.mdx`

Frontmatter wajib:

| Field      | Tipe         | Aturan                                                               |
| ---------- | ------------ | -------------------------------------------------------------------- |
| `slug`     | string       | huruf kecil, tanda hubung, maks 40 karakter, sama dengan nama berkas |
| `title`    | string       | Nama produk, bukan "Project 1"                                       |
| `year`     | number       | 4 digit                                                              |
| `type`     | enum         | `web` · `app` · `design` · `other`                                   |
| `status`   | enum         | `released` · `client` · `prototype` · `wip`                          |
| `featured` | boolean      | Maksimal 6 bernilai true                                             |
| `order`    | number       | Urutan tampil, kecil di atas                                         |
| `summary`  | `{ id, en }` | Maks 140 karakter                                                    |
| `problem`  | `{ id, en }` | 40–60 kata                                                           |
| `role`     | `{ id, en }` | Peran + durasi, maks 12 kata                                         |
| `approach` | array        | 3–5 butir, tiap butir maks 20 kata, ID/EN                            |
| `outcome`  | `{ id, en }` | 1 kalimat + maksimal 3 metrik `{ label, value }`                     |
| `stack`    | string[]     | Maks 8, nama resmi teknologi                                         |
| `links`    | object       | `{ live?, repo? }`, hanya URL yang benar-benar bisa dibuka           |
| `cover`    | string       | `/img/projects/<slug>/cover.webp`                                    |
| `gallery`  | array        | 0–4 gambar `{ src, alt }`, alt wajib di dua bahasa                   |
| `seoTitle` | string       | Maks 60 karakter                                                     |

Isi MDX (opsional): catatan teknis maksimal 300 kata, 1 subjudul.

### 11.4 Contoh frontmatter

```yaml
---
slug: izinsatset
title: IzinSatset
year: 2026
type: web
status: client
featured: true
order: 1
summary:
  id: "Sistem perizinan sekolah yang menggantikan formulir kertas dan rekap manual."
  en: "A school permit system that replaces paper forms and manual recaps."
role:
  id: "Fullstack developer, 6 minggu"
  en: "Fullstack developer, 6 weeks"
stack: [Next.js, TypeScript, PostgreSQL, Tailwind CSS]
links:
  live: "https://izinsatset.com"
cover: /img/projects/izinsatset/cover.webp
gallery:
  - src: /img/projects/izinsatset/01.webp
    alt: { id: "Halaman daftar izin", en: "Permit list page" }
seoTitle: "IzinSatset — sistem perizinan sekolah"
---
```

### 11.5 Aturan untuk agen pengisi konten

- Jangan mengarang angka, klien, atau tautan. Metrik hanya boleh ditulis bila bisa dibuktikan.
- Jangan memakai penanda tempat seperti "coming soon", "dalam proses", "TODO" di konten rilis.
- Kalau ada field wajib yang belum ada datanya, berkas tidak dibuat sama sekali (proyek ditunda), bukan diisi placeholder.
- Setiap proyek wajib lolos validasi `content/schema.ts` sebelum build; build gagal bila ada field kosong atau gambar hilang.
- Gambar: WebP/AVIF, 1600×1000 (cover) dan 1600×1000 (galeri), masing-masing < 200 KB, tanpa teks yang terbaca sebagai tombol palsu.
- Panjang kalimat mengikuti aturan bagian 4.

---

## 12. Stack & Arsitektur Teknis

| Lapisan          | Pilihan                                                               | Alasan                                                                                |
| ---------------- | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Framework        | Next.js 15 App Router + TypeScript                                    | SSG, route per proyek, OG image dinamis, dipakai kedua referensi                      |
| Styling          | Tailwind CSS v4 + CSS variables untuk token tema                      | Tema terang/gelap tanpa duplikasi kelas                                               |
| Konten           | MDX (`@next/mdx` atau `contentlayer2`) + zod                          | Konten berkas, tervalidasi saat build                                                 |
| Animasi          | CSS transition + IntersectionObserver; Framer Motion hanya bila perlu | Menjaga bundel tetap kecil                                                            |
| Transisi halaman | View Transitions API (`next/link` + `viewTransition`) dengan fallback | Morph kartu → header tanpa library                                                    |
| Font             | `next/font/local` — subset woff2 buatan sendiri (§5.2.1)              | Tanpa CLS, tanpa permintaan ke pihak ketiga; Nerd Font tidak tersedia di CDN mana pun |
| Gambar           | `next/image`                                                          | AVIF/WebP otomatis, `sizes` tepat                                                     |
| Tema             | `next-themes` atau skrip 12 baris + `class` di `<html>`               | Tanpa kedip, tanpa hidrasi berlebih                                                   |
| Hosting          | Vercel (paket gratis)                                                 | Preview per cabang, analytics bawaan                                                  |
| Analytics        | Vercel Analytics atau Umami                                           | Tanpa cookie pihak ketiga                                                             |

**Struktur folder**

```
app/
  layout.tsx            # font, tema, header, footer
  page.tsx              # beranda ID
  karya/[slug]/page.tsx
  en/page.tsx
  en/work/[slug]/page.tsx
  opengraph-image.tsx
components/
  header.tsx  theme-toggle.tsx  lang-toggle.tsx
  hero.tsx  manifesto.tsx  work-grid.tsx  project-card.tsx
  skills.tsx  timeline.tsx  about.tsx  contact.tsx  footer.tsx
  reveal.tsx  accordion.tsx  carousel.tsx
content/  lib/  public/
assets/
  fonts/src/JetBrainsMonoNerdFont-Regular.ttf   # sumber, tidak di-bundle
  fonts/unicodes.txt                            # daftar putih glyph
  fonts/OFL.txt
public/fonts/            # hasil subset: mono-400.woff2, serif-400.woff2, ...
scripts/subset-fonts.sh  # dijalankan sebelum build
```

**Aturan teknis**

- Server Components secara default; `"use client"` hanya untuk header, toggle, akordeon, carousel, reveal.
- Tidak ada dependensi animasi di atas 30 KB gzip.
- Semua gambar punya dimensi eksplisit.
- `next.config` mengaktifkan `experimental.viewTransition` bila tersedia.

---

## 13. Performa, Aksesibilitas, SEO

**Anggaran**

| Sumber daya          | Batas                             |
| -------------------- | --------------------------------- |
| JS awal (gzip)       | ≤ 120 KB                          |
| CSS (gzip)           | ≤ 25 KB                           |
| Font total           | ≤ 140 KB, dengan rincian di bawah |
| Gambar hero          | tidak ada gambar besar            |
| Total beranda (gzip) | ≤ 800 KB                          |
| Total halaman proyek | ≤ 1,2 MB                          |

**Rincian anggaran font (mengacu §5.2.1)**

| Berkas                                       | Batas        | Catatan                                    |
| -------------------------------------------- | ------------ | ------------------------------------------ |
| `mono-400.woff2` (JetBrains Mono NF, subset) | ≤ 36 KB      | Diukur 31,8 KB untuk latin + 19 glyph ikon |
| `serif-400.woff2` + `serif-400-italic.woff2` | ≤ 2 × 24 KB  | Subset latin                               |
| `sans-var.woff2` (400–600)                   | ≤ 48 KB      | Satu berkas variabel, subset latin         |
| **Total**                                    | **≤ 132 KB** | Masih di bawah plafon 140 KB               |

- Batas ini diuji di CI: build gagal bila total berkas di `public/fonts/` melebihi 140 KB atau ada berkas monospace di atas 36 KB.
- Tidak ada font yang dimuat lewat `<link>` ke domain lain; semuanya `next/font/local` dengan `preload` hanya untuk sans dan mono.

**Aksesibilitas**

- Skip link ke konten utama.
- Semua kontrol punya nama yang bisa dibaca pembaca layar; ikon dekoratif `aria-hidden`.
- Menu mobile: fokus terkunci, `Esc` menutup, fokus kembali ke tombol pembuka.
- Akordeon dan carousel mengikuti pola WAI-ARIA; carousel bisa dijeda.
- Kontras diuji di kedua tema dengan pemeriksa otomatis + mata.
- `prefers-reduced-motion` dihormati di seluruh situs.
- Uji dengan keyboard saja: seluruh halaman bisa dipahami dan dioperasikan.

**SEO**

- Metadata per halaman dalam dua bahasa; `hreflang` lengkap.
- OG image dinamis per proyek (nama proyek + tahun + nama).
- `sitemap.xml` dua bahasa, `robots.txt`.
- JSON-LD: `Person` di beranda, `CreativeWork` di halaman proyek.
- URL deskriptif, tanpa parameter untuk halaman kanonik.

---

## 14. Risiko & Mitigasi

| Risiko                                                        | Dampak | Mitigasi                                                                              |
| ------------------------------------------------------------- | ------ | ------------------------------------------------------------------------------------- |
| Dua tema membuat kontras salah di salah satu mode             | Sedang | Token warna tunggal, uji kontras otomatis di CI, tidak ada warna hardcode di komponen |
| Animasi berlebihan di ponsel → tidak mulus                    | Tinggi | Aturan bagian 8, uji CPU throttle 4×, batas satu gerakan per elemen                   |
| Konten dari agen tidak konsisten nada/format                  | Sedang | Kontrak bagian 11 + validasi zod yang menggagalkan build                              |
| Versi EN tertinggal dari ID                                   | Sedang | Paritas wajib; proyek tanpa EN tidak ditayangkan                                      |
| Gambar tangkapan layar terlalu berat                          | Sedang | Batas 200 KB per gambar, kompresi otomatis saat build                                 |
| Subdomain Vercel terasa kurang kredibel                       | Rendah | Siapkan struktur URL agar pindah domain tanpa mengubah apa pun                        |
| Situs terasa mirip referensi 2                                | Sedang | Palet terang sendiri, panel metadata pengganti panel kaca, copy orisinal              |
| Berkas Nerd Font ikut ter-bundle tanpa subset (1 MB+)         | Tinggi | Skrip subset wajib dijalankan sebelum build; CI menolak berkas font > 36 KB           |
| Glyph ikon Nerd tidak tampil di perangkat tanpa font fallback | Sedang | Ikon bermakna tetap SVG; glyph hanya dekoratif; daftar putih dibatasi 12 ikon         |
| Menambah ikon tanpa memperbarui daftar putih → kotak kosong   | Rendah | Setiap ikon baru wajib menambah codepoint di `unicodes.txt` dan diuji di dua tema     |

---


## 15. Rencana Kerja & Definisi Selesai

| Fase | Isi                                          | Keluaran                      | Estimasi |
| ---- | -------------------------------------------- | ----------------------------- | -------- |
| 0    | Riset & PRD                                  | Dokumen ini                   | selesai  |
| 1    | Token desain + 1 halaman statis hero         | Bukti arah visual di dua tema | 1 hari   |
| 2    | Beranda lengkap dengan konten contoh         | Semua bagian P0               | 3 hari   |
| 3    | Halaman detail proyek + transisi             | Route dinamis, OG image       | 1,5 hari |
| 4    | Bilingual + toggle tema                      | Semua teks dua bahasa         | 1,5 hari |
| 5    | Motion pass + audit performa & aksesibilitas | Lighthouse, uji ponsel        | 2 hari   |
| 6    | Isi konten asli + rilis ke Vercel            | URL publik                    | 1 hari   |

Total realistis: **10 hari kerja**.

**Definisi selesai (v1)**

- [ ] Beranda lengkap 7 bagian P0, tanpa teks placeholder, di dua bahasa.
- [ ] Minimal 4 halaman proyek, masing-masing punya cover, galeri, dan tautan.
- [ ] CV bisa diunduh dari hero dan kontak.
- [ ] Tema terang dan gelap lolos kontras 4,5:1; pilihan tersimpan; tanpa kedip saat muat.
- [ ] Lighthouse mobile: Performance ≥ 90, Accessibility ≥ 95, SEO = 100 (dua tema).
- [ ] Tidak ada horizontal overflow di 320–1920px.
- [ ] Scroll dan hover mulus pada uji CPU throttle 4×.
- [ ] Seluruh halaman bisa dioperasikan dengan keyboard.
- [ ] `prefers-reduced-motion` mematikan gerak yang tidak perlu.
- [ ] README berisi cara menambah proyek dan format frontmatter.
- [ ] Font mono memakai JetBrains Mono Nerd Font hasil subset (≤ 36 KB, satu bobot, hanya glyph di daftar putih); total seluruh font ≤ 140 KB.
- [ ] `scripts/subset-fonts.sh` dan `assets/fonts/unicodes.txt` ikut di repo, `OFL.txt` disertakan.

**Pertanyaan terbuka (kecil, tidak menghalangi build)**

1. Nama lengkap dan nama tampilan yang dipakai di header.
2. Warna sinyal: kuningan (`#E0B15C`) seperti usulan, atau ada preferensi lain.
3. CV PDF sudah ada atau perlu dibuatkan dari konten situs.
