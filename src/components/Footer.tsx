'use client';

import { usePortfolio } from '@/context/PortfolioContext';

export default function Footer() {
  const { t } = usePortfolio();

  return (
    <footer className="bg-dark-surface-low border-t border-dark-outline-variant">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-8 flex flex-wrap items-center justify-between gap-4">
        <span className="font-mono text-mono-sm text-dark-outline">© 2026 Alfairuz Atthariq Satria · Surabaya · JetBrainsMono Nerd Font</span>
        <div className="flex items-center gap-6 font-mono text-mono-sm uppercase text-dark-outline">
          <a href="https://github.com/F4IRUZZZ" target="_blank" rel="noopener noreferrer" className="hover:text-dark-accent">GitHub</a>
          <a href="https://www.instagram.com/al_fayruzz" target="_blank" rel="noopener noreferrer" className="hover:text-dark-accent">Instagram</a>
          <button type="button" id="back-top-btn" className="inline-flex items-center gap-1 text-dark-accent hover:underline" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <span>{t.back_top}</span>
            <span>↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
