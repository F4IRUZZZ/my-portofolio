"use client";

import { useEffect, useState } from "react";

export function PageLoader() {
  const [mounted, setMounted] = useState(false);
  const [skipped, setSkipped] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    // Loader hanya tampil pada kunjungan pertama sesi ini atau reload manual,
    // bukan pada navigasi menu biasa (tautan <a> memuat dokumen baru).
    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    const isReload = nav?.type === "reload";
    let seen = false;
    try {
      seen = sessionStorage.getItem("page-loader-seen") === "1";
    } catch {
      seen = false;
    }
    if (!isReload && seen) {
      setSkipped(true);
      document.documentElement.dataset.loaderVisible = "false";
      return;
    }
    try {
      sessionStorage.setItem("page-loader-seen", "1");
    } catch {
      // sessionStorage tidak tersedia: tetap tampilkan loader seperti sebelumnya.
    }

    setMounted(true);
    const startTime = performance.now();
    const duration = 1500;
    let frame = 0;

    const updateProgress = (now: number) => {
      const elapsed = now - startTime;
      const p = Math.min(elapsed / duration, 1);
      setProgress(Math.floor(p * 100));

      if (p < 1) {
        frame = requestAnimationFrame(updateProgress);
      } else {
        setIsComplete(true);
        setTimeout(() => document.documentElement.dataset.loaderVisible = "false", 50);
      }
    };

    frame = requestAnimationFrame(updateProgress);
    return () => cancelAnimationFrame(frame);
  }, []);

  if (!mounted || skipped) return null;

  return (
    <div
      className="page-loader"
      data-complete={isComplete}
      aria-hidden="true"
      role="presentation"
    >
      <div className="loader-content">
        <span className="loader-percent">{String(progress).padStart(3, "0")}%</span>
        <div className="loader-bar">
          <div className="loader-bar-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
}
