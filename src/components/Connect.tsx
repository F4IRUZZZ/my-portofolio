'use client';

import NoteForm from './NoteForm';
import { usePortfolio } from '@/context/PortfolioContext';
import { useCopiedFlag } from '@/hooks/useCopiedFlag';
import { useJakartaClock } from '@/hooks/useJakartaClock';

export default function Connect() {
  const { t } = usePortfolio();
  const [copied, handleCopy] = useCopiedFlag();
  const time = useJakartaClock();

  return (
    <section id="connect" className="border-b border-dark-outline-variant scroll-mt-16">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-14 md:py-20 flex flex-col gap-10">
        <div className="connect-fade-item flex flex-wrap items-baseline justify-between gap-4 border-b border-dark-outline-variant pb-4">
          <span data-scramble className="font-mono text-mono-sm uppercase text-dark-accent">{t.sec_connect}</span>
          <span className="font-mono text-mono-sm uppercase text-dark-outline">{t.connect_tag}</span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="connect-fade-item lg:col-span-5 flex flex-col gap-5">
            <h2 className="font-display text-display-md-mobile md:text-display-md text-dark-primary text-balance">{t.connect_heading}</h2>
            <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">{t.connect_lead}</p>
            <div className="rounded-sm bg-dark-surface-low border border-dark-outline-variant p-5 flex flex-col gap-4">
              <div className="flex items-center justify-between gap-3 border-b border-dark-outline-variant/60 pb-3">
                <span className="inline-flex items-center gap-2 font-mono text-mono-sm uppercase text-status-active">
                  <span className="w-1.5 h-1.5 rounded-full bg-status-active animate-pulse" aria-hidden="true" />
                  <span>ONLINE // READY</span>
                </span>
                <span id="connect-wib-clock" className="font-mono text-mono-sm uppercase text-dark-outline tabular-nums">SURABAYA · {time} WIB</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="font-mono text-mono-sm uppercase text-dark-outline">DIRECT EMAIL</span>
                  <a href="mailto:alfairuzatthariqs@gmail.com" className="font-mono text-mono-md text-dark-primary hover:underline truncate">alfairuzatthariqs@gmail.com</a>
                </div>
                <button type="button" id="copy-footer-email" className="shrink-0 px-3 py-1.5 rounded-sm bg-dark-surface border border-dark-outline-variant font-mono text-mono-sm uppercase text-dark-accent hover:border-dark-accent transition-colors" onClick={handleCopy}>
                  <span>{copied ? t.copied_btn : t.copy_btn}</span>
                </button>
              </div>
              <div className="pt-3 border-t border-dark-outline-variant flex flex-wrap items-center gap-3">
                <a href="https://alfairuz-portofolio.vercel.app/cv/alfairuz-atthariq-satria-2026.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-dark-accent text-dark-on-accent font-mono text-mono-sm uppercase hover:opacity-90 transition-opacity">
                  <span>{t.hero_cta_cv}</span>
                  <span>↓</span>
                </a>
                <a href="https://github.com/F4IRUZZZ" target="_blank" rel="noopener noreferrer" className="px-3.5 py-2 rounded-sm bg-dark-surface border border-dark-outline-variant font-mono text-mono-sm uppercase text-dark-on-surface hover:border-dark-accent transition-colors">
                  GitHub ↗
                </a>
                <a href="https://www.linkedin.com/in/fairuzzz-undefined-646466419" target="_blank" rel="noopener noreferrer" className="px-3.5 py-2 rounded-sm bg-dark-surface border border-dark-outline-variant font-mono text-mono-sm uppercase text-dark-on-surface hover:border-dark-accent transition-colors">
                  LinkedIn ↗
                </a>
              </div>
            </div>
          </div>
          <NoteForm />
        </div>
      </div>
    </section>
  );
}
