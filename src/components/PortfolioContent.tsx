'use client';

import { useEffect } from 'react';
import { portfolioMarkup } from './portfolioMarkup';
import { initPortfolioRuntime } from '@/lib/portfolio/runtime';

export default function PortfolioContent() {
  useEffect(() => {
    const cleanup = initPortfolioRuntime();
    return cleanup;
  }, []);

  return <div dangerouslySetInnerHTML={{ __html: portfolioMarkup }} />;
}
