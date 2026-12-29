'use client';

import { useRef } from 'react';
import PillarCard from './PillarCard';
import { usePortfolio } from '@/context/PortfolioContext';
import { useTilt, type TiltOptions } from '@/hooks/useTilt';

const PILLARS = [
  { code: '01 // WEB', title: 'pillar_1_title', desc: 'pillar_1_desc' },
  { code: '02 // DATA', title: 'pillar_2_title', desc: 'pillar_2_desc' },
  { code: '03 // AI', title: 'pillar_3_title', desc: 'pillar_3_desc' },
] as const;

const TILT: TiltOptions = {
  perspective: 900, rotateX: 7.5, rotateY: 9, moveX: 6, moveY: 5, gridShift: 8,
  layers: [
    { selector: '.manifesto-layer-quote', x: 14, y: 10, z: 24 },
    { selector: '.manifesto-layer-author', x: 9, y: 7, z: 16 },
    { selector: '.manifesto-layer-hud', x: 6, y: 4, z: 12 },
  ],
};

export default function Person() {
  const { t } = usePortfolio();
  const manifestoRef = useRef<HTMLDivElement>(null);
  useTilt(manifestoRef, TILT);

  return (
    <section id="person" className="border-b border-dark-outline-variant scroll-mt-16">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-14 md:py-20 flex flex-col gap-10">
        <div className="scroll-fade-item flex flex-wrap items-baseline justify-between gap-4 border-b border-dark-outline-variant pb-4">
          <span data-scramble className="font-mono text-mono-sm uppercase text-dark-accent">01 // THE PERSON</span>
          <span className="font-mono text-mono-sm uppercase text-dark-outline">{t.person_tag}</span>
        </div>
        <div className="scroll-fade-item grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div id="manifesto-stage" className="spotlight-card lg:col-span-6 relative flex flex-col gap-5 bg-dark-surface-low border border-dark-outline-variant rounded-sm p-6 md:p-8" ref={manifestoRef}>
            <div className="manifesto-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
            <span className="manifesto-corner pointer-events-none absolute top-2.5 left-2.5 w-2.5 h-2.5 border-t border-l border-dark-outline-variant" aria-hidden="true" />
            <span className="manifesto-corner pointer-events-none absolute top-2.5 right-2.5 w-2.5 h-2.5 border-t border-r border-dark-outline-variant" aria-hidden="true" />
            <span className="manifesto-corner pointer-events-none absolute bottom-2.5 left-2.5 w-2.5 h-2.5 border-b border-l border-dark-outline-variant" aria-hidden="true" />
            <span className="manifesto-corner pointer-events-none absolute bottom-2.5 right-2.5 w-2.5 h-2.5 border-b border-r border-dark-outline-variant" aria-hidden="true" />
            <div className="manifesto-layer-hud relative flex items-center justify-between gap-4 border-b border-dark-outline-variant/60 pb-3">
              <span className="font-mono text-mono-sm uppercase text-dark-outline">MANIFESTO // 01</span>
              <span id="manifesto-coords" className="stage-coords font-mono text-mono-sm uppercase text-dark-accent/80 tabular-nums">X:+00 Y:+00</span>
            </div>
            <blockquote className="manifesto-layer-quote relative font-display text-display-md-mobile md:text-display-md text-dark-primary text-balance">{t.manifesto_quote}</blockquote>
            <p className="manifesto-layer-author relative font-mono text-mono-sm uppercase text-dark-accent">— ALFAIRUZ ATTHARIQ SATRIA, 2026</p>
          </div>
          <div className="lg:col-span-6 flex flex-col gap-4">
            <p className="font-body text-[1.0625rem] leading-[1.8] md:text-[1.1875rem] md:leading-[1.75] text-dark-on-surface-variant text-pretty">{t.person_bio_1}</p>
            <p className="font-body text-[1.0625rem] leading-[1.8] md:text-[1.1875rem] md:leading-[1.75] text-dark-on-surface-variant text-pretty">{t.person_bio_2}</p>
          </div>
        </div>
        <div className="scroll-fade-item grid grid-cols-1 md:grid-cols-3 gap-4">
          {PILLARS.map((pillar) => (
            <PillarCard key={pillar.code} code={pillar.code} title={t[pillar.title]} desc={t[pillar.desc]} />
          ))}
        </div>
      </div>
    </section>
  );
}
