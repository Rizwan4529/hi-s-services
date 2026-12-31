'use client';
import { useRef, useState } from 'react';
import Rig from './Rig';
import { Title } from './ui';
import { gsap, scrollPage, useGSAP, WIDE } from '@/lib/gsap';
import { equipment } from '@/lib/site';

const skins = [
  ['bg-teal text-white', { '--a': '#ffb48f', '--b': '#fff', '--k': '#071f24', '--g': '#dcefee' }],
  ['bg-mint', { '--a': '#0b6468', '--b': '#fff', '--k': '#071f24', '--g': '#bfe0de' }],
  ['bg-ink text-white', { '--a': '#5cc4c1', '--b': '#ffb48f', '--k': '#3d7f84', '--g': '#dcefee' }],
  ['bg-apricot', { '--a': '#0b6468', '--b': '#fff', '--k': '#071f24', '--g': '#dcefee' }],
  ['bg-mint', { '--a': '#071f24', '--b': '#0b6468', '--k': '#2b585d', '--g': '#ffb48f' }],
  ['bg-teal text-white', { '--a': '#fff', '--b': '#bfe0de', '--k': '#071f24', '--g': '#ffb48f' }],
];
/* The section's height is the sideways distance: six 600px cards plus gaps, less the screen.
   Scroll down, the line-up drives sideways and the wheels turn with it. Swipe on a phone. */
export default function Equipment() {
  const root = useRef(null), [on, setOn] = useState(0), last = equipment.length - 1;
  /* the names above the line-up: tap one to bring that truck in */
  const show = i => {
    const track = root.current.querySelector('[data-track]');
    if (matchMedia(WIDE).matches) scrollPage(root.current.getBoundingClientRect().top + scrollY + (i / last) * (root.current.offsetHeight - innerHeight) + 1);
    else track.scrollTo({ left: (i / last) * (track.scrollWidth - track.clientWidth), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  const swiped = e => { const t = e.currentTarget, far = t.scrollWidth - t.clientWidth; if (far > 0 && !matchMedia(WIDE).matches) setOn(Math.round((t.scrollLeft / far) * last)); };
  useGSAP(() => {
    gsap.matchMedia().add(WIDE, () => {
      const track = root.current.querySelector('[data-track]'), far = () => track.scrollWidth - track.clientWidth;
      const move = gsap.to(track, { x: () => -far(), ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.8, invalidateOnRefresh: true, onUpdate: s => setOn(Math.round(s.progress * last)) } });
      const roll = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom bottom', scrub: 0.8 } });
      gsap.utils.toArray('[data-wheel]').forEach(w => roll.to(w, { rotation: 1500, svgOrigin: w.dataset.hub, ease: 'none', duration: 1 }, 0));
      gsap.utils.toArray('[data-card]').forEach((c, i) => {
        if (i < 2) return;
        gsap.fromTo(c.querySelector('[data-rig]'), { xPercent: 70 }, { xPercent: 0, ease: 'power2.out', scrollTrigger: { trigger: c, containerAnimation: move, start: 'left 105%', end: 'left 45%', scrub: true } });
        gsap.from(c.querySelectorAll('[data-in]'), { y: 40, autoAlpha: 0, stagger: 0.09, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: c, containerAnimation: move, start: 'left 78%', toggleActions: 'play none none reverse' } });
      });
    });
  }, { scope: root });
  return (
    <section id="equipment" ref={root} className="overflow-clip bg-white stage:h-[calc(100vh+1.15*max(2504px,3784px-100vw))]">
      <div className="flex flex-col justify-center gap-10 py-24 stage:sticky stage:top-0 stage:h-screen stage:gap-[3.4vh] stage:py-0 stage:pt-16">
        <div className="wrap"><Title>Six kinds of truck, one desk</Title>
          <div className="mt-7 flex flex-wrap gap-2 stage:mt-[2.6vh]" role="group" aria-label="Jump to a truck">{equipment.map(([type, name], i) => <button key={type} type="button" aria-current={on === i} onClick={() => show(i)} className="min-h-11 rounded-full bg-mint px-5 text-[17px] font-semibold transition-colors hover:bg-line aria-[current=true]:bg-teal aria-[current=true]:text-white">{name}</button>)}</div>
        </div>
        <div data-track onScroll={swiped} className="no-bar flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 md:px-8 stage:gap-6 stage:overflow-visible stage:px-[max(32px,calc((100vw-1216px)/2))]">
          {equipment.map(([type, name, text], i) => (
            <article key={type} data-card style={skins[i][1]} className={`flex w-[84vw] max-w-[600px] shrink-0 snap-center flex-col overflow-hidden rounded-[34px] p-7 md:p-10 stage:h-[54vh] stage:min-h-[380px] stage:w-[600px] ${skins[i][0]}`}>
              <h3 data-in className="title text-[clamp(2.2rem,4vw,3.4rem)]">{name}</h3><p data-in className="mt-2 max-w-[34ch] text-[18px] leading-[1.45]">{text}</p>
              <div data-rig className="mt-auto pt-10"><Rig type={type} /></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
