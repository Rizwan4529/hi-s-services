'use client';
import { useRef } from 'react';
import HeroTruck from './HeroTruck';
import { Button } from './ui';
import { gsap, ScrollTrigger, SplitText, useGSAP, MOTION } from '@/lib/gsap';

/* Landscape strips are 1440 wide and drawn three times, so each can loop without a seam. */
const Strip = ({ speed, children }) => <g data-strip={speed}>{[-1, 0, 1, 2].map(k => <g key={k} transform={`translate(${k * 1440} 0)`}>{children}</g>)}</g>;
const pines = [[40, 1], [92, 0.72], [130, 1.15], [330, 0.8], [372, 1.1], [610, 0.7], [655, 1], [700, 1.25], [742, 0.8], [930, 1.1], [975, 0.75], [1190, 1], [1236, 1.3], [1284, 0.85], [1400, 0.7]];
const Pine = ({ x, s }) => <path transform={`translate(${x} 424) scale(${s})`} d="M0-92 17-62H9L24-36H14L31-8H4V6h-8V-8h-27L-14-36h-10L-9-62h-8z" />;
const Cloud = ({ x, y, s = 1 }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 0h150a17 17 0 0 0 0-34h-13a34 34 0 0 0-62-15 25 25 0 0 0-40 15H0A17 17 0 0 0 0 0z" />;

export default function Hero() {
  const root = useRef(null);
  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      const q = gsap.utils.selector(root), split = SplitText.create('h1', { type: 'words,lines', mask: 'lines' });
      gsap.timeline({ defaults: { ease: 'expo.out' } })
        .set('[data-hero]', { visibility: 'visible' })
        .from(split.words, { yPercent: 118, duration: 1.25, stagger: 0.07 }, 0.15)
        .from('[data-fade]', { autoAlpha: 0, y: 26, duration: 1, stagger: 0.1 }, 0.6)
        .from('[data-sun]', { y: 230, duration: 2.2, ease: 'power3.out' }, 0.1)
        .from('[data-rise]', { y: 150, duration: 1.7, stagger: 0.1, ease: 'power3.out' }, 0.1)
        .from('[data-enter]', { x: () => -innerWidth * 1.15, duration: 2.6, ease: 'power3.out' }, 0.45);

      /* the road rolls by on its own, and faster when you scroll */
      const drive = gsap.timeline();
      q('[data-strip]').forEach(s => drive.to(s, { x: -1440, duration: 1440 / +s.dataset.strip, repeat: -1, ease: 'none' }, 0));
      q('[data-roll]').forEach(w => drive.to(w, { rotation: 360, svgOrigin: w.dataset.hub, duration: 0.75, repeat: -1, ease: 'none' }, 0));
      q('[data-puff]').forEach((p, i) => drive.fromTo(p, { attr: { cx: 699, cy: 4, r: 5 }, opacity: 0.55 }, { attr: { cx: 560, cy: -46, r: 26 }, opacity: 0, duration: 1.9, repeat: -1, ease: 'power1.out' }, i * 0.63));
      drive.to(q('[data-body]'), { y: 2.2, duration: 0.24, repeat: -1, yoyo: true, ease: 'sine.inOut' }, 0);
      let rest;
      ScrollTrigger.create({ trigger: root.current, start: 'top top', end: 'bottom top', onToggle: s => (s.isActive ? drive.play() : drive.pause()), onUpdate: s => { gsap.to(drive, { timeScale: gsap.utils.clamp(1, 3.5, 1 + Math.abs(s.getVelocity()) / 700), duration: 0.3, overwrite: true }); clearTimeout(rest); rest = setTimeout(() => gsap.to(drive, { timeScale: 1, duration: 1.2, overwrite: true }), 150); } });

      /* scrolling sends the truck off to work and lets the sun go down */
      gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.5 } })
        .to('[data-leave]', { x: () => innerWidth * 0.85, ease: 'power1.in', duration: 1 }, 0)
        .to('[data-set]', { y: 170, duration: 1 }, 0)
        .to('[data-copy]', { yPercent: 32, autoAlpha: 0, duration: 0.6 }, 0)
        .fromTo(root.current, { clipPath: 'inset(0% 0% 0% 0% round 0px)' }, { clipPath: 'inset(0% 2.5% 0% 2.5% round 48px)', duration: 1 }, 0);
      return () => { clearTimeout(rest); split.revert(); };
    });
  }, { scope: root });

  return (
    <section id="top" ref={root} className="relative flex min-h-[max(100svh,700px)] flex-col overflow-hidden bg-teal [--h:max(58svh,400px)]">
      <svg viewBox="0 0 1440 520" preserveAspectRatio="xMidYMax slice" className="absolute inset-x-0 bottom-0 h-(--h) w-full overflow-visible" aria-hidden="true">
        <g data-set><g data-sun><circle cx="980" cy="268" r="236" fill="#126f73" /><circle cx="980" cy="268" r="184" fill="#1a7b7f" /><circle cx="980" cy="268" r="130" fill="#ffb48f" /></g></g>
        <g fill="#1a7b7f"><Strip speed={9}><Cloud x={150} y={150} /><Cloud x={610} y={92} s={0.7} /><Cloud x={1190} y={170} s={0.85} /></Strip></g>
        <g data-rise fill="#09565a"><Strip speed={16}><path d="M0 330 90 270l70 44L300 190l96 92 60-40 130 100 110-78 84 52 150-132 92 84 66-44 120 100 90-58 142 64v220H0z" /></Strip></g>
        <g data-rise fill="#07474b"><Strip speed={34}><path d="M0 366C120 300 230 322 340 352S560 398 690 346s240-40 350 2 260 62 400 18v160H0z" /></Strip></g>
        <g data-rise fill="#06373b"><Strip speed={85}>{pines.map(([x, s]) => <Pine key={x} x={x} s={s} />)}<path d="M0 408c200-26 380 14 720 2s520-24 720-2v120H0z" /></Strip></g>
        <path d="M-2000 432h5440v100h-5440z" fill="#071f24" /><path d="M-2000 432h5440v5h-5440z" fill="#3f8a8d" />
        <g fill="#bfe0de"><Strip speed={300}>{[0, 1, 2, 3, 4, 5, 6, 7].map(i => <rect key={i} x={i * 180} y="497" width="84" height="6" rx="3" />)}</Strip></g>
        <Strip speed={300}><path d="M1090 352v82" stroke="#bfe0de" strokeWidth="7" /><rect x="1012" y="298" width="156" height="62" rx="10" fill="#1a7b7f" stroke="#dcefee" strokeWidth="5" /><text x="1090" y="338" textAnchor="middle" fontSize="27" fontWeight="600" fill="#fff" className="font-display">Next load</text>{[200, 560, 920, 1300].map(x => <path key={x} d={`M${x} 410v24`} stroke="#bfe0de" strokeWidth="6" strokeLinecap="round" />)}</Strip>
      </svg>
      <div data-leave className="absolute inset-x-0 bottom-[max(2.3vw,calc(var(--h)*.063))] will-change-transform"><div data-enter data-hero className="mx-auto w-[min(94vw,900px,96svh)]"><HeroTruck /></div></div>

      <div data-copy className="wrap relative pt-[clamp(6.5rem,14svh,9rem)] text-center text-white">
        <h1 data-hero className="title mx-auto text-[clamp(2.8rem,min(8.2vw,12.4svh),7.4rem)] leading-[0.98]!">You run the road. <br />We run the desk.</h1>
        <p data-hero data-fade className="mx-auto mt-4 max-w-[620px] text-[18px] leading-[1.45] md:text-[20px]">HI-S Services finds your loads, pushes the rate and handles the paperwork, 24/7. You approve every load.</p>
        <div data-hero data-fade className="mt-5 flex flex-wrap justify-center gap-3"><Button href="#contact" look="apricot">Set up your truck</Button><Button href="#live" look="white">See what we do</Button></div>
      </div>
    </section>
  );
}
