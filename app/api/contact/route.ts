import {NextResponse} from 'next/server';
import {contactSchema} from '@/lib/schema';
const hits=new Map<string,number[]>();
const esc=(s:string)=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
export async function POST(req:Request){
 const ip=req.headers.get('x-forwarded-for')?.split(',')[0]||'x';const now=Date.now();
 const recent=(hits.get(ip)||[]).filter(t=>now-t<600000);if(recent.length>=5)return NextResponse.json({error:'Too many requests. Try again later.'},{status:429});
 hits.set(ip,[...recent,now]);
 const parsed=contactSchema.safeParse(await req.json().catch(()=>null));
 if(!parsed.success)return NextResponse.json({error:'Please check the form and try again.'},{status:400});
 const d=parsed.data;if(d.website)return NextResponse.json({ok:true}); // honeypot
 const {RESEND_API_KEY:key,CONTACT_TO_EMAIL:to,CONTACT_FROM_EMAIL:from}=process.env;
 if(!key||!to||!from)return NextResponse.json({error:'Our enquiry system is not yet configured. Please email us directly.'},{status:503});
 const html=`<p><b>Name:</b> ${esc(d.name)}</p><p><b>Email:</b> ${esc(d.email)}</p><p><b>Phone:</b> ${esc(d.phone)}</p><p><b>Company:</b> ${esc(d.company||'-')}</p><p><b>Service:</b> ${esc(d.service)}</p><p>${esc(d.message).replace(/\n/g,'<br>')}</p>`;
 try{const r=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${key}`,'Content-Type':'application/json'},body:JSON.stringify({from,to:[to],reply_to:d.email,subject:`Website enquiry: ${d.service}`,html})});
 if(!r.ok)throw new Error(String(r.status));return NextResponse.json({ok:true})}
 catch{return NextResponse.json({error:'Your message could not be delivered. Please try again or email us directly.'},{status:502})}
}
