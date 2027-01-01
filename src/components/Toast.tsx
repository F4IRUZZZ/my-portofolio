'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { usePortfolio } from '@/context/PortfolioContext';
import { prefersReducedMotion } from '@/lib/dom';

/** F0-7: toast hilang otomatis (2,5 dtk), bisa ditutup, tidak menimpa konten utama di mobile. */
export default function Toast({ message, onDismiss }: { message: string | null; onDismiss: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const { lang } = usePortfolio();

  useEffect(() => {
    if (message && !prefersReducedMotion()) {
      gsap.fromTo(ref.current, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out', clearProps: 'transform,opacity' });
    }
  }, [message]);

  return (
    <div ref={ref} id="toast-banner" role="status" aria-live="polite" hidden={!message} className="fixed bottom-4 inset-x-4 sm:inset-x-auto sm:right-5 sm:bottom-5 sm:max-w-sm z-50 flex items-center gap-2.5 px-4 py-2.5 rounded-sm bg-dark-surface-high border border-dark-accent text-dark-primary font-mono text-mono-sm uppercase shadow-lg">
      <span className="w-2 h-2 shrink-0 rounded-full bg-status-active" aria-hidden="true" />
      <span className="min-w-0 flex-1">{message}</span>
      <button type="button" onClick={onDismiss} aria-label={lang === 'id' ? 'Tutup notifikasi' : 'Dismiss notification'} className="shrink-0 px-1.5 py-0.5 rounded-sm text-dark-outline hover:text-dark-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-accent">
        ×
      </button>
    </div>
  );
}
