'use client';

import { useEffect, useState } from 'react';
import CloseButton from './CloseButton';
import ModalShell from './ModalShell';
import { usePortfolio } from '@/context/PortfolioContext';
import { CV_PATH } from '@/data/contact';

export default function CvModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t, navigate, copyEmail } = usePortfolio();
  const [hasFile, setHasFile] = useState(false);

  // Tombol unduh hanya muncul kalau file PDF benar-benar ada di public/cv.
  useEffect(() => {
    if (!open) return;
    const controller = new AbortController();
    fetch(CV_PATH, { method: 'HEAD', signal: controller.signal })
      .then((response) => setHasFile(response.ok))
      .catch(() => {});
    return () => controller.abort();
  }, [open]);

  const experience = [
    { title: 'PKL — PT. Daksa Indonesia Konsultan', desc: t.cv_exp_1, date: 'JUL–OKT 2026' },
    { title: 'PKL — Institut Teknologi Sepuluh Nopember (ITS)', desc: t.cv_exp_2, date: 'FEB–APR 2026' },
    { title: '2× Juara 3 — LKS AI Kota Surabaya', desc: t.cv_exp_3, date: 'FEB & DES 2026' },
  ];
  const action = 'btn-tactile px-4 py-2 rounded-sm font-mono text-mono-sm uppercase';

  return (
    <ModalShell id="cv-modal" open={open} labelledBy="cv-modal-title" onClose={onClose}>
      <div className="print-hide flex items-center justify-between gap-4 border-b border-dark-outline-variant pb-4">
        <span className="font-mono text-mono-sm uppercase text-dark-accent">CURRICULUM VITAE // 2026</span>
        <CloseButton onClick={onClose} />
      </div>
      <div className="flex flex-col gap-2">
        <span className="font-mono text-mono-sm uppercase text-dark-accent">{t.cv_role}</span>
        <h3 id="cv-modal-title" className="font-display text-headline-md text-dark-primary">Alfairuz Atthariq Satria</h3>
        <span className="font-mono text-mono-sm uppercase text-status-active">{t.cv_status}</span>
        <p className="font-body text-body-sm text-dark-on-surface-variant">{t.cv_bio}</p>
        <p className="font-mono text-mono-sm text-dark-outline">alfairuzatthariqs@gmail.com · github.com/F4IRUZZZ</p>
      </div>
      <div className="flex flex-col gap-3 pt-4 border-t border-dark-outline-variant">
        <span className="font-mono text-mono-sm uppercase text-dark-outline">{t.cv_exp_title}</span>
        {experience.map((item) => (
          <div key={item.title} className="flex flex-wrap justify-between gap-2">
            <div>
              <div className="font-title text-title-md text-dark-primary">{item.title}</div>
              <div className="font-body text-body-sm text-dark-on-surface-variant">{item.desc}</div>
            </div>
            <span className="font-mono text-mono-sm text-dark-accent">{item.date}</span>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-dark-outline-variant">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-mono-sm uppercase text-dark-outline">{t.cv_edu_title}</span>
          <span className="font-body text-body-sm text-dark-primary">SMKN 10 Surabaya — XII RPL 1 (2024–2026)</span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="font-mono text-mono-sm uppercase text-dark-outline">{t.cv_stack_title}</span>
          <span className="font-body text-body-sm text-dark-primary">Next.js · TypeScript · PHP · MySQL · Python · AI/ML</span>
        </div>
      </div>
      <div className="print-hide flex flex-wrap justify-end gap-2 pt-4 border-t border-dark-outline-variant">
        <button type="button" onClick={copyEmail} className={`${action} bg-dark-surface border border-dark-outline-variant text-dark-primary`}>{t.cv_copy_email}</button>
        <button type="button" onClick={() => { onClose(); navigate('overview', '#connect'); }} className={`${action} bg-dark-surface border border-dark-outline-variant text-dark-primary`}>{t.cv_contact}</button>
        {hasFile ? (
          <a href={CV_PATH} download className={`${action} bg-dark-accent text-dark-on-accent`}>{t.cv_download} ↓</a>
        ) : (
          <button type="button" onClick={() => window.print()} className={`${action} bg-dark-accent text-dark-on-accent`}>{t.cv_print}</button>
        )}
      </div>
    </ModalShell>
  );
}
