'use client';

import { useState } from 'react';
import { usePortfolio } from '@/context/PortfolioContext';
import { GITHUB_USER, useGithub, type Day, type GithubData } from '@/hooks/useGithub';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const card = 'rounded-sm bg-dark-surface-low border border-dark-outline-variant p-4 md:p-5 flex flex-col gap-4 min-w-0';
const weekday = (date: string) => new Date(`${date}T00:00:00`).getDay();

function stats(days: Day[]) {
  let total = 0, active = 0, best = 0, run = 0;
  for (const day of days) {
    total += day.count;
    run = day.count > 0 ? run + 1 : 0;
    if (day.count > 0) active++;
    best = Math.max(best, run);
  }
  let current = 0;
  let i = days.length - 1;
  if (days[i]?.count === 0) i--;
  while (i >= 0 && days[i].count > 0) { current++; i--; }
  return { total, active, best, current };
}

function Dashboard({ data }: { data: GithubData }) {
  const { t } = usePortfolio();
  const [level, setLevel] = useState(0);
  const [picked, setPicked] = useState<Day | null>(null);
  const [month, setMonth] = useState<string | null>(null);
  const summary = stats(data.days);

  const padded: (Day | null)[] = [...Array<null>(weekday(data.days[0].date)).fill(null), ...data.days];
  const months = new Map<string, number>();
  const week = [0, 0, 0, 0, 0, 0, 0];
  for (const day of data.days) {
    const key = day.date.slice(0, 7);
    months.set(key, (months.get(key) ?? 0) + day.count);
    week[(weekday(day.date) + 6) % 7] += day.count;
  }
  const monthList = [...months].slice(-12);
  const maxMonth = Math.max(1, ...monthList.map(([, count]) => count));
  const maxDay = Math.max(1, ...week);

  const languages = new Map<string, number>();
  for (const repo of data.repos) {
    if (repo.language) languages.set(repo.language, (languages.get(repo.language) ?? 0) + 1);
  }
  const languageTotal = [...languages.values()].reduce((a, b) => a + b, 0) || 1;

  const kpis = [
    { value: summary.total, label: t.gh_stat_total },
    { value: `${summary.current}d`, label: t.gh_stat_cur_streak },
    { value: `${summary.best}d`, label: t.gh_stat_streak },
    { value: `${summary.active}d`, label: t.gh_stat_active },
    { value: data.publicRepos, label: t.gh_stat_repos },
  ];
  const monthName = (key: string) => MONTHS[Number(key.slice(5, 7)) - 1];

  return (
    <div className="view-enter flex flex-col gap-6">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="rounded-sm bg-dark-surface-low border border-dark-outline-variant p-4">
            <div className="font-display text-headline-md text-dark-accent tabular-nums">{kpi.value}</div>
            <div className="font-mono text-mono-sm uppercase text-dark-outline">{kpi.label}</div>
          </div>
        ))}
      </div>

      <div className={card}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-mono-sm uppercase text-dark-outline">
            {picked ? `${picked.date} · ${picked.count} contributions` : t.gh_hover_hint}
          </span>
          <div className="flex gap-1" role="group" aria-label="Filter contribution intensity">
            {['All', 'L1+', 'L2+', 'L3+', 'Peak'].map((label, i) => (
              <button key={label} type="button" aria-pressed={level === i} onClick={() => setLevel(i)} className={`px-2.5 py-1.5 rounded-sm border font-mono text-[11px] uppercase ${level === i ? 'bg-dark-accent border-dark-accent text-dark-on-accent' : 'bg-dark-surface border-dark-outline-variant text-dark-outline'}`}>{label}</button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto pb-2">
          <div className="gh-grid">
            {padded.map((day, i) => day ? (
              <button key={day.date} type="button" className={`gh-cell ${level && day.level < level ? 'is-dimmed' : ''}`} data-level={day.level} aria-label={`${day.date}: ${day.count}`} onPointerEnter={() => setPicked(day)} onClick={() => setPicked(day)} />
            ) : <span key={`pad-${i}`} />)}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className={card}>
          <h2 className="font-title text-title-md text-dark-primary">{t.gh_monthly_title}</h2>
          <div className="flex items-end gap-1.5 h-40">
            {monthList.map(([key, count]) => (
              <button key={key} type="button" aria-label={`${monthName(key)}: ${count}`} onPointerEnter={() => setMonth(key)} onClick={() => setMonth(key)} className="flex-1 h-full flex flex-col justify-end items-center gap-1 min-w-0">
                <span className="w-full rounded-sm bg-dark-accent/80 hover:bg-dark-accent" style={{ height: `${Math.max(3, (count / maxMonth) * 80)}%` }} />
                <span className="font-mono text-[10px] uppercase text-dark-outline">{monthName(key)}</span>
              </button>
            ))}
          </div>
          <span className="font-mono text-mono-sm text-dark-outline">
            {month ? `${monthName(month)} ${month.slice(0, 4)} · ${months.get(month)}` : t.gh_month_hint}
          </span>
        </div>
        <div className={card}>
          <h2 className="font-title text-title-md text-dark-primary">{t.gh_weekday_title}</h2>
          {week.map((count, i) => (
            <div key={WEEKDAYS[i]} className="flex items-center gap-3 font-mono text-[11px] uppercase text-dark-outline">
              <span className="w-8">{WEEKDAYS[i]}</span>
              <span className="flex-1 h-2 rounded-full bg-dark-surface overflow-hidden"><span className="block h-full bg-dark-accent" style={{ width: `${(count / maxDay) * 100}%` }} /></span>
              <span className="w-8 text-right tabular-nums">{count}</span>
            </div>
          ))}
        </div>
        <div className={card}>
          <h2 className="font-title text-title-md text-dark-primary">{t.gh_lang_title}</h2>
          {[...languages].sort((a, b) => b[1] - a[1]).map(([name, count]) => (
            <div key={name} className="flex items-center gap-3 font-mono text-mono-sm text-dark-on-surface-variant">
              <span className="w-24 truncate">{name}</span>
              <span className="flex-1 h-2 rounded-full bg-dark-surface overflow-hidden"><span className="block h-full bg-status-active" style={{ width: `${(count / languageTotal) * 100}%` }} /></span>
              <span className="w-10 text-right tabular-nums">{Math.round((count / languageTotal) * 100)}%</span>
            </div>
          ))}
        </div>
        <div className={card}>
          <h2 className="font-title text-title-md text-dark-primary">{t.gh_repos_title}</h2>
          {data.repos.slice(0, 4).map((repo) => (
            <a key={repo.name} href={repo.html_url} target="_blank" rel="noopener noreferrer" className="rounded-sm bg-dark-surface border border-dark-outline-variant p-3 hover:border-dark-accent">
              <span className="flex justify-between gap-2 font-mono text-mono-md text-dark-primary"><span className="truncate">{repo.name}</span><span className="text-dark-outline">★ {repo.stargazers_count}</span></span>
              <span className="block font-body text-body-sm text-dark-on-surface-variant">{repo.description}</span>
              <span className="font-mono text-[11px] uppercase text-dark-accent">{repo.language}</span>
            </a>
          ))}
        </div>
      </div>
      <span className="font-mono text-mono-sm text-dark-outline">SYNC // {data.syncedAt}</span>
    </div>
  );
}

export default function GithubView() {
  const { t, view, navigate } = usePortfolio();
  const { data, status, reload } = useGithub(view === 'github');

  return (
    <main id="view-github" className="view-enter flex-1" hidden={view !== 'github'}>
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-10 md:py-14 flex flex-col gap-8">
        <div className="flex flex-col gap-3 border-b border-dark-outline-variant pb-6">
          <button type="button" className="self-start font-mono text-mono-sm uppercase text-dark-outline hover:text-dark-accent" onClick={() => navigate('overview')}>← {t.back_home}</button>
          <h1 className="font-display text-display-md-mobile md:text-display-md text-dark-primary">{t.gh_title}</h1>
          <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose">{t.gh_lead}</p>
          <div className="flex flex-wrap gap-2">
            <a href={`https://github.com/${GITHUB_USER}`} target="_blank" rel="noopener noreferrer" className="btn-tactile px-4 py-2 rounded-sm bg-dark-accent text-dark-on-accent font-mono text-mono-sm uppercase">github.com/{GITHUB_USER} ↗</a>
            <button type="button" onClick={reload} disabled={status === 'loading'} className="btn-tactile px-4 py-2 rounded-sm bg-dark-surface-low border border-dark-outline-variant font-mono text-mono-sm uppercase text-dark-primary disabled:opacity-50">↻ {t.gh_sync}</button>
          </div>
        </div>
        <p role="status" className="font-mono text-mono-md text-dark-outline" hidden={status === 'ready'}>
          {status === 'error' ? (<>{t.gh_error} <button type="button" onClick={reload} className="text-dark-accent underline">{t.gh_retry}</button></>) : t.gh_loading}
        </p>
        {data && <Dashboard data={data} />}
      </div>
    </main>
  );
}
