import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, DrawSVGPlugin, MotionPathPlugin);
export { gsap, ScrollTrigger, SplitText, useGSAP };

/* SmoothScroll puts its Lenis instance here, so a button can scroll the page smoothly too. */
export const page = { lenis: null };
export const scrollPage = y => (page.lenis ? page.lenis.scrollTo(y) : window.scrollTo(0, y));

export const MOTION = '(prefers-reduced-motion: no-preference)';
export const WIDE = '(min-width: 1024px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)';
