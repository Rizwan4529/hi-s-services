'use client';
import { useRef } from 'react';
import { Check, Title } from './ui';
import { gsap, useGSAP, MOTION, WIDE } from '@/lib/gsap';
import { desk } from '@/lib/site';

const Rate = () => (
  <div className="grid gap-3">
    {[['them', 'I’ve got $1,800 on it.'], ['us', 'He’s 12 miles out and can load at 8. $2,200.'], ['them', 'Best I can do is $2,050.'], ['us', 'Let me check with the driver.']].map(([w, t]) => <p key={t} data-bit className={`max-w-[84%] rounded-[20px] px-5 py-3 text-[17px] leading-snug ${w === 'us' ? 'justify-self-end rounded-br-[6px] bg-cobalt text-white' : 'justify-self-start rounded-bl-[6px] bg-white'}`}>{t}</p>)}
    <div data-bit className="mt-2 flex items-end justify-between rounded-[20px] bg-ink p-5 text-white"><span className="text-[16px]">Opened at $1,800</span><b className="title text-[44px] leading-none!">$2,050</b></div>
  </div>
);
const Credit = () => (
  <div className="rounded-[24px] bg-white p-6">
    <p className="font-semibold">Average days to pay</p>
    {[['Broker A', 24, 'bg-cobalt'], ['Broker B', 38, 'bg-cobalt'], ['Broker C', 71, 'bg-apricot']].map(([n, d, c]) => <div key={n} data-bit className="mt-6"><div className="flex items-baseline justify-between"><span>{n}</span><b className="title text-[32px]">{d}</b></div><div className="mt-2 h-4 rounded-full bg-lilac"><i data-grow className={`block h-full origin-left rounded-full ${c}`} style={{ width: `${(d / 71) * 100}%` }} /></div></div>)}
    <p data-bit className="mt-6 rounded-[14px] bg-ink px-4 py-3 text-[16px] text-white">Broker C skipped. Too slow to pay.</p>
  </div>
);
const Packet = () => (
  <div className="rounded-[24px] bg-white p-6">
    <p className="font-semibold">Carrier packet</p>
    {['Operating authority', 'W-9', 'Certificate of insurance', 'Broker-carrier agreement'].map(t => <p key={t} data-bit className="mt-3 flex items-center gap-3 rounded-[14px] bg-mist px-4 py-3.5"><Check />{t}</p>)}
    <p data-bit className="mt-4 rounded-full bg-cobalt py-3.5 text-center font-semibold text-white">Sent to the broker</p>
  </div>
);
const Bill = () => (
  <div className="relative h-[400px]">
    {[['Rate confirmation', 'bg-white', -4], ['Bill of lading', 'bg-white', 2.5], ['Proof of delivery', 'bg-white', -2]].map(([t, c, r], i) => <div key={t} data-bit className="absolute inset-x-0 top-0" style={{ top: i * 62 }}><div className={`mx-auto h-[200px] w-[86%] rounded-[20px] p-5 shadow-[0_8px_30px_-8px_rgb(11_14_44/.25)] ${c}`} style={{ transform: `rotate(${r}deg)` }}><b>{t}</b><i className="mt-4 block h-2 w-3/4 rounded bg-lilac" /><i className="mt-3 block h-2 w-1/2 rounded bg-lilac" /></div></div>)}
    <div data-bit className="absolute inset-x-0" style={{ top: 190 }}><div className="mx-auto w-[86%] rotate-2 rounded-[20px] bg-ink p-6 text-white shadow-[0_18px_40px_-10px_rgb(11_14_44/.5)]"><p>Invoice</p><b className="title mt-3 block text-[46px] leading-none!">$2,050</b><p className="mt-5 flex items-center gap-2.5 font-semibold"><Check className="bg-apricot text-ink" />Ready to send</p></div></div>
  </div>
);
const art = [Rate, Credit, Packet, Bill];

