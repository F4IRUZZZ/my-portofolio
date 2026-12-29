'use client';

import { useRef } from 'react';
import { useTilt, type TiltOptions } from '@/hooks/useTilt';

const TILT: TiltOptions = {
  perspective: 900, rotateX: 9, rotateY: 10.5, moveX: 5, moveY: 4, gridShift: 7,
  layers: [
    { selector: '.pillar-layer-hud', x: 5, y: 3, z: 10 },
    { selector: '.pillar-layer-title', x: 12, y: 8, z: 22 },
    { selector: '.pillar-layer-desc', x: 8, y: 6, z: 15 },
  ],
};

export default function PillarCard({ code, title, desc }: { code: string; title: string; desc: string }) {
  const ref = useRef<HTMLElement>(null);
  useTilt(ref, TILT);

  return (
    <article className="pillar-stage spotlight-card relative rounded-sm bg-dark-surface-low border border-dark-outline-variant p-6 flex flex-col gap-3" ref={ref}>
      <div className="manifesto-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <span className="manifesto-corner pointer-events-none absolute top-2 left-2 w-2 h-2 border-t border-l border-dark-outline-variant" aria-hidden="true" />
      <span className="manifesto-corner pointer-events-none absolute top-2 right-2 w-2 h-2 border-t border-r border-dark-outline-variant" aria-hidden="true" />
      <span className="manifesto-corner pointer-events-none absolute bottom-2 left-2 w-2 h-2 border-b border-l border-dark-outline-variant" aria-hidden="true" />
      <span className="manifesto-corner pointer-events-none absolute bottom-2 right-2 w-2 h-2 border-b border-r border-dark-outline-variant" aria-hidden="true" />
      <div className="pillar-layer-hud relative flex items-center justify-between gap-3 border-b border-dark-outline-variant/60 pb-2.5">
        <span className="font-mono text-mono-sm text-dark-accent">{code}</span>
        <span className="stage-coords font-mono text-mono-sm uppercase text-dark-accent/80 tabular-nums">X:+00 Y:+00</span>
      </div>
      <h3 className="pillar-layer-title relative font-title text-title-lg text-dark-primary">{title}</h3>
      <p className="pillar-layer-desc relative font-body text-body-sm text-dark-on-surface-variant">{desc}</p>
    </article>
  );
}
