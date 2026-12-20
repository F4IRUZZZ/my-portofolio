"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ReactLenis, useLenis, type LenisRef } from "lenis/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

function ScrollSync() {
  useLenis(ScrollTrigger.update);
  return null;
}

function Choreography() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const context = gsap.context(() => {
      gsap.fromTo("[data-gsap-reveal]", { opacity: 0, y: 32 }, {
        opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: "power3.out",
        scrollTrigger: { trigger: "main", start: "top 80%" },
      });
    }, root);
    return () => context.revert();
  }, []);

  return <div ref={root} className="motion-layer" aria-hidden="true" />;
}

export function MotionSystem({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<LenisRef>(null);

  useEffect(() => {
    const tick = (time: number) => lenisRef.current?.lenis?.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => gsap.ticker.remove(tick);
  }, []);

  return (
    <ReactLenis root ref={lenisRef} options={{ autoRaf: false, anchors: true, lerp: 0.1 }}>
      <ScrollSync />
      <Choreography />
      {children}
    </ReactLenis>
  );
}
