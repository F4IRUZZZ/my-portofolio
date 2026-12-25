import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import type { ReactNode } from "react";
import { Header } from "@/components/header";
import { Analytics } from "@vercel/analytics/next";
import { PageLoader } from "@/components/page-loader";
import { ScrollProgressBar } from "@/components/scroll-progress-bar";
import { PageTransition } from "@/components/page-transition";
import { MotionSystem } from "@/components/motion-system";
import { getSite } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import "./globals.css";

/**
 * Font lokal hasil subset buatan sendiri (PRD §5.2.1 + §13), dihasilkan
 * scripts/subset-font.ps1 ke public/fonts/:
 *  - mono NF satu bobot 400 (≤36 KiB), preload
 *  - Inter variable subset latin (≤48 KiB), preload
 *  - Instrument Serif regular + italic (masing-masing ≤24 KiB)
 * Nama family internal mono resmi tertulis "JetBrainsMono NF" (tanpa spasi).
 */
const serif = localFont({
  src: [{ path: "../public/fonts/serif-400.woff2", weight: "400", style: "normal" }],
  variable: "--font-serif",
  display: "swap",
  preload: false,
});

const serifItalic = localFont({
  src: [{ path: "../public/fonts/serif-400-italic.woff2", weight: "400", style: "italic" }],
  variable: "--font-serif-italic",
  display: "swap",
  preload: false,
});

const sans = localFont({
  src: [{ path: "../public/fonts/sans-var.woff2", weight: "100 900", style: "normal" }],
  variable: "--font-sans",
  display: "swap",
  preload: true,
});

const mono = localFont({
  src: [{ path: "../public/fonts/mono-400.woff2", weight: "400", style: "normal" }],
  variable: "--font-mono",
  display: "swap",
  preload: true,
});

/** Skrip anti-kedip dibaca sebelum render pertama (PRD §10): tema + bahasa. */
const skripTema = `(function(){try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark'){document.documentElement.dataset.theme=t;}var l=localStorage.getItem('lang');if(l==='en'){document.documentElement.lang='en';}}catch(e){}})();`;

export function generateMetadata(): Metadata {
  const site = getSite();
  return {
    title: {
      default: `${site.name} — ${site.role}`,
      template: `%s — ${site.name}`,
    },
    description: site.positioning.id,
  };
}

export default function RootLayout({ children }: { children: ReactNode }) {
  const kelasFont = `${serif.variable} ${serifItalic.variable} ${sans.variable} ${mono.variable}`;
  const site = getSite();

  return (
    <html lang="id" data-theme="dark" data-scroll-behavior="smooth" suppressHydrationWarning className={kelasFont}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: skripTema }} />
      </head>
      <body className="font-sans antialiased">
        <PageLoader />
        <ScrollProgressBar />
        <a
          href="#konten"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-[2px] focus:bg-surface focus:px-4 focus:py-2 focus:text-text"
        >
          Lewati ke konten utama
        </a>
        <MotionSystem>
          <Header site={site} />
          <main id="konten">
            <PageTransition>{children}</PageTransition>
          </main>
        </MotionSystem>
        <footer className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-4 border-t border-line px-4 py-8 text-sm text-muted md:px-6">
          <span>{site.name} · 2026</span>
          <div className="flex gap-4">
             <Link href="/catatan" className="hover:text-text">Catatan</Link>
             <Link href="/sertifikat" className="hover:text-text">Sertifikat</Link>
          </div>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}
