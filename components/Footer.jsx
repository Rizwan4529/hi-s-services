'use client';
import { useRef } from 'react';
import Logo from './Logo';
import { gsap, SplitText, useGSAP, MOTION } from '@/lib/gsap';
import { nav, phone } from '@/lib/site';

export default function Footer() {
  const root = useRef(null);
  useGSAP(() => { gsap.matchMedia().add(MOTION, () => { const s = SplitText.create('[data-mark]', { type: 'chars' }); gsap.from(s.chars, { yPercent: 105, stagger: 0.07, ease: 'none', scrollTrigger: { trigger: '[data-mark]', start: 'top 100%', end: 'bottom 98%', scrub: 0.6 } }); return () => s.revert(); }); }, { scope: root });
  return (
    <footer ref={root} className="overflow-hidden pt-14">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-10 gap-y-5"><Logo className="h-9 w-auto" /><nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-2">{nav.map(([l, h]) => <a key={h} href={h} className="font-medium text-muted transition-colors hover:text-cobalt">{l}</a>)}</nav><a href={phone.tel} className="font-semibold">{phone.label}</a></div>
      <p data-mark aria-hidden="true" className="mt-10 overflow-hidden whitespace-nowrap text-center font-display text-[clamp(5rem,33vw,34rem)] font-bold leading-[0.8] tracking-[-0.06em] text-cobalt">HI-S</p>
      <div className="bg-ink py-5 text-[15px] text-[#c3c8ee]"><div className="wrap flex flex-wrap justify-between gap-3"><span>© 2026 HI-S Services LLC</span><span>Truck dispatch for owner-operators and small fleets</span></div></div>
    </footer>
  );
}
