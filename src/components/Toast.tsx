'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { prefersReducedMotion } from '@/lib/dom';

export default function Toast({ message }: { message: string | null }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (message && !prefersReducedMotion()) {
      gsap.fromTo(ref.current, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out', clearProps: 'transform,opacity' });
    }
  }, [message]);

  return (
    <div ref={ref} id="toast-banner" role="status" aria-live="polite" hidden={!message} className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-2.5 rounded-sm bg-dark-surface-high border border-dark-accent text-dark-primary font-mono text-mono-sm uppercase shadow-lg">
      <span className="w-2 h-2 rounded-full bg-status-active" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}
