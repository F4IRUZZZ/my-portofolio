'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { prefersReducedMotion } from '@/lib/dom';
import type { Dictionary, Lang } from '@/data/i18n';
import type { SfxType } from '@/lib/sfx';

interface Props {
  lang: Lang;
  t: Dictionary;
  playSfx: (type: SfxType) => void;
  onDone: () => void;
}

/** Loading bergaya terminal boot sebelum landing page, ditandai logo monogram SVG. */
export default function BootScreen({ lang, t, playSfx, onDone }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);
  const doneRef = useRef(onDone);
  useEffect(() => {
    doneRef.current = onDone;
  });

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (prefersReducedMotion()) {
      doneRef.current();
      return;
    }

    const bars = root.querySelectorAll('.pt-bar');
    const content = root.querySelector('.pt-content');
    const line = root.querySelector('.pt-line');
    const bootLines = root.querySelectorAll('.boot-line');
    const logoFrame = root.querySelector('.boot-logo-frame');
    const logoA = root.querySelector('.boot-logo-a');
    const logoCross = root.querySelector('.boot-logo-cross');
    const logoDot = root.querySelector('.boot-logo-dot');
    const progress = { v: 0 };

    const finish = () => doneRef.current();
    const timeline = gsap.timeline({ onComplete: finish });
    timeline
      .set(root, { display: 'block' })
      .fromTo(bars, { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, duration: 0.34, stagger: 0.045, ease: 'power4.inOut' })
      .fromTo(logoFrame, { strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: 0.55, ease: 'power2.inOut' }, 0.2)
      .fromTo(logoA, { strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: 0.5, ease: 'power2.inOut' }, 0.38)
      .fromTo(logoCross, { strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: 0.25, ease: 'power2.out' }, 0.72)
      .fromTo(logoDot, { opacity: 0, scale: 0, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.25, ease: 'back.out(2.5)' }, 0.88)
      .fromTo(content, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.25, ease: 'power3.out' }, 0.24)
      .to(bootLines, { opacity: 1, y: 0, duration: 0.18, stagger: 0.22, ease: 'power2.out' }, 0.45)
      .to(progress, {
        v: 100,
        duration: 1.35,
        ease: 'power2.inOut',
        onUpdate: () => {
          if (line) gsap.set(line, { scaleX: progress.v / 100 });
          if (percentRef.current) percentRef.current.textContent = `${String(Math.round(progress.v)).padStart(3, '0')}%`;
        },
      }, 0.3)
      .call(() => playSfx('whoosh'), undefined, 1.78)
      .addLabel('exit', 1.8)
      .to(content, { opacity: 0, y: -24, duration: 0.2, ease: 'power2.in' }, 'exit')
      .to(bars, { scaleY: 0, transformOrigin: '50% 0%', duration: 0.38, stagger: 0.045, ease: 'power4.inOut' }, 'exit+=0.06')
      .set(root, { display: 'none' });

    // Pengaman: bila rAF terhenti (tab di background), selesaikan paksa agar tidak macet.
    const killer = window.setTimeout(() => {
      if (timeline.progress() < 1) timeline.progress(1);
    }, 3500);

    const skip = () => {
      if (timeline.progress() < 0.85) timeline.seek('exit');
    };
    const onPointer = () => skip();
    const onKey = () => skip();
    window.addEventListener('pointerdown', onPointer);
    window.addEventListener('keydown', onKey);

    return () => {
      window.clearTimeout(killer);
      window.removeEventListener('pointerdown', onPointer);
      window.removeEventListener('keydown', onKey);
      timeline.kill();
    };
    // Boot hanya sekali saat mount; lang dipertahankan dari render pertama.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const bootLog = [t.boot_l1, t.boot_l2, t.boot_l3, t.boot_l4];

  return (
    <div
      ref={rootRef}
      className="page-transition boot-screen"
      style={{ display: 'block', zIndex: 60 }}
      role="status"
      aria-live="polite"
      aria-label={t.boot_aria}
      data-lang={lang}
    >
      <div className="absolute inset-0 grid grid-cols-5" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((bar) => (
          <span key={bar} className="pt-bar" />
        ))}
      </div>
      <div className="pt-content absolute inset-0 flex flex-col items-center justify-center gap-4 px-6">
        <svg viewBox="0 0 68 68" className="h-20 w-20 md:h-24 md:w-24 text-dark-accent" role="img" aria-label="Alfairuz" fill="none">
          <path className="boot-logo-frame" d="M3 3 H65 V65 H3 Z" pathLength={100} stroke="currentColor" strokeOpacity={0.45} strokeWidth={2} strokeDasharray={100} strokeDashoffset={100} />
          <path className="boot-logo-a" d="M20 48 L34 16 L48 48" pathLength={100} stroke="currentColor" strokeWidth={5} strokeLinecap="square" strokeLinejoin="miter" strokeDasharray={100} strokeDashoffset={100} />
          <path className="boot-logo-cross" d="M26 37 H42" pathLength={100} stroke="currentColor" strokeWidth={4} strokeLinecap="square" strokeDasharray={100} strokeDashoffset={100} />
          <circle className="boot-logo-dot opacity-0" cx={48} cy={48} r={3.5} fill="currentColor" style={{ transformBox: 'fill-box' }} />
        </svg>
        <div className="flex flex-col items-center gap-1.5 font-mono text-mono-sm text-dark-on-surface-variant" aria-hidden="true">
          {bootLog.map((logLine) => (
            <span key={logLine} className="boot-line opacity-0 translate-y-1">
              <span className="text-dark-accent">&gt;</span> {logLine}
            </span>
          ))}
        </div>
        <span className="pt-line" aria-hidden="true" />
        <span ref={percentRef} className="font-mono text-mono-sm text-dark-outline tabular-nums" aria-hidden="true">
          000%
        </span>
        <span className="font-mono text-[11px] uppercase text-dark-outline/70" aria-hidden="true">
          {t.boot_skip}
        </span>
      </div>
    </div>
  );
}
