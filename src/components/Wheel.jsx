// Decorative zodiac wheel: 12 sign glyphs on a slowly rotating ring.
const signs=['♈','♉','♊','♋','♌','♍','♎','♏','♐','♑','♒','♓'];
export default function Wheel({className=''}){
const t=[...Array(72).keys()];
const p=(r,d)=>[200+r*Math.cos(d*Math.PI/180),200+r*Math.sin(d*Math.PI/180)];
return <svg viewBox="0 0 400 400" className={className} aria-hidden="true" fill="none" stroke="#8A6D00">
<g className="wheel">
<circle cx="200" cy="200" r="190" strokeOpacity=".5"/><circle cx="200" cy="200" r="150" strokeOpacity=".35"/><circle cx="200" cy="200" r="100" strokeOpacity=".25"/>
{t.map(i=>{const[x1,y1]=p(190,i*5),[x2,y2]=p(i%6?182:174,i*5);return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeOpacity=".5"/>})}
{signs.map((s,i)=>{const[x,y]=p(170,i*30-90);return <text key={s} x={x} y={y} textAnchor="middle" dominantBaseline="central" fontSize="34" fontFamily="'Noto Sans Symbols 2', 'Segoe UI Symbol', Georgia, serif" fill="#8A6D00" stroke="none" opacity=".85">{s}</text>})}
</g>
<path d="M214 168a36 36 0 1 0 18 54 29 29 0 0 1-18-54z" fill="#8A6D00" stroke="none" opacity=".9"/>
</svg>}
