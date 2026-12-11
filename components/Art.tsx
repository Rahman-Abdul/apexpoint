'use client';
import {motion} from 'framer-motion';
export default function Art(){return(<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
<defs><linearGradient id="artg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#091D30"/><stop offset="1" stopColor="#102B46"/></linearGradient></defs>
<rect width="400" height="300" fill="url(#artg)"/>
{[...Array(8)].map((_,i)=><line key={i} x1="0" x2="400" y1={40+i*32} y2={40+i*32} stroke="#D5AA55" strokeOpacity=".08"/>)}
{[60,110,160,210,260,310].map((x,i)=>{const h=40+i*28;return <motion.rect key={x} x={x} width="28" rx="2" fill="#D5AA55" fillOpacity=".16" initial={{height:0,y:260}} whileInView={{height:h,y:260-h}} viewport={{once:true}} transition={{duration:1,delay:i*.12}}/>})}
<motion.path d="M30 220 L110 180 L170 195 L240 120 L310 135 L380 60" fill="none" stroke="#D5AA55" strokeWidth="2.5" strokeLinecap="round" initial={{pathLength:0} as never} whileInView={{pathLength:1} as never} viewport={{once:true}} transition={{duration:2,ease:'easeInOut'}}/>
</svg>)}
