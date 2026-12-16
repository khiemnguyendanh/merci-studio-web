import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { branchGuides } from '@/lib/branch-guides';
import { STUDIO_LOCATIONS } from '@/lib/locations';

const base = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.mercistudio.net').replace(/\/$/, '');
type Props = {params: Promise<{slug:string}>};
function guide(slug:string) { return branchGuides.find(g => g.slug === slug) ?? notFound(); }
export function generateStaticParams() { return branchGuides.map(({slug}) => ({slug})); }
export async function generateMetadata({params}:Props): Promise<Metadata> {
  const g = guide((await params).slug), url = `${base}/kinh-nghiem/${g.slug}`;
  return {title:{absolute:g.title},description:g.description,alternates:{canonical:url},openGraph:{type:'article',title:g.title,description:g.description,url},twitter:{title:g.title,description:g.description}};
}
export default async function GuidePage({params}:Props) {
  const g = guide((await params).slug), loc = STUDIO_LOCATIONS.find(l=>l.id===g.branch)!;
  const branchUrl = `/co-so/${loc.slug}`;
  return <main className="mx-auto max-w-3xl px-6 py-12 text-stone-800">
    <nav><a className="underline" href="/">MERCI Studio</a> / <a className="underline" href={branchUrl}>{loc.shortLabel}</a></nav>
    <article><h1 className="my-6 font-serif text-4xl">{g.title}</h1><p className="text-lg leading-relaxed">{g.intro}</p>
    {g.sections.map(([h,p])=><section key={h} className="mt-8"><h2 className="mb-2 font-serif text-2xl">{h}</h2><p className="leading-relaxed">{p}</p></section>)}
    </article><footer className="mt-10 border-t pt-5"><a className="underline" href={branchUrl}>Đặt hẹn và xem bản đồ cơ sở {loc.streetAddress}</a><br/><a className="underline" href={g.related}>{g.label}</a></footer>
  </main>;
}
