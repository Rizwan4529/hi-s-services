'use client';
import { useRef } from 'react';
import Logo from './Logo';
import { gsap, SplitText, useGSAP, MOTION } from '@/lib/gsap';
import { emails, equipment, nav, office, phone } from '@/lib/site';

const link = 'w-fit font-medium transition-colors hover:text-teal';
const Item = ({ title, children }) => <div className="grid content-start gap-1.5"><h2 className="font-display text-[20px] font-semibold tracking-[-0.02em]">{title}</h2>{children}</div>;

export default function Footer() {
  const root = useRef(null);
  useGSAP(() => { gsap.matchMedia().add(MOTION, () => { const s = SplitText.create('[data-mark]', { type: 'chars' }); gsap.from(s.chars, { yPercent: 105, stagger: 0.07, ease: 'none', scrollTrigger: { trigger: '[data-mark]', start: 'top 100%', end: 'bottom 98%', scrub: 0.6 } }); return () => s.revert(); }); }, { scope: root });
  return (
    <footer ref={root} className="overflow-hidden pt-14">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-10 gap-y-5"><Logo className="h-9 w-auto" /><nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-2">{nav.map(([l, h]) => <a key={h} href={h} className="font-medium text-muted transition-colors hover:text-teal">{l}</a>)}</nav></div>
      <div className="wrap mt-10 grid gap-8 border-t border-line pt-10 text-muted sm:grid-cols-2 lg:grid-cols-4 [&_h2]:text-ink">
        <Item title="Open 24/7"><a href={phone.tel} className={link}>{phone.label}</a><span>Call or text, day or night</span></Item>
        <Item title="Email">{emails.map(e => <a key={e} href={`mailto:${e}`} className={link}>{e}</a>)}</Item>
        <Item title="Office"><address className="not-italic"><a href={office.map} target="_blank" rel="noopener noreferrer" aria-label={`${office.lines.join(', ')}, open in Google Maps`} className={`block ${link}`}>{office.lines.map(l => <span key={l} className="block">{l}</span>)}</a></address></Item>
        <Item title="Trucks we dispatch"><ul className="columns-2 gap-6">{equipment.map(([k, n]) => <li key={k} className="font-medium">{n}</li>)}</ul></Item>
      </div>
      <p data-mark aria-hidden="true" className="mt-10 overflow-hidden whitespace-nowrap text-center font-display text-[clamp(5rem,33vw,34rem)] font-bold leading-[0.8] tracking-[-0.06em] text-teal">HI-S</p>
      <div className="bg-ink py-5 text-[15px] text-[#b5d3d3]"><div className="wrap flex flex-wrap justify-between gap-3"><span>© 2026 HI-S Services LLC</span><span>Truck dispatch for owner-operators and small fleets</span></div></div>
    </footer>
  );
}
