'use client';
import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap, page, ScrollTrigger, MOTION } from '@/lib/gsap';

/* Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync. */
export default function SmoothScroll({ children }) {
  useEffect(() => {
    if (!matchMedia(MOTION).matches) return;
    const lenis = new Lenis({ duration: 1.15, anchors: { offset: -40 } });
    page.lenis = lenis;
    const raf = t => lenis.raf(t * 1000);
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => { gsap.ticker.remove(raf); lenis.destroy(); page.lenis = null; };
  }, []);
  return children;
}
