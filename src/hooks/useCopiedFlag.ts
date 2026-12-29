import { useEffect, useRef, useState } from 'react';
import { usePortfolio } from '@/context/PortfolioContext';

/** Salin email dan tampilkan status "tersalin" sebentar. */
export function useCopiedFlag() {
  const { copyEmail } = usePortfolio();
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = () => {
    copyEmail();
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1800);
  };
  return [copied, copy] as const;
}
