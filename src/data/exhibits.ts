import type { Exhibit } from '@/types/portfolio';

export const exhibits: Exhibit[] = [
  {
    "type": "web",
    "index": "EXHIBIT // 01",
    "counter": "01 / 08",
    "year": "2026",
    "category": "WEB · 2026",
    "status": "IN PROGRESS",
    "comingSoon": true,
    "cover": "/images/projects/layanan-ktm-pengganti.webp",
    "title": "Layanan KTM Pengganti",
    "summary": {
      "en": "Replacement student ID requests (lost/damaged) for ITS academic services — no login required, just the student number.",
      "id": "Layanan permohonan KTM pengganti (hilang/rusak) untuk layanan akademik ITS — tanpa login, cukup masukkan NRP mahasiswa."
    },
    "caseStudy": {
      "problem": {
        "en": "Lost/damaged student ID requests relied on manual intake and multi-step logins that slowed academic service queues.",
        "id": "Pengajuan KTM hilang/rusak sebelumnya manual dan mewajibkan login berlapis yang memperlambat antrean layanan akademik."
      },
      "solution": {
        "en": "Built a zero-login student ID (NRP) lookup flow with validated PHP handlers and a structured MySQL schema.",
        "id": "Merancang alur pencarian NRP langsung tanpa login dengan validasi input PHP & skema MySQL terstruktur."
      },
      "impact": {
        "en": "Cut student submission friction and streamlined request verification for ITS Directorate of Academic Services staff.",
        "id": "Memangkas waktu pengajuan mahasiswa dan mempermudah verifikasi data oleh staf Direktorat Pendidikan ITS."
      }
    },
    "highlights": {
      "en": [
        "Built during ITS internship for Directorate of Academic Services",
        "Zero-friction student lookup via student ID number",
        "Validated PHP & MySQL CRUD pipeline"
      ],
      "id": [
        "Dibangun saat PKL di Direktorat Pendidikan ITS",
        "Pencarian mahasiswa langsung menggunakan NRP tanpa login",
        "Alur CRUD PHP & MySQL yang tervalidasi"
      ]
    },
    "stack": [
      "PHP",
      "CRUD",
      "MySQL"
    ],
    "repo": "https://github.com/F4IRUZZZ/projek_ktm_v.2.5.0",
    "short": "KTM ITS"
  },
  {
    "type": "web",
    "index": "EXHIBIT // 02",
    "counter": "02 / 08",
    "year": "2026",
    "category": "WEB · 2026",
    "status": "RELEASED",
    "cover": "/images/projects/famvault.webp",
    "title": "FamVault — Keuangan Keluarga",
    "summary": {
      "en": "Family finance dashboard: transactions, products, debts, and weekly balance in one unified view.",
      "id": "Dashboard keuangan keluarga: transaksi, produk, hutang, dan rekap saldo mingguan dalam satu tampilan."
    },
    "caseStudy": {
      "problem": {
        "en": "Family expenses, debts, and weekly balances were scattered across separate notes, making cash flow hard to track.",
        "id": "Catatan pengeluaran, hutang, dan saldo mingguan keluarga tersebar di catatan terpisah sehingga sulit dipantau."
      },
      "solution": {
        "en": "Unified transactions, products, debts, and weekly balance summaries into a single Next.js & TypeScript dashboard.",
        "id": "Menyatukan modul transaksi, produk, hutang, dan rekap saldo mingguan dalam satu dashboard Next.js & TypeScript."
      },
      "impact": {
        "en": "Accelerated weekly cash-flow reviews and shipped live on Vercel for everyday family use.",
        "id": "Mempercepat pengecekan arus kas mingguan dan sudah rilis aktif di Vercel untuk penggunaan harian."
      }
    },
    "highlights": {
      "en": [
        "Weekly balance recap & debt tracking in one interface",
        "Strongly typed Next.js & TypeScript architecture",
        "Deployed live on Vercel (famvault-next.vercel.app)"
      ],
      "id": [
        "Rekap saldo mingguan dan pencatatan hutang dalam satu layar",
        "Arsitektur Next.js & TypeScript yang terstruktur",
        "Aktif di Vercel (famvault-next.vercel.app)"
      ]
    },
    "stack": [
      "Next.js",
      "TypeScript",
      "React"
    ],
    "url": "https://famvault-next.vercel.app",
    "repo": "https://github.com/F4IRUZZZ/keuangan-next",
    "short": "FamVault"
  },
  {
    "type": "web",
    "index": "EXHIBIT // 03",
    "counter": "03 / 08",
    "year": "2026",
    "category": "WEB · 2026",
    "status": "RELEASED",
    "cover": "/images/projects/izin-satset.webp",
    "title": "Izin Satset — Perizinan Bangunan",
    "summary": {
      "en": "Building permit (PBG) consultancy website: a guided process with tidy, measurable documentation.",
      "id": "Website konsultasi perizinan bangunan (PBG): alur terpandu dengan dokumentasi yang rapi dan terukur."
    },
    "caseStudy": {
      "problem": {
        "en": "Clients often struggled to follow technical PBG building permit stages and document requirements.",
        "id": "Klien sering bingung memahami tahapan dan syarat dokumen pengurusan PBG yang teknis."
      },
      "solution": {
        "en": "Structured a step-by-step guided permit consultation interface using Next.js, TypeScript, and Tailwind CSS.",
        "id": "Menyusun antarmuka konsultasi terpandu langkah demi langkah dengan Next.js, TypeScript, dan Tailwind CSS."
      },
      "impact": {
        "en": "Made client consultations more measurable with clear document readiness prior to submission.",
        "id": "Alur konsultasi klien menjadi lebih terukur dengan kesiapan dokumen yang jelas sebelum pengajuan."
      }
    },
    "highlights": {
      "en": [
        "Step-by-step permit guidance for clients",
        "Clean responsive layout with Tailwind CSS",
        "Production-ready Next.js & TypeScript build"
      ],
      "id": [
        "Panduan langkah demi langkah untuk kebutuhan perizinan klien",
        "Tata letak responsif dengan Tailwind CSS",
        "Build produksi menggunakan Next.js & TypeScript"
      ]
    },
    "stack": [
      "Next.js",
      "TypeScript",
      "Tailwind CSS"
    ],
    "url": "https://izinsatset.com",
    "short": "Izin Satset"
  },
  {
    "type": "web",
    "index": "EXHIBIT // 04",
    "counter": "04 / 08",
    "year": "2026",
    "category": "AI & WEB · 2026",
    "status": "PROTOTYPE",
    "cover": "/images/projects/project-develop-center.webp",
    "title": "Project Develop Center — AI Command",
    "summary": {
      "en": "A personal command center for monitoring AI agents across multiple GitHub projects in one dashboard.",
      "id": "Command center pribadi untuk memantau agen AI di banyak proyek GitHub dalam satu dashboard."
    },
    "caseStudy": {
      "problem": {
        "en": "Checking multiple AI agents across separate GitHub repositories slowed down triage and debugging.",
        "id": "Memantau status beberapa agen AI di banyak repositori GitHub secara terpisah memakan waktu saat debugging."
      },
      "solution": {
        "en": "Built a modular Next.js & TypeScript command center to centralize agent status across repositories.",
        "id": "Membangun command center modular berbasis Next.js & TypeScript untuk memusatkan status agen lintas repo."
      },
      "impact": {
        "en": "Enabled single-screen agent triage and project monitoring without switching across tabs.",
        "id": "Triase status agen dan pemantauan proyek berjalan dalam satu layar tanpa berpindah-pindah tab."
      }
    },
    "highlights": {
      "en": [
        "Centralized multi-repo agent status monitoring",
        "Designed for rapid developer triage",
        "Modular Next.js & TypeScript component architecture"
      ],
      "id": [
        "Pemantauan status agen lintas repositori GitHub secara terpusat",
        "Dirancang untuk triase pengembang yang cepat",
        "Arsitektur komponen Next.js & TypeScript modular"
      ]
    },
    "stack": [
      "Next.js",
      "TypeScript",
      "Tailwind CSS"
    ],
    "url": "https://www.project-develop-center.my.id",
    "repo": "https://github.com/F4IRUZZZ/Project-Develop-Center",
    "short": "Dev Center"
  },
  {
    "type": "web",
    "index": "EXHIBIT // 05",
    "counter": "05 / 08",
    "year": "2025",
    "category": "WEB · 2025",
    "status": "PROTOTYPE",
    "comingSoon": true,
    "cover": "/images/projects/kedai-seruni.webp",
    "title": "Kedai Seruni — Website Kopi Surabaya",
    "summary": {
      "en": "Migrated from native HTML/CSS/JS to Next.js — data-driven menu, interactive cart, and WhatsApp checkout.",
      "id": "Website Kedai Seruni dimigrasi dari HTML/CSS/JS ke Next.js — berbasis data, dengan keranjang dan checkout WhatsApp."
    },
    "caseStudy": {
      "problem": {
        "en": "The legacy static site was hard to update and lacked a practical cart-to-order flow.",
        "id": "Website statis lama sulit diperbarui menunya dan belum memiliki alur pemesanan keranjang yang praktis."
      },
      "solution": {
        "en": "Migrated to data-driven Next.js with interactive cart state and direct WhatsApp order formatting.",
        "id": "Migrasi penuh ke Next.js berbasis data dengan state keranjang interaktif dan format checkout langsung ke WhatsApp."
      },
      "impact": {
        "en": "Sped up menu updates and let customers send structured order summaries in a single tap.",
        "id": "Pembaruan menu lebih cepat dan pelanggan dapat mengirim ringkasan pesanan langsung dalam satu klik."
      }
    },
    "highlights": {
      "en": [
        "Full migration from static HTML to data-driven Next.js",
        "Interactive cart state with direct WhatsApp order summary",
        "Built for local Surabaya coffee shop brand"
      ],
      "id": [
        "Migrasi penuh dari HTML statis ke Next.js berbasis data",
        "Keranjang interaktif dengan ringkasan pesanan langsung ke WhatsApp",
        "Dirancang untuk kedai kopi lokal Surabaya"
      ]
    },
    "stack": [
      "Next.js",
      "React",
      "TypeScript"
    ],
    "repo": "https://github.com/F4IRUZZZ/kedai-seruni",
    "short": "Kedai Seruni"
  },
  {
    "type": "game",
    "index": "EXHIBIT // 06",
    "counter": "06 / 08",
    "year": "2026",
    "category": "3D GAME · 2026",
    "status": "LIVE DEMO",
    "cover": "/images/projects/benteng-nusantara.webp",
    "title": "Benteng Nusantara — 3D Tower Defense",
    "summary": {
      "en": "Interactive 3D browser tower defense game built with HTML5 & JavaScript — deploy Nusantara turrets, defend paths, and survive enemy waves.",
      "id": "Game 3D tower defense interaktif berbasis HTML5 & JavaScript — tempatkan menara pertahanan Nusantara, jaga jalur, dan tahan gelombang musuh."
    },
    "caseStudy": {
      "problem": {
        "en": "Delivering smooth 3D tower placement, enemy pathfinding, and real-time wave logic directly in a lightweight browser tab.",
        "id": "Menghadirkan penempatan menara 3D, pathfinding musuh, dan logika gelombang real-time yang ringan langsung di browser."
      },
      "solution": {
        "en": "Engineered a modular HTML5 & JavaScript 3D game loop with camera controls, turret upgrade states, and wave spawning.",
        "id": "Membangun game loop 3D berbasis HTML5 & JavaScript dengan kontrol kamera, sistem upgrade menara, dan wave spawner."
      },
      "impact": {
        "en": "Playable directly on Vercel with zero installation across desktop and mobile browsers.",
        "id": "Dapat langsung dimainkan online di Vercel tanpa instalasi melalui browser desktop maupun mobile."
      }
    },
    "highlights": {
      "en": [
        "Real-time 3D tower defense running natively in HTML & JS",
        "Interactive turret placement, wave system & combat HUD",
        "Playable live demo deployed on Vercel"
      ],
      "id": [
        "Game 3D tower defense real-time berbasis HTML & JS murni",
        "Penempatan menara interaktif, sistem wave & HUD pertarungan",
        "Demo interaktif langsung tayang di Vercel"
      ]
    },
    "stack": [
      "HTML5",
      "JavaScript",
      "3D WebGL"
    ],
    "url": "https://tower-defense-3d-demo.vercel.app/",
    "repo": "https://github.com/F4IRUZZZ",
    "short": "Benteng 3D"
  },
  {
    "type": "game",
    "index": "EXHIBIT // 07",
    "counter": "07 / 08",
    "year": "2026",
    "category": "3D GAME · 2026",
    "status": "LIVE DEMO",
    "cover": "/images/projects/ular-tangga-3d.webp",
    "title": "Ular Tangga 3D — Board Game",
    "summary": {
      "en": "Classic Indonesian snakes & ladders reimagined in 3D HTML & JavaScript with animated dice rolls and board traversal.",
      "id": "Permainan klasik Ular Tangga dalam tampilan 3D berbasis HTML & JavaScript dengan animasi dadu dan perpindahan pion di papan."
    },
    "caseStudy": {
      "problem": {
        "en": "Translating classic turn-based board game rules into an engaging 3D spatial experience with clear camera framing.",
        "id": "Mengubah aturan permainan papan klasik berbasis giliran menjadi pengalaman 3D yang seru dengan sudut kamera yang jelas."
      },
      "solution": {
        "en": "Built 3D board tile mapping, animated dice physics, and automatic ladder/snake traversal in pure HTML & JavaScript.",
        "id": "Merancang pemetaan petak papan 3D, animasi lemparan dadu, serta perpindahan otomatis tangga dan ular dengan HTML & JS."
      },
      "impact": {
        "en": "Shipped as an instant-play 3D web demo on Vercel for casual multiplayer sessions.",
        "id": "Dirilis sebagai demo web 3D siap main di Vercel untuk sesi bermain santai langsung dari browser."
      }
    },
    "highlights": {
      "en": [
        "3D board grid with animated dice & pawn movement",
        "Automated snake & ladder tile jump logic",
        "Instant browser play deployed on Vercel"
      ],
      "id": [
        "Papan 3D dengan animasi dadu dan pergerakan pion",
        "Logika otomatis naik tangga & turun ular",
        "Langsung bisa dimainkan via browser di Vercel"
      ]
    },
    "stack": [
      "HTML5",
      "JavaScript",
      "3D Canvas"
    ],
    "url": "https://snake-ladders-3d-demo.vercel.app/",
    "repo": "https://github.com/F4IRUZZZ",
    "short": "Ular Tangga 3D"
  },
  {
    "type": "video",
    "index": "EXHIBIT // 08",
    "counter": "08 / 08",
    "year": "2026",
    "category": "3D ANIMATION · 2026",
    "status": "PROTOTYPE",
    "videoSrc": "/videos/rancang-mall.mp4",
    "cover": "/images/projects/rancang-mall.webp",
    "title": "Prototype Animasi 3D — Motion Reel",
    "summary": {
      "en": "3D animation prototype exploring camera pacing, lighting mood, and keyframe motion sequences (54-second video, playable right on this page).",
      "id": "Prototype animasi 3D yang mengeksplorasi ritme kamera, pencahayaan, dan sekuens gerak keyframe (video 54 detik, dapat diputar langsung di halaman ini)."
    },
    "caseStudy": {
      "problem": {
        "en": "Testing 3D scene pacing, lighting contrast, and smooth camera transitions before full production rendering.",
        "id": "Menguji ritme adegan 3D, kontras pencahayaan, dan transisi kamera yang halus sebelum tahap render produksi penuh."
      },
      "solution": {
        "en": "Assembled a prototype 3D motion sequence with staged lighting and exported a high-bitrate preview reel.",
        "id": "Menyusun sekuens gerak 3D prototype dengan tata cahaya bertahap dan mengekspor video pratinjau beresolusi jernih."
      },
      "impact": {
        "en": "Established a repeatable 3D visual storytelling pipeline alongside web and AI engineering.",
        "id": "Membentuk alur eksplorasi storytelling visual 3D yang melengkapi keahlian web dan AI."
      }
    },
    "highlights": {
      "en": [
        "3D prototype animation focusing on lighting & camera motion",
        "54-second video playable inline — no external redirects",
        "Expands technical craft into 3D visual prototyping"
      ],
      "id": [
        "Animasi 3D prototype dengan fokus pencahayaan & gerak kamera",
        "Video 54 detik dapat diputar langsung di halaman ini",
        "Memperluas eksplorasi teknis ke prototyping visual 3D"
      ]
    },
    "stack": [
      "3D Animation",
      "Motion",
      "Prototype"
    ],
    "repo": "https://github.com/F4IRUZZZ",
    "short": "Animasi 3D"
  }
];
