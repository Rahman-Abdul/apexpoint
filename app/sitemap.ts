import {site,nav,getArticles} from '@/lib/site';
export default async function sitemap(){return[...nav.map(([,h])=>h),'/privacy','/terms',...(await getArticles()).map(a=>`/insights/${a.slug}`)].map(p=>({url:site.url+(p==='/'?'':p),lastModified:new Date()}))}
