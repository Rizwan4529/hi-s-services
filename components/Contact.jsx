'use client';
import { useRef, useState } from 'react';
import { Button, Title } from './ui';
import { gsap, useGSAP, MOTION } from '@/lib/gsap';
import { equipment, phone } from '@/lib/site';

const chips = [['Empty in Memphis', '7%', '9%', -150], ['Take it.', '88%', '13%', -260], ['Home by Friday?', '86%', '47%', -90], ['Booked.', '3%', '36%', -210]];
/* There is no backend yet, so the form writes a text message the driver sends themselves.
   To email or store leads instead, replace the body of `submit`. */
export default function Contact() {
  const root = useRef(null), [msg, setMsg] = useState(''), [err, setErr] = useState(''), [copied, setCopied] = useState('');
  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      gsap.fromTo('[data-panel]', { clipPath: 'inset(9% 8% 9% 8% round 44px)' }, { clipPath: 'inset(0% 0% 0% 0% round 44px)', ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 92%', end: 'top 25%', scrub: 0.5 } });
      gsap.utils.toArray('[data-chip]').forEach(c => { gsap.fromTo(c, { y: 0 }, { y: +c.dataset.speed, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } }); gsap.from(c.firstChild, { scale: 0, duration: 0.8, ease: 'back.out(2)', scrollTrigger: { trigger: root.current, start: 'top 55%', once: true } }); });
      gsap.from('[data-form]', { y: 90, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '[data-form]', start: 'top 88%', once: true } });
    });
  }, { scope: root });
  const submit = e => {
    e.preventDefault(); const f = Object.fromEntries(new FormData(e.currentTarget));
    if (!f.name.trim()) { setErr('Add your name so we know who’s texting.'); setMsg(''); document.getElementById('f-name').focus(); return; }
    setErr(''); setCopied(''); setMsg([`Hi, this is ${f.name.trim()}. I run a ${f.equipment.toLowerCase()} and I’m looking for dispatch.`, f.mc.trim() && `My MC/DOT is ${f.mc.trim()}.`, f.lanes.trim() && `I like to run: ${f.lanes.trim()}.`].filter(Boolean).join(' '));
  };
  const copy = async () => { try { await navigator.clipboard.writeText(msg); setCopied('Copied'); } catch { setCopied('Select the text to copy it'); } };
  const field = 'mt-1.5 block h-13 w-full rounded-[14px] border-0 bg-mist px-4 text-[17px] font-normal text-ink placeholder:text-muted';
  return (
    <section id="contact" ref={root} className="px-3 pb-3 md:px-5 md:pb-5">
      <div data-panel className="relative overflow-hidden rounded-[44px] bg-cobalt px-5 py-24 text-center text-white md:py-32">
        {chips.map(([t, l, y, s]) => <span key={t} data-chip data-speed={s} aria-hidden="true" className="absolute hidden lg:block" style={{ left: `min(${l}, calc(100% - 190px))`, top: y }}><span className="block rounded-[20px] rounded-bl-[6px] bg-deep px-5 py-3 text-[17px]">{t}</span></span>)}
        <div className="relative mx-auto max-w-[900px]">
          <Title className="text-[clamp(2.7rem,7vw,6.2rem)]!">Your truck’s ready. Let’s load it.</Title>
          <a href={phone.tel} className="title mt-8 inline-block whitespace-nowrap rounded-full bg-apricot px-[0.7em] py-[0.36em] text-[clamp(1.7rem,4.6vw,3.4rem)] tabular-nums text-ink transition-colors hover:bg-white">{phone.label}</a>
          <form data-form onSubmit={submit} noValidate className="mx-auto mt-14 grid max-w-[760px] gap-5 rounded-[32px] bg-white p-6 text-left text-ink sm:grid-cols-2 sm:p-9">
            <p className="font-display text-[24px] font-semibold leading-tight tracking-[-0.02em] sm:col-span-2">Rather text? We’ll write it for you.</p>
            <label htmlFor="f-name" className="font-semibold">Your name<input id="f-name" name="name" autoComplete="name" className={field} aria-invalid={!!err} aria-describedby="f-err" /></label>
            <label htmlFor="f-mc" className="font-semibold">MC or DOT number<input id="f-mc" name="mc" placeholder="Optional" className={field} /></label>
            <label htmlFor="f-eq" className="font-semibold">Equipment<select id="f-eq" name="equipment" className={field}>{equipment.map(([k, n]) => <option key={k}>{n}</option>)}</select></label>
            <label htmlFor="f-lane" className="font-semibold">Where do you like to run?<input id="f-lane" name="lanes" placeholder="Southeast, home on weekends" className={field} /></label>
            <p id="f-err" role="alert" className="font-semibold text-[#b3261e] empty:hidden sm:col-span-2">{err}</p>
            <div className="sm:col-span-2"><Button type="submit" look="ink">Write my text</Button></div>
            {msg && <div aria-live="polite" className="rounded-[22px] bg-lilac p-6 sm:col-span-2"><p className="text-[18px] font-medium wrap-anywhere">{msg}</p><div className="mt-5 flex flex-wrap gap-3"><Button href={`${phone.sms}?&body=${encodeURIComponent(msg)}`}>Open in Messages</Button><Button type="button" look="white" onClick={copy}>{copied || 'Copy text'}</Button></div><p className="mt-4 text-[15px] text-muted">Send it to {phone.label}. Nothing goes out until you press send on your phone.</p></div>}
          </form>
        </div>
      </div>
    </section>
  );
}
