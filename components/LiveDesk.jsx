'use client';
import { useRef, useState } from 'react';
import { Mark } from './Logo';
import { Check } from './ui';
import { gsap, ScrollTrigger, useGSAP, MOTION } from '@/lib/gsap';
import { runs } from '@/lib/site';

/* A load getting booked, step by step, on repeat. Runs only while it's on screen. */
export default function LiveDesk() {
  const [at, setAt] = useState(0), root = useRef(null), run = runs[at];
  useGSAP(() => {
    if (!matchMedia(MOTION).matches) return;
    const q = gsap.utils.selector(root), rows = q('[data-row]'), tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } });
    gsap.set(q('[data-bubble]'), { display: 'none' });
    tl.from(q('[data-lane-name]'), { autoAlpha: 0, y: 16, duration: 0.5 }, 0);
    rows.forEach((row, i) => {
      const r = gsap.utils.selector(row), bubble = q(`[data-bubble="${i}"]`)[0], t = 0.5 + i * 1.45;
      tl.fromTo(r('[data-body]'), { opacity: 0.28 }, { opacity: 1, duration: 0.3 }, t).fromTo(r('[data-tick]'), { scale: 0 }, { scale: 1, duration: 0.5, ease: 'back.out(2.4)' }, t + 0.35);
      if (r('[data-rail]')[0]) tl.fromTo(r('[data-rail]'), { scaleY: 0 }, { scaleY: 1, duration: 0.5, ease: 'power2.inOut' }, t + 0.75);
      if (bubble) tl.set(bubble, { display: 'block' }, t + 0.3).fromTo(bubble, { autoAlpha: 0, y: 22, scale: 0.9 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.55, ease: 'back.out(1.6)' }, t + 0.3);
    });
    tl.fromTo(q('[data-bar]'), { scaleX: 0 }, { scaleX: 1, ease: 'none', duration: tl.duration() + 1.6 }, 0).call(() => setAt(i => (i + 1) % runs.length));
    const st = ScrollTrigger.create({ trigger: root.current, start: 'top 85%', end: 'bottom top', onToggle: s => (s.isActive ? tl.play() : tl.pause()) });
    if (st.isActive) tl.play();
  }, { scope: root, dependencies: [at], revertOnUpdate: true });

  return (
    <div ref={root} className="overflow-hidden rounded-[28px] bg-white text-left text-ink shadow-[0_40px_90px_-30px_rgb(11_14_44/.45),0_0_0_1px_var(--color-line)]">
      <div role="group" aria-label="Example loads" className="grid grid-cols-3 border-b border-line">
        {runs.map((r, i) => (
          <button key={r.tab} type="button" aria-pressed={i === at} onClick={() => setAt(i)} className={`relative min-h-14 text-[16px] font-semibold transition-colors ${i === at ? 'text-ink' : 'text-muted hover:bg-mist'}`}>{r.tab}{i === at && <i data-bar className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-cobalt" />}</button>
        ))}
      </div>
      <div className="grid md:grid-cols-[330px_1fr]">
        <div className="bg-lilac p-5 md:p-7">
          <div className="mx-auto flex h-[400px] max-w-[290px] flex-col overflow-hidden rounded-[34px] border-[7px] border-ink bg-white">
            <div className="flex items-center gap-2.5 border-b border-line px-4 py-3"><span className="grid size-9 place-items-center rounded-full bg-cobalt"><Mark color="#fff" className="w-5" /></span><p className="text-[15px] font-semibold leading-tight">HI-S dispatch</p></div>
            <div className="flex flex-1 flex-col justify-end gap-2 p-3">
              {run.steps.map(([, , m], i) => m && <p key={i} data-bubble={i} className={`max-w-[86%] rounded-[17px] px-3.5 py-2 text-[14.5px] leading-[1.35] ${m[0] === 'you' ? 'self-end rounded-br-[5px] bg-cobalt text-white' : 'self-start rounded-bl-[5px] bg-lilac'}`}>{m[1]}</p>)}
            </div>
          </div>
        </div>
        <div className="p-6 md:p-9">
          <p data-lane-name className="title text-[clamp(1.6rem,3vw,2.3rem)]">{run.lane}</p>
          <ol className="mt-6">
            {run.steps.map(([t, s], i) => (
              <li key={t} data-row className="relative flex gap-4 pb-4 last:pb-0">
                {i < run.steps.length - 1 && <><i className="absolute bottom-0 left-[11px] top-7 w-0.5 bg-line" /><i data-rail className="absolute bottom-0 left-[11px] top-7 w-0.5 origin-top bg-cobalt" /></>}
                <span className="relative z-10 size-6 shrink-0 rounded-full bg-line"><span data-tick className="block"><Check /></span></span>
                <div data-body className="min-w-0"><p className="font-semibold leading-6">{t}</p><p className="text-[15.5px] leading-[1.45] text-muted">{s}</p></div>
              </li>
            ))}
          </ol>
          <p className="mt-5 text-[14px] text-muted">Example loads, for illustration.</p>
        </div>
      </div>
    </div>
  );
}
