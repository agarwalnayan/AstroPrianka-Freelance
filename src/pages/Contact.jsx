import {Phone} from 'lucide-react';import useMeta from '../components/seo';import Wa from '../components/Wa';import {contact,socials} from '../data/site';
export default function Contact(){
useMeta('Contact – AstroPrianka','Contact Prianka on WhatsApp for astrology, tarot, numerology and energy healing consultations.');
return <div className="mx-auto max-w-3xl px-5 py-16 md:py-20 text-center"><h1 className="text-4xl md:text-5xl">Contact</h1>
<p className="mx-auto mt-5 max-w-xl text-base md:text-lg text-night/75">The easiest way to reach Prianka is WhatsApp. Send a message, ask your questions and agree a time directly.</p>
<p className="mt-6 md:mt-8 font-serif text-3xl md:text-4xl text-golddeep">{contact.phone}</p>
<div className="mt-8 flex flex-wrap justify-center gap-4"><Wa>Chat on WhatsApp</Wa><a href={contact.tel} className="inline-flex items-center gap-2 rounded-full border border-gold/60 px-6 py-3 text-sm font-semibold text-golddeep hover:bg-gold/10"><Phone size={18}/>Call now</a></div>
<div className="mt-14 rounded-2xl border border-gold/20 p-8 text-left"><h2 className="text-2xl">Online consultations</h2><p className="mt-2 text-sm leading-relaxed text-night/70">Consultations are held online, so you can join from anywhere. Prianka will confirm the format and timing with you on WhatsApp.</p></div>
<div className="mt-8"><h2 className="text-2xl">Follow</h2><div className="mt-3 flex justify-center gap-6 text-sm">{socials.map(s=>s.url?<a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="text-golddeep hover:underline">{s.name}</a>:<span key={s.name} className="text-night/40">{s.name} (coming soon)</span>)}</div></div></div>}
