'use client';
export default function HeroVideo({children}:{children:React.ReactNode}){ 
return(<section className="relative overflow-hidden bg-deep text-white"><div className="absolute inset-0 overflow-hidden">
{/* eslint-disable-next-line @next/next/no-img-element */}
<img src="/images/hero-skyscrapers.jpg" alt="Modern glass skyscrapers under a bright blue sky" className="kb absolute inset-0 h-full w-full object-cover object-center"/>
<div className="sweep absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/10 to-transparent" aria-hidden="true"/></div>
<div className="absolute inset-0 bg-gradient-to-r from-deep/90 via-deep/55 to-deep/15" aria-hidden="true"/><div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-deep to-transparent" aria-hidden="true"/>
<div className="wrap relative py-28 md:py-44">{children}</div></section>)}
