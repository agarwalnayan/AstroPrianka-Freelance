import {Link} from 'react-router-dom';import {ArrowRight,ShieldCheck,User,Heart,Smartphone,HeartHandshake as HandHeart} from 'lucide-react';
import useMeta from '../components/seo';import Wa from '../components/Wa';import Wheel from '../components/Wheel';import Placeholder from '../components/Placeholder';
import {services} from '../data/services';import {images} from '../data/site';
const why=[[User,'Personalised consultations','Every session is shaped around you and your questions.'],[Heart,'Individual attention','One-to-one conversations, never a script.'],[ShieldCheck,'Respectful conversations','Your questions are approached with care and without judgement.'],[Smartphone,'Easy online consultation','Talk from wherever you are, through WhatsApp.'],[HandHeart,'Supportive and respectful','A kind, non-judgemental approach.']];
const steps=[['Explore the services','Read about each consultation and choose what fits.'],['Connect through WhatsApp','Send Prianka a message with one tap.'],['Discuss and schedule directly','Talk through your consultation and agree a time together.']];
export default function Home(){
useMeta('AstroPrianka – Astrology, Tarot, Numerology & Energy Healing','Personal astrology, tarot, numerology and energy healing consultations with Prianka. Start a conversation on WhatsApp.');
return <>
<section className="relative overflow-hidden bg-gradient-to-b from-gold via-gold to-dawn">
<div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-[1.2fr_1fr] md:py-28 z-10">
<div className="rise"><h1 className="text-4xl leading-[1.1] md:text-7xl">Find clarity.<br/>Discover your path.<br/>Embrace your energy.</h1>
<p className="mt-6 max-w-lg text-base md:text-lg text-night/75">AstroPrianka offers personal astrology and spiritual consultations for people looking for perspective, self-awareness and a calmer way forward.</p>
<div className="mt-9 flex flex-wrap gap-4"><Wa variant="invert">Consult on WhatsApp</Wa><Link to="/services" className="inline-flex items-center gap-2 rounded-full border border-night/40 px-6 py-3 text-sm font-semibold hover:border-night">Explore services <ArrowRight size={16}/></Link></div></div>
<div className="relative mx-auto aspect-[4/5] w-full max-w-[280px] md:max-w-sm"><Wheel className="absolute -right-16 -top-16 w-[120%] opacity-80 md:-right-32 md:-top-32"/><Placeholder src={images.heroPortrait} alt="Portrait of Prianka" label="Hero portrait of Prianka (add in src/data/site.js)" className="w-full h-full rounded-t-full relative z-10"/></div></div></section>

<section className="mx-auto max-w-3xl px-5 py-16 md:py-20 text-center"><h2 className="text-3xl md:text-4xl">A conversation, not a prediction</h2>
<p className="mt-5 text-lg leading-relaxed text-night/75">Prianka helps individuals explore clarity, self-awareness and personal growth through spiritual consultations. Her sessions are unhurried, respectful and built around what matters to you.</p>
<Link to="/about" className="mt-6 inline-flex items-center gap-2 text-golddeep hover:underline">Read about Prianka <ArrowRight size={16}/></Link></section>

<section className="bg-dawn/30 py-16 md:py-20"><div className="mx-auto max-w-6xl px-5"><h2 className="text-3xl md:text-4xl">Services</h2>
<div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{services.map(s=>{const I=s.icon;return <article key={s.id} className="flex flex-col rounded-2xl border border-gold/20 bg-ivory p-7 transition-colors hover:border-gold/60">
<I className="text-golddeep" size={30}/><h3 className="mt-5 text-2xl">{s.title}</h3><p className="mt-3 flex-1 text-sm leading-relaxed text-night/70">{s.short}</p>
<Link to={`/services#${s.id}`} className="mt-5 text-sm text-golddeep hover:underline">Learn more</Link><Wa k={s.key} variant="outline" className="mt-4">Consult</Wa></article>})}</div></div></section>

<section className="mx-auto max-w-6xl px-5 py-16 md:py-20"><h2 className="text-3xl md:text-4xl">Why choose AstroPrianka</h2>
<div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">{why.map(([I,t,d])=><div key={t} className="flex gap-4"><I className="mt-1 shrink-0 text-golddeep" size={24}/><div><h3 className="text-xl">{t}</h3><p className="mt-1 text-sm text-night/65">{d}</p></div></div>)}</div></section>

<section className="bg-dawn/30 py-16 md:py-20"><div className="mx-auto max-w-6xl px-5"><h2 className="text-3xl md:text-4xl">How it works</h2>
<ol className="mt-10 grid gap-8 md:grid-cols-3">{steps.map(([t,d],i)=><li key={t} className="border-t border-gold/40 pt-5"><span className="font-serif text-3xl text-golddeep">{i+1}</span><h3 className="mt-2 text-2xl">{t}</h3><p className="mt-2 text-sm text-night/70">{d}</p></li>)}</ol></div></section>



<section className="relative overflow-hidden bg-dawn py-20 md:py-24 text-center"><Wheel className="absolute left-1/2 top-1/2 w-[400px] md:w-[600px] -translate-x-1/2 -translate-y-1/2 -z-10"/>
<div className="relative px-5 z-10"><h2 className="mx-auto max-w-2xl text-3xl md:text-5xl">Your journey towards clarity begins with a conversation.</h2><Wa className="mt-9">Start a conversation on WhatsApp</Wa></div></section></>}
