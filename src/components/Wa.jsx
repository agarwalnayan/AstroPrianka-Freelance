import {MessageCircle} from 'lucide-react';import {waLink} from '../data/site';
export default function Wa({k='general',children='Consult on WhatsApp',variant='solid',className=''}){
const v=variant==='solid'?'bg-gold text-night hover:bg-gold/90':variant==='invert'?'bg-night text-cream hover:bg-night/85':'border border-golddeep/60 text-golddeep hover:bg-gold/20';
return <a href={waLink(k)} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors ${v} ${className}`}><MessageCircle size={18} aria-hidden="true"/>{children}</a>}
