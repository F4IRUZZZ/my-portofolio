'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import GithubIcon from './GithubIcon';
import { usePortfolio } from '@/context/PortfolioContext';
import { useActiveSection } from '@/hooks/useActiveSection';
import { cx } from '@/lib/dom';
import type { View } from '@/types/portfolio';

export default function Header() {
  const { t, lang, setLang, view, navigate, sfxEnabled, toggleSfx } = usePortfolio();
  const { active, scrolled } = useActiveSection();
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);

  const currentLink = () => navRef.current?.querySelector<HTMLElement>('.nav-link.is-active') ?? null;

  const movePill = useCallback((target: HTMLElement | null) => {
    const nav = navRef.current;
    const pill = pillRef.current;
    if (!nav || !pill) return;
    if (!target) {
      pill.style.opacity = '0';
      return;
    }
    const rect = target.getBoundingClientRect();
    if (!rect.width) return;
    pill.style.width = `${rect.width}px`;
    pill.style.transform = `translateX(${(rect.left - nav.getBoundingClientRect().left - 4).toFixed(1)}px)`;
    pill.style.opacity = '1';
  }, []);

  useEffect(() => {
    const sync = () => movePill(currentLink());
    if (!navRef.current?.matches(':hover')) sync();
    window.addEventListener('resize', sync);
    return () => window.removeEventListener('resize', sync);
  }, [active, view, lang, movePill]);

  const go = (next: View, anchor?: string) => {
    setMenuOpen(false);
    navigate(next, anchor);
  };

  return (
    <header id="site-header" className={cx("sticky top-0 z-40 border-b border-dark-outline-variant bg-dark-surface/85 backdrop-blur-md", scrolled && 'is-scrolled')}>
      <div className="max-w-[1200px] mx-auto px-3 sm:px-5 md:px-8 h-16 flex items-center justify-between gap-2 md:gap-4">
        <button type="button" id="brand-home" className="group btn-tactile flex items-center gap-2.5 px-2 py-1 rounded-sm text-dark-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-accent" onClick={() => navigate('overview')}>
          <span className="relative flex h-2.5 w-2.5 items-center justify-center" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full rounded-full bg-status-active opacity-60 animate-ping" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-status-active" />
          </span>
          <span className="whitespace-nowrap font-mono text-mono-sm sm:text-mono-md tracking-normal sm:tracking-wider uppercase text-dark-primary group-hover:text-dark-accent transition-colors">
            ALFAIRUZ.DEV
          </span>
        </button>
        <nav id="primary-nav" aria-label="Primary" className="hidden lg:flex relative items-center gap-1 rounded-sm bg-dark-surface-low/80 border border-dark-outline-variant p-1" ref={navRef} onMouseLeave={() => movePill(currentLink())}>
          <span id="nav-pill-bg" aria-hidden="true" ref={pillRef} />
          <button type="button" className={cx("nav-link px-3 py-1.5 rounded-sm font-mono text-mono-sm uppercase text-dark-outline hover:text-dark-primary", view === 'overview' && active === '#person' && 'is-active')} onClick={() => go('overview', '#person')} onMouseEnter={(event) => movePill(event.currentTarget)} onFocus={(event) => movePill(event.currentTarget)}>
            <span className="text-dark-accent/80 mr-1">01</span>
            <span>{t.nav_person}</span>
          </button>
          <button type="button" className={cx("nav-link px-3 py-1.5 rounded-sm font-mono text-mono-sm uppercase text-dark-outline hover:text-dark-primary", view === 'overview' && active === '#craft' && 'is-active')} onClick={() => go('overview', '#craft')} onMouseEnter={(event) => movePill(event.currentTarget)} onFocus={(event) => movePill(event.currentTarget)}>
            <span className="text-dark-accent/80 mr-1">02</span>
            <span>{t.nav_craft}</span>
          </button>
          <button type="button" className={cx("nav-link px-3 py-1.5 rounded-sm font-mono text-mono-sm uppercase text-dark-outline hover:text-dark-primary", (view === 'catalog' || (view === 'overview' && active === '#work')) && 'is-active')} onClick={() => go('overview', '#work')} onMouseEnter={(event) => movePill(event.currentTarget)} onFocus={(event) => movePill(event.currentTarget)}>
            <span className="text-dark-accent/80 mr-1">03</span>
            <span>{t.nav_work}</span>
          </button>
          <button type="button" id="nav-timeline-btn" className={cx("nav-link px-3 py-1.5 rounded-sm font-mono text-mono-sm uppercase text-dark-outline hover:text-dark-primary", (view === 'timeline' || (view === 'overview' && active === '#archive')) && 'is-active')} onClick={() => go('timeline')} onMouseEnter={(event) => movePill(event.currentTarget)} onFocus={(event) => movePill(event.currentTarget)}>
            <span className="text-dark-accent/80 mr-1">04</span>
            <span>{t.nav_timeline}</span>
          </button>
          <button type="button" className={cx("nav-link px-3 py-1.5 rounded-sm font-mono text-mono-sm uppercase text-dark-outline hover:text-dark-primary", view === 'overview' && active === '#connect' && 'is-active')} onClick={() => go('overview', '#connect')} onMouseEnter={(event) => movePill(event.currentTarget)} onFocus={(event) => movePill(event.currentTarget)}>
            <span className="text-dark-accent/80 mr-1">05</span>
            <span>{t.nav_connect}</span>
          </button>
        </nav>
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <button type="button" id="nav-github-btn" aria-label={t.open_github} title={t.open_github} className={cx('btn-tactile max-[359px]:hidden inline-flex shrink-0 items-center justify-center w-9 h-9 rounded-full border hover:border-dark-accent', view === 'github' ? 'bg-dark-accent border-dark-accent text-dark-on-accent' : 'bg-dark-surface-low border-dark-outline-variant text-dark-primary')} onClick={() => go('github')}>
            <GithubIcon />
          </button>
          <button type="button" id="sfx-toggle" aria-pressed={sfxEnabled} aria-label="Toggle sound effects" title={sfxEnabled ? 'Sound Effects: ON' : 'Sound Effects: OFF'} className={cx("btn-tactile inline-flex shrink-0 items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-dark-surface-low border border-dark-outline-variant font-mono text-mono-sm uppercase text-dark-accent hover:border-dark-accent transition-colors", sfxEnabled ? 'text-dark-accent' : 'text-dark-outline')} onClick={toggleSfx}>
            <svg id="sfx-icon-on" className={cx("w-3.5 h-3.5", !sfxEnabled && 'hidden')} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
            </svg>
            <svg id="sfx-icon-off" className={cx("w-3.5 h-3.5", sfxEnabled && 'hidden')} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <line x1="22" y1="9" x2="16" y2="15" />
              <line x1="16" y1="9" x2="22" y2="15" />
            </svg>
            <span className="hidden xl:inline" id="sfx-label">SFX</span>
          </button>
          <div className="inline-flex items-center rounded-full bg-dark-surface-low border border-dark-outline-variant p-1" role="group" aria-label="Language switcher">
            <button type="button" id="lang-id" className={cx('btn-tactile px-2.5 py-1 rounded-full font-mono text-mono-sm uppercase', lang === 'id' ? 'bg-dark-accent text-dark-on-accent' : 'text-dark-outline hover:text-dark-primary')} onClick={() => setLang('id')}>
              ID
            </button>
            <button type="button" id="lang-en" className={cx('btn-tactile px-2.5 py-1 rounded-full font-mono text-mono-sm uppercase', lang === 'en' ? 'bg-dark-accent text-dark-on-accent' : 'text-dark-outline hover:text-dark-primary')} onClick={() => setLang('en')}>
              EN
            </button>
          </div>
          <button type="button" id="nav-say-hello" className={cx("nav-link btn-tactile whitespace-nowrap group hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-sm bg-dark-surface-low border border-dark-outline-variant font-mono text-mono-sm uppercase text-dark-primary hover:border-dark-accent hover:text-dark-accent transition-colors", view === 'overview' && active === '#connect' && 'is-active')} onClick={() => go('overview', '#connect')} onMouseEnter={(event) => movePill(event.currentTarget)} onFocus={(event) => movePill(event.currentTarget)}>
            <span>{t.nav_cta}</span>
            <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true">↗</span>
          </button>
          <button type="button" id="mobile-menu-toggle" aria-expanded={menuOpen} aria-controls="mobile-nav-drawer" aria-label="Toggle navigation menu" className="btn-tactile lg:hidden inline-flex items-center gap-2 px-2.5 py-1.5 rounded-sm bg-dark-surface-low border border-dark-outline-variant font-mono text-mono-sm uppercase text-dark-primary hover:border-dark-accent" onClick={() => setMenuOpen((open) => !open)}>
            <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
              <line x1="2" y1="5" x2="14" y2="5" className="hamburger-line hamburger-top" />
              <line x1="2" y1="11" x2="14" y2="11" className="hamburger-line hamburger-bottom" />
            </svg>
            <span className="hidden sm:inline">{menuOpen ? 'CLOSE' : 'MENU'}</span>
          </button>
        </div>
      </div>
      <div id="mobile-nav-drawer" className="lg:hidden border-t border-dark-outline-variant bg-dark-surface-low px-5 py-3" hidden={!menuOpen}>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" className={cx("nav-link mobile-nav-item px-3 py-1.5 rounded-sm border border-dark-outline-variant/60 bg-dark-surface/60 font-mono text-mono-sm uppercase text-dark-outline hover:text-dark-accent", view === 'overview' && active === '#person' && 'is-active')} onClick={() => go('overview', '#person')} onMouseEnter={(event) => movePill(event.currentTarget)} onFocus={(event) => movePill(event.currentTarget)}>
            01.{' '}
            <span>{t.nav_person}</span>
          </button>
          <button type="button" className={cx("nav-link mobile-nav-item px-3 py-1.5 rounded-sm border border-dark-outline-variant/60 bg-dark-surface/60 font-mono text-mono-sm uppercase text-dark-outline hover:text-dark-accent", view === 'overview' && active === '#craft' && 'is-active')} onClick={() => go('overview', '#craft')} onMouseEnter={(event) => movePill(event.currentTarget)} onFocus={(event) => movePill(event.currentTarget)}>
            02.{' '}
            <span>{t.nav_craft}</span>
          </button>
          <button type="button" className={cx("nav-link mobile-nav-item px-3 py-1.5 rounded-sm border border-dark-outline-variant/60 bg-dark-surface/60 font-mono text-mono-sm uppercase text-dark-outline hover:text-dark-accent", (view === 'catalog' || (view === 'overview' && active === '#work')) && 'is-active')} onClick={() => go('overview', '#work')} onMouseEnter={(event) => movePill(event.currentTarget)} onFocus={(event) => movePill(event.currentTarget)}>
            03.{' '}
            <span>{t.nav_work}</span>
          </button>
          <button type="button" className={cx("nav-link mobile-nav-item px-3 py-1.5 rounded-sm border border-dark-outline-variant/60 bg-dark-surface/60 font-mono text-mono-sm uppercase text-dark-outline hover:text-dark-accent", (view === 'timeline' || (view === 'overview' && active === '#archive')) && 'is-active')} onClick={() => go('timeline')} onMouseEnter={(event) => movePill(event.currentTarget)} onFocus={(event) => movePill(event.currentTarget)}>
            04.{' '}
            <span>{t.nav_timeline}</span>
          </button>
          <button type="button" className={cx("nav-link mobile-nav-item px-3 py-1.5 rounded-sm border border-dark-outline-variant/60 bg-dark-surface/60 font-mono text-mono-sm uppercase text-dark-outline hover:text-dark-accent", view === 'overview' && active === '#connect' && 'is-active')} onClick={() => go('overview', '#connect')} onMouseEnter={(event) => movePill(event.currentTarget)} onFocus={(event) => movePill(event.currentTarget)}>
            05.{' '}
            <span>{t.nav_connect}</span>
          </button>
        </div>
      </div>
      <div id="scroll-progress" className="h-0.5 w-full bg-dark-accent origin-left scale-x-0" aria-hidden="true" />
    </header>
  );
}
