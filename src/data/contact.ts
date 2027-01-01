import type { Localized } from '@/types/portfolio';

export const EMAIL = 'alfairuzatthariqs@gmail.com';

export const topics: { value: string; label: Localized; placeholder: Localized }[] = [
  { value: 'Internship / Part-time', label: { id: 'Magang / Part-time', en: 'Internship / Part-time' }, placeholder: { id: 'Ceritakan peran magang/part-time, tim, atau jadwal yang tersedia...', en: 'Share a brief summary of your internship or part-time role and timeline...' } },
  { value: 'New Project', label: { id: 'Proyek Baru', en: 'New Project' }, placeholder: { id: 'Jelaskan singkat tujuan proyek web/AI, fitur utama, dan target rilisnya...', en: 'Describe your web or AI project goal, core features, and target timeline...' } },
  { value: 'Collaboration', label: { id: 'Kolaborasi', en: 'Collaboration' }, placeholder: { id: 'Bagikan ide kolaborasi, LKS/hackathon, atau riset yang ingin dikerjakan bersama...', en: 'Share the collaboration, hackathon, or build idea you want to team up on...' } },
  { value: 'Just Hello', label: { id: 'Sekadar Menyapa', en: 'Just Hello' }, placeholder: { id: 'Sapa saja atau tinggalkan catatan singkat di sini...', en: 'Say hello or leave a quick note here...' } },
];

export const presets: Record<'timeline' | 'scope' | 'intro', Localized> = {
  timeline: { id: 'Target waktu: mulai dalam 2–4 minggu ke depan.', en: 'Target timeline: kicking off within the next 2–4 weeks.' },
  scope: { id: 'Fokus utama: front-end UI interaktif + integrasi API / AI workflow.', en: 'Core scope: interactive front-end UI + API / AI workflow integration.' },
  intro: { id: 'Halo Alfairuz, saya tertarik berdiskusi lebih lanjut mengenai peluang ini.', en: 'Hi Alfairuz, I would love to discuss this opportunity further.' },
};

/** Taruh file CV di public/cv dengan nama ini; tombol unduh muncul otomatis. */
export const CV_PATH = '/cv/alfairuz-atthariq-satria-2026.pdf';

/** Kunci gratis dari web3forms.com (memang boleh tampil di browser). Tanpa ini, formulir membuka aplikasi email. */
export const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? '';

/** Isi setelah fotomu siap, contoh: '/images/foto.webp' (taruh filenya di public/images). Rasio ideal 4:5. */
export const PROFILE_PHOTO: string = '';
