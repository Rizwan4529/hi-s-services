'use client';
import { useRef } from 'react';
import { Title } from './ui';
import { gsap, useGSAP, MOTION } from '@/lib/gsap';
import { questions } from '@/lib/site';

export default function Questions() {
  const root = useRef(null);
  useGSAP(() => { gsap.matchMedia().add(MOTION, () => { gsap.from('[data-q]', { y: 50, opacity: 0, stagger: 0.09, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: '[data-qs]', start: 'top 80%', once: true } }); }); }, { scope: root });
  return (
    <section id="questions" ref={root} className="py-24 md:py-36">
      <div className="wrap grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
        <Title className="lg:sticky lg:top-32 lg:self-start">Good questions</Title>
        <div data-qs className="grid gap-3">
          {questions.map(([q, a], i) => (
            <details key={q} data-q name="faq" open={i === 0} className="group rounded-[24px] bg-mist px-6 transition-colors open:bg-lilac md:px-8">
              <summary className="flex list-none items-center justify-between gap-5 py-6 font-display text-[21px] font-semibold leading-tight tracking-[-0.02em] md:text-[24px]">{q}<span className="grid size-10 shrink-0 place-items-center rounded-full bg-white transition-transform duration-300 group-open:rotate-45"><svg viewBox="0 0 20 20" className="size-4" aria-hidden="true"><path d="M10 3v14M3 10h14" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg></span></summary>
              <p className="max-w-[60ch] pb-7 text-[18px]">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
