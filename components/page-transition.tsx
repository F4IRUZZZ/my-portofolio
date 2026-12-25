"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

type Fase = "idle" | "cover" | "reveal";

/**
 * Transisi antar halaman: overlay tipis menyapu dari bawah saat pathname berubah,
 * lalu membuka ke atas setelah halaman baru terpasang.
 *

 * - Tidak pernah menyembunyikan children dengan opacity 0 (LCP aman).
 * - Navigasi tetap native (<a href>): Ctrl+klik, back/forward, dan SEO aman.
 * - prefers-reduced-motion: overlay tidak dirender sama sekali.

 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [fase, setFase] = useState<Fase>("idle");
  const [reduced, setReduced] = useState(false);
  const pertama = useRef(true);
  const safety = useRef<ReturnType<typeof setTimeout> | null>(null);
  const revealTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  /* Dipicu TransitionLink sebelum navigasi mulai */
  useEffect(() => {
    if (reduced) return;
    const onStart = () => {
      setFase("cover");
      if (safety.current) clearTimeout(safety.current);
      safety.current = setTimeout(() => setFase("idle"), 1500);
    };
    window.addEventListener("page-transition:start", onStart);
    return () => window.removeEventListener("page-transition:start", onStart);
  }, [reduced]);

  /* Saat pathname benar-benar berubah: jadwalkan reveal lalu idle */
  useEffect(() => {
    if (pertama.current) {
      pertama.current = false;
      return;
    }
    if (reduced) return;

    const clearAll = () => {
      if (safety.current) clearTimeout(safety.current);
      if (revealTimer.current) clearTimeout(revealTimer.current);
      if (idleTimer.current) clearTimeout(idleTimer.current);
    };
    clearAll();
    setFase("cover");
    revealTimer.current = setTimeout(() => setFase("reveal"), 260);
    idleTimer.current = setTimeout(() => setFase("idle"), 620);
    return clearAll;
  }, [pathname, reduced]);

  return (
    <>
      <div key={pathname} className="page-transition-content">
        {children}
      </div>
      {!reduced && fase !== "idle" && (
        <div className="page-wipe" data-phase={fase} aria-hidden="true" role="presentation">
          <span className="page-wipe-label">→</span>
        </div>
      )}
    </>
  );
}