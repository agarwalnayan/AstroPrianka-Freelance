import {ImageIcon} from 'lucide-react';
export default function Placeholder({src,alt,label,className=''}){
if(src)return <img src={src} alt={alt} loading="lazy" className={`object-cover object-top ${className}`}/>;
return <div role="img" aria-label={alt} className={`flex flex-col items-center justify-center gap-2 border border-dashed border-gold/40 bg-dawn/60 text-sand/70 text-sm text-center p-6 ${className}`}><ImageIcon size={28}/><span>{label}</span></div>}
