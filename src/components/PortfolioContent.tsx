'use client';

import { useEffect } from 'react';
import { portfolioMarkup } from './portfolioMarkup';

declare global {
  interface Window {
    gsap?: any;
    ScrollTrigger?: any;
    __portfolioCleanup?: () => void;
  }
}

export default function PortfolioContent() {
  useEffect(() => {
    const existing = document.getElementById('portfolio-runtime-script');
    if (existing) {
      existing.remove();
    }

    const script = document.createElement('script');
    script.id = 'portfolio-runtime-script';
    script.src = '/portfolio.js';
    script.async = false;
    document.body.appendChild(script);

    return () => {
      if (typeof window.__portfolioCleanup === 'function') {
        window.__portfolioCleanup();
        window.__portfolioCleanup = undefined;
      }
      if (window.ScrollTrigger && typeof window.ScrollTrigger.getAll === 'function') {
        window.ScrollTrigger.getAll().forEach((t: any) => t.kill());
      }
      script.remove();
    };
  }, []);

  return <div dangerouslySetInnerHTML={{ __html: portfolioMarkup }} />;
}
