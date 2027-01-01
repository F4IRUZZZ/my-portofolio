import { useEffect, useState } from 'react';

const SECTIONS = ['person', 'craft', 'work', 'archive', 'connect'] as const;

/**
 * F0-4: satu logika scrollspy. Section aktif adalah section terakhir yang
 * sudah melewati garis probe di bawah header (64px + 32px). Pendekatan ini
 * memperhitungkan section sticky #work yang sangat tinggi: ia tetap aktif
 * sampai #archive melewati garis probe, bukan hilang di tengah.
 */
export function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
      let found: string | null = null;
      if (window.scrollY > 80) {
        const probe = window.scrollY + 96;
        for (const id of SECTIONS) {
          const el = document.getElementById(id);
          if (!el || el.offsetHeight === 0) continue;
          if (el.offsetTop <= probe) found = `#${id}`;
        }
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) found = '#connect';
      }
      setActive(found);
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return { active, scrolled };
}
