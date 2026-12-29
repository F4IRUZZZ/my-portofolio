'use client';

import { usePortfolio } from '@/context/PortfolioContext';
import type { Milestone, MilestoneCategory } from '@/types/portfolio';

const DOT_COLOR: Record<MilestoneCategory, string> = {
  internship: 'bg-status-active',
  award: 'bg-dark-accent',
  education: 'bg-dark-outline',
};

interface Props {
  milestone: Milestone;
  order: number;
  onOpen: () => void;
}

export default function TimelineRow({ milestone, order, onOpen }: Props) {
  const { lang } = usePortfolio();
  const outcomes = milestone.outcomes[lang].length;

  return (
    <div className="ov-tl-row relative group">
      <span className="ov-tl-dot absolute -left-[16px] md:-left-[20px] -translate-x-1/2 top-7 w-3 h-3 rounded-full bg-dark-surface border-2 border-dark-accent transition-all duration-300 z-10" aria-hidden="true" />
      <span className="ov-tl-arm absolute -left-[16px] md:-left-[20px] top-[33px] w-4 md:w-5 h-[1.5px] bg-dark-outline-variant transition-colors duration-300" aria-hidden="true" />
      <button type="button" onClick={onOpen} className="ov-tl-card spotlight-card btn-tactile w-full text-left rounded-sm bg-dark-surface border border-dark-outline-variant p-5 pl-6 flex flex-col gap-3">
        <span className="ov-tl-accent-bar" aria-hidden="true" />
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-mono-sm uppercase text-dark-outline tabular-nums">NODE // 0{order + 1}</span>
            <span className="text-dark-outline-variant" aria-hidden="true">·</span>
            <span className="font-mono text-mono-sm uppercase text-dark-accent tabular-nums">{milestone.date[lang]}</span>
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-mono-sm uppercase px-2.5 py-0.5 rounded-sm bg-dark-surface-low border border-dark-outline-variant text-dark-on-surface-variant">
            <span className={`w-1.5 h-1.5 rounded-full ${DOT_COLOR[milestone.category]}`} aria-hidden="true" />
            <span>{milestone.typeLabel[lang]}</span>
          </span>
        </div>
        <div className="flex flex-col gap-1">
          <h4 className="font-title text-title-md text-dark-primary group-hover:text-dark-accent transition-colors">{milestone.title[lang]}</h4>
          <p className="font-body text-body-sm text-dark-on-surface-variant">{milestone.org}</p>
        </div>
        <p className="font-body text-body-sm text-dark-outline leading-relaxed">{milestone.summary[lang]}</p>
        <div className="pt-2 border-t border-dark-outline-variant/60 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {milestone.tags.slice(0, 4).map((tag) => (
              <span key={tag} className="ov-tl-tag px-2 py-0.5 rounded-sm bg-dark-surface-low border border-dark-outline-variant font-mono text-mono-sm uppercase text-dark-outline">{tag}</span>
            ))}
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-mono-sm uppercase text-dark-outline group-hover:text-dark-accent transition-colors tabular-nums">
            <span>{lang === 'id' ? `0${outcomes} CAPAIAN` : `0${outcomes} OUTCOMES`}</span>
            <span aria-hidden="true">·</span>
            <span>{lang === 'id' ? 'BUKA DETAIL' : 'INSPECT RECORD'}</span>
            <span className="inline-block transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span>
          </span>
        </div>
      </button>
    </div>
  );
}
