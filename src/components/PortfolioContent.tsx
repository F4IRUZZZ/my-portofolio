'use client';

import { useEffect, useRef } from 'react';
import { portfolioMarkup } from './portfolioMarkup';
import { initPortfolioRuntime } from '@/lib/portfolio/runtime';

export default function PortfolioContent() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // DOM segar tiap inisialisasi agar listener tidak dobel (StrictMode).
    if (rootRef.current) rootRef.current.innerHTML = portfolioMarkup;
    return initPortfolioRuntime();
  }, []);

  return <div ref={rootRef} dangerouslySetInnerHTML={{ __html: portfolioMarkup }} />;
}
