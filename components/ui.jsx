'use client';
import { useRef } from 'react';
import { gsap, SplitText, useGSAP, MOTION } from '@/lib/gsap';

const looks = { cobalt: 'bg-cobalt text-white hover:bg-deep', apricot: 'bg-apricot text-ink hover:bg-white', white: 'bg-white text-ink hover:bg-lilac', ghost: 'text-white shadow-[inset_0_0_0_1.5px_rgb(255_255_255/.55)] hover:bg-white hover:text-ink', ink: 'bg-ink text-white hover:bg-cobalt' };
export function Button({ look = 'cobalt', className = '', href, ...props }) {
  const Tag = href ? 'a' : 'button';
  return <Tag href={href} {...props} className={`inline-flex min-h-13 items-center justify-center rounded-full px-7 text-[17px] font-semibold transition-[background-color,color,scale] duration-300 active:scale-[0.97] ${looks[look]} ${className}`} />;
}

/* Heading whose lines roll up from behind a mask */
export function Title({ children, className = '', as: Tag = 'h2' }) {
  const ref = useRef(null);
  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      const s = SplitText.create(ref.current, { type: 'lines', mask: 'lines', autoSplit: true, onSplit: x => gsap.from(x.lines, { yPercent: 112, duration: 1.1, stagger: 0.09, ease: 'expo.out', scrollTrigger: { trigger: ref.current, start: 'top 86%', once: true } }) });
      return () => s.revert();
    });
  });
  return <Tag ref={ref} className={`title text-[clamp(2.4rem,5.6vw,4.9rem)] [&>div]:-mb-[0.14em] [&>div]:pb-[0.14em] ${className}`}>{children}</Tag>;
}

export const Check = ({ className = 'bg-cobalt text-white' }) => (
  <span className={`grid size-6 shrink-0 place-items-center rounded-full ${className}`}><svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" /></svg></span>
);
export const money = v => `$${Math.round(v).toLocaleString('en-US')}`;
