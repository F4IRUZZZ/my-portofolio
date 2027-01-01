'use client';

import { usePortfolio } from '@/context/PortfolioContext';
import { milestones } from '@/data/milestones';
import { preloadCertificateImage } from '@/data/certs';
import { cx } from '@/lib/dom';
import type { MilestoneFilter } from '@/types/portfolio';

interface Props {
  filter: MilestoneFilter;
  selectedId: string;
  onFilterChange: (filter: MilestoneFilter) => void;
  onSelect: (id: string) => void;
  onOpenCert: (id: string) => void;
  onOpenProject: (index: number) => void;
}

export default function TimelineView({ filter, selectedId, onFilterChange, onSelect, onOpenCert, onOpenProject }: Props) {
  const { t, lang, view, navigate } = usePortfolio();
  const list = filter === 'all' ? milestones : milestones.filter((m) => m.category === filter);
  const position = Math.max(0, list.findIndex((m) => m.id === selectedId));
  const record = list[position] ?? milestones[0];

  const step = (delta: number) => onSelect(list[(position + delta + list.length) % list.length].id);

  const chipClass = (value: MilestoneFilter) =>
    cx(
      'filter-chip btn-tactile inline-flex items-center px-4 py-2 rounded-sm border font-mono text-mono-sm uppercase',
      filter === value
        ? 'bg-dark-accent border-dark-accent text-dark-on-accent'
        : 'bg-dark-surface-low border-dark-outline-variant text-dark-on-surface-variant hover:border-dark-accent hover:text-dark-primary',
    );

  return (
    <main id="view-timeline" className="flex-1" hidden={view !== 'timeline'}>
      <section className="border-b border-dark-outline-variant">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-14 md:py-20 flex flex-col gap-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button type="button" id="back-to-overview" className="inline-flex items-center gap-1.5 font-mono text-mono-sm uppercase text-dark-outline hover:text-dark-accent transition-colors" onClick={() => navigate('overview')}>
                <span>←</span>
                <span>{t.back_home}</span>
              </button>
              <span className="font-mono text-mono-sm text-dark-outline">/</span>
              <span data-scramble className="font-mono text-mono-sm uppercase text-dark-accent">04 // EXPERIENCE & TIMELINE</span>
            </div>
            <span className="font-mono text-mono-sm uppercase text-dark-outline tabular-nums">SURABAYA · 2024 – 2026</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <h1 className="font-display text-display-md-mobile md:text-display-md text-dark-primary text-balance">{t.tl_title}</h1>
              <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">{t.tl_lead}</p>
            </div>
            <div className="lg:col-span-5 grid grid-cols-3 gap-4">
              <div className="rounded-sm bg-dark-surface-low border border-dark-outline-variant p-4">
                <div className="font-display text-headline-md text-dark-primary tabular-nums">02</div>
                <div className="font-mono text-mono-sm uppercase text-dark-outline">{t.stat_interns}</div>
              </div>
              <div className="rounded-sm bg-dark-surface-low border border-dark-outline-variant p-4">
                <div className="font-display text-headline-md text-dark-primary tabular-nums">02</div>
                <div className="font-mono text-mono-sm uppercase text-dark-outline">{t.stat_awards}</div>
              </div>
              <div className="rounded-sm bg-dark-surface-low border border-dark-outline-variant p-4">
                <div className="font-display text-headline-md text-dark-primary tabular-nums">06</div>
                <div className="font-mono text-mono-sm uppercase text-dark-outline">{t.stat_records}</div>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-dark-outline-variant">
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter timeline entries">
              <button type="button" role="tab" aria-selected={filter === 'all'} className={chipClass('all')} onClick={() => onFilterChange('all')}>
                <span>{t.f_all}</span>
              </button>
              <button type="button" role="tab" aria-selected={filter === 'internship'} className={chipClass('internship')} onClick={() => onFilterChange('internship')}>
                <span>{t.f_intern}</span>
              </button>
              <button type="button" role="tab" aria-selected={filter === 'award'} className={chipClass('award')} onClick={() => onFilterChange('award')}>
                <span>{t.f_award}</span>
              </button>
              <button type="button" role="tab" aria-selected={filter === 'education'} className={chipClass('education')} onClick={() => onFilterChange('education')}>
                <span>{t.f_edu}</span>
              </button>
            </div>
            <span id="visible-count" className="font-mono text-mono-sm uppercase text-dark-outline tabular-nums">{lang === 'id' ? `MENAMPILKAN 0${list.length} CATATAN` : `SHOWING 0${list.length} RECORDS`}</span>
          </div>
        </div>
      </section>
      <section className="border-b border-dark-outline-variant bg-dark-surface-low">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-14 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 flex flex-col gap-3" id="timeline-list" role="listbox" aria-label="Chronological milestones">
  {list.map((item) => (
    <button
      key={item.id}
      type="button"
      role="option"
      aria-selected={item.id === record.id}
      onClick={() => onSelect(item.id)}
      className={cx(
        'timeline-item btn-tactile w-full text-left rounded-sm p-5 border flex flex-col gap-2',
        item.id === record.id ? 'bg-dark-surface border-dark-accent' : 'bg-dark-surface/60 border-dark-outline-variant hover:border-dark-outline',
      )}
    >
      <div className="flex items-center justify-between gap-4">
        <span className="font-mono text-mono-sm uppercase text-dark-outline tabular-nums">{item.shortDate}</span>
        <span className={cx('font-mono text-mono-sm uppercase', item.id === record.id ? 'text-dark-accent' : 'text-dark-outline')}>{item.typeLabel[lang]}</span>
      </div>
      <h3 className="font-title text-title-md text-dark-primary">{item.title[lang]}</h3>
      <p className="font-body text-body-sm text-dark-on-surface-variant">{item.org}</p>
    </button>
  ))}
</div>
            <div className="lg:col-span-6 lg:sticky lg:top-24">
              <article className="rounded-sm bg-dark-surface border border-dark-outline-variant p-6 md:p-8 flex flex-col gap-6">
                <header className="flex items-center justify-between gap-4 border-b border-dark-outline-variant pb-4">
                  <span id="insp-ref" className="font-mono text-mono-sm uppercase text-dark-accent">RECORD // 0{position + 1}</span>
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-dark-surface-low border border-dark-outline-variant font-mono text-mono-sm uppercase text-dark-primary">
                    <span className="w-1.5 h-1.5 rounded-full bg-status-active" aria-hidden="true" />
                    <span id="insp-type">{record.typeLabel[lang]}</span>
                  </span>
                </header>
                <div className="flex flex-col gap-2">
                  <span id="insp-date" className="font-mono text-mono-sm uppercase text-dark-outline tabular-nums">{record.date[lang]}</span>
                  <h2 id="insp-title" className="font-display text-headline-lg text-dark-primary text-balance">{record.title[lang]}</h2>
                  <p id="insp-org" className="font-title text-title-md text-dark-on-surface-variant">{record.org}</p>
                </div>
                <p id="insp-summary" className="font-body text-body-md text-dark-on-surface-variant text-pretty">{record.summary[lang]}</p>
                <div className="flex flex-col gap-2 pt-2 border-t border-dark-outline-variant">
                  <span className="font-mono text-mono-sm uppercase text-dark-outline">{t.insp_deliverables}</span>
                  <ul id="insp-outcomes" className="flex flex-col gap-2 font-body text-body-sm text-dark-on-surface-variant">
  {record.outcomes[lang].map((outcome) => (
    <li key={outcome} className="flex items-start gap-2">
      <span className="font-mono text-mono-sm text-dark-accent mt-0.5">—</span>
      <span>{outcome}</span>
    </li>
  ))}
</ul>
                </div>
                <div id="insp-tags" className="flex flex-wrap items-center gap-2">
  {record.tags.map((tag) => (
    <span key={tag} className="px-3 py-1 rounded-sm bg-dark-surface-low border border-dark-outline-variant font-mono text-mono-sm uppercase text-dark-on-surface-variant">
      {tag}
    </span>
  ))}
</div>
                <footer className="pt-4 border-t border-dark-outline-variant flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <button type="button" id="insp-prev" aria-label="Previous milestone" className="inline-flex items-center justify-center w-9 h-9 rounded-sm bg-dark-surface-low border border-dark-outline-variant text-dark-primary hover:border-dark-accent transition-colors" onClick={() => step(-1)}>
                      ↑
                    </button>
                    <button type="button" id="insp-next" aria-label="Next milestone" className="inline-flex items-center justify-center w-9 h-9 rounded-sm bg-dark-surface-low border border-dark-outline-variant text-dark-primary hover:border-dark-accent transition-colors" onClick={() => step(1)}>
                      ↓
                    </button>
                    <span id="insp-counter" className="font-mono text-mono-sm text-dark-outline tabular-nums pl-2">0{position + 1} / 0{list.length}</span>
                  </div>
                  {(record.certId || record.exhibitIndex !== undefined) && (
                    <button type="button" id="insp-link" onMouseEnter={() => record.certId && preloadCertificateImage(record.certId)} onFocus={() => record.certId && preloadCertificateImage(record.certId)} onClick={() => (record.certId ? onOpenCert(record.certId) : onOpenProject(record.exhibitIndex!))} className="btn-tactile inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-dark-accent text-dark-on-accent font-mono text-mono-sm uppercase hover:opacity-90">
                      {record.certId ? t.view_cert : t.view_record} ⤢
                    </button>
                  )}
                </footer>
              </article>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
