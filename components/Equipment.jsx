'use client';
import { useRef } from 'react';
import Rig from './Rig';
import { Title } from './ui';
import { gsap, useGSAP, WIDE } from '@/lib/gsap';
import { equipment } from '@/lib/site';

const skins = [
  ['bg-cobalt text-white', { '--a': '#ffb48f', '--b': '#fff', '--k': '#0b0e2c', '--g': '#e2e6ff' }],
  ['bg-lilac', { '--a': '#2f3cff', '--b': '#fff', '--k': '#0b0e2c', '--g': '#c9d0ff' }],
  ['bg-ink text-white', { '--a': '#7d88ff', '--b': '#ffb48f', '--k': '#4a5196', '--g': '#e2e6ff' }],
  ['bg-apricot', { '--a': '#2f3cff', '--b': '#fff', '--k': '#0b0e2c', '--g': '#e2e6ff' }],
  ['bg-lilac', { '--a': '#0b0e2c', '--b': '#2f3cff', '--k': '#3b4078', '--g': '#ffb48f' }],
  ['bg-cobalt text-white', { '--a': '#fff', '--b': '#c9d0ff', '--k': '#0b0e2c', '--g': '#ffb48f' }],
];
/* The section's height is the sideways distance: six 600px cards plus gaps, less the screen.
   Scroll down, the line-up drives sideways and the wheels turn with it. Swipe on a phone. */
export default function Equipment() {
  const root = useRef(null);
  useGSAP(() => {
    gsap.matchMedia().add(WIDE, () => {
      const track = root.current.querySelector('[data-track]'), far = () => track.scrollWidth - track.clientWidth;
      const move = gsap.to(track, { x: () => -far(), ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.8, invalidateOnRefresh: true } });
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
      <div className="flex flex-col justify-center gap-10 py-24 stage:sticky stage:top-0 stage:h-screen stage:gap-[5vh] stage:py-0 stage:pt-16">
        <div className="wrap"><Title>Six kinds of truck, one desk</Title></div>
        <div data-track className="no-bar flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 md:px-8 stage:gap-6 stage:overflow-visible stage:px-[max(32px,calc((100vw-1216px)/2))]">
          {equipment.map(([type, name, text], i) => (
            <article key={type} data-card style={skins[i][1]} className={`flex w-[84vw] max-w-[600px] shrink-0 snap-center flex-col overflow-hidden rounded-[34px] p-7 md:p-10 stage:h-[56vh] stage:min-h-[380px] stage:w-[600px] ${skins[i][0]}`}>
              <h3 data-in className="title text-[clamp(2.2rem,4vw,3.4rem)]">{name}</h3><p data-in className="mt-2 max-w-[34ch] text-[18px] leading-[1.45]">{text}</p>
              <div data-rig className="mt-auto pt-10"><Rig type={type} /></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
