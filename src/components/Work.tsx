'use client';

import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import GithubIcon from './GithubIcon';
import { usePortfolio } from '@/context/PortfolioContext';
import { exhibits } from '@/data/exhibits';
import { useExhibitTransition } from '@/hooks/useExhibitTransition';
import { useStickyWork } from '@/hooks/useStickyWork';
import { clamp, cx, prefersReducedMotion } from '@/lib/dom';

/** 5 exhibit inti untuk section Projek; sisanya penuh di katalog. */
const featuredExhibits = exhibits.slice(0, 5);

interface Props {
  index: number;
  modalOpen: boolean;
  onIndexChange: (index: number) => void;
  onInspect: () => void;
}

export default function Work({ index, modalOpen, onIndexChange, onInspect }: Props) {
  const { t, lang, view, navigate, showToast } = usePortfolio();
  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const specRef = useRef<HTMLDivElement>(null);
  const coverRef = useRef<HTMLImageElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const hudRef = useRef<HTMLSpanElement>(null);
  const [focus, setFocus] = useState<{ exhibit: number; tech: string } | null>(null);

  const featured = featuredExhibits;
  const featuredIndex = Math.min(index, featured.length - 1);
  const { shown, title } = useExhibitTransition(featuredIndex, visualRef, specRef);
  const exhibit = exhibits[shown];
  // F0-3: counter dihitung dari sequence unggulan (5), bukan string manual "01 / 09".
  const featuredCounter = `${String(shown + 1).padStart(2, '0')} / ${String(featured.length).padStart(2, '0')}`;
  const reversed = shown % 2 === 1;
  const goTo = useStickyWork({
    sectionRef, coverRef, railRef,
    total: featured.length, current: featuredIndex, paused: modalOpen, onChange: onIndexChange,
  });

  const focused = focus?.exhibit === shown ? focus.tech : null;

  useEffect(() => {
    if (view !== 'overview' || modalOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes((event.target as HTMLElement).tagName)) return;
      if (event.key === 'ArrowRight') goTo(featuredIndex + 1);
      if (event.key === 'ArrowLeft') goTo(featuredIndex - 1);
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [view, modalOpen, featuredIndex, goTo]);

  // F0-2: preload cover exhibit berikutnya agar area gambar tidak sempat hitam.
  useEffect(() => {
    const next = featured[(featuredIndex + 1) % featured.length];
    if (!next) return;
    const img = new Image();
    img.src = next.cover;
  }, [featuredIndex, featured]);

  const scan = useCallback((event: PointerEvent<HTMLButtonElement>) => {
    const trigger = triggerRef.current;
    const cover = coverRef.current;
    if (!trigger || !cover || prefersReducedMotion()) return;
    const rect = trigger.getBoundingClientRect();
    const rx = clamp((event.clientX - rect.left) / rect.width, 0, 1);
    const ry = clamp((event.clientY - rect.top) / rect.height, 0, 1);
    const px = Math.round(rx * 100);
    const py = Math.round(ry * 100);
    trigger.classList.add('is-scanning');
    trigger.style.setProperty('--scan-x', `${px}%`);
    trigger.style.setProperty('--scan-y', `${py}%`);
    cover.style.transform = `scale(1.075) translate3d(${((0.5 - rx) * 4.5).toFixed(2)}%, ${((0.5 - ry) * 4.5).toFixed(2)}%, 0)`;
    if (hudRef.current) hudRef.current.textContent = `OPTICAL LOCK · ${String(px).padStart(2, '0')}% / ${String(py).padStart(2, '0')}%`;
  }, []);

  const stopScan = useCallback(() => {
    triggerRef.current?.classList.remove('is-scanning');
    if (coverRef.current) coverRef.current.style.transform = '';
    if (hudRef.current) hudRef.current.textContent = 'OPTICAL LOCK · 50% / 50%';
  }, []);

  return (
    <section id="work" className="border-b border-dark-outline-variant bg-dark-surface scroll-mt-16" ref={sectionRef}>
      <div id="work-pin-wrap" className="max-w-[1200px] mx-auto px-5 md:px-8 py-7 md:py-9 flex flex-col gap-5">
        <div className="gsap-reveal flex flex-col gap-2.5 border-b border-dark-outline-variant pb-3">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <span data-scramble className="font-mono text-mono-sm uppercase text-dark-accent">03 // THE PROJECT</span>
            <div className="flex flex-wrap items-center gap-4">
              <span className="hidden lg:inline font-mono text-mono-sm uppercase text-dark-outline tabular-nums">{t.work_scroll_hint}</span>
              <button type="button" id="open-work-catalog-cta" className="btn-tactile font-mono text-mono-sm uppercase text-dark-accent hover:underline" onClick={() => navigate('catalog')}>{t.open_work_catalog} →</button>
            </div>
          </div>
          <div className="h-0.5 w-full bg-dark-outline-variant/50 rounded-full overflow-hidden">
            <div id="work-scroll-rail" className="h-full w-full bg-dark-accent origin-left" style={{ transform: 'scaleX(0.125)' }} ref={railRef} />
          </div>
        </div>
        <div id="exhibit-stage" className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch lg:min-h-[430px]">
          <div id="exhibit-visual-card" className={cx("spotlight-card group lg:col-span-8 rounded-sm bg-dark-surface-low border border-dark-outline-variant p-5 flex flex-col justify-between gap-4", reversed ? 'lg:order-2' : 'lg:order-1')} ref={visualRef}>
            <div className="flex items-center justify-between gap-4 border-b border-dark-outline-variant pb-3">
              <span id="exhibit-index-badge" className="font-mono text-mono-sm uppercase text-dark-primary">{exhibit.index}</span>
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-dark-surface border border-dark-outline-variant font-mono text-mono-sm uppercase text-dark-primary">
                  <span className="w-1.5 h-1.5 rounded-full bg-status-active" aria-hidden="true" />
                  <span id="exhibit-status-text">{exhibit.status}</span>
                </span>
                <span id="exhibit-year" className="font-mono text-mono-sm text-dark-outline tabular-nums">{exhibit.year}</span>
              </div>
            </div>
            <button type="button" id="exhibit-cover-trigger" aria-label="Inspect project showcase" className="relative aspect-video w-full rounded-sm bg-dark-surface border border-dark-outline-variant overflow-hidden text-left cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-accent" ref={triggerRef} onClick={onInspect} onPointerMove={scan} onPointerLeave={stopScan}>
              <img key={shown} id="exhibit-cover" src={exhibit.cover} alt={exhibit.title} style={{ objectPosition: exhibit.coverPosition ?? 'top' }} className="exhibit-reveal w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]" ref={coverRef} />
              <span className="exhibit-lens-glow pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200" aria-hidden="true" />
              <span className="exhibit-scanline pointer-events-none absolute left-0 right-0 h-[1.5px] opacity-0 transition-opacity duration-150" aria-hidden="true" />
              <span className="exhibit-crosshair-v pointer-events-none absolute top-0 bottom-0 w-px opacity-0 transition-opacity duration-150" aria-hidden="true" />
              <span id="exhibit-optical-hud" className="pointer-events-none absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded-sm bg-dark-surface/90 border border-dark-outline-variant font-mono text-[10px] uppercase tracking-wider text-dark-accent opacity-0 transition-opacity duration-200 tabular-nums" ref={hudRef}>OPTICAL LOCK · 50% / 50%</span>
              <span className="pointer-events-none absolute inset-0 bg-dark-surface/35 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="px-3.5 py-1.5 rounded-sm bg-dark-surface/95 border border-dark-accent font-mono text-mono-sm uppercase text-dark-accent">{t.inspect_overlay}</span>
              </span>
            </button>
            <div className="flex items-center justify-between gap-4">
              <span id="exhibit-category" className="font-mono text-mono-sm uppercase text-dark-accent">{exhibit.category}</span>
              <span id="exhibit-counter" className="font-mono text-mono-sm text-dark-outline tabular-nums">{featuredCounter}</span>
            </div>
          </div>
          <div id="exhibit-spec-card" className={cx("spotlight-card lg:col-span-4 rounded-sm bg-dark-surface-low border border-dark-outline-variant p-5 md:p-6 flex flex-col justify-between gap-4", reversed ? 'lg:order-1' : 'lg:order-2')} ref={specRef}>
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2 border-b border-dark-outline-variant pb-2.5">
                <span className="font-mono text-mono-sm uppercase text-dark-outline">{t.exhibit_spec_label}</span>
                <span id="exhibit-counter-right" className="font-mono text-mono-sm text-dark-accent tabular-nums">{featuredCounter}</span>
              </div>
              <h3 id="exhibit-display-title" className="font-display text-display-md-mobile text-dark-primary text-balance">{title}</h3>
              <p id="exhibit-summary" className="font-body text-body-md text-dark-on-surface-variant text-pretty">{exhibit.summary[lang]}</p>
            </div>
            <div className="flex flex-col gap-3 pt-3 border-t border-dark-outline-variant">
              <div id="exhibit-stack" className="flex flex-wrap items-center gap-1.5">
  {exhibit.stack.map((tech) => (
    <button
      key={tech}
      type="button"
      aria-pressed={focused === tech}
      onClick={() => setFocus(focused === tech ? null : { exhibit: shown, tech })}
      className={cx('exhibit-stack-chip px-2.5 py-1 rounded-sm bg-dark-surface border border-dark-outline-variant font-mono text-mono-sm uppercase text-dark-on-surface-variant', focused === tech && 'is-focused')}
    >
      {tech}
    </button>
  ))}
</div>
              <div className="flex flex-wrap items-center gap-3">
                {exhibit.url ? (
                  <a id="exhibit-link" href={exhibit.url} target="_blank" rel="noopener noreferrer" className="btn-tactile group inline-flex items-center gap-2 px-5 py-2 rounded-sm bg-dark-accent text-dark-on-accent font-mono text-mono-md uppercase hover:opacity-95">
                  <span>{t.exhibit_cta}</span>
                  <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M7 17 17 7" />
                    <path d="M7 7h10v10" />
                  </svg>
                </a>
                ) : (
                  <button type="button" id="exhibit-link" className="btn-tactile px-5 py-2 rounded-sm bg-dark-accent text-dark-on-accent font-mono text-mono-md uppercase hover:opacity-95" onClick={() => (exhibit.videoSrc ? onInspect() : showToast(lang === 'id' ? 'MASIH DALAM PENGERJAAN // SEGERA HADIR' : 'IN PROGRESS // COMING SOON'))}>
                    {exhibit.videoSrc ? t.wc_open_video : t.exhibit_cta}
                  </button>
                )}
                {exhibit.repo && (
                  <a id="exhibit-github-link" href={exhibit.repo} target="_blank" rel="noopener noreferrer" className="btn-tactile inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-dark-surface border border-dark-outline-variant font-mono text-mono-sm uppercase text-dark-primary hover:border-dark-accent">
                    <GithubIcon />GitHub
                  </a>
                )}
                <button type="button" id="open-project-modal" className="btn-tactile inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-dark-surface border border-dark-outline-variant font-mono text-mono-sm uppercase text-dark-primary hover:border-dark-accent hover:text-dark-accent" onClick={onInspect}>
                  <span>{t.exhibit_inspect}</span>
                  <span>⤢</span>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="min-w-0 flex flex-col lg:flex-row lg:items-center justify-between gap-3 pt-3 border-t border-dark-outline-variant">
          <div className="min-w-0 flex flex-wrap items-center gap-2" role="tablist" aria-label="Project sequence">
            <span className="font-mono text-mono-sm uppercase text-dark-outline mr-1">SEQUENCE:</span>
            {featured.map((item, i) => (
              <button
                key={item.title}
                type="button"
                onClick={() => goTo(i)}
                className={cx(
                  'exhibit-pill btn-tactile px-3.5 py-2 rounded-sm font-mono text-mono-sm uppercase',
                  i === shown
                    ? 'bg-dark-accent text-dark-on-accent'
                    : 'bg-dark-surface-low border border-dark-outline-variant text-dark-on-surface-variant hover:border-dark-accent',
                )}
              >
                {String(i + 1).padStart(2, '0')} · {item.short}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <div className="flex items-center gap-2 font-mono text-mono-sm uppercase tabular-nums text-dark-outline">
              <span id="seq-current" className="text-dark-primary">{String(shown + 1).padStart(2, '0')}</span>
              <div className="w-16 h-1 bg-dark-outline-variant rounded-full overflow-hidden">
                <div id="seq-bar" className="h-full w-1/5 bg-dark-accent transition-all duration-300" style={{ width: `${((shown + 1) / featured.length) * 100}%` }} />
              </div>
              <span>{String(featured.length).padStart(2, '0')}</span>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" id="exhibit-prev" aria-label="Previous project" className="btn-tactile inline-flex items-center justify-center w-9 h-9 rounded-sm bg-dark-surface-low border border-dark-outline-variant text-dark-primary hover:border-dark-accent hover:text-dark-accent" onClick={() => goTo(featuredIndex - 1)}>
                ←
              </button>
              <button type="button" id="exhibit-next" aria-label="Next project" className="btn-tactile inline-flex items-center justify-center w-9 h-9 rounded-sm bg-dark-surface-low border border-dark-outline-variant text-dark-primary hover:border-dark-accent hover:text-dark-accent" onClick={() => goTo(featuredIndex + 1)}>
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
