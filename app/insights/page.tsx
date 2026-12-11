import {Page,meta} from '@/components/ui';import {getArticles} from '@/lib/site';import InsightsList from '@/components/InsightsList';
export const metadata=meta('Insights','Articles on financial management, Nigerian tax, reporting, strategy, risk, governance and entrepreneurship.','/insights');
export default async function Insights(){return(<><Page t="Insights" sub="Knowledge and publications from our advisers."/><section className="py-16"><div className="wrap"><InsightsList articles={await getArticles()}/></div></section></>)}
