import { useEffect } from 'react';
import { prefersReducedMotion } from '@/lib/dom';
import { scramble } from '@/lib/scramble';

/** Label section ber-atribut `data-scramble` teracak sekali saat masuk layar. */
export function useScrambleLabels() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const stops: (() => void)[] = [];
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        stops.push(scramble(entry.target, entry.target.textContent ?? '', 800));
      }
    });
    document.querySelectorAll('[data-scramble]').forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      stops.forEach((stop) => stop());
    };
  }, []);
}
