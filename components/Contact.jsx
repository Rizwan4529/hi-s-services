'use client';
import { useRef, useState } from 'react';
import { Button, Title } from './ui';
import { gsap, useGSAP, MOTION } from '@/lib/gsap';
import { emails, equipment, office, phone, topics } from '@/lib/site';

const chips = [['Empty in Memphis', '6%', '7%', -110], ['Take it.', '88%', '10%', -170], ['Home by Friday?', '84%', '25%', -60], ['Booked.', '3%', '22%', -140]];
/* There is no backend yet, so the form writes the message and the visitor sends it from their own phone or email.
   To deliver it straight to an inbox or CRM instead, replace the body of `submit`. */
export default function Contact() {
  const root = useRef(null), [msg, setMsg] = useState(''), [err, setErr] = useState(''), [copied, setCopied] = useState(''), [topic, setTopic] = useState(topics[0]);
  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      gsap.fromTo('[data-panel]', { clipPath: 'inset(9% 8% 9% 8% round 44px)' }, { clipPath: 'inset(0% 0% 0% 0% round 44px)', ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 92%', end: 'top 25%', scrub: 0.5 } });
      gsap.utils.toArray('[data-chip]').forEach(c => { gsap.fromTo(c, { y: 0 }, { y: +c.dataset.speed, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } }); gsap.from(c.firstChild, { scale: 0, duration: 0.8, ease: 'back.out(2)', scrollTrigger: { trigger: root.current, start: 'top 55%', once: true } }); });
      gsap.from('[data-form]', { y: 90, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '[data-form]', start: 'top 88%', once: true } });
    });
  }, { scope: root });
  const submit = e => {
    e.preventDefault(); const f = Object.fromEntries(new FormData(e.currentTarget)), v = k => (f[k] || '').trim();
    const stop = (id, text) => { setErr(text); setMsg(''); document.getElementById(id).focus(); };
    if (!v('name')) return stop('f-name', 'Add your name so we know who’s writing.');
    if (topic.id !== 'dispatch' && !v('note')) return stop('f-note', topic.id === 'feedback' ? 'Add your feedback first.' : 'Add your question first.');
    const intro = { dispatch: `Hi, this is ${v('name')}. I run a ${v('equipment').toLowerCase()} and I’m looking for dispatch.`, question: `Hi, this is ${v('name')}. I have a question:`, feedback: `Hi, this is ${v('name')}. Some feedback for you:` }[topic.id];
    setErr(''); setCopied(''); setMsg([intro, topic.id === 'dispatch' && v('mc') && `My MC/DOT is ${v('mc')}.`, v('note') && (topic.id === 'dispatch' ? `I like to run: ${v('note')}` : v('note')), v('reach') && `Reach me at ${v('reach')}.`].filter(Boolean).join(' '));
  };
  const pick = t => { setTopic(t); setMsg(''); setErr(''); };
  const copy = async () => { try { await navigator.clipboard.writeText(msg); setCopied('Copied'); } catch { setCopied('Select the text to copy it'); } };
  const field = 'mt-1.5 block h-13 w-full rounded-[14px] border-0 bg-mist px-4 text-[17px] font-normal text-ink placeholder:text-muted';
  const head = 'font-display text-[26px] font-semibold leading-tight tracking-[-0.02em]', link = 'w-fit underline decoration-apricot decoration-2 underline-offset-[5px] transition-colors hover:text-apricot wrap-anywhere';
  return (
    <section id="contact" ref={root} className="px-3 pb-3 md:px-5 md:pb-5">
      <div data-panel className="relative overflow-hidden rounded-[44px] bg-teal px-5 py-24 text-center text-white md:py-32">
        {chips.map(([t, l, y, s]) => <span key={t} data-chip data-speed={s} aria-hidden="true" className="absolute hidden lg:block" style={{ left: `min(${l}, calc(100% - 190px))`, top: y }}><span className="block rounded-[20px] rounded-bl-[6px] bg-deep px-5 py-3 text-[17px]">{t}</span></span>)}
        <div className="relative mx-auto max-w-[1120px]">
          <Title className="mx-auto max-w-[900px] text-[clamp(2.7rem,7vw,6.2rem)]!">Your truck’s ready. Let’s load it.</Title>
          <div className="mt-14 grid gap-12 text-left md:mt-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
            <div className="grid content-start gap-9 text-[18px]">
              <div><h3 className={head}>Open 24/7</h3><p className="mt-1">Nights, weekends and holidays. Call or text.</p><a href={phone.tel} className="title mt-5 inline-block whitespace-nowrap rounded-full bg-apricot px-[0.7em] py-[0.36em] text-[clamp(1.7rem,3.1vw,2.5rem)] tabular-nums text-ink transition-colors hover:bg-white">{phone.label}</a></div>
              <div><h3 className={head}>Email</h3>{emails.map(e => <a key={e} href={`mailto:${e}`} className={`mt-1 block ${link}`}>{e}</a>)}</div>
              <div><h3 className={head}>Office</h3><address className="mt-1 not-italic">{office.lines.map(l => <span key={l} className="block">{l}</span>)}</address><a href={office.map} target="_blank" rel="noopener noreferrer" className={`mt-2 block font-semibold ${link}`}>Get directions</a></div>
            </div>
            <form data-form onSubmit={submit} noValidate className="grid content-start gap-5 rounded-[32px] bg-white p-6 text-ink sm:grid-cols-2 sm:p-9">
              <h3 className={`${head} sm:col-span-2`}>What’s on your mind?</h3>
              <fieldset className="flex flex-wrap gap-2 sm:col-span-2"><legend className="sr-only">What is this about?</legend>
                {topics.map(t => <label key={t.id} className="flex min-h-11 cursor-pointer items-center rounded-full bg-mint px-5 font-semibold transition-colors hover:bg-line has-checked:bg-teal has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-apricot"><input type="radio" name="topic" value={t.id} checked={topic.id === t.id} onChange={() => pick(t)} className="sr-only" />{t.label}</label>)}
              </fieldset>
              <label htmlFor="f-name" className="font-semibold">Your name<input id="f-name" name="name" autoComplete="name" className={field} aria-invalid={!!err} aria-describedby="f-err" /></label>
              <label htmlFor="f-reach" className="font-semibold">Your phone or email<input id="f-reach" name="reach" placeholder="Optional" className={field} /></label>
              {topic.id === 'dispatch' && <><label htmlFor="f-eq" className="font-semibold">Your truck<select id="f-eq" name="equipment" className={field}>{equipment.map(([k, n]) => <option key={k}>{n}</option>)}</select></label>
              <label htmlFor="f-mc" className="font-semibold">MC or DOT number<input id="f-mc" name="mc" placeholder="Optional" className={field} /></label></>}
              <label htmlFor="f-note" className="font-semibold sm:col-span-2">{topic.ask}<textarea id="f-note" name="note" rows={topic.id === 'dispatch' ? 2 : 4} placeholder={topic.hint} aria-describedby="f-err" className={`${field} h-auto! resize-y py-3.5`} /></label>
              <p id="f-err" role="alert" className="font-semibold text-[#b3261e] empty:hidden sm:col-span-2">{err}</p>
              <div className="sm:col-span-2"><Button type="submit" look="ink">Write my message</Button></div>
              {msg && <div aria-live="polite" className="rounded-[22px] bg-mint p-6 sm:col-span-2"><p className="whitespace-pre-line text-[18px] font-medium wrap-anywhere">{msg}</p><div className="mt-5 flex flex-wrap gap-3"><Button href={`${phone.sms}?&body=${encodeURIComponent(msg)}`}>Send as a text</Button><Button href={`mailto:${emails[0]}?subject=${encodeURIComponent(`${topic.label} (website)`)}&body=${encodeURIComponent(msg)}`} look="white">Send as an email</Button><Button type="button" look="white" onClick={copy}>{copied || 'Copy it'}</Button></div><p className="mt-4 text-[15px] text-muted">This opens your own messages or email app. Nothing goes out until you press send there.</p></div>}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
