import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, DrawSVGPlugin, MotionPathPlugin);
export { gsap, ScrollTrigger, SplitText, useGSAP };

export const MOTION = '(prefers-reduced-motion: no-preference)';
export const WIDE = '(min-width: 1024px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)';
