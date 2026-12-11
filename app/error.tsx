'use client';
export default function Err({reset}:{reset:()=>void}){return <section className="wrap py-32 text-center"><h1 className="text-3xl font-bold text-navy">Something went wrong</h1><button onClick={reset} className="btn-navy mt-6">Try again</button></section>}
