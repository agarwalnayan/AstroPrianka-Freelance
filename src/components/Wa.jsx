import {MessageCircle} from 'lucide-react';import {waLink} from '../data/site';
export default function Wa({k='general',children='Consult on WhatsApp',variant='solid',className=''}){
const v=variant==='solid'?'bg-gold text-night hover:bg-ivory':'border border-gold/60 text-gold hover:bg-gold/10';
return <a href={waLink(k)} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors ${v} ${className}`}><MessageCircle size={18} aria-hidden="true"/>{children}</a>}
