import type { Metadata, Viewport } from 'next';
import './globals.css';

const title = 'Alfairuz Atthariq Satria — Web & AI Developer';
const description =
  'Portofolio Alfairuz Atthariq Satria, siswa RPL SMKN 10 Surabaya: proyek web, game 3D, animasi, pengalaman PKL, dan prestasi LKS AI.';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://alfairuz-portofolio.vercel.app'),
  title,
  description,
  openGraph: { title, description, type: 'website', locale: 'id_ID', images: ['/og.jpg'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/og.jpg'] },
};

export const viewport: Viewport = { themeColor: '#0d0e10' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className="dark scroll-smooth" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-dark-surface text-dark-on-surface font-body antialiased selection:bg-dark-accent selection:text-dark-on-accent">
        {children}
      </body>
    </html>
  );
}
