import useMeta from '../components/seo';import Wa from '../components/Wa';import {services} from '../data/services';
export default function Services(){
useMeta('Services – AstroPrianka','Astrology, tarot, numerology and energy healing consultations. Message Prianka on WhatsApp to discuss what suits you.');
return <div className="mx-auto max-w-5xl px-5 py-12 md:py-16"><h1 className="text-4xl md:text-5xl">Services</h1>
<p className="mt-4 max-w-xl text-sm md:text-base text-night/70">Pricing, duration and scheduling are discussed directly with Prianka on WhatsApp.</p>
<div className="mt-10 md:mt-14 space-y-8">{services.map(s=>{const I=s.icon;return <section key={s.id} id={s.id} className="scroll-mt-24 rounded-2xl border border-gold/20 bg-dawn/25 p-6 md:p-10">
<div className="flex items-center gap-3 md:gap-4"><I className="text-golddeep shrink-0" size={28}/><h2 className="text-2xl md:text-4xl">{s.title}</h2></div>
<p className="mt-4 md:mt-5 max-w-2xl text-base md:text-lg leading-relaxed text-night/80">{s.intro}</p>
<div className="mt-6 grid gap-8 md:grid-cols-2"><div><h3 className="text-lg md:text-xl text-golddeep">What you can discuss</h3><ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-night/75">{s.topics.map(t=><li key={t}>{t}</li>)}</ul></div>
<div><h3 className="text-lg md:text-xl text-golddeep">How it works</h3><p className="mt-2 text-sm leading-relaxed text-night/75">{s.how}</p></div></div>
<Wa k={s.key} className="mt-6 md:mt-8">Enquire about {s.title}</Wa></section>})}</div></div>}
