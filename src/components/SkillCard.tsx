'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useTilt, type TiltOptions } from '@/hooks/useTilt';
import { cx, prefersReducedMotion } from '@/lib/dom';
import type { SkillItem } from '@/types/portfolio';

const TILT: TiltOptions = {
  perspective: 780, rotateX: 9.5, rotateY: 11, moveX: 4, moveY: 3.5, gridShift: 6,
  layers: [
    { selector: '.skill-layer-head', x: 9, y: 6, z: 18 },
    { selector: '.skill-layer-meta', x: 7, y: 5, z: 14 },
    { selector: '.skill-layer-bar', x: 5, y: 3, z: 10 },
  ],
};

const CORNERS = ['top-1.5 left-1.5 border-t border-l', 'top-1.5 right-1.5 border-t border-r', 'bottom-1.5 left-1.5 border-b border-l', 'bottom-1.5 right-1.5 border-b border-r'];

interface Props {
  item: SkillItem;
  order: number;
  animate: boolean;
  pinned: boolean;
  onPin: () => void;
  onHover: (active: boolean) => void;
}

export default function SkillCard({ item, order, animate, pinned, onPin, onHover }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const timer = useRef(0);
  const [level, setLevel] = useState(item.level);
  useTilt(ref, TILT);

  useEffect(() => () => window.clearInterval(timer.current), []);

  useEffect(() => {
    if (!animate || prefersReducedMotion()) return;
    const context = gsap.context(() => {
      gsap.fromTo(ref.current, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.28, delay: order * 0.05, ease: 'power2.out', clearProps: 'transform,opacity' });
      gsap.fromTo(barRef.current, { scaleX: 0 }, { scaleX: 1, duration: 0.5, delay: order * 0.06, ease: 'power3.out', clearProps: 'transform' });
    });
    return () => context.revert();
  }, [animate, order]);

  const enter = () => {
    onHover(true);
    if (prefersReducedMotion()) return;
    window.clearInterval(timer.current);
    let value = Math.max(0, item.level - 12);
    setLevel(value);
    timer.current = window.setInterval(() => {
      value = Math.min(item.level, value + 2);
      setLevel(value);
      if (value === item.level) window.clearInterval(timer.current);
    }, 16);
  };

  const leave = () => {
    onHover(false);
    window.clearInterval(timer.current);
    setLevel(item.level);
  };

  return (
    <div
      ref={ref}
      onPointerEnter={enter}
      onPointerLeave={leave}
      onClick={onPin}
      className={cx('skill-stage spotlight-card group relative rounded-sm bg-dark-surface-low border border-dark-outline-variant p-4 flex flex-col gap-3', pinned && 'is-pinned')}
    >
      <div className="manifesto-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      {CORNERS.map((position) => (
        <span key={position} className={cx('manifesto-corner pointer-events-none absolute w-2 h-2 border-dark-outline-variant', position)} aria-hidden="true" />
      ))}
      <div className="skill-layer-head relative flex items-center justify-between gap-2">
        <span className="font-body text-body-md text-dark-primary group-hover:text-dark-accent transition-colors">{item.name}</span>
        <span className="font-mono text-mono-sm text-dark-outline tabular-nums">0{order + 1}</span>
      </div>
      <div className="skill-layer-meta relative flex items-center justify-between gap-2 font-mono text-mono-sm uppercase">
        <span className="text-dark-accent">{item.tag}</span>
        <span className="skill-pct text-dark-outline group-hover:text-dark-primary tabular-nums transition-colors">{level}%</span>
      </div>
      <div className="skill-layer-bar relative w-full h-1 bg-dark-outline-variant rounded-full overflow-hidden">
        <div ref={barRef} className="skill-bar-fill h-full bg-dark-accent origin-left" style={{ width: `${item.level}%` }} />
      </div>
    </div>
  );
}
