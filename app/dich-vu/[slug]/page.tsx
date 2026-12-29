import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SiteShell, { Breadcrumb, CtaButtons } from '@/components/SiteShell';
import { FaqList, LinkList, Sections } from '@/components/SeoContent';
import { listPublicContent } from '@/lib/server/firestore-metadata';
import { SITE_URL, canonicalUrl } from '@/lib/seo';
import { breadcrumbSchema, faqSchema, jsonLd, serviceSchema } from '@/lib/schema';
import { findServicePage, type ServicePage } from '@/lib/service-content';

type Props = { params: Promise<{ slug: string }> };
// Ảnh album lấy từ R2 lúc xem trang, không đóng cứng lúc build.
export const dynamic = 'force-dynamic';

const load = async (params: Props['params']) => findServicePage((await params).slug) ?? notFound();

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await load(params);
  const url = canonicalUrl(`dich-vu/${page.slug}`);
  const images = [`${SITE_URL}/og-merci-studio-v2.png`];
  return {
    title: { absolute: page.title }, description: page.description, alternates: { canonical: url },
    openGraph: { title: page.title, description: page.description, url, siteName: 'Merci Studio', locale: 'vi_VN', type: 'website', images },
    twitter: { card: 'summary_large_image', title: page.title, description: page.description, images }
  };
}

const plain = (v = '') => v.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd').toLowerCase().trim();

async function albumsFor(page: ServicePage) {
  const all = (await listPublicContent().catch(() => [])).filter((c) => c.type === 'album' && c.thumbUrl);
  const first = (page.albumFirst || []).map((slug) => all.find((a) => a.slug === slug)).filter((a) => a !== undefined);
  const rest = all.filter((a) => page.albumCategories.includes(plain(a.category)) && !first.includes(a));
  return [...first, ...rest].slice(0, 6);
}

export default async function ServiceLandingPage({ params }: Props) {
  const page = await load(params);
  const albums = await albumsFor(page);
  const path = `dich-vu/${page.slug}`;
  const schema = [serviceSchema({ ...page, path }), breadcrumbSchema([{ name: page.name, path }]), ...(page.faqs.length ? [faqSchema(page.faqs)] : [])];
  return (
    <SiteShell cta>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <div className="max-w-3xl">
        <Breadcrumb items={[{ href: '/', label: 'Trang chủ' }, { href: '/bang-gia', label: 'Dịch vụ' }, { label: page.name }]} />
        <h1 className="font-serif text-4xl font-semibold leading-tight md:text-6xl">{page.h1}</h1>
        <p className="mt-5 text-lg leading-8 text-[#463a2f] md:text-xl md:leading-9">{page.intro}</p>
        <CtaButtons />
      </div>
      {albums.length > 0 && (
        <section className="mt-12" aria-label="Album thật">
          <ul className="grid grid-cols-2 gap-x-4 gap-y-7 md:grid-cols-3">
            {albums.map((a, i) => (
              <li key={a.slug}>
                <a href={`/${a.slug}`} className="block text-lg font-semibold leading-snug underline-offset-4 hover:underline">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={a.thumbUrl} alt={a.title} loading={i < 3 ? 'eager' : 'lazy'} decoding="async" className="mb-2 w-full" />
                  {a.title}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
      <div className="mt-14 max-w-3xl space-y-12">
        <Sections sections={page.sections} />
        <FaqList faqs={page.faqs} />
        <LinkList links={page.links} />
      </div>
    </SiteShell>
  );
}
