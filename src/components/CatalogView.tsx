'use client';

import { useState } from 'react';
import GithubIcon from './GithubIcon';
import { usePortfolio } from '@/context/PortfolioContext';
import { catalogExtras, exhibits } from '@/data/exhibits';
import type { Exhibit } from '@/types/portfolio';

type Category = 'all' | Exhibit['type'];

interface Props {
  onOpenProject: (index: number) => void;
  onOpenExtra: (exhibit: Exhibit) => void;
}

export default function CatalogView({ onOpenProject, onOpenExtra }: Props) {
  const { t, lang, view, navigate } = usePortfolio();
  const [category, setCategory] = useState<Category>('all');

  const groups = [
    { key: 'web', label: t.wc_sec_web, action: t.wc_open_web },
    { key: 'game', label: t.wc_sec_game, action: t.wc_open_game },
    { key: 'video', label: t.wc_sec_video, action: t.wc_open_video },
  ] as const;
  const tabs: { key: Category; label: string }[] = [
    { key: 'all', label: t.wc_f_all },
    { key: 'web', label: t.wc_f_web },
    { key: 'game', label: t.wc_f_game },
    { key: 'video', label: t.wc_f_video },
  ];
  const primary = 'btn-tactile px-3 py-2 rounded-sm bg-dark-accent text-dark-on-accent font-mono text-mono-sm uppercase hover:opacity-90';

  const renderCard = (exhibit: Exhibit, open: () => void, delayIndex: number, groupAction: string) => (
    <article key={exhibit.title} style={{ animationDelay: `${(delayIndex % 3) * 110}ms` }} className="catalog-card spotlight-card group rounded-sm bg-dark-surface-low border border-dark-outline-variant overflow-hidden flex flex-col">
      <button type="button" onClick={open} className="aspect-video overflow-hidden border-b border-dark-outline-variant" aria-label={`${t.wc_detail_btn}: ${exhibit.title}`}>
        <img src={exhibit.cover} alt="" loading="lazy" style={{ objectPosition: exhibit.coverPosition ?? 'top' }} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
      </button>
      <div className="flex-1 p-5 flex flex-col gap-2.5">
        <div className="flex justify-between gap-2 font-mono text-mono-sm uppercase text-dark-outline">
          <span>{exhibit.category}</span><span className="text-dark-accent">{exhibit.status}</span>
        </div>
        <h3 className="font-title text-title-lg text-dark-primary">{exhibit.title}</h3>
        <p className="font-body text-body-sm text-dark-on-surface-variant">{exhibit.summary[lang]}</p>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {exhibit.stack.map((tech) => <span key={tech} className="px-2 py-0.5 rounded-sm bg-dark-surface border border-dark-outline-variant font-mono text-[11px] uppercase text-dark-on-surface-variant">{tech}</span>)}
        </div>
      </div>
      <div className="px-5 py-3.5 border-t border-dark-outline-variant flex flex-wrap items-center justify-between gap-2">
        <button type="button" onClick={open} className="wc-inspect-btn btn-tactile px-3 py-2 rounded-sm bg-dark-surface border border-dark-outline-variant font-mono text-mono-sm uppercase text-dark-primary hover:border-dark-accent">{t.wc_detail_btn} ⤢</button>
        <div className="flex items-center gap-2">
          {exhibit.repo && (
            <a href={exhibit.repo} target="_blank" rel="noopener noreferrer" aria-label={`GitHub: ${exhibit.title}`} className="btn-tactile inline-flex items-center justify-center w-9 h-9 rounded-sm bg-dark-surface border border-dark-outline-variant font-mono text-mono-sm uppercase text-dark-primary hover:border-dark-accent"><GithubIcon /></a>
          )}
          {exhibit.url ? (
            <a href={exhibit.url} target="_blank" rel="noopener noreferrer" className={primary}>{groupAction}</a>
          ) : exhibit.videoSrc ? (
            <button type="button" onClick={open} className={primary}>{groupAction}</button>
          ) : null}
        </div>
      </div>
    </article>
  );

  return (
    <main id="view-work" className="view-enter flex-1" hidden={view !== 'catalog'}>
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-10 md:py-14 flex flex-col gap-8">
        <div className="flex flex-col gap-3 border-b border-dark-outline-variant pb-6">
          <button type="button" className="self-start font-mono text-mono-sm uppercase text-dark-outline hover:text-dark-accent" onClick={() => navigate('overview')}>← {t.back_home}</button>
          <h1 className="font-display text-display-md-mobile md:text-display-md text-dark-primary">{t.work_cat_title}</h1>
          <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose">{t.work_cat_lead}</p>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter">
          {tabs.map((tab) => (
            <button key={tab.key} type="button" aria-pressed={category === tab.key} onClick={() => setCategory(tab.key)} className={`work-cat-tab btn-tactile px-4 py-2 rounded-sm border font-mono text-mono-sm uppercase ${category === tab.key ? 'bg-dark-accent border-dark-accent text-dark-on-accent' : 'bg-dark-surface-low border border-dark-outline-variant text-dark-on-surface-variant hover:border-dark-accent'}`}>{tab.label}</button>
          ))}
        </div>
        <div key={category} className="view-enter flex flex-col gap-10">
          {groups.filter((group) => category === 'all' || category === group.key).map((group) => (
            <section key={group.key} className="flex flex-col gap-5">
              <h2 className="font-mono text-mono-md uppercase text-dark-accent border-b border-dark-outline-variant pb-3">{group.label}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {exhibits.map((exhibit, i) => exhibit.type !== group.key ? null : renderCard(exhibit, () => onOpenProject(i), i, group.action))}
                {group.key === 'video' && catalogExtras.map((exhibit, j) => renderCard(exhibit, () => onOpenExtra(exhibit), exhibits.length + j, group.action))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
