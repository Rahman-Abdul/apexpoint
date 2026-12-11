'use client';
import {motion} from 'framer-motion';
export default function Words({lines,className=''}:{lines:{t:string;cls?:string}[];className?:string}){let n=0;
return <h1 className={className}>{lines.map((l,i)=><span key={i} className={`block ${l.cls||''}`}>{l.t.split(' ').map(w=>{const k=n++;return <span key={k} className="inline-block overflow-hidden pb-1 align-bottom"><motion.span className="inline-block" initial={{y:'110%'}} animate={{y:0}} transition={{duration:.9,delay:.7+.09*k,ease:[.22,1,.36,1]}}>{w}&nbsp;</motion.span></span>})}</span>)}</h1>}
