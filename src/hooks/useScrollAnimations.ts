import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '@/lib/dom';

/** Animasi scroll tingkat halaman. F0-8: reveal hanya opacity + geser 16px, 300ms, sekali jalan, tanpa blur/scrub. */
export function useScrollAnimations() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (prefersReducedMotion()) return;

    const context = gsap.context(() => {
      gsap.to('#scroll-progress', {
        scaleX: 1, ease: 'none',
        scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 0.2 },
      });

      gsap.utils.toArray<HTMLElement>('.scroll-fade-item, .gsap-reveal, .connect-fade-item').forEach((el) => {
        gsap.fromTo(el,
          { opacity: 0, y: 16 },
          {
            opacity: 1, y: 0, duration: 0.3, ease: 'power2.out', clearProps: 'transform',
            scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play none none none' },
          });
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
    // Refresh setelah semua aset (gambar/font) selesai agar posisi trigger akurat
    // terhadap layout akhir — bukan layout sesaat saat mount.
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);
    return () => {
      window.removeEventListener('load', onLoad);
      context.revert();
    };
  }, []);
}
