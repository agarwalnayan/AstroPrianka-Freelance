import useMeta from '../components/seo';import Wa from '../components/Wa';import Placeholder from '../components/Placeholder';import {images} from '../data/site';
const approach=[['Astrology','Reading the birth chart as a map for reflection.'],['Tarot','Using cards to open up questions and perspective.'],['Numerology','Exploring the numbers connected to your name and birth date.'],['Energy healing','Offering a calm space for rest and balance.']];
export default function About(){
useMeta(
  'About Prianka – AstroPrianka',
  "Learn about AstroPrianka and Prianka's approach to astrology and spiritual consultations."
);
return <div className="mx-auto max-w-6xl px-5 py-12 md:py-16">
<div className="grid items-start gap-10 md:grid-cols-[1fr_1.3fr]">
<Placeholder src={images.profile} alt="Portrait of Prianka" label="Prianka's profile photo (add in src/data/site.js)" className="aspect-[3/4] w-full max-w-[280px] mx-auto md:mx-0 rounded-2xl"/>
<div><h1 className="text-4xl md:text-5xl">About Prianka</h1>
<p className="mt-6 text-base md:text-lg leading-relaxed text-night/80">[Editable placeholder] Introduce Prianka here in her own words: who she is, what drew her to astrology and spiritual practice, and what she hopes clients take away from a conversation.</p>
<h2 className="mt-8 md:mt-10 text-2xl md:text-3xl">Her journey</h2><p className="mt-3 leading-relaxed text-night/70">[Editable placeholder] Add Prianka's professional journey here. Only include qualifications, experience and achievements once she has confirmed them.</p>
<h2 className="mt-8 md:mt-10 text-2xl md:text-3xl">Consultation philosophy</h2><p className="mt-3 leading-relaxed text-night/70">Consultations are intended as respectful, one-to-one conversations. Prianka can explain how a session works and answer questions before you decide whether to proceed.</p></div></div>
<h2 className="mt-16 md:mt-20 text-2xl md:text-3xl">Her approach</h2>
<div className="mt-6 grid gap-5 sm:grid-cols-2">{approach.map(([t,d])=><div key={t} className="rounded-2xl border border-gold/20 p-6"><h3 className="text-xl md:text-2xl">{t}</h3><p className="mt-2 text-sm text-night/70">{d}</p></div>)}</div>
<div className="mt-12 md:mt-16 text-center"><Wa>Talk to Prianka on WhatsApp</Wa></div></div>}
