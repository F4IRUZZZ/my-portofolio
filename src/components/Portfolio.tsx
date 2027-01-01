'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Archive from './Archive';
import BootScreen from './BootScreen';
import CatalogView from './CatalogView';
import CertModal from './CertModal';
import Connect from './Connect';
import Craft from './Craft';
import CvModal from './CvModal';
import Footer from './Footer';
import FxOverlay from './FxOverlay';
import PageTransition, { type Route } from './PageTransition';
import GithubView from './GithubView';
import Header from './Header';
import Hero from './Hero';
import Marquee from './Marquee';
import Person from './Person';
import ProjectModal from './ProjectModal';
import TimelineView from './TimelineView';
import Toast from './Toast';
import Work from './Work';

import { PortfolioContext, type PortfolioContextValue } from '@/context/PortfolioContext';
import { EMAIL } from '@/data/contact';
import { i18n, type Lang } from '@/data/i18n';
import { milestones } from '@/data/milestones';
import { usePointerEffects } from '@/hooks/usePointerEffects';
import { useHashRoute } from '@/hooks/useHashRoute';
import { useScrambleLabels } from '@/hooks/useScrambleLabels';
import { useScrollAnimations } from '@/hooks/useScrollAnimations';
import { useSfx } from '@/hooks/useSfx';
import { useToast } from '@/hooks/useToast';
import { prefersReducedMotion } from '@/lib/dom';
import type { Exhibit, MilestoneFilter, View } from '@/types/portfolio';

export default function Portfolio() {
  const [lang, setLang] = useState<Lang>('id');
  const { navigation, navigate: go } = useHashRoute();
  const [pending, setPending] = useState<Route | null>(null);
  const [exhibit, setExhibit] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [catalogExhibit, setCatalogExhibit] = useState<Exhibit | null>(null);
  const [certId, setCertId] = useState<string | null>(null);
  const [cvOpen, setCvOpen] = useState(false);
  // Reduced motion: boot dilewati via CSS + effect BootScreen (hindari mismatch hidrasi SSR).
  const [booted, setBooted] = useState(false);
  const [filter, setFilter] = useState<MilestoneFilter>('all');
  const [recordId, setRecordId] = useState(milestones[0].id);
  const { sfxEnabled, toggleSfx, playSfx } = useSfx();
  const { message, showToast, dismissToast } = useToast();
  const { view } = navigation;

  usePointerEffects();
  useScrambleLabels();
  useScrollAnimations();

  /** Klik menu: tirai menutup, halaman berpindah di baliknya, lalu tirai membuka. */
  const navigate = useCallback((next: View, anchor?: string) => {
    if (prefersReducedMotion()) return go(next, anchor);
    playSfx('whoosh');
    setPending({ view: next, anchor });
  }, [go, playSfx]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // F0-1: cegah browser memulihkan posisi scroll lama saat reload di balik
  // loader. Posisikan ke atas (atau ke anchor hash bila ada) sebelum boot dibuka.
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    const anchor = window.location.hash && !window.location.hash.startsWith('#/')
      ? document.querySelector(window.location.hash)
      : null;
    if (anchor) anchor.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  // Selama boot, halaman tidak bisa di-scroll.
  useEffect(() => {
    if (booted) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [booted]);

  // Hero baru terpasang setelah boot, sehingga semua posisi ScrollTrigger yang
  // dihitung saat mount menjadi basi (layout berubah ~satu viewport). Hitung
  // ulang setelah boot selesai agar animasi scroll 00-05 akurat.
  useEffect(() => {
    if (!booted) return;
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(frame);
  }, [booted]);

  // Gulir setelah view yang dituju benar-benar tampil.
  useEffect(() => {
    if (!navigation.count) return;
    const target = navigation.anchor ? document.querySelector(navigation.anchor) : null;
    if (target) target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'instant' });
    else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    ScrollTrigger.refresh();
  }, [navigation]);

  const copyEmail = useCallback(() => {
    void navigator.clipboard?.writeText(EMAIL).catch(() => {});
    showToast(`${lang === 'id' ? 'EMAIL DISALIN' : 'COPIED'} // ${EMAIL}`);
  }, [lang, showToast]);

  const context = useMemo<PortfolioContextValue>(
    () => ({ lang, t: i18n[lang], setLang, view, navigate, showToast, copyEmail, playSfx, sfxEnabled, toggleSfx }),
    [lang, view, navigate, showToast, copyEmail, playSfx, sfxEnabled, toggleSfx],
  );

  const openProject = (index: number) => {
    setExhibit(index);
    setModalOpen(true);
  };

  const openRecord = (id: string) => {
    setRecordId(id);
    setFilter('all');
    navigate('timeline');
  };

  const changeFilter = (next: MilestoneFilter) => {
    setFilter(next);
    const list = next === 'all' ? milestones : milestones.filter((m) => m.category === next);
    if (!list.some((m) => m.id === recordId)) setRecordId(list[0].id);
  };

  return (
    <PortfolioContext.Provider value={context}>
      <div className="min-h-screen flex flex-col bg-dark-surface">
        <Header />
        <main id="view-overview" className="flex-1" hidden={view !== 'overview'}>
          {booted && <Hero onOpenCv={() => setCvOpen(true)} />}
          <Marquee variant="tech" />
          <Person />
          <Craft />
          <Work index={exhibit} modalOpen={modalOpen} onIndexChange={setExhibit} onInspect={() => setModalOpen(true)} />
          <Archive onOpenRecord={openRecord} onOpenCert={setCertId} />
          <Marquee variant="projects" />
          <Connect />
        </main>
        <TimelineView filter={filter} selectedId={recordId} onFilterChange={changeFilter} onSelect={setRecordId} onOpenCert={setCertId} onOpenProject={openProject} />
        <CatalogView onOpenProject={openProject} onOpenExtra={setCatalogExhibit} />
        <GithubView />
        <Footer />
      </div>
      <ProjectModal open={modalOpen || catalogExhibit !== null} index={exhibit} onIndexChange={setExhibit} exhibitOverride={catalogExhibit} onClose={() => { setModalOpen(false); setCatalogExhibit(null); }} />
      <CertModal key={certId ?? 'none'} certId={certId} onClose={() => setCertId(null)} />
      <CvModal open={cvOpen} onClose={() => setCvOpen(false)} />
      <PageTransition route={pending} lang={lang} onCovered={(route) => go(route.view, route.anchor)} onDone={() => setPending(null)} />
      {!booted && <BootScreen lang={lang} t={i18n[lang]} playSfx={playSfx} onDone={() => setBooted(true)} />}
      <FxOverlay playSfx={playSfx} />
      <Toast message={message} onDismiss={dismissToast} />
    </PortfolioContext.Provider>
  );
}
