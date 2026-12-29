import { useCallback, useEffect, useState } from 'react';
import type { View } from '@/types/portfolio';

const HASH: Record<View, string> = { overview: '', timeline: '#/linimasa', catalog: '#/katalog', github: '#/github' };
const fromHash = (): View => (Object.keys(HASH) as View[]).find((view) => HASH[view] && HASH[view] === window.location.hash) ?? 'overview';

interface Navigation { view: View; anchor?: string; count: number }

/** Tiap tampilan punya alamat sendiri, jadi tombol Back berfungsi dan halaman bisa dibagikan. */
export function useHashRoute() {
  const [navigation, setNavigation] = useState<Navigation>({ view: 'overview', count: 0 });

  useEffect(() => {
    const sync = () => setNavigation((current) => (fromHash() === current.view ? current : { view: fromHash(), count: current.count + 1 }));
    sync();
    window.addEventListener('popstate', sync);
    window.addEventListener('hashchange', sync);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener('hashchange', sync);
    };
  }, []);

  const navigate = useCallback((view: View, anchor?: string) => {
    if (view !== fromHash()) window.history.pushState(null, '', HASH[view] || window.location.pathname);
    setNavigation((current) => ({ view, anchor, count: current.count + 1 }));
  }, []);

  return { navigation, navigate };
}
