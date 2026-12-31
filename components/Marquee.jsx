'use client';
import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP, MOTION } from '@/lib/gsap';

const words = ['Open 24/7', 'Rate negotiation', 'Broker credit checks', 'Carrier packets', 'Route planning', 'No forced dispatch', 'Check calls', 'Billing paperwork'];
/* Drifts on its own, speeds up and changes direction with your scroll */
export default function Marquee() {
  const root = useRef(null);
  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      const loop = gsap.to('[data-track]', { xPercent: -50, ease: 'none', duration: 36, repeat: -1 }); loop.totalTime(3600);
      let rest;
      ScrollTrigger.create({ trigger: root.current, start: 'top bottom', end: 'bottom top', onUpdate: s => { const d = s.direction, v = gsap.utils.clamp(1, 6, Math.abs(s.getVelocity()) / 280); gsap.to(loop, { timeScale: d * v, duration: 0.25, overwrite: true }); clearTimeout(rest); rest = setTimeout(() => gsap.to(loop, { timeScale: d, duration: 1, overwrite: true }), 140); } });
      return () => clearTimeout(rest);
    });
  }, { scope: root });
  return (
    <div ref={root} className="overflow-hidden py-16 md:py-24" role="img" aria-label={words.join(', ')}>
      <div data-track className="flex w-max" aria-hidden="true">{[0, 1].map(k => <div key={k} className="flex">{words.map((w, i) => <span key={w} className="title flex items-center whitespace-nowrap text-[clamp(2rem,4.4vw,3.6rem)]">{w}<i className={`mx-8 h-[0.34em] w-[1.1em] rounded-full ${i % 2 ? 'bg-apricot' : 'bg-teal'}`} /></span>)}</div>)}</div>
    </div>
  );
}
