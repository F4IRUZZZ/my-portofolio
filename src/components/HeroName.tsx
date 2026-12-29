'use client';

import { useEffect, useRef, useState } from 'react';
import { cx, prefersReducedMotion } from '@/lib/dom';

const GLYPHS = '01#*/_@%$';
const WORDS = 'Alfairuz Atthariq Satria'.split(' ');
const LIFT = ['translateY(-7px) scale(1.14)', 'translateY(-4px) scale(1.06)', 'translateY(-2px) scale(1.02)'];

export default function HeroName() {
  const [hot, setHot] = useState<number | null>(null);
  const [scrambled, setScrambled] = useState<string | null>(null);
  const timer = useRef(0);

  useEffect(() => () => window.clearInterval(timer.current), []);

  const enter = (index: number) => {
    if (prefersReducedMotion()) return;
    setHot(index);
    window.clearInterval(timer.current);
    let step = 0;
    timer.current = window.setInterval(() => {
      step += 1;
      if (step > 3) window.clearInterval(timer.current);
      setScrambled(step > 3 ? null : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]);
    }, 36);
  };

  const leave = () => {
    window.clearInterval(timer.current);
    setHot(null);
    setScrambled(null);
  };

  return (
    <h1
      aria-label={WORDS.join(' ')}
      onPointerLeave={leave}
      className="hero-name-interactive font-display text-display-lg-mobile md:text-display-lg text-dark-primary text-balance"
    >
      {WORDS.map((word, wordIndex) => {
        const start = WORDS.slice(0, wordIndex).join('').length;
        return (
          <span key={word} aria-hidden="true">
            <span className="inline-block whitespace-nowrap">
              {Array.from(word).map((char, i) => {
                const index = start + i;
                const distance = hot === null ? Infinity : Math.abs(index - hot);
                return (
                  <span
                    key={index}
                    className={cx('hero-char', distance === 0 && 'is-hot', distance === 1 && 'is-warm')}
                    style={{ transform: LIFT[distance], animationDelay: `${index * 28}ms` }}
                    onPointerEnter={() => enter(index)}
                  >
                    {index === hot && scrambled ? scrambled : char}
                  </span>
                );
              })}
            </span>{' '}
          </span>
        );
      })}
    </h1>
  );
}
