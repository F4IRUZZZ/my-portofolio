'use client';

import { useEffect, useRef, useState } from 'react';
import CloseButton from './CloseButton';
import GithubIcon from './GithubIcon';
import ModalShell from './ModalShell';
import { usePortfolio } from '@/context/PortfolioContext';
import { exhibits } from '@/data/exhibits';
import type { Exhibit } from '@/types/portfolio';

interface Props {
  open: boolean;
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
  exhibitOverride?: Exhibit | null;
}

const navButton =
  'btn-tactile inline-flex items-center justify-center w-9 h-9 rounded-sm bg-dark-surface border border-dark-outline-variant text-dark-primary hover:border-dark-accent hover:text-dark-accent';

export default function ProjectModal({ open, index, onIndexChange, onClose, exhibitOverride }: Props) {
  const { t, lang, showToast } = usePortfolio();
  const exhibit = exhibitOverride ?? exhibits[index];
  const isCatalogOnly = Boolean(exhibitOverride);
  // F0-3: counter dihitung dari data. Lima exhibit pertama adalah sequence
  // unggulan Work (/ 05); sisanya memakai total seluruh exhibit.
  const counterLabel = isCatalogOnly
    ? exhibit.counter
    : `${String(index + 1).padStart(2, '0')} / ${String(index < 5 ? 5 : exhibits.length).padStart(2, '0')}`;
  const videoRef = useRef<HTMLVideoElement>(null);
  const [versionChoice, setVersionChoice] = useState<{ title: string; id: string } | null>(null);
  const activeVersion =
    exhibit.videoVersions?.find((v) => versionChoice?.title === exhibit.title && v.id === versionChoice.id) ??
    exhibit.videoVersions?.[exhibit.videoVersions.length - 1];
  const activeVideoSrc = activeVersion?.src ?? exhibit.videoSrc;
  const activePoster = activeVersion?.poster ?? exhibit.cover;
  const switchVersion = (id: string) => {
    videoRef.current?.pause();
    setVersionChoice({ title: exhibit.title, id });
  };
  const step = (delta: number) => onIndexChange((index + delta + exhibits.length) % exhibits.length);

  useEffect(() => {
    if (!open || isCatalogOnly) return;
    const onKey = (event: KeyboardEvent) => {
      if ((event.target as HTMLElement).tagName === 'VIDEO') return;
      const delta = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
      if (delta) onIndexChange((index + delta + exhibits.length) % exhibits.length);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, index, onIndexChange, isCatalogOnly]);

  const caseStudy = [
    { label: t.case_problem, text: exhibit.caseStudy.problem[lang] },
    { label: t.case_solution, text: exhibit.caseStudy.solution[lang] },
    { label: t.case_impact, text: exhibit.caseStudy.impact[lang] },
  ];

  return (
    <ModalShell id="project-modal" open={open} labelledBy="modal-title" onClose={onClose} wide>
      <div className="flex items-center justify-between gap-4 border-b border-dark-outline-variant pb-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-mono-sm uppercase text-dark-accent">{exhibit.index}</span>
          <span className="px-2.5 py-1 rounded-full bg-dark-surface border border-dark-outline-variant font-mono text-mono-sm uppercase text-dark-primary">{exhibit.status}</span>
        </div>
        <CloseButton onClick={onClose} />
      </div>

      <div key={isCatalogOnly ? exhibit.title : index} className="view-enter flex flex-col gap-5">
        <div className={exhibit.videoSrc ? 'flex flex-col gap-4' : 'grid grid-cols-1 md:grid-cols-2 gap-5 items-start'}>
          {exhibit.videoVersions && exhibit.videoVersions.length > 1 && (
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label={lang === 'id' ? 'Pilih versi video' : 'Choose video version'}>
              <span className="font-mono text-[11px] uppercase text-dark-outline mr-1">Before / After</span>
              {exhibit.videoVersions.map((version) => (
                <button
                  key={version.id}
                  type="button"
                  aria-pressed={activeVersion?.id === version.id}
                  className={`btn-tactile px-3 py-1.5 rounded-sm font-mono text-mono-sm uppercase ${activeVersion?.id === version.id ? 'bg-dark-accent text-dark-on-accent' : 'bg-dark-surface border border-dark-outline-variant text-dark-on-surface-variant hover:border-dark-accent hover:text-dark-accent'}`}
                  onClick={() => switchVersion(version.id)}
                >
                  {version.label[lang]}
                </button>
              ))}
            </div>
          )}
          <div className="w-full aspect-video rounded-sm bg-black border border-dark-outline-variant overflow-hidden">
            {activeVideoSrc ? (
              <video key={activeVideoSrc} id="modal-video" ref={videoRef} src={activeVideoSrc} poster={activePoster} controls playsInline preload="none" className="w-full h-full object-contain" />
            ) : (
              <img src={exhibit.cover} alt={exhibit.title} style={{ objectPosition: exhibit.coverPosition ?? 'top' }} className="w-full h-full object-cover" />
            )}
          </div>
          <div className="flex flex-col gap-2.5">
            <span className="font-mono text-mono-sm uppercase text-dark-accent">{exhibit.category}</span>
            <h3 id="modal-title" className="font-display text-headline-md text-dark-primary text-balance">{exhibit.title}</h3>
            <p className="font-body text-body-sm text-dark-on-surface-variant text-pretty">{exhibit.summary[lang]}</p>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-4 border-t border-dark-outline-variant">
          <span className="font-mono text-mono-sm uppercase text-dark-outline">{t.case_study_label}</span>
          <div id="modal-case-study" className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {caseStudy.map((item) => (
              <div key={item.label} className="rounded-sm bg-dark-surface border border-dark-outline-variant p-3.5 flex flex-col gap-2">
                <span className="font-mono text-mono-sm uppercase text-dark-accent">{item.label}</span>
                <p className="font-body text-body-sm text-dark-on-surface-variant">{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2 pt-4 border-t border-dark-outline-variant">
          <span className="font-mono text-mono-sm uppercase text-dark-outline">{t.exhibit_highlights_label}</span>
          <ul className="flex flex-col gap-1.5 font-body text-body-sm text-dark-on-surface-variant">
            {exhibit.highlights[lang].map((item) => (
              <li key={item} className="flex gap-2"><span className="text-dark-accent">—</span><span>{item}</span></li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap gap-2">
          {exhibit.stack.map((tech) => (
            <span key={tech} className="px-3 py-1 rounded-sm bg-dark-surface border border-dark-outline-variant font-mono text-mono-sm uppercase text-dark-on-surface-variant">{tech}</span>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-dark-outline-variant flex flex-wrap items-center justify-between gap-4">
        {isCatalogOnly ? (
          <span className="font-mono text-mono-sm text-dark-outline tabular-nums px-1">{counterLabel}</span>
        ) : (
          <div className="flex items-center gap-2">
            <button type="button" id="modal-prev" aria-label="Previous project" className={navButton} onClick={() => step(-1)}>←</button>
            <span className="font-mono text-mono-sm text-dark-outline tabular-nums px-1">{counterLabel}</span>
            <button type="button" id="modal-next" aria-label="Next project" className={navButton} onClick={() => step(1)}>→</button>
          </div>
        )}
        <div className="flex flex-wrap items-center gap-2">
          {exhibit.repo && (
            <a href={exhibit.repo} target="_blank" rel="noopener noreferrer" className="btn-tactile inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-dark-surface border border-dark-outline-variant font-mono text-mono-sm uppercase text-dark-primary hover:border-dark-accent">
              <GithubIcon />GitHub
            </a>
          )}
          {exhibit.url ? (
            <a href={exhibit.url} target="_blank" rel="noopener noreferrer" className="btn-tactile px-5 py-2.5 rounded-sm bg-dark-accent text-dark-on-accent font-mono text-mono-sm uppercase hover:opacity-95">{t.exhibit_cta} ↗</a>
          ) : exhibit.comingSoon ? (
            <button type="button" className="btn-tactile px-5 py-2.5 rounded-sm bg-dark-accent text-dark-on-accent font-mono text-mono-sm uppercase opacity-70" onClick={() => showToast(lang === 'id' ? 'MASIH DALAM PENGERJAAN // SEGERA HADIR' : 'IN PROGRESS // COMING SOON')}>{t.exhibit_cta}</button>
          ) : null}
        </div>
      </div>
    </ModalShell>
  );
}
