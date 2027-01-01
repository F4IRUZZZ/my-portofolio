import type { Certificate } from '@/types/portfolio';

/** F0-6: preload gambar sertifikat saat kartu di-hover/difokus, agar modal tidak kosong saat dibuka. */
const preloaded = new Set<string>();
export function preloadCertificateImage(certId: string): void {
  if (preloaded.has(certId) || typeof Image === 'undefined') return;
  preloaded.add(certId);
  const cert = certificates[certId];
  if (!cert) return;
  const sources = cert.pages ? cert.pages.map((page) => page.img) : cert.img ? [cert.img] : [];
  sources.forEach((source) => {
    const img = new Image();
    img.src = source;
  });
}

export const certificates: Record<string, Certificate> = {
  "lks-dec-2026": {
    "eyebrow": "VERIFIED CERTIFICATE // LKS DIKMEN 2026",
    "badge": {
      "en": "3RD PLACE · ARTIFICIAL INTELLIGENCE",
      "id": "JUARA 3 · ARTIFICIAL INTELLIGENCE"
    },
    "date": {
      "en": "14–16 DECEMBER 2026",
      "id": "14–16 DESEMBER 2026"
    },
    "title": {
      "en": "3rd Place — LKS Artificial Intelligence",
      "id": "Juara 3 — LKS Artificial Intelligence"
    },
    "desc": {
      "en": "Second 2026 podium in Artificial Intelligence at the Surabaya Student Competency Competition (LKS Dikmen), earned alongside one teammate.",
      "id": "Meraih Juara 3 bidang Kecerdasan Buatan untuk kedua kalinya pada 2026 di LKS Dikmen Kota Surabaya bersama satu rekan tim."
    },
    "no": "50.500.5.7.10 / 6667 / 101.6.25 / 2026",
    "issuer": "MKKS Kota Surabaya",
    "img": "/images/awards/piagam-lks-desember-2026.webp"
  },
  "lks-feb-2026": {
    "eyebrow": "VERIFIED CERTIFICATE // LKS DIKMEN 2026",
    "badge": {
      "en": "3RD PLACE · ARTIFICIAL INTELLIGENCE",
      "id": "JUARA 3 · ARTIFICIAL INTELLIGENCE"
    },
    "date": {
      "en": "9–11 FEBRUARY 2026",
      "id": "9–11 FEBRUARI 2026"
    },
    "title": {
      "en": "3rd Place — LKS Artificial Intelligence",
      "id": "Juara 3 — LKS Artificial Intelligence"
    },
    "desc": {
      "en": "First 2026 city-level LKS Dikmen podium in Artificial Intelligence representing SMKN 10 Surabaya alongside one teammate.",
      "id": "Podium pertama pada 2026 di LKS Dikmen Kota Surabaya bidang Kecerdasan Buatan mewakili SMKN 10 Surabaya bersama satu rekan tim."
    },
    "no": "29 / 000.6.5.6 / 0720 / 101.6.25 / 2026",
    "issuer": "MKKS Kota Surabaya",
    "img": "/images/awards/piagam-lks-februari-2026.webp"
  },
  "pkl-its-2026": {
    "eyebrow": "VERIFIED CERTIFICATE // PKL ITS SURABAYA 2026",
    "badge": {
      "en": "INTERNSHIP · AVG SCORE 92.9",
      "id": "PKL INDUSTRI · NILAI 92.9"
    },
    "date": {
      "en": "2 FEB – 30 APR 2026",
      "id": "2 FEB – 30 APR 2026"
    },
    "title": {
      "en": "Internship Certificate — ITS Surabaya",
      "id": "Sertifikat PKL — ITS Surabaya"
    },
    "desc": {
      "en": "Completed 3-month software engineering internship at the Directorate of Undergraduate & Postgraduate Education ITS (Layanan KTM Pengganti PHP & MySQL) with an average score of 92.9.",
      "id": "Menyelesaikan PKL 3 bulan di Direktorat Pendidikan Sarjana dan Pascasarjana ITS (Layanan KTM Pengganti PHP & MySQL) dengan nilai rata-rata 92.9."
    },
    "no": "001/ITS/DPSP/KP/V/2026",
    "issuer": "Direktorat Pendidikan Sarjana & Pascasarjana ITS",
    "pages": [
      {
        "img": "/images/awards/sertif-its-1.webp",
        "label": {
          "en": "01 // OFFICIAL CERTIFICATE",
          "id": "01 // SERTIFIKAT RESMI"
        },
        "fallback": "https://lh3.googleusercontent.com/aida/ALJJyrBYmFGjkmshrlK9zXUoLcf0xs96U3U_crAzYTedjLn8YlIAtf-5etaefJUil8OK1gcpKdWEzHmGbVWXR5drlTJ1QyzEivYXgGuHO6bl-7bnEPTrasZQFkOSvfYuN5_nP4owzJLjl_CVwdKVEkV6mE9Pe_QIkPdbnfjvwYHxqM1NZLOzyJX9pdBGur_-K-BolEASxKTjp5WvL05J-IMSzITVo7V6p4fPATTry5W1ESbxMUOQIqY3XdJ1l_Y"
      },
      {
        "img": "/images/awards/sertif-its-2.webp",
        "label": {
          "en": "02 // GRADES & LOG (92.9)",
          "id": "02 // NILAI & KEGIATAN (92.9)"
        },
        "fallback": "https://lh3.googleusercontent.com/aida/ALJJyrDjx1dOuO5B6vElmVmPgpJFAOCZHFIn_d7ERT07SFwrDLj-uQb1XUDi6FrKc03C5bqXDMSRKjrLa9kXlBTBc0gkRl-ZVpx-3OqoO4zUPmgIN8lClFr9hBUwBfHbzxcqBSSqz3SAHIRvgA2Yf3sHnPiYySIxcqC0LaxZlgrE8wNaGoymJbn3emxfiJ5XnAXCmskvx3ezBAWOtGFOQajq1HvFzJOnJhc5JUNMORTsLFNwNgBhq7tFT8OlHws"
      }
    ]
  }
};
