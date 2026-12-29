import { useEffect } from 'react';
import { prefersReducedMotion } from '@/lib/dom';

const MAGNETIC = 'a.btn-tactile.bg-dark-accent, button.btn-tactile.bg-dark-accent';

/** Sorot kursor pada kartu dan efek magnet pada tombol utama. */
export function usePointerEffects() {
  useEffect(() => {
    const magnetic = !prefersReducedMotion() && window.matchMedia('(pointer: fine)').matches;

    const move = (event: PointerEvent) => {
      const target = event.target as Element;
      const card = target.closest<HTMLElement>('.spotlight-card');
      if (card) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
        card.style.setProperty('--my', `${event.clientY - rect.top}px`);
      }
      const button = magnetic ? target.closest<HTMLElement>(MAGNETIC) : null;
      if (button) {
        const rect = button.getBoundingClientRect();
        const dx = ((event.clientX - rect.left) / rect.width - 0.5) * 6;
        const dy = ((event.clientY - rect.top) / rect.height - 0.5) * 4;
        button.style.transform = `translate(${dx.toFixed(1)}px, ${(dy - 2).toFixed(1)}px)`;
      }
    };
    const out = (event: PointerEvent) => {
      const button = (event.target as Element).closest<HTMLElement>('.btn-tactile');
      if (button && !button.contains(event.relatedTarget as Node | null)) button.style.transform = '';
    };

    document.addEventListener('pointermove', move);
    document.addEventListener('pointerout', out);
    return () => {
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerout', out);
    };
  }, []);
}
