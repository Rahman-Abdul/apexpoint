'use client';
import Link from 'next/link';import {useForm} from 'react-hook-form';import {zodResolver} from '@hookform/resolvers/zod';import {useState} from 'react';import {contactSchema,ContactInput,services} from '@/lib/schema';
export default function ContactForm({initial}:{initial?:string}){
const {register,handleSubmit,reset,formState:{errors,isSubmitting}}=useForm<ContactInput>({resolver:zodResolver(contactSchema)});
const [st,setSt]=useState<{ok:boolean;msg:string}|null>(null);
const send=async(d:ContactInput)=>{setSt(null);try{const r=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)});const j=await r.json().catch(()=>({}));
if(r.ok&&j.ok){setSt({ok:true,msg:'Thank you. Your enquiry has been delivered and we will respond shortly.'});reset()}else setSt({ok:false,msg:j.error||'Your message was not delivered. Please try again.'})}catch{setSt({ok:false,msg:'Network error. Your message was not sent.'})}};
const F=({n,l,c}:{n:keyof ContactInput;l:string;c:React.ReactNode})=>(<div><label htmlFor={n} className="mb-1 block text-sm font-medium text-navy">{l}</label>{c}{errors[n]&&<p role="alert" className="mt-1 text-sm text-red-700">{errors[n]?.message as string}</p>}</div>);
const i="w-full rounded-md border border-line px-3 min-h-[44px] bg-white focus:border-gold";
return(<form onSubmit={handleSubmit(send)} noValidate className="grid gap-5 md:grid-cols-2">
<F n="name" l="Full name" c={<input id="name" autoComplete="name" className={i} {...register('name')}/>}/>
<F n="email" l="Business email" c={<input id="email" type="email" autoComplete="email" className={i} {...register('email')}/>}/>
<F n="phone" l="Phone number" c={<input id="phone" type="tel" autoComplete="tel" className={i} {...register('phone')}/>}/>
<F n="company" l="Company name (optional)" c={<input id="company" autoComplete="organization" className={i} {...register('company')}/>}/>
<div className="md:col-span-2"><F n="service" l="Service of interest" c={<select id="service" defaultValue={initial||''} className={i} {...register('service')}><option value="" disabled>Select a service</option>{services.map(s=><option key={s}>{s}</option>)}</select>}/></div>
<div className="md:col-span-2"><F n="message" l="Message" c={<textarea id="message" rows={5} className={`${i} py-2`} {...register('message')}/>}/></div>
<div className="hidden" aria-hidden="true"><input tabIndex={-1} autoComplete="off" {...register('website')}/></div>
<p className="text-xs text-slate2 md:col-span-2">By submitting, you agree to our <Link href="/privacy" className="underline">Privacy Policy</Link>.</p>
<div className="md:col-span-2"><button disabled={isSubmitting} className="btn-navy w-full md:w-auto">{isSubmitting?'Sending…':'Send enquiry'}</button>
{st&&<p role="status" className={`mt-4 rounded-md p-3 text-sm ${st.ok?'bg-green-50 text-green-800':'bg-red-50 text-red-800'}`}>{st.msg}</p>}</div></form>)}
