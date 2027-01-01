import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from 'react';
import { gsap } from 'gsap';
import { exhibits } from '@/data/exhibits';
import { prefersReducedMotion } from '@/lib/dom';

const GLYPHS = '01#*/_@%';

/** Kartu memudar, isi diganti, lalu meluncur ke posisi barunya (termasuk saat bertukar sisi). */
export function useExhibitTransition(
  index: number,
  visualRef: RefObject<HTMLDivElement | null>,
  specRef: RefObject<HTMLDivElement | null>,
) {
  const [shown, setShown] = useState(index);
  const [title, setTitle] = useState(exhibits[index].title);
  const before = useRef<{ visual: number; spec: number; direction: number } | null>(null);

  useEffect(() => {
    const cards = [visualRef.current, specRef.current];
    const [visual, spec] = cards;
    if (index === shown) {
      // Transisi dibatalkan di tengah jalan: pulihkan kartu.
      if (!before.current && visual && spec) gsap.to(cards, { opacity: 1, scale: 1, duration: 0.2, clearProps: 'transform,opacity' });
      return;
    }
    if (!visual || !spec || prefersReducedMotion()) {
      setShown(index);
      return;
    }
    gsap.killTweensOf(cards);
    // F0-2: kartu lama keluar penuh (bukan 0.35) sebelum isi diganti, sehingga
    // tidak pernah ada dua teks semi-transparan bertumpuk di posisi yang sama.
    const tween = gsap.to(cards, {
      opacity: 0, y: index > shown ? -10 : 10, scale: 0.985, duration: 0.16, ease: 'power2.in',
      onComplete: () => {
        before.current = {
          visual: visual.getBoundingClientRect().left,
          spec: spec.getBoundingClientRect().left,
          direction: index > shown ? 1 : -1,
        };
        setShown(index);
      },
    });
    return () => {
      tween.kill();
    };
  }, [index, shown, visualRef, specRef]);

  useLayoutEffect(() => {
    const from = before.current;
    const visual = visualRef.current;
    const spec = specRef.current;
    before.current = null;
    if (!from || !visual || !spec) return;

    const dxVisual = from.visual - visual.getBoundingClientRect().left;
    const dxSpec = from.spec - spec.getBoundingClientRect().left;
    const swapped = Math.abs(dxVisual) > 40;
    const slide = (element: HTMLElement, dx: number) =>
      gsap.fromTo(element,
        { x: swapped ? dx : from.direction * 20, y: 10, opacity: 0, scale: 0.99 },
        { x: 0, y: 0, opacity: 1, scale: 1, duration: swapped ? 0.4 : 0.28, ease: 'power3.out', clearProps: 'transform,opacity' });
    slide(visual, dxVisual);
    slide(spec, dxSpec);
    gsap.fromTo(spec.querySelectorAll('.exhibit-highlight-item, .exhibit-stack-chip'),
      { opacity: 0, y: 8 },
      { opacity: 1, y: 0, duration: 0.26, stagger: 0.035, ease: 'power2.out', clearProps: 'transform,opacity' });
  }, [shown, visualRef, specRef]);

  // Efek "decode" pada judul.
  const first = useRef(true);
  useEffect(() => {
    const final = exhibits[shown].title;
    if (first.current || prefersReducedMotion()) {
      first.current = false;
      setTitle(final);
      return;
    }
    let frame = 0;
    const timer = window.setInterval(() => {
      frame += 1;
      if (frame >= 6) {
        window.clearInterval(timer);
        setTitle(final);
        return;
      }
      const revealed = Math.floor((frame / 6) * final.length);
      setTitle(Array.from(final, (char, i) => (char === ' ' || i < revealed ? char : GLYPHS[Math.floor(Math.random() * GLYPHS.length)])).join(''));
    }, 28);
    return () => window.clearInterval(timer);
  }, [shown]);

  return { shown, title };
}
