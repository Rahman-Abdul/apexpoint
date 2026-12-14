import {Page,Cta,meta} from '@/components/ui';import {team} from '@/lib/site';import Photo from '@/components/Photo';import Reveal from '@/components/Reveal';
export const metadata=meta('Our Team','Meet the partners of ApexPoint Advisory Limited: experienced chartered accountants and governance professionals.','/team');
export default function Team(){return(<><Page t="Our Team" sub="Experienced partners leading practical, value-driven advisory."/>
{team.map((m,i)=><section key={m.name} className={`py-16 md:py-20 ${i%2?'bg-mist':''}`}><div className="wrap grid items-start gap-10 md:grid-cols-5 md:gap-14">
<Reveal className={`md:col-span-2 md:sticky md:top-28 ${i%2?'md:order-2':''}`}><Photo src={m.photo} alt={`Portrait of ${m.name}`} ratio="aspect-[4/5]"/></Reveal>
<Reveal delay={.1} className="md:col-span-3"><article><span className="rule mb-4"/>{m.name==='Babatunde Ajewole'||m.name==='Babatunde Salawu'||m.name==='Babatunde Omolere'?<div className="flex items-baseline gap-x-1 whitespace-nowrap"><h2 className="leading-none text-1.5xl font-bold text-navy md:text-1xl">{m.name}</h2><p className="leading-none text-[10px] tracking-wide text-slate1">{m.creds}</p></div>:<><h2 className="text-3xl md:text-4xl text-navy">{m.name}</h2><p className="mt-1 text-[10px] tracking-wide text-slate2">{m.creds}</p></>}<p className="mt-2 font-semibold text-gold">{m.role}</p>
<div className="mt-6 space-y-4 text-slate2">{m.bio.map((p,k)=><p key={k}>{p}</p>)}</div></article></Reveal></div></section>)}
<Cta t="Work with experienced advisers."/></>)}
