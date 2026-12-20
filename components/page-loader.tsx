"use client";

import { useEffect, useState } from "react";

export function PageLoader() {
  const [mounted, setMounted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    setMounted(true);
    const startTime = performance.now();
    const duration = 1500;

    const updateProgress = (now: number) => {
      const elapsed = now - startTime;
      const p = Math.min(elapsed / duration, 1);
      setProgress(Math.floor(p * 100));

      if (p < 1) {
        requestAnimationFrame(updateProgress);
      } else {
        setIsComplete(true);
        setTimeout(() => document.documentElement.dataset.loaderVisible = "false", 50);
      }
    };

    requestAnimationFrame(updateProgress);
  }, []);

  if (!mounted) return null;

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
