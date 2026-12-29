import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '@/lib/dom';

/** Animasi scroll tingkat halaman. Animasi section hanya "masuk" agar layar tidak pernah kosong. */
export function useScrollAnimations() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (prefersReducedMotion()) return;

    const context = gsap.context(() => {
      gsap.to('#scroll-progress', {
        scaleX: 1, ease: 'none',
        scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 0.2 },
      });

      gsap.utils.toArray<HTMLElement>('.scroll-fade-item').forEach((el) => {
        gsap.fromTo(el,
          { opacity: 0, y: 80, scale: 0.94, rotationX: 10, transformPerspective: 900, filter: 'blur(8px)' },
          { opacity: 1, y: 0, scale: 1, rotationX: 0, filter: 'blur(0px)', ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 96%', end: 'top 58%', scrub: 0.5 } });
      });
      gsap.utils.toArray<HTMLElement>('.connect-fade-item').forEach((el) => {
        gsap.fromTo(el,
          { opacity: 0, y: 30, scale: 0.975, filter: 'blur(4px)' },
          { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 62%', scrub: 0.4 } });
      });
      ([['#archive-award-left', -28], ['#archive-award-right', 28]] as const).forEach(([id, x]) => {
        gsap.fromTo(id,
          { opacity: 0.15, x, y: 20, scale: 0.97 },
          { opacity: 1, x: 0, y: 0, scale: 1, ease: 'power2.out', scrollTrigger: { trigger: id, start: 'top 94%', end: 'top 66%', scrub: 0.45 } });
      });

      // Mode tanpa sticky: rail section Proyek mengikuti posisi scroll.
      gsap.matchMedia().add('(max-width: 1023px), (max-height: 600px)', () => {
        ScrollTrigger.create({
          trigger: '#work', start: 'top 80%', end: 'bottom 25%', scrub: true,
          onUpdate: (self) => gsap.set('#work-scroll-rail', { scaleX: Math.max(0.2, self.progress) }),
        });
      });
    });

    void document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => context.revert();
  }, []);
}
