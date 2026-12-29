import { useEffect, useState } from 'react';

const SECTIONS = ['person', 'craft', 'work', 'archive', 'connect'];

export function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 24);
      let found: string | null = null;
      if (window.scrollY > 80) {
        for (const id of SECTIONS) {
          const rect = document.getElementById(id)?.getBoundingClientRect();
          if (rect && rect.height && rect.top <= 160 && rect.bottom > 80) found = `#${id}`;
        }
        if (!found && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) found = '#connect';
      }
      setActive(found);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return { active, scrolled };
}
