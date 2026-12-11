'use client';
import {useEffect,useState} from 'react';import Logo from './Logo';import {AnimatePresence,motion} from 'framer-motion';
export default function Preloader(){const [show,setShow]=useState(true);
useEffect(()=>{let seen=false;try{seen=sessionStorage.getItem('ap-seen')==='1'}catch{}
if(seen){setShow(false);return}
const min=new Promise(r=>setTimeout(r,1100));
const load=new Promise<void>(r=>{if(document.readyState==='complete')r();else window.addEventListener('load',()=>r(),{once:true})});
Promise.all([min,load]).then(()=>{try{sessionStorage.setItem('ap-seen','1')}catch{}setShow(false)})},[]);
useEffect(()=>{document.documentElement.style.overflow=show?'hidden':''},[show]);
return(<AnimatePresence>{show&&<motion.div key="pl" className="pl fixed inset-0 z-[100] flex flex-col items-center justify-center bg-deep" exit={{y:'-100%'}} transition={{duration:.8,ease:[.76,0,.24,1]}} role="status" aria-label="Loading">
<motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{duration:.8}} className="scale-125"><Logo/></motion.div>
<div className="mt-6 h-px w-40 overflow-hidden bg-white/15"><motion.div className="h-full bg-gold" initial={{x:'-100%'}} animate={{x:0}} transition={{duration:1.1,ease:'easeInOut'}}/></div></motion.div>}</AnimatePresence>)}
