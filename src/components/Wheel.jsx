// Zodiac wheel: 12 segments with names + symbols, theme colors (purple + gold), white outlines, scattered stars.
const signs=['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'];
const symbols=['♈','♉','♊','♋','♌','♍','♎','♏','♐','♑','♒','♓'];
const stars=Array.from({length:40},()=>({x:Math.random()*400,y:Math.random()*400,r:0.5+Math.random()*1.5,opacity:0.5+Math.random()*0.5}));
export default function Wheel({className=''}){
const p=(r,d)=>[200+r*Math.cos(d*Math.PI/180),200+r*Math.sin(d*Math.PI/180)];
return <svg viewBox="0 0 400 400" className={className} aria-hidden="true">
<g className="wheel">
{/* Purple background matching theme */}
<circle cx="200" cy="200" r="195" fill="#4C1D95" opacity="0.95"/>
{/* Scattered stars */}
{stars.map((s,i)=><circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#FFDF00" opacity={s.opacity}/>)}
{/* Outer ring in gold */}
<circle cx="200" cy="200" r="190" fill="none" stroke="#FFDF00" strokeWidth="2"/>
{/* 12 segments alternating purple shades */}
{signs.map((name,i)=>{
const angle=i*30-90;
const angleNext=(i+1)*30-90;
const[x1,y1]=p(180,angle),[x2,y2]=p(50,angle);
const[x3,y3]=p(50,angleNext),[x4,y4]=p(180,angleNext);
const cx=200+115*Math.cos((angle+angleNext)/2*Math.PI/180);
const cy=200+115*Math.sin((angle+angleNext)/2*Math.PI/180);
return <g key={name}>
<path d={`M${x1} ${y1}L${x2} ${y2}L${x3} ${y3}L${x4} ${y4}Z`} fill={i%2===0?'#5B21B6':'#4C1D95'} stroke="#FFDF00" strokeWidth="1"/>
<text x={cx} y={cy-12} textAnchor="middle" dominantBaseline="central" fontSize="14" fontFamily="'Noto Sans Symbols 2', Georgia, serif" fill="#FFDF00" stroke="none">{symbols[i]}</text>
<text x={cx} y={cy+10} textAnchor="middle" dominantBaseline="central" fontSize="9" fontFamily="Hanken Grotesk, sans-serif" fill="#FFDF00" stroke="none" fontWeight="500">{name}</text>
</g>})}
{/* Inner circle */}
<circle cx="200" cy="200" r="45" fill="#6D28D9"/>
<circle cx="200" cy="200" r="45" fill="none" stroke="#FFDF00" strokeWidth="1.5"/>
</g>
</svg>}
