// Decorative zodiac-style ring: 12 divisions, tick marks, and a crescent.
export default function Wheel({className=''}){
const a=[...Array(12).keys()],t=[...Array(72).keys()];
const p=(r,d)=>[200+r*Math.cos(d*Math.PI/180),200+r*Math.sin(d*Math.PI/180)];
return <svg viewBox="0 0 400 400" className={className} aria-hidden="true" fill="none" stroke="#C8A96A">
<g className="wheel">
<circle cx="200" cy="200" r="190" strokeOpacity=".5"/><circle cx="200" cy="200" r="150" strokeOpacity=".35"/><circle cx="200" cy="200" r="100" strokeOpacity=".25"/>
{t.map(i=>{const[x1,y1]=p(190,i*5),[x2,y2]=p(i%6?182:174,i*5);return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeOpacity=".5"/>})}
{a.map(i=>{const[x1,y1]=p(100,i*30),[x2,y2]=p(150,i*30),[cx,cy]=p(125,i*30+15);return <g key={i}><line x1={x1} y1={y1} x2={x2} y2={y2} strokeOpacity=".3"/><circle cx={cx} cy={cy} r="3" fill="#C8A96A" stroke="none" opacity=".7"/></g>})}
</g>
<path d="M214 168a36 36 0 1 0 18 54 29 29 0 0 1-18-54z" fill="#C8A96A" stroke="none" opacity=".9"/>
</svg>}
