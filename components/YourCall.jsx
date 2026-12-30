'use client';
import { useRef } from 'react';
import { gsap, SplitText, useGSAP, MOTION } from '@/lib/gsap';

/* The no-forced-dispatch promise, read out loud by your scroll */
export default function YourCall() {
  const root = useRef(null);
  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      const s = SplitText.create('[data-say]', { type: 'words' });
      gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.4 } })
        .fromTo(s.words, { opacity: 0.16 }, { opacity: 1, stagger: 0.1, duration: 0.3, ease: 'none' }).to({}, { duration: 0.5 });
      gsap.fromTo('[data-panel]', { clipPath: 'inset(6% 5% 0% 5% round 56px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 90%', end: 'top 10%', scrub: true } });
      return () => s.revert();
    });
  }, { scope: root });
  return (
    <section ref={root} aria-label="No forced dispatch" className="bg-ink motion-safe:h-[260vh]">
      <div data-panel className="grid items-center bg-apricot py-24 motion-safe:sticky motion-safe:top-0 motion-safe:h-svh motion-safe:py-0">
        <p data-say className="wrap title text-[clamp(2.3rem,6.3vw,5.9rem)] leading-[1.05]!">It’s your truck and your authority. If the money, the miles or the weather look wrong, say no. We won’t argue. We’ll go find another one.</p>
      </div>
    </section>
  );
}
