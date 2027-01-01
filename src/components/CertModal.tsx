'use client';

import { useState } from 'react';
import CloseButton from './CloseButton';
import ModalShell from './ModalShell';
import { usePortfolio } from '@/context/PortfolioContext';
import { certificates } from '@/data/certs';

/** Dipasang dengan `key={certId}` supaya halaman sertifikat selalu mulai dari depan. */
export default function CertModal({ certId, onClose }: { certId: string | null; onClose: () => void }) {
  const { t, lang } = usePortfolio();
  const [page, setPage] = useState(0);
  const [failed, setFailed] = useState<Record<number, boolean>>({});
  const [broken, setBroken] = useState<Record<number, boolean>>({});
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const cert = certId ? certificates[certId] : null;
  if (!cert) return null;

  const current = cert.pages?.[page];
  const src = current ? (failed[page] && current.fallback ? current.fallback : current.img) : cert.img;
  const pageLabels = lang === 'id' ? ['01 // SERTIFIKAT RESMI', '02 // NILAI & KEGIATAN (92.9)'] : ['01 // CERTIFICATE', '02 // SCORES & ACTIVITIES (92.9)'];

  return (
    <ModalShell id="cert-modal" open labelledBy="cert-modal-title" onClose={onClose}>
      <div className="flex items-center justify-between gap-4 border-b border-dark-outline-variant pb-4">
        <span className="font-mono text-mono-sm uppercase text-dark-accent">{cert.eyebrow}</span>
        <CloseButton onClick={onClose} />
      </div>
      {failed[page] && (!current?.fallback || src === current.fallback) && broken[page] ? (
        <p className="rounded-sm bg-dark-surface border border-dark-outline-variant p-6 text-center font-mono text-mono-md text-dark-outline">
          {lang === 'id' ? 'Gambar sertifikat belum tersedia.' : 'Certificate image is not available yet.'}
        </p>
      ) : (
        <a href={src} target="_blank" rel="noopener noreferrer" className="relative rounded-sm bg-dark-surface border border-dark-outline-variant p-2 flex justify-center overflow-hidden" title={lang === 'id' ? 'Buka ukuran penuh' : 'Open full size'}>
          {loadedSrc !== src && (
            <span className="absolute inset-0 animate-pulse bg-dark-outline-variant/25" aria-hidden="true" />
          )}
          <img src={src} alt={cert.title[lang]} className="relative w-full max-h-[55vh] min-h-[180px] object-contain" onLoad={() => setLoadedSrc(src)} onError={() => (failed[page] || !current?.fallback ? (setFailed((value) => ({ ...value, [page]: true })), setBroken((value) => ({ ...value, [page]: true }))) : setFailed((value) => ({ ...value, [page]: true })))} />
        </a>
      )}
      {cert.pages && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {cert.pages.map((item, i) => (
            <button key={item.img} type="button" aria-pressed={i === page} onClick={() => setPage(i)} className={`btn-tactile px-3.5 py-2 rounded-sm border font-mono text-mono-sm uppercase ${i === page ? 'bg-dark-accent border-dark-accent text-dark-on-accent' : 'bg-dark-surface border-dark-outline-variant text-dark-on-surface-variant'}`}>
              {pageLabels[i]}
            </button>
          ))}
        </div>
      )}
      <div className="flex flex-wrap justify-between gap-2 font-mono text-mono-sm uppercase">
        <span className="text-status-active">{cert.badge[lang]}</span>
        <span className="text-dark-outline">{cert.date[lang]}</span>
      </div>
      <div className="flex flex-col gap-2">
        <h3 id="cert-modal-title" className="font-display text-headline-md text-dark-primary">{cert.title[lang]}</h3>
        <p className="font-body text-body-sm text-dark-on-surface-variant">{cert.desc[lang]}</p>
      </div>
      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-dark-outline-variant font-mono text-mono-sm">
        <div><dt className="uppercase text-dark-outline">{lang === 'id' ? 'Nomor' : 'Number'}</dt><dd className="text-dark-primary">{cert.no}</dd></div>
        <div><dt className="uppercase text-dark-outline">{lang === 'id' ? 'Penerbit' : 'Issuer'}</dt><dd className="text-dark-primary">{cert.issuer}</dd></div>
      </dl>
      <button type="button" onClick={onClose} className="btn-tactile self-end px-4 py-2 rounded-sm bg-dark-surface border border-dark-outline-variant font-mono text-mono-sm uppercase text-dark-primary hover:border-dark-accent">{t.cert_close}</button>
    </ModalShell>
  );
}
