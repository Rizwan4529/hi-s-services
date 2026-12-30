'use client';
import { useRef } from 'react';
import { Title, money } from './ui';
import { gsap, useGSAP, MOTION } from '@/lib/gsap';
import { arc, dots, project, size } from '@/lib/usmap';
import { home, week } from '@/lib/site';

const stops = [home, ...week.map(w => w.at)].map(project);
const legs = week.map((_, i) => arc(stops[i], stops[i + 1], i === 3 ? 0.14 : 0.17));
const sum = k => week.reduce((a, w) => a + w[k], 0);
const field = dots.map(([x, y]) => `M${x} ${y}h.01`).join('');
const label = [[18, 34], [-14, 40], [-20, -22], [20, -18]]; // nudge for each city name

/* One week on the road. Scroll drives the truck round the loop and the totals up. */
export default function WeekMap() {
  const root = useRef(null);
  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      const q = gsap.utils.selector(root), o = { loaded: 0, empty: 0, pay: 0 }, out = k => q(`[data-${k}]`)[0];
      const show = () => { out('loaded').textContent = Math.round(o.loaded).toLocaleString('en-US'); out('empty').textContent = Math.round(o.empty); out('pay').textContent = money(o.pay); };
      const tl = gsap.timeline({ scrollTrigger: { trigger: '[data-stage]', start: 'top 15%', end: 'bottom bottom', scrub: 0.6 }, onUpdate: show });
      gsap.set(q('[data-leg]'), { drawSVG: '0%' }); gsap.set(q('[data-card]'), { opacity: 0.35 }); gsap.set(q('[data-stop]').slice(1), { scale: 0, transformOrigin: '50% 50%' });
      gsap.set(q('[data-truck]'), { x: stops[0][0], y: stops[0][1] });
      const t = { loaded: 0, empty: 0, pay: 0 };
      week.forEach((w, i) => {
        const path = q('[data-leg]')[i]; t.loaded += w.loaded; t.empty += w.empty; t.pay += w.pay;
        tl.to(q('[data-card]')[i], { opacity: 1, duration: 0.12 }, i).to(path, { drawSVG: '100%', duration: 0.8, ease: 'none' }, i)
          .to(q('[data-truck]'), { motionPath: { path, align: path, alignOrigin: [0.5, 0.5], autoRotate: true }, duration: 0.8, ease: 'none', immediateRender: false }, i)
          .to(o, { ...t, duration: 0.8, ease: 'none' }, i);
        if (q('[data-stop]')[i + 1]) tl.to(q('[data-stop]')[i + 1], { scale: 1, duration: 0.2, ease: 'back.out(3)' }, i + 0.72);
        tl.fromTo(q('[data-fill]')[i], { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: 'none' }, i);
      });
      tl.to(q('[data-ring]'), { attr: { r: 46 }, opacity: 0, duration: 0.3 }, 3.8).to({}, { duration: 0.25 });
      show();
      gsap.from(q('[data-field]'), { opacity: 0, scale: 0.94, transformOrigin: '50% 50%', duration: 1.4, ease: 'power3.out', scrollTrigger: { trigger: '[data-stage]', start: 'top 60%', once: true } });
    });
  }, { scope: root });

  return (
    <section id="week" ref={root} className="bg-ink text-white">
      <div className="wrap pt-24 md:pt-36"><Title className="max-w-[15ch]">We plan the week, not just the load</Title><p className="mt-6 max-w-[540px] text-[18px] leading-[1.55] text-[#c3c8ee]">The next pickup should be close to where you unload, and the last one should point you home.</p></div>
      <div data-stage className="motion-safe:h-[340vh]">
        <div className="wrap grid content-center gap-5 py-10 motion-safe:sticky motion-safe:top-0 motion-safe:h-svh lg:grid-cols-[1fr_380px] lg:items-center lg:gap-12">
          <svg viewBox={`0 0 ${size[0]} ${size[1]}`} className="w-full overflow-visible" role="img" aria-label="Map of a four-load loop from Atlanta to Dallas, Denver, Chicago and back to Atlanta">
            <path data-field d={field} stroke="#3a4180" strokeWidth="6.4" strokeLinecap="round" />
            {legs.map(d => <path key={d} data-leg d={d} fill="none" stroke="#7d88ff" strokeWidth="6" strokeLinecap="round" />)}
            <circle data-ring cx={stops[0][0]} cy={stops[0][1]} r="10" fill="none" stroke="#ffb48f" strokeWidth="4" />
            {stops.slice(0, 4).map(([x, y], i) => <g key={i}><circle data-stop cx={x} cy={y} r="11" fill={i ? '#fff' : '#ffb48f'} stroke="#0b0e2c" strokeWidth="5" /><text x={x + label[i][0]} y={y + label[i][1]} textAnchor={i === 2 ? 'end' : i === 1 ? 'end' : 'start'} fill="#fff" fontSize="31" fontWeight="600" className="font-display">{i ? week[i - 1].to : 'Atlanta, home'}</text></g>)}
            <g data-truck transform={`translate(${stops[0][0]} ${stops[0][1]})`}><rect x="-24" y="-11" width="33" height="22" rx="5" fill="#fff" /><path d="M11-11h7a7 7 0 0 1 7 7v8a7 7 0 0 1-7 7h-7z" fill="#ffb48f" /></g>
          </svg>
          <div>
            <ol className="grid grid-cols-2 gap-2 lg:grid-cols-1">
              {week.map(w => (
                <li key={w.day} data-card className="relative overflow-hidden rounded-[18px] bg-[#1a1f4d] px-4 py-3 lg:px-5 lg:py-4"><i data-fill className="absolute inset-x-0 bottom-0 h-1 origin-left bg-apricot" />
                  <div className="flex flex-wrap justify-between gap-x-3 font-semibold leading-tight"><span>{w.from} to {w.to}</span><span>{money(w.pay)}</span></div>
                  <p className="mt-1 text-[15px] leading-snug text-[#c3c8ee]">{w.day}, {w.empty} empty miles first</p></li>
              ))}
            </ol>
            <dl className="mt-4 grid grid-cols-3 gap-3 lg:mt-6">
              {[['pay', 'Week’s pay', money(sum('pay'))], ['loaded', 'Loaded miles', sum('loaded').toLocaleString('en-US')], ['empty', 'Empty miles', sum('empty')]].map(([k, l, v]) => <div key={k} className="flex flex-col-reverse"><dt className="text-[15px] text-[#c3c8ee]">{l}</dt><dd {...{ [`data-${k}`]: '' }} className={`title text-[clamp(1.7rem,3vw,2.4rem)] tabular-nums ${k === 'empty' ? 'text-apricot' : ''}`}>{v}</dd></div>)}
            </dl>
            <p className="mt-3 text-[14px] text-[#c3c8ee]">Example week. Pay and miles are for illustration.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
