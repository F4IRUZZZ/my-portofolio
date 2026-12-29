'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { prefersReducedMotion } from '@/lib/dom';
import type { SfxType } from '@/lib/sfx';

type Effect =
  | { id: number; kind: 'ripple'; x: number; y: number }
  | { id: number; kind: 'crack'; x: number; y: number; rotation: number; shards: { tx: number; ty: number; rot: number }[] };

type NewEffect = Effect extends infer E ? (E extends Effect ? Omit<E, 'id'> : never) : never;

const SPARKS = Array.from({ length: 8 }, (_, i) => i * 45);

const INSPECT_IDS = ['open-project-modal', 'exhibit-cover-trigger', 'open-timeline-cta'];

function makeCrack(x: number, y: number): NewEffect {
  const shards = Array.from({ length: 7 }, (_, i) => {
    const angle = (Math.PI * 2 * i) / 7 + (Math.random() - 0.5) * 0.45;
    const distance = 30 + Math.random() * 40;
    return { tx: Math.cos(angle) * distance, ty: Math.sin(angle) * distance, rot: Math.round(Math.random() * 260 - 130) };
  });
  return { kind: 'crack', x, y, rotation: Math.floor(Math.random() * 360), shards };
}

/** Ripple halus untuk tiap klik; retakan kaca hanya untuk dua aksi utama. */
export default function FxOverlay({ playSfx }: { playSfx: (type: SfxType) => void }) {
  const [effects, setEffects] = useState<Effect[]>([]);
  const nextId = useRef(0);

  useEffect(() => {
    const timers = new Set<number>();
    const later = (fn: () => void, ms: number) => timers.add(window.setTimeout(fn, ms));

    const add = (effect: NewEffect, duration: number) => {
      const id = ++nextId.current;
      setEffects((list) => [...list, { ...effect, id } as Effect]);
      later(() => setEffects((list) => list.filter((item) => item.id !== id)), duration);
    };

    const handleClick = (event: MouseEvent) => {
      // Popup tumbuh dari arah titik klik.
      const root = document.documentElement.style;
      if (event.clientX || event.clientY) {
        root.setProperty('--click-dx', `${Math.round((event.clientX - window.innerWidth / 2) * 0.45)}px`);
        root.setProperty('--click-dy', `${Math.round((event.clientY - window.innerHeight / 2) * 0.45)}px`);
      }

      const target = (event.target as Element).closest<HTMLElement>('button, a, .skill-stage');
      if (!target || target.id === 'sfx-toggle') return;

      const rect = target.getBoundingClientRect();
      const x = event.clientX || rect.left + rect.width / 2;
      const y = event.clientY || rect.top + rect.height / 2;
      const { id } = target;
      const href = target.getAttribute('href') ?? '';
      const highlight = id === 'form-submit-btn' || href === '#work';

      let sound: SfxType = 'tick';
      if (highlight) sound = id === 'form-submit-btn' ? 'transmit' : 'shatter';
      else if (target.classList.contains('skill-stage') || INSPECT_IDS.includes(id)) sound = 'inspect';
      else if (id.startsWith('copy-')) sound = 'copy';
      else if (id === 'lang-id' || id === 'lang-en') sound = 'switch';
      playSfx(sound);

      if (prefersReducedMotion()) return;
      if (highlight) add(makeCrack(x, y), 700);
      else add({ kind: 'ripple', x, y }, 700);
    };

    document.addEventListener('click', handleClick, true);
    return () => {
      document.removeEventListener('click', handleClick, true);
      timers.forEach((timer) => window.clearTimeout(timer));
      setEffects([]);
    };
  }, [playSfx]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[60] overflow-hidden" aria-hidden="true">
      {effects.map((effect) =>
        effect.kind === 'ripple' ? (
          <div key={effect.id} className="fx-burst" style={{ left: effect.x, top: effect.y }}>
            <i className="fx-burst-ring" />
            <i className="fx-burst-ring is-late" />
            <i className="fx-burst-core" />
            {SPARKS.map((angle) => (
              <i key={angle} className="fx-spark" style={{ '--angle': `${angle}deg` } as CSSProperties} />
            ))}
          </div>
        ) : (
          <div key={effect.id}>
            <div className="fx-glass-crack" style={{ left: effect.x, top: effect.y }}>
              <svg viewBox="0 0 120 120" fill="none" className="w-full h-full" style={{ transform: `rotate(${effect.rotation}deg)` }}>
                <path d="M60 60 L18 22 M60 60 L44 10 M60 60 L82 14 M60 60 L108 38 M60 60 L104 82 M60 60 L72 110 M60 60 L26 102 M60 60 L10 64" stroke="#F5F4F0" strokeWidth="1.35" strokeLinecap="round" opacity="0.9" />
                <path d="M60 60 L34 38 L22 46 M60 60 L74 34 L92 26 M60 60 L82 72 L96 66 M60 60 L42 82 L30 78" stroke="#E0B15C" strokeWidth="1.15" strokeLinecap="round" opacity="0.85" />
                <polygon points="60,60 44,42 54,32" fill="rgba(224,177,92,0.22)" />
                <polygon points="60,60 78,44 82,58" fill="rgba(245,244,240,0.18)" />
                <polygon points="60,60 48,78 64,84" fill="rgba(224,177,92,0.18)" />
              </svg>
            </div>
            {effect.shards.map((shard, i) => (
              <span
                key={i}
                className="fx-shard"
                style={{ left: effect.x, top: effect.y, '--tx': `${shard.tx}px`, '--ty': `${shard.ty}px`, '--rot': `${shard.rot}deg` } as CSSProperties}
              />
            ))}
          </div>
        ),
      )}
    </div>
  );
}
