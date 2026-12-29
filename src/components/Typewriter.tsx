'use client';

import { useEffect, useState } from 'react';
import { heroPhrases } from '@/data/phrases';
import type { Lang } from '@/data/i18n';
import { prefersReducedMotion } from '@/lib/dom';

/** Beri `key={lang}` dari induk agar animasi mulai ulang saat bahasa berganti. */
export default function Typewriter({ lang }: { lang: Lang }) {
  const [text, setText] = useState(heroPhrases[lang][0]);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const phrases = heroPhrases[lang];
    let phrase = 0;
    let length = phrases[0].length;
    let deleting = true;
    let timer = 0;

    const tick = () => {
      const full = phrases[phrase];
      length += deleting ? -1 : 1;
      setText(full.slice(0, length));
      let delay = deleting ? 24 : 42;
      if (deleting && length <= 0) {
        deleting = false;
        phrase = (phrase + 1) % phrases.length;
        delay = 280;
      } else if (!deleting && length >= full.length) {
        deleting = true;
        delay = 2300;
      }
      timer = window.setTimeout(tick, delay);
    };

    timer = window.setTimeout(tick, 2200);
    return () => window.clearTimeout(timer);
  }, [lang]);

  return (
    <>
      <span>{text}</span>
      <span className="typewriter-cursor" aria-hidden="true" />
    </>
  );
}
