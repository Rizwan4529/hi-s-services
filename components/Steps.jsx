'use client';
import { useRef } from 'react';
import { Title } from './ui';
import { gsap, useGSAP, MOTION } from '@/lib/gsap';
import { steps } from '@/lib/site';

export default function Steps() {
  const root = useRef(null);
  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      gsap.fromTo('[data-road]', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '[data-list]', start: 'top 60%', end: 'bottom 60%', scrub: 0.5 } });
      gsap.utils.toArray('[data-step]').forEach(s => {
        gsap.from(s.querySelector('[data-body]'), { x: 70, autoAlpha: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: s, start: 'top 82%', once: true } });
        gsap.to(s.querySelector('[data-dot]'), { backgroundColor: '#2f3cff', color: '#fff', scale: 1.08, duration: 0.35, scrollTrigger: { trigger: s, start: 'top 58%', toggleActions: 'play none none reverse' } });
      });
    });
  }, { scope: root });
  return (
    <section id="start" ref={root} className="bg-mist py-24 md:py-36">
      <div className="wrap grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start"><Title>Four steps to your first load</Title></div>
        <ol data-list className="relative grid gap-5"><li aria-hidden="true" className="absolute bottom-16 left-[29px] top-8 w-1 overflow-hidden rounded-full bg-line"><i data-road className="block h-full origin-top bg-cobalt" /></li>
          {steps.map(([t, p], i) => <li key={t} data-step className="relative flex gap-5 md:gap-8"><span data-dot className="title z-10 grid size-[62px] shrink-0 place-items-center rounded-full bg-lilac text-[25px]">{i + 1}</span><div data-body className="flex-1 rounded-[26px] bg-white p-7 md:p-9"><h3 className="title text-[clamp(1.6rem,2.8vw,2.3rem)]">{t}</h3><p className="mt-3 text-[18px] leading-[1.55] text-muted">{p}</p></div></li>)}
        </ol>
      </div>
    </section>
  );
}
