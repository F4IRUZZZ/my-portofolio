'use client';

import { useRef, useState, type PointerEvent } from 'react';
import { usePortfolio } from '@/context/PortfolioContext';
import { PROFILE_PHOTO } from '@/data/contact';
import { prefersReducedMotion } from '@/lib/dom';

const ORBIT = ['NEXT', 'TS', 'PHP', 'AI'];

/** Kartu identitas 3D: miring mengikuti kursor dan bisa dibalik. Siap diisi foto lewat PROFILE_PHOTO. */
export default function ProfileCard() {
  const { lang } = usePortfolio();
  const [flipped, setFlipped] = useState(false);
  const cardRef = useRef<HTMLButtonElement>(null);

  const tilt = (event: PointerEvent<HTMLButtonElement>) => {
    const card = cardRef.current;
    if (!card || event.pointerType !== 'mouse' || prefersReducedMotion()) return;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    card.style.setProperty('--ry', `${((x - 0.5) * 18).toFixed(2)}deg`);
    card.style.setProperty('--rx', `${((0.5 - y) * 14).toFixed(2)}deg`);
    card.style.setProperty('--gx', `${(x * 100).toFixed(1)}%`);
    card.style.setProperty('--gy', `${(y * 100).toFixed(1)}%`);
  };
  const reset = () => {
    cardRef.current?.style.setProperty('--rx', '0deg');
    cardRef.current?.style.setProperty('--ry', '0deg');
  };

  return (
    <div className="profile-stage">
      <button
        ref={cardRef}
        type="button"
        id="profile-card"
        aria-pressed={flipped}
        aria-label={lang === 'id' ? 'Balik kartu identitas' : 'Flip identity card'}
        className={`profile-card ${flipped ? 'is-flipped' : ''}`}
        onClick={() => setFlipped((value) => !value)}
        onPointerMove={tilt}
        onPointerLeave={reset}
      >
        <span className="profile-inner">
          <span className="profile-face">
            <span className="profile-head">
              <span>ID // ALFAIRUZ.DEV</span>
              <span className="text-status-active">● ONLINE</span>
            </span>
            <span className="profile-visual">
              {PROFILE_PHOTO ? (
                <img src={PROFILE_PHOTO} alt="Alfairuz Atthariq Satria" className="absolute inset-0 w-full h-full object-cover" />
              ) : (
                <>
                  <span className="profile-ring ring-a" />
                  <span className="profile-ring ring-b" />
                  <span className="profile-orbit">
                    {ORBIT.map((label, i) => (
                      <span key={label} style={{ transform: `rotate(${i * 90}deg) translateY(calc(var(--orbit) * -1)) rotate(${i * -90}deg)` }}>
                        <span>{label}</span>
                      </span>
                    ))}
                  </span>
                  <span className="profile-mono">AAS</span>
                </>
              )}
              <span className="profile-scan" />
            </span>
            <span className="profile-foot">
              <span className="font-title text-title-md text-dark-primary">Alfairuz Atthariq Satria</span>
              <span className="text-dark-accent">WEB & AI DEVELOPER · SURABAYA</span>
            </span>
            <span className="profile-glare" />
          </span>
          <span className="profile-face profile-back" aria-hidden={!flipped}>
            <span className="profile-head"><span>PROFILE.JSON</span><span>XII RPL 1</span></span>
            <span className="profile-code">
              {[
                ['school', '"SMKN 10 Surabaya"'],
                ['stack', '["Next.js", "PHP", "Python"]'],
                ['focus', '["web", "ai", "3d"]'],
                ['awards', '"2× Juara 3 LKS AI"'],
                ['open_to', '"part-time & magang"'],
              ].map(([key, value], i) => (
                <span key={key} style={{ transitionDelay: `${flipped ? 350 + i * 90 : 0}ms` }}>
                  <b>{key}</b>: {value}
                </span>
              ))}
            </span>
            <span className="profile-glare" />
          </span>
        </span>
      </button>
      <p className="text-center font-mono text-mono-sm uppercase text-dark-outline">
        {lang === 'id' ? 'Klik kartu untuk membalik' : 'Click the card to flip'}
      </p>
    </div>
  );
}
