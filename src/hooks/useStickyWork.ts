import { useCallback, useEffect, useRef, type RefObject } from 'react';
import { clamp, prefersReducedMotion } from '@/lib/dom';

const HEADER_HEIGHT = 64;

const isStickyMode = () =>
  window.matchMedia('(min-width: 1024px)').matches && window.matchMedia('(min-height: 601px)').matches;

interface Options {
  sectionRef: RefObject<HTMLElement | null>;
  coverRef: RefObject<HTMLImageElement | null>;
  railRef: RefObject<HTMLDivElement | null>;
  total: number;
  current: number;
  paused: boolean;
  onChange: (index: number) => void;
}

/** Mengganti proyek mengikuti scroll saat section Proyek menempel (CSS sticky). */
export function useStickyWork({ sectionRef, coverRef, railRef, total, current, paused, onChange }: Options) {
  const latest = useRef({ current, paused, onChange });
  useEffect(() => {
    latest.current = { current, paused, onChange };
  });

  useEffect(() => {
    let scrollFrame = 0;
    let parallaxFrame = 0;
    let target = 0;
    let shown = 0;

    const parallax = () => {
      parallaxFrame = 0;
      shown += (target - shown) * 0.16;
      if (Math.abs(target - shown) < 0.001) shown = target;
      const cover = coverRef.current;
      if (cover) cover.style.transform = `scale(1.02) translateX(${((shown - 0.5) * -6).toFixed(2)}px)`;
      const rect = sectionRef.current?.getBoundingClientRect();
      if (rect && isStickyMode() && rect.top <= HEADER_HEIGHT && rect.bottom >= window.innerHeight - HEADER_HEIGHT) {
        parallaxFrame = requestAnimationFrame(parallax);
      }
    };

    const update = () => {
      scrollFrame = 0;
      const section = sectionRef.current;
      if (!section || !isStickyMode() || prefersReducedMotion() || latest.current.paused) return;
      const rect = section.getBoundingClientRect();
      const scrollable = section.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;
      if (rect.top > HEADER_HEIGHT || rect.bottom < window.innerHeight - HEADER_HEIGHT) {
        if (coverRef.current) coverRef.current.style.transform = '';
        return;
      }
      const progress = clamp((HEADER_HEIGHT - rect.top) / scrollable, 0, 1);
      if (railRef.current) railRef.current.style.transform = `scaleX(${Math.max(1 / total, progress).toFixed(3)})`;
      const segment = progress * total;
      const index = Math.min(total - 1, Math.floor(segment));
      target = segment - index;
      parallaxFrame ||= requestAnimationFrame(parallax);
      if (index !== latest.current.current) latest.current.onChange(index);
    };

    const schedule = () => {
      scrollFrame ||= requestAnimationFrame(update);
    };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(scrollFrame);
      cancelAnimationFrame(parallaxFrame);
    };
  }, [sectionRef, coverRef, railRef, total]);

  /** Dipakai pil urutan, tombol prev/next, dan keyboard. */
  return useCallback(
    (index: number) => {
      const next = (index + total) % total;
      const section = sectionRef.current;
      if (section && isStickyMode() && !prefersReducedMotion()) {
        const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
        window.scrollTo({ top: section.offsetTop + (next / total) * scrollable + 2, behavior: 'smooth' });
      } else {
        latest.current.onChange(next);
      }
    },
    [sectionRef, total],
  );
}
