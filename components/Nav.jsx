'use client';
import { useRef, useState } from 'react';
import Logo from './Logo';
import { Button } from './ui';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { nav, phone } from '@/lib/site';

export default function Nav() {
  const [open, setOpen] = useState(false), openRef = useRef(false), ref = useRef(null);
  openRef.current = open;
  /* slides away on the way down, comes back on the way up */
  useGSAP(() => { ScrollTrigger.create({ start: 0, end: 'max', onUpdate: s => gsap.to(ref.current, { yPercent: s.direction > 0 && s.scroll() > 500 && !openRef.current ? -190 : 0, duration: 0.5, ease: 'power3.out', overwrite: true }) }); });
  return (
    <header ref={ref} onFocus={() => gsap.to(ref.current, { yPercent: 0, duration: 0.3, overwrite: true })} className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-5">
      <div className="mx-auto max-w-[1240px] rounded-[30px] bg-white shadow-[0_10px_40px_-12px_rgb(11_14_44/.28)]">
        <div className="flex h-15 items-center gap-2 pl-5 pr-2">
          <a href="#top" aria-label="HI-S Services, back to top" className="mr-auto"><Logo className="h-[26px] w-auto sm:h-[30px]" /></a>
          <nav aria-label="Main" className="hidden lg:flex">{nav.map(([l, h]) => <a key={h} href={h} className="rounded-full px-4 py-2 text-[16px] font-medium text-muted transition-colors hover:bg-mist hover:text-ink">{l}</a>)}</nav>
          <Button href={phone.tel} className="min-h-11! px-5! text-[16px]!"><span className="hidden sm:inline">Call {phone.label}</span><span className="sm:hidden">Call us</span></Button>
          <button type="button" aria-expanded={open} aria-controls="menu" aria-label="Menu" onClick={() => setOpen(o => !o)} className="grid size-11 place-content-center gap-[7px] rounded-full bg-lilac lg:hidden">
            <i className={`block h-[2.5px] w-5 rounded bg-ink transition-transform duration-300 ${open ? 'translate-y-[4.7px] rotate-45' : ''}`} /><i className={`block h-[2.5px] w-5 rounded bg-ink transition-transform duration-300 ${open ? '-translate-y-[4.7px] -rotate-45' : ''}`} />
          </button>
        </div>
        <nav id="menu" aria-label="Mobile" className={`${open ? 'grid' : 'hidden'} px-6 pb-5 lg:hidden`}>{nav.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)} className="border-t border-line py-3.5 font-display text-[21px] font-semibold">{l}</a>)}</nav>
      </div>
    </header>
  );
}
