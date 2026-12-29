'use client';

import GithubIcon from './GithubIcon';
import HeroName from './HeroName';
import ProfileCard from './ProfileCard';
import Typewriter from './Typewriter';
import { usePortfolio } from '@/context/PortfolioContext';
import { useCopiedFlag } from '@/hooks/useCopiedFlag';

export default function Hero({ onOpenCv }: { onOpenCv: () => void }) {
  const { t, lang, navigate } = usePortfolio();
  const [copied, handleCopy] = useCopiedFlag();

  return (
    <section id="hero" className="border-b border-dark-outline-variant bg-dark-surface">
      <div className="hero-scroll-inner max-w-[1200px] mx-auto px-5 md:px-8 py-14 md:py-20 flex flex-col gap-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-dark-outline-variant pb-4">
          <span data-scramble className="font-mono text-mono-sm uppercase text-dark-accent">00 // SYSTEM_PROFILE · SURABAYA, ID</span>
          <div className="status-pill-interactive inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-dark-surface-low border border-dark-outline-variant text-dark-on-surface font-mono text-mono-sm uppercase">
            <span className="w-2 h-2 rounded-full bg-status-active" aria-hidden="true" />
            <span>{t.hero_status}</span>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <HeroName />
            <p className="hero-enter font-title text-title-md md:text-title-lg text-dark-accent min-h-[28px] md:min-h-[30px]" style={{ animationDelay: '600ms' }}>
              <Typewriter key={lang} lang={lang} />
            </p>
            <p className="hero-enter font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty" style={{ animationDelay: '700ms' }}>{t.hero_lead}</p>
            <div className="hero-enter flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-2" style={{ animationDelay: '820ms' }}>
            <a href="#work" onClick={(event) => { event.preventDefault(); navigate('overview', '#work'); }} className="btn-tactile group inline-flex items-center justify-between gap-2 px-5 py-3 rounded-sm bg-dark-accent text-dark-on-accent font-mono text-mono-md uppercase hover:opacity-95">
              <span>{t.hero_cta_projects}</span>
              <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 5v14" />
                <path d="m19 12-7 7-7-7" />
              </svg>
            </a>
            <button type="button" onClick={onOpenCv} className="btn-tactile group inline-flex items-center justify-between gap-2 px-5 py-3 rounded-sm bg-dark-surface-low text-dark-on-surface border border-dark-outline-variant font-mono text-mono-md uppercase hover:border-dark-accent">
              <span>{t.hero_cta_cv}</span>
              <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 17 17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </button>
            <button type="button" onClick={() => navigate('github')} className="btn-tactile inline-flex items-center justify-center gap-2 px-4 py-3 rounded-sm bg-dark-surface-low text-dark-on-surface border border-dark-outline-variant font-mono text-mono-md uppercase hover:border-dark-accent">
              <GithubIcon />
              <span>GitHub</span>
            </button>
            </div>
          </div>
          <div className="hero-enter lg:col-span-5" style={{ animationDelay: '300ms' }}>
            <ProfileCard />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="spotlight-card rounded-sm bg-dark-surface-low border border-dark-outline-variant p-5 flex flex-col gap-1.5">
            <span className="font-mono text-mono-sm uppercase text-dark-outline">{t.spec_inst_label}</span>
            <span className="font-title text-title-md text-dark-primary">SMKN 10 Surabaya · XII RPL 1</span>
            <span className="font-mono text-mono-sm text-dark-accent">SURABAYA · JAWA TIMUR</span>
          </div>
          <div className="spotlight-card rounded-sm bg-dark-surface-low border border-dark-outline-variant p-5 flex flex-col gap-1.5">
            <span className="font-mono text-mono-sm uppercase text-dark-outline">{t.spec_honours_label}</span>
            <span className="font-title text-title-md text-dark-primary tabular-nums">{t.spec_honours_val}</span>
            <span className="font-mono text-mono-sm text-dark-accent">FEB & DEC 2026</span>
          </div>
          <div className="spotlight-card rounded-sm bg-dark-surface-low border border-dark-outline-variant p-5 flex flex-col justify-between gap-2">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-mono-sm uppercase text-dark-outline">DIRECT EMAIL</span>
              <span className="font-mono text-mono-md text-dark-primary truncate">alfairuzatthariqs@gmail.com</span>
            </div>
            <button type="button" id="copy-hero-email" className="btn-tactile self-start inline-flex items-center gap-1.5 px-3 py-1 rounded-sm bg-dark-surface border border-dark-outline-variant font-mono text-mono-sm uppercase text-dark-accent hover:border-dark-accent" onClick={handleCopy}>
              <span>{copied ? t.copied_btn : t.copy_btn}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
