'use client';
import {useEffect,useRef} from 'react';import {motion} from 'framer-motion';import Art from './Art';
export default function Photo({src,alt,ratio='aspect-[4/3]',className='',fit='cover'}:{src:string;alt:string;ratio?:string;className?:string;fit?:'cover'|'contain'}){
const ref=useRef<HTMLImageElement>(null);
useEffect(()=>{const i=ref.current;if(i&&i.complete&&i.naturalWidth===0)i.style.display='none'},[]);
return(<motion.div initial={{clipPath:'inset(0 0 100% 0)'}} whileInView={{clipPath:'inset(0 0 0% 0)'}} viewport={{once:true}} transition={{duration:.9,ease:[.22,1,.36,1]}} className={`group relative overflow-hidden rounded-md bg-navy ${ratio} ${className}`}><Art/>
{/* eslint-disable-next-line @next/next/no-img-element */}
<img ref={ref} src={src} alt={alt} loading="lazy" onError={e=>{e.currentTarget.style.display='none'}} className={`absolute inset-0 h-full w-full ${fit==='contain'?'object-contain':'object-cover'} transition-transform duration-700 ${fit==='cover'?'group-hover:scale-105':''}`}/>
<span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100"/></motion.div>)}
