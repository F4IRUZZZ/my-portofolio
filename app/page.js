'use client';

import { useEffect, useState } from 'react';

export default function HomePage() {
  const [variant, setVariant] = useState(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 767px)');
    const updateVariant = () => {
      setVariant(mediaQuery.matches ? 'mobile' : 'desktop');
    };

    updateVariant();
    mediaQuery.addEventListener('change', updateVariant);

    return () => mediaQuery.removeEventListener('change', updateVariant);
  }, []);

  return (
    <main className="portfolio-shell" aria-label="Fairuz portfolio">
      {variant && (
        <iframe
          key={variant}
          className="portfolio-frame"
          src={`/${variant}/index.html`}
          title={`Fairuz portfolio ${variant}`}
          loading="eager"
          allow="clipboard-write; fullscreen"
          allowFullScreen
        />
      )}
    </main>
  );
}
