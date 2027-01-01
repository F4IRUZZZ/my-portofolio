'use client';

import { useRef, useState } from 'react';
import TimelineRow from './TimelineRow';
import { usePortfolio } from '@/context/PortfolioContext';
import { certificates, preloadCertificateImage } from '@/data/certs';
import { milestones } from '@/data/milestones';
import { useTimelineProgress } from '@/hooks/useTimelineProgress';
import { cx } from '@/lib/dom';
import type { MilestoneFilter } from '@/types/portfolio';

export default function Archive({ onOpenRecord, onOpenCert }: { onOpenRecord: (id: string) => void; onOpenCert: (id: string) => void }) {
  const { t, navigate } = usePortfolio();
  const [filter, setFilter] = useState<MilestoneFilter>('all');
  const listRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const beaconRef = useRef<HTMLSpanElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const items = filter === 'all' ? milestones : milestones.filter((m) => m.category === filter);

  const cards = [
    { id: 'lks-feb-2026', kicker: 'JUARA 3 · FEB 2026', badge: 'LKS AI', title: t.award_2_title, desc: t.award_2_desc, issuer: 'MKKS KOTA SURABAYA' },
    { id: 'pkl-its-2026', kicker: 'PKL · FEB–APR 2026', badge: 'AVG 92.9', title: t.cert_its_title, desc: t.cert_its_desc, issuer: 'ITS SURABAYA' },
    { id: 'lks-dec-2026', kicker: 'JUARA 3 · DEC 2026', badge: 'LKS AI', title: t.award_1_title, desc: t.award_1_desc, issuer: 'MKKS KOTA SURABAYA' },
  ];

  useTimelineProgress({ listRef, trackRef, railRef, beaconRef, percentRef, barRef }, filter);

  const chipClass = (value: MilestoneFilter) =>
    cx(
      'ov-filter-chip btn-tactile px-3 py-1.5 rounded-sm border font-mono text-mono-sm uppercase',
      filter === value
        ? 'bg-dark-accent border-dark-accent text-dark-on-accent'
        : 'bg-dark-surface border-dark-outline-variant text-dark-on-surface-variant hover:border-dark-accent',
    );

  return (
    <section id="archive" className="overflow-x-clip border-b border-dark-outline-variant bg-dark-surface-low scroll-mt-16">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-14 md:py-20 flex flex-col gap-10">
        <div className="scroll-fade-item flex flex-wrap items-baseline justify-between gap-4 border-b border-dark-outline-variant pb-4">
          <span data-scramble className="font-mono text-mono-sm uppercase text-dark-accent">{t.sec_archive}</span>
          <button type="button" id="open-timeline-cta" className="btn-tactile inline-flex items-center gap-1.5 font-mono text-mono-sm uppercase text-dark-accent hover:underline" onClick={() => navigate('timeline')}>
            <span>{t.open_timeline}</span>
            <span>→</span>
          </button>
        </div>
        <div className="scroll-fade-item grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {cards.map((card) => (
            <article key={card.id} className="spotlight-card h-full rounded-sm bg-dark-surface border border-dark-outline-variant p-6 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-3">
                <header className="flex items-center justify-between gap-4">
                  <span className="font-mono text-mono-sm uppercase text-dark-accent">{card.kicker}</span>
                  <span className="font-mono text-mono-sm uppercase text-dark-primary px-2.5 py-1 rounded-sm bg-dark-surface-low border border-dark-outline-variant">{card.badge}</span>
                </header>
                <h3 className="font-title text-title-lg text-dark-primary">{card.title}</h3>
                <p className="font-body text-body-sm text-dark-on-surface-variant">{card.desc}</p>
                <div className="font-mono text-mono-sm text-dark-outline tabular-nums pt-1">CERT NO. {certificates[card.id].no}</div>
              </div>
              <footer className="pt-4 border-t border-dark-outline-variant flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-mono-sm text-dark-outline">{card.issuer}</span>
                <button type="button" data-cert-id={card.id} onMouseEnter={() => preloadCertificateImage(card.id)} onFocus={() => preloadCertificateImage(card.id)} onClick={() => onOpenCert(card.id)} className="btn-tactile py-1.5 font-mono text-mono-sm uppercase text-dark-accent hover:underline">{t.view_cert} ⤢</button>
              </footer>
            </article>
          ))}
        </div>
        <div className="pt-6 border-t border-dark-outline-variant flex flex-col gap-6">
          <div className="scroll-fade-item flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-3">
                <span className="font-mono text-mono-sm uppercase text-dark-accent">
                  EXPERIENCE // CHRONOLOGICAL TRACK ·{' '}
                  <span id="ov-track-progress" className="text-dark-primary tabular-nums" ref={percentRef}>00%</span>
                </span>
                <div className="w-24 h-1 rounded-full bg-dark-outline-variant/60 overflow-hidden" aria-hidden="true">
                  <div id="ov-track-bar-fill" className="w-full h-full bg-dark-accent origin-left rounded-full" style={{ transform: 'scaleX(0)' }} ref={barRef} />
                </div>
              </div>
              <h3 className="font-title text-title-lg text-dark-primary">{t.ov_tl_heading}</h3>
            </div>
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Overview timeline filter">
              <button type="button" className={chipClass('all')} onClick={() => setFilter('all')}>{t.ov_f_all}</button>
              <button type="button" className={chipClass('internship')} onClick={() => setFilter('internship')}>{t.ov_f_intern}</button>
              <button type="button" className={chipClass('award')} onClick={() => setFilter('award')}>{t.ov_f_award}</button>
              <button type="button" className={chipClass('education')} onClick={() => setFilter('education')}>{t.ov_f_edu}</button>
            </div>
          </div>
          <div className="relative pl-7 md:pl-9">
            <div id="overview-timeline-track" className="absolute left-3 md:left-4 -translate-x-1/2 top-2 bottom-2 w-[3px] bg-dark-outline-variant/60 rounded-full" aria-hidden="true" ref={trackRef}>
              <div id="overview-timeline-rail" className="w-full h-full bg-dark-accent origin-top rounded-full" style={{ transform: 'scaleY(0)' }} ref={railRef} />
              <span id="overview-timeline-beacon" className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-dark-accent opacity-0 pointer-events-none" style={{ top: '0%' }} ref={beaconRef} />
            </div>
            <div id="overview-timeline-list" className="flex flex-col gap-4" ref={listRef}>
  {items.map((milestone, i) => (
    <TimelineRow key={milestone.id} milestone={milestone} order={i} onOpen={() => onOpenRecord(milestone.id)} />
  ))}
</div>
          </div>
        </div>
      </div>
    </section>
  );
}
