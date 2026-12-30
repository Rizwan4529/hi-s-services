'use client';
import { useRef } from 'react';
import LiveDesk from './LiveDesk';
import { Button } from './ui';
import { gsap, SplitText, useGSAP, MOTION } from '@/lib/gsap';

/* Lanes behind the headline: quiet lines with a few loads running along them */
const lanes = ['M-40 210C260 90 420 330 720 220S1180 60 1480 190', 'M-40 420C200 520 470 330 760 430s470 130 720-20', 'M-40 640C300 560 520 760 820 640s420-60 660 30'];

/* The first hero, kept for reference. To bring it back, swap the two imports in app/page.js. */
export default function HeroDesk() {
  const root = useRef(null);
  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      const split = SplitText.create('h1', { type: 'words,lines', mask: 'lines' });
      gsap.timeline({ defaults: { ease: 'expo.out' } })
        .set('[data-hero]', { visibility: 'visible' })
        .from('[data-lane]', { drawSVG: '0%', duration: 2.4, stagger: 0.2, ease: 'power2.inOut' }, 0)
        .from(split.words, { yPercent: 118, duration: 1.25, stagger: 0.07 }, 0.15)
        .from('[data-fade]', { autoAlpha: 0, y: 26, duration: 1, stagger: 0.1 }, 0.65)
        .from('[data-window]', { autoAlpha: 0, y: 110, duration: 1.5 }, 0.8);
      gsap.utils.toArray('[data-run]').forEach((dot, i) => { const path = root.current.querySelectorAll('[data-lane]')[i]; gsap.fromTo(dot, { autoAlpha: 0 }, { autoAlpha: 1, delay: 2, duration: 0.6 }); gsap.to(dot, { motionPath: { path, align: path, alignOrigin: [0.5, 0.5] }, duration: 13 + i * 4, delay: i * 1.6, repeat: -1, ease: 'none' }); });
      /* the window lies back, then settles flat as you scroll to it */
      gsap.fromTo('[data-tilt]', { rotateX: 22, scale: 0.9, transformPerspective: 1500, transformOrigin: '50% 0%' }, { rotateX: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: '[data-window]', start: 'top 95%', end: 'top 18%', scrub: 0.6 } });
      /* the blue field pulls in from the edges as you leave */
      gsap.fromTo('[data-field]', { clipPath: 'inset(0% 0% 0% 0% round 0px)' }, { clipPath: 'inset(0% 2.5% 0% 2.5% round 48px)', ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom 60%', scrub: true } });
      gsap.to('[data-copy]', { yPercent: -14, autoAlpha: 0.15, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: '45% top', scrub: true } });
      return () => split.revert();
    });
  }, { scope: root });

  return (
    <section id="top" ref={root} className="relative overflow-hidden pb-24 pt-32 md:pt-40">
      <div data-field aria-hidden="true" className="absolute inset-x-0 top-0 h-[calc(100%-320px)] bg-cobalt will-change-[clip-path] md:h-[calc(100%-400px)]">
        <svg viewBox="0 0 1440 820" preserveAspectRatio="xMidYMin slice" className="absolute inset-0 h-full w-full" fill="none">
          {lanes.map(d => <path key={d} data-lane d={d} stroke="#5a66ff" strokeWidth="3" />)}
          {lanes.map(d => <rect key={d} data-run width="30" height="11" rx="5.5" fill="#8791ff" className="invisible" />)}
        </svg>
      </div>
      <div data-copy className="wrap relative text-center text-white">
        <h1 data-hero className="title mx-auto text-[clamp(2.9rem,8.6vw,7.6rem)] leading-[0.98]!">You run the road. <br />We run the desk.</h1>
        <p data-hero data-fade className="mx-auto mt-6 max-w-[600px] text-[18px] leading-[1.5] md:text-[21px]">HI-S Services dispatches for owner-operators and small fleets. We find the load, push the rate and handle the paperwork. You approve every load.</p>
        <div data-hero data-fade className="mt-8 flex flex-wrap justify-center gap-3"><Button href="#contact" look="apricot">Set up your truck</Button><Button href="#desk" look="ghost">See what we do</Button></div>
      </div>
      <div data-hero data-window className="wrap relative mt-14 md:mt-20"><div data-tilt className="mx-auto max-w-[1080px] will-change-transform"><LiveDesk /></div></div>
    </section>
  );
}
