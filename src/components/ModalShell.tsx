'use client';

import { createContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { prefersReducedMotion } from '@/lib/dom';

/** Tombol di dalam popup memakai ini supaya animasi keluar ikut jalan. */
export const ModalClose = createContext<(() => void) | null>(null);

interface Props {
  open: boolean;
  labelledBy: string;
  onClose: () => void;
  wide?: boolean;
  id: string;
  children: ReactNode;
}

/** Kerangka popup bersama: tutup lewat ESC atau klik latar, kunci scroll, dan kembalikan fokus. */
export default function ModalShell({ open, labelledBy, onClose, wide, id, children }: Props) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [closing, setClosing] = useState(false);
  const timer = useRef(0);
  const close = () => {
    if (prefersReducedMotion()) return onClose();
    setClosing(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setClosing(false);
      onClose();
    }, 240);
  };
  const closeRef = useRef(close);
  useEffect(() => {
    closeRef.current = close;
  });
  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    document.documentElement.style.overflow = 'hidden';
    cardRef.current?.focus({ preventScroll: true });
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeRef.current();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = '';
      document.removeEventListener('keydown', onKey);
      previous?.focus({ preventScroll: true });
    };
  }, [open]);

  if (!open) return null;
  return (
    <div
      id={id}
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelledBy}
      className={`modal-backdrop fixed inset-0 z-50 flex justify-center overflow-y-auto p-4 md:p-6 bg-dark-surface/85 backdrop-blur-md ${closing ? 'is-closing' : ''}`}
      onClick={(event) => event.target === event.currentTarget && close()}
    >
      <div
        ref={cardRef}
        tabIndex={-1}
        className={`modal-card my-auto w-full ${wide ? 'max-w-3xl' : 'max-w-2xl'} h-fit rounded-sm bg-dark-surface-low border border-dark-outline-variant p-5 md:p-7 flex flex-col gap-5 shadow-2xl focus:outline-none`}
      >
        <ModalClose.Provider value={close}>{children}</ModalClose.Provider>
      </div>
    </div>
  );
}
