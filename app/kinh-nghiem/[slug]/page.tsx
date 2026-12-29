import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SiteShell, { Breadcrumb } from '@/components/SiteShell';
import BlogBody from '@/components/BlogBody';
import { LinkList } from '@/components/SeoContent';
import { branchGuides } from '@/lib/branch-guides';
import { STUDIO_LOCATIONS } from '@/lib/locations';
import { SITE_URL, canonicalUrl } from '@/lib/seo';
import { serviceLinksFor } from '@/lib/internal-links';
import { BUSINESS_ID, breadcrumbSchema, jsonLd } from '@/lib/schema';

type Props = { params: Promise<{ slug: string }> };
function guide(slug: string) { return branchGuides.find((g) => g.slug === slug) ?? notFound(); }
export function generateStaticParams() { return branchGuides.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = guide((await params).slug), url = canonicalUrl(`kinh-nghiem/${g.slug}`);
  const images = [`${SITE_URL}/og-merci-studio-v2.png`];
  return {
    title: { absolute: g.title }, description: g.description, alternates: { canonical: url },
    openGraph: { type: 'article', title: g.title, description: g.description, url, siteName: 'Merci Studio', locale: 'vi_VN', images },
    twitter: { card: 'summary_large_image', title: g.title, description: g.description, images }
  };
}
export default async function GuidePage({ params }: Props) {
  const g = guide((await params).slug), loc = STUDIO_LOCATIONS.find((l) => l.id === g.branch)!;
  const path = `kinh-nghiem/${g.slug}`, url = canonicalUrl(path);
  const schema = [
    {
      '@context': 'https://schema.org', '@type': 'Article', headline: g.title, description: g.description, url,
      mainEntityOfPage: { '@type': 'WebPage', '@id': url }, image: `${SITE_URL}/og-merci-studio-v2.png`, inLanguage: 'vi-VN', datePublished: `${g.date}T08:00:00+07:00`,
      author: { '@type': 'Organization', name: 'Merci Studio', '@id': BUSINESS_ID }, publisher: { '@id': BUSINESS_ID }
    },
    breadcrumbSchema([{ name: 'Kinh nghiệm', path: 'kinh-nghiem' }, { name: g.title, path }])
  ];
  // Cùng cơ sở lên trước để người đọc ở đâu thấy bài ở đó.
  const more = branchGuides.filter((x) => x.slug !== g.slug).sort((a, b) => Number(b.branch === g.branch) - Number(a.branch === g.branch)).slice(0, 8);
  const body = g.sections.map(([h, p]) => `## ${h}\n${p}`).join('\n');
  return (
    <SiteShell cta>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <article className="max-w-3xl">
        <Breadcrumb items={[{ href: '/', label: 'Trang chủ' }, { href: '/kinh-nghiem', label: 'Kinh nghiệm' }, { label: g.title }]} />
        <h1 className="font-serif text-4xl font-semibold leading-tight md:text-5xl">{g.title}</h1>
        <p className="mt-5 text-lg leading-8 text-[#463a2f] md:text-xl md:leading-9">{g.intro}</p>
        <div className="mt-6 space-y-5 text-lg leading-8"><BlogBody content={body} path={`/${path}`} /></div>
        <div className="mt-12 space-y-12 border-t border-[#d9d0c3] pt-10">
          <LinkList title="Dịch vụ liên quan" links={[
            { href: `/co-so/${loc.slug}`, label: `Hẹn và xem bản đồ ${loc.streetAddress}` },
            ...(g.related === `/co-so/${loc.slug}` ? [] : [{ href: g.related, label: g.label }]),
            ...serviceLinksFor(g.title)
          ].filter((l, i, all) => all.findIndex((x) => x.href === l.href) === i)} />
          <LinkList title="Kinh nghiệm khác từ Merci" links={more.map((x) => ({ href: `/kinh-nghiem/${x.slug}`, label: x.title }))} />
        </div>
      </article>
    </SiteShell>
  );
}
