'use client';
import {motion,useScroll,useSpring} from 'framer-motion';
export default function ScrollProgress(){const {scrollYProgress}=useScroll();const s=useSpring(scrollYProgress,{stiffness:120,damping:30});return <motion.div style={{scaleX:s}} className="fixed inset-x-0 top-0 z-[70] h-0.5 origin-left bg-gold" aria-hidden="true"/>}
