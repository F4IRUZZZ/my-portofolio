import { useCallback, useEffect, useRef, useState } from 'react';

export const GITHUB_USER = 'F4IRUZZZ';

export interface Day { date: string; count: number; level: number }
export interface Repo { name: string; description: string | null; language: string | null; stargazers_count: number; html_url: string }
export interface GithubData { days: Day[]; repos: Repo[]; publicRepos: number; syncedAt: string }

async function getJson<T>(url: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`${response.status}`);
  return response.json() as Promise<T>;
}

/** Hanya menampilkan data asli. Kalau API gagal, statusnya `error` tanpa angka pengganti. */
export function useGithub(active: boolean) {
  const [data, setData] = useState<GithubData | null>(null);
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle');
  const started = useRef(false);

  const load = useCallback(async () => {
    setStatus('loading');
    const signal = AbortSignal.timeout(8000);
    try {
      const [calendar, user, repos] = await Promise.all([
        getJson<{ contributions: Day[] }>(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USER}?y=last`, signal),
        getJson<{ public_repos: number }>(`https://api.github.com/users/${GITHUB_USER}`, signal),
        getJson<Repo[]>(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=8`, signal),
      ]);
      if (!calendar.contributions?.length) throw new Error('empty');
      setData({
        days: calendar.contributions.slice(-365),
        repos,
        publicRepos: user.public_repos,
        syncedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      });
      setStatus('ready');
    } catch {
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    if (!active || started.current) return;
    started.current = true;
    const timer = window.setTimeout(load, 0);
    return () => window.clearTimeout(timer);
  }, [active, load]);

  return { data, status, reload: load };
}
