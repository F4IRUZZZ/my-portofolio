import { useEffect, type RefObject } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { clamp, prefersReducedMotion } from '@/lib/dom';
import type { MilestoneFilter } from '@/types/portfolio';

interface Refs {
  listRef: RefObject<HTMLDivElement | null>;
  trackRef: RefObject<HTMLDivElement | null>;
  railRef: RefObject<HTMLDivElement | null>;
  beaconRef: RefObject<HTMLSpanElement | null>;
  percentRef: RefObject<HTMLSpanElement | null>;
  barRef: RefObject<HTMLDivElement | null>;
}

/** Garis progres linimasa dan animasi masuk tiap baris. */
export function useTimelineProgress({ listRef, trackRef, railRef, beaconRef, percentRef, barRef }: Refs, filter: MilestoneFilter) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (prefersReducedMotion()) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const list = listRef.current;
      const track = trackRef.current;
      if (!list || !track) return;

      const rect = list.getBoundingClientRect();
      const viewport = window.innerHeight || 800;
      const startY = viewport * 0.72;
      const total = Math.max(1, rect.height + (startY - viewport * 0.38));
      const p = clamp((startY - rect.top) / total, 0, 1);

      if (railRef.current) railRef.current.style.transform = `scaleY(${p.toFixed(4)})`;
      if (barRef.current) barRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
      if (beaconRef.current) {
        beaconRef.current.style.top = `${(p * 100).toFixed(2)}%`;
        beaconRef.current.style.opacity = p > 0.008 && p < 0.995 ? '1' : '0';
      }
      if (percentRef.current) percentRef.current.textContent = `${String(Math.round(p * 100)).padStart(2, '0')}%`;

      const trackRect = track.getBoundingClientRect();
      const fillBottom = trackRect.top + trackRect.height * p;
      list.querySelectorAll<HTMLElement>('.ov-tl-row').forEach((row) => {
        const dot = row.querySelector<HTMLElement>('.ov-tl-dot');
        const arm = row.querySelector<HTMLElement>('.ov-tl-arm');
        if (!dot) return;
        const dotRect = dot.getBoundingClientRect();
        const passed = p > 0.008 && dotRect.top + dotRect.height / 2 <= fillBottom + 2;
        dot.classList.toggle('is-passed', passed);
        dot.style.backgroundColor = dot.style.borderColor = passed ? '#E0B15C' : '';
        dot.style.boxShadow = passed ? '0 0 12px rgba(224, 177, 92, 0.7)' : '';
        if (arm) {
          arm.classList.toggle('is-passed', passed);
          arm.style.backgroundColor = passed ? '#E0B15C' : '';
          arm.style.boxShadow = passed ? '0 0 8px rgba(224, 177, 92, 0.45)' : '';
        }
      });
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };

    const context = gsap.context(() => {
      listRef.current?.querySelectorAll<HTMLElement>('.ov-tl-row').forEach((row) => {
        gsap.fromTo(row.querySelector('.ov-tl-arm'),
          { scaleX: 0, transformOrigin: 'left center' },
          { scaleX: 1, ease: 'power2.out', scrollTrigger: { trigger: row, start: 'top 92%', end: 'top 70%', scrub: 0.35 } });
        gsap.fromTo(row.querySelector('.ov-tl-card'),
          { opacity: 0, x: 34, y: 22, scale: 0.975, filter: 'blur(3px)' },
          { opacity: 1, x: 0, y: 0, scale: 1, filter: 'blur(0px)', ease: 'power2.out', scrollTrigger: { trigger: row, start: 'top 94%', end: 'top 66%', scrub: 0.42 } });
        ScrollTrigger.create({
          trigger: row, start: 'top 64%', end: 'bottom 34%',
          onToggle: (self) => {
            row.classList.toggle('is-in-view', self.isActive);
            row.querySelector('.ov-tl-dot')?.classList.toggle('scale-125', self.isActive);
          },
        });
      });
    });
    ScrollTrigger.refresh();
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      context.revert();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [filter, listRef, trackRef, railRef, beaconRef, percentRef, barRef]);
}