const Copy = ({ d }) => (
  <><h3 className="title text-[clamp(2.1rem,4.2vw,3.7rem)]">{d.title}</h3><p className="mt-5 max-w-[480px] text-[18px] leading-[1.55] text-muted">{d.text}</p><ul className="mt-7 grid gap-3">{d.points.map(p => <li key={p} className="flex items-center gap-3 font-medium"><Check />{p}</li>)}</ul></>
);

export default function DeskStage() {
  const root = useRef(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    /* wide screens: one held stage, four jobs play through it */
    mm.add(WIDE, () => {
      const texts = gsap.utils.toArray('[data-text]'), arts = gsap.utils.toArray('[data-art]'), n = desk.length;
      gsap.set(texts.slice(1), { autoAlpha: 0, y: 70 }); gsap.set(arts.slice(1), { autoAlpha: 0 });
      const tl = gsap.timeline({ defaults: { ease: 'power3.inOut', duration: 0.5 }, scrollTrigger: { trigger: '[data-desk]', start: 'top top', end: 'bottom bottom', scrub: 0.7 } });
      arts.forEach((a, i) => {
        const bits = a.querySelectorAll('[data-bit]'), grow = a.querySelectorAll('[data-grow]');
        if (i) { tl.to(texts[i - 1], { autoAlpha: 0, y: -70 }, i - 0.5).to(arts[i - 1], { autoAlpha: 0, y: -90, rotate: -4, scale: 0.92 }, i - 0.5).to(texts[i], { autoAlpha: 1, y: 0 }, i - 0.28).set(a, { autoAlpha: 1 }, i - 0.24); tl.to('[data-disc]', { rotate: i * 90, duration: 0.6 }, i - 0.45); }
        tl.from(bits, { y: 90, autoAlpha: 0, scale: 0.9, stagger: 0.06, duration: 0.34, ease: 'back.out(1.5)' }, i ? i - 0.22 : 0.02);
        if (grow.length) tl.from(grow, { scaleX: 0, duration: 0.4, stagger: 0.06, ease: 'power2.out' }, i - 0.05);
      });
      tl.fromTo('[data-progress]', { scaleY: 0 }, { scaleY: 1, ease: 'none', duration: n - 0.4 }, 0).to({}, { duration: 0.2 });
    });
    mm.add(`${MOTION} and (max-width: 1023px)`, () => { gsap.utils.toArray('[data-m]').forEach(el => gsap.from(el.querySelectorAll('[data-bit]'), { y: 40, autoAlpha: 0, stagger: 0.12, duration: 0.7, ease: 'back.out(1.4)', scrollTrigger: { trigger: el.querySelector('[data-mart]'), start: 'top 78%', once: true } })); });
  }, { scope: root });

  return (
    <section id="desk" ref={root} className="bg-mist">
      <div className="wrap pb-6 pt-24 md:pt-32"><Title className="max-w-[14ch]">Four jobs you can stop doing in the cab</Title></div>
      <div data-desk className="hidden h-[480vh] stage:block">
        <div className="wrap sticky top-0 grid h-screen grid-cols-[6px_1fr_minmax(0,500px)] items-center gap-14">
          <div className="h-[300px] w-1.5 overflow-hidden rounded-full bg-lilac"><i data-progress className="block h-full origin-top rounded-full bg-cobalt" /></div>
          <div className="relative h-[440px]">{desk.map(d => <div key={d.title} data-text className="absolute inset-0 flex flex-col justify-center"><Copy d={d} /></div>)}</div>
          <div className="relative grid h-[600px] place-items-center">
            <div data-disc aria-hidden="true" className="absolute aspect-square w-[108%] rounded-[34%] bg-lilac" />
            {art.map((A, i) => <div key={i} data-art className="absolute w-[400px]"><A /></div>)}
          </div>
        </div>
      </div>
      <div className="wrap grid gap-20 pb-24 pt-10 stage:hidden">
        {desk.map((d, i) => { const A = art[i]; return <div key={d.title} data-m className="grid items-center gap-9 md:grid-cols-2"><div><Copy d={d} /></div><div data-mart className="rounded-[30px] bg-lilac p-5 sm:p-8"><A /></div></div>; })}
      </div>
    </section>
  );
}
