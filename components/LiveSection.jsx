'use client';
import { useRef } from 'react';
import LiveDesk from './LiveDesk';
import { Title } from './ui';
import { gsap, useGSAP, MOTION } from '@/lib/gsap';

/* The booking demo, lying back and then settling flat as you scroll to it */
export default function LiveSection() {
  const root = useRef(null);
  useGSAP(() => { gsap.matchMedia().add(MOTION, () => { gsap.fromTo('[data-tilt]', { rotateX: 24, scale: 0.88, transformPerspective: 1500, transformOrigin: '50% 0%' }, { rotateX: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: '[data-window]', start: 'top 98%', end: 'top 22%', scrub: 0.6 } }); }); }, { scope: root });
  return (
    <section id="live" ref={root} className="overflow-clip pb-10 pt-24 md:pt-32">
      <div className="wrap text-center"><Title className="mx-auto max-w-[16ch]">Watch a load get booked</Title></div>
      <div data-window className="wrap mt-12 md:mt-16"><div data-tilt className="mx-auto max-w-[1080px] will-change-transform"><LiveDesk /></div></div>
    </section>
  );
}
