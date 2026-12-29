import { createContext, useContext } from 'react';
import type { Dictionary, Lang } from '@/data/i18n';
import type { View } from '@/types/portfolio';
import type { SfxType } from '@/lib/sfx';

export interface PortfolioContextValue {
  lang: Lang;
  t: Dictionary;
  setLang: (lang: Lang) => void;
  view: View;
  navigate: (view: View, anchor?: string) => void;
  showToast: (message: string) => void;
  copyEmail: () => void;
  playSfx: (type: SfxType) => void;
  sfxEnabled: boolean;
  toggleSfx: () => void;
}

export const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function usePortfolio(): PortfolioContextValue {
  const value = useContext(PortfolioContext);
  if (!value) throw new Error('usePortfolio harus dipakai di dalam <Portfolio>');
  return value;
}
