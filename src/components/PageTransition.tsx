'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { scramble } from '@/lib/scramble';
import type { Lang } from '@/data/i18n';
import type { View } from '@/types/portfolio';

export interface Route { view: View; anchor?: string }

const NAMES: Record<string, [string, string]> = {
  '#person': ['PROFIL', 'PERSON'], '#craft': ['KEAHLIAN', 'CRAFT'], '#work': ['PROJEK', 'PROJECT'],
  '#connect': ['KONTAK', 'CONNECT'], overview: ['BERANDA', 'OVERVIEW'], timeline: ['LINIMASA', 'TIMELINE'],
  catalog: ['KATALOG', 'CATALOG'], github: ['GITHUB', 'GITHUB'],
};

interface Props {
  route: Route | null;
  lang: Lang;
  onCovered: (route: Route) => void;
  onDone: () => void;
}

export default function PageTransition({ route, lang, onCovered, onDone }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const callbacks = useRef({ onCovered, onDone, lang });
  const [shownName, setShownName] = useState('');
  useEffect(() => {
    callbacks.current = { onCovered, onDone, lang };
  });

  useEffect(() => {
    const root = rootRef.current;
    if (!route || !root) return;
    const name = NAMES[route.anchor ?? route.view][callbacks.current.lang === 'id' ? 0 : 1];
    let stop = () => {};
    const bars = root.querySelectorAll('.pt-bar');
    const content = root.querySelector('.pt-content');
    const line = root.querySelector('.pt-line');
    const timeline = gsap.timeline({ onComplete: () => callbacks.current.onDone() });
    timeline
      .set(root, { display: 'block' })
      .fromTo(bars, { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, duration: 0.34, stagger: 0.045, ease: 'power4.inOut' })
      .call(() => {
        setShownName(name);
        if (labelRef.current) stop = scramble(labelRef.current, name, 420);
      }, undefined, 0.22)
      .fromTo(content, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.25, ease: 'power3.out' }, 0.24)
      .fromTo(line, { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: 'power2.inOut' }, 0.24)
      .call(() => callbacks.current.onCovered(route), undefined, 0.6)
      .to(content, { opacity: 0, y: -24, duration: 0.2, ease: 'power2.in' }, 0.86)
      .to(bars, { scaleY: 0, transformOrigin: '50% 0%', duration: 0.38, stagger: 0.045, ease: 'power4.inOut' }, 0.92)
      .set(root, { display: 'none' });
    return () => {
      stop();
      timeline.kill();
      gsap.set(root, { display: 'none' });
    };
  }, [route]);

  return (
    <div ref={rootRef} className="page-transition" aria-hidden="true" data-name={shownName}>
      <div className="absolute inset-0 grid grid-cols-5">
        {[0, 1, 2, 3, 4].map((bar) => <span key={bar} className="pt-bar" />)}
      </div>
      <div className="pt-content absolute inset-0 flex flex-col items-center justify-center gap-4">
        <span className="font-mono text-mono-sm uppercase text-dark-outline">ALFAIRUZ.DEV //</span>
        <span ref={labelRef} className="font-display text-display-md-mobile md:text-display-md text-dark-accent" />
        <span className="pt-line" />
      </div>
    </div>
  );
}
