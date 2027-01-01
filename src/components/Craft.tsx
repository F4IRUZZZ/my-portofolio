'use client';

import { useState } from 'react';
import SkillCard from './SkillCard';
import { usePortfolio } from '@/context/PortfolioContext';
import { domains } from '@/data/domains';
import { cx } from '@/lib/dom';
import type { SkillItem } from '@/types/portfolio';

export default function Craft() {
  const { t, lang } = usePortfolio();
  const [{ index, loaded }, setSelection] = useState({ index: 0, loaded: false });
  const [pinned, setPinned] = useState<string | null>(null);
  const [hovered, setHovered] = useState<SkillItem | null>(null);
  const domain = domains[index];

  const fragment = `FRAGMENT 0${index + 1}`;
  const pinnedItem = domain.items.find((item) => item.name === pinned);
  const readout = hovered
    ? `INSPECT // ${hovered.name.toUpperCase()} · ${hovered.level}%`
    : pinnedItem
      ? `PINNED // ${pinnedItem.name.toUpperCase()} · ${pinnedItem.tag} · ${pinnedItem.level}%`
      : loaded
        ? `LOADED // ${fragment}`
        : `${fragment} // READY`;

  return (
    <section id="craft" className="border-b border-dark-outline-variant bg-dark-surface-low scroll-mt-16">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-14 md:py-20 flex flex-col gap-8">
        <div className="scroll-fade-item flex flex-wrap items-baseline justify-between gap-4 border-b border-dark-outline-variant pb-4">
          <span data-scramble className="font-mono text-mono-sm uppercase text-dark-accent">{t.sec_craft}</span>
          <span className="font-mono text-mono-sm uppercase text-dark-outline tabular-nums">18 SKILLS · 5 DOMAINS</span>
        </div>
        <div className="scroll-fade-item flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-2 max-w-2xl">
            <h2 className="font-display text-headline-lg text-dark-primary">{t.craft_heading}</h2>
            <p className="font-body text-body-md text-dark-on-surface-variant">{t.craft_desc}</p>
          </div>
          <div className="flex items-center gap-4 shrink-0 font-mono text-mono-sm uppercase text-dark-outline tabular-nums">
            <span>18 SKILLS</span>
            <span>·</span>
            <span>05 DOMAINS</span>
            <span>·</span>
            <span>02 INTERNSHIPS</span>
          </div>
        </div>
        <div className="scroll-fade-item flex flex-wrap gap-2" role="tablist" aria-label="Skill domains">
          {domains.map((item, i) => (
            <button
              key={item.eyebrow}
              type="button"
              role="tab"
              aria-selected={i === index}
              onClick={() => {
                  setSelection({ index: i, loaded: true });
                  setPinned(null);
                  setHovered(null);
                }}
              className={cx(
                'domain-tab btn-tactile px-4 py-2.5 rounded-sm font-mono text-mono-sm uppercase',
                i === index
                  ? 'bg-dark-accent text-dark-on-accent'
                  : 'bg-dark-surface border border-dark-outline-variant text-dark-on-surface-variant hover:border-dark-accent',
              )}
            >
              0{i + 1}. <span>{t[`dom_${i}` as keyof typeof t]}</span>
            </button>
          ))}
        </div>
        <div id="craft-specimen-panel" className="scroll-fade-item rounded-sm bg-dark-surface border border-dark-outline-variant p-6 flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-dark-outline-variant pb-4">
            <div className="flex flex-col gap-1">
              <span id="tray-eyebrow" className="font-mono text-mono-sm uppercase text-dark-accent">{domain.eyebrow}</span>
              <h3 id="tray-title" className="font-title text-title-lg text-dark-primary">{domain.title[lang]}</h3>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <span id="craft-live-readout" className="font-mono text-mono-sm uppercase text-dark-accent/80 tabular-nums">{readout}</span>
              <span id="tray-count" className="font-mono text-mono-sm uppercase text-dark-outline tabular-nums">{domain.count}</span>
            </div>
          </div>
          <p id="tray-desc" className="font-body text-body-md text-dark-on-surface-variant">{domain.desc[lang]}</p>
          <div id="tray-items" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
  {domain.items.map((item, i) => (
    <SkillCard
      key={`${index}-${item.name}`}
      item={item}
      order={i}
      animate={loaded}
      pinned={pinned === item.name}
      onPin={() => setPinned((current) => (current === item.name ? null : item.name))}
      onHover={(active) => setHovered(active ? item : null)}
    />
  ))}
</div>
        </div>
      </div>
    </section>
  );
}
