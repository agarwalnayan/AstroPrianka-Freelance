import {useEffect,useState} from 'react';import {Link,NavLink,Outlet,useLocation} from 'react-router-dom';
import {Menu,X,MessageCircle,Phone} from 'lucide-react';
import {nav,contact,socials,waLink} from '../data/site';import {services} from '../data/services';import Wa from './Wa';
function Brand(){return <Link to="/" className="font-serif text-2xl font-semibold text-night"><span aria-hidden="true" className="text-golddeep">ॐ </span>Astro<span className="text-golddeep">Prianka</span></Link>}
export default function Layout(){
const [open,setOpen]=useState(false);const {pathname,hash}=useLocation();
useEffect(()=>{setOpen(false);if(hash){setTimeout(()=>document.querySelector(hash)?.scrollIntoView(),50)}else window.scrollTo(0,0)},[pathname,hash]);
const cls=({isActive})=>`text-sm transition-colors hover:text-golddeep ${isActive?'text-golddeep':'text-night/80'}`;
return <>
<a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-gold focus:p-2 focus:text-night">Skip to content</a>
<header className="sticky top-0 z-40 border-b border-gold/15 bg-cream/90 backdrop-blur">
<div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
<Brand/>
<nav aria-label="Main" className="hidden items-center gap-7 md:flex">
{nav.map(n=>n.to.includes('#')?<Link key={n.label} to={n.to} className="text-sm text-night/80 hover:text-golddeep">{n.label}</Link>:<NavLink key={n.label} to={n.to} end className={cls}>{n.label}</NavLink>)}
<Wa className="!py-2">Consult on WhatsApp</Wa></nav>
<button className="md:hidden" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div>
{open&&<nav aria-label="Mobile" className="flex flex-col gap-4 border-t border-gold/15 px-5 py-5 md:hidden">
{nav.map(n=><Link key={n.label} to={n.to} className="text-night/90">{n.label}</Link>)}<Wa>Consult on WhatsApp</Wa></nav>}
</header>
<main id="main"><Outlet/></main>
<footer className="border-t border-gold/15 bg-dawn/40"><div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-4">
<div><Brand/><p className="mt-3 text-sm text-night/60">Personal astrology and spiritual consultations.</p></div>
<div><h3 className="text-lg text-golddeep">Explore</h3><ul className="mt-3 space-y-2 text-sm text-night/70">{nav.map(n=><li key={n.label}><Link to={n.to} className="hover:text-golddeep">{n.label}</Link></li>)}</ul></div>
<div><h3 className="text-lg text-golddeep">Services</h3><ul className="mt-3 space-y-2 text-sm text-night/70">{services.map(s=><li key={s.id}><Link to={`/services#${s.id}`} className="hover:text-golddeep">{s.title}</Link></li>)}</ul></div>
<div><h3 className="text-lg text-golddeep">Connect</h3><ul className="mt-3 space-y-2 text-sm text-night/70">
<li><a href={waLink()} target="_blank" rel="noopener noreferrer" className="hover:text-golddeep">WhatsApp {contact.phone}</a></li>
{socials.map(s=><li key={s.name}>{s.url?<a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:text-golddeep">{s.name}</a>:<span className="text-night/40">{s.name} (coming soon)</span>}</li>)}</ul></div></div>
<div className="border-t border-gold/10 px-5 py-6 text-center text-xs text-night/50">© {new Date().getFullYear()} AstroPrianka. All rights reserved. · <Link to="/privacy" className="hover:text-golddeep">Privacy Policy</Link><p className="mt-2">Consultations are for guidance and reflection and are not a substitute for medical, legal or financial advice.</p></div>
</footer>
<a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105"><MessageCircle/></a>
</>}
