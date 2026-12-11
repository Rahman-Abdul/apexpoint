import Link from 'next/link';
export default function NF(){return <section className="wrap py-32 text-center"><h1 className="text-4xl font-extrabold text-navy">Page not found</h1><p className="mt-3 text-slate2">The page you requested does not exist or has moved.</p><Link href="/" className="btn-navy mt-8">Return home</Link></section>}
