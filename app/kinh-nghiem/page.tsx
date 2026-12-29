import type { Metadata } from 'next';
import SiteShell, { Breadcrumb } from '@/components/SiteShell';
import { branchGuides } from '@/lib/branch-guides';
import { STUDIO_LOCATIONS } from '@/lib/locations';
import { SITE_URL, canonicalUrl } from '@/lib/seo';
import { breadcrumbSchema, jsonLd } from '@/lib/schema';

const title = 'Kinh nghiệm cưới hỏi Hà Nội, Bắc Ninh | Merci Studio';
const description = 'Kinh nghiệm thuê váy cưới, chụp ảnh cưới, makeup cô dâu và giá dịch vụ cưới tại Hà Nội, Bắc Ninh, viết theo từng cơ sở của Merci Studio.';
const url = canonicalUrl('kinh-nghiem');
export const metadata: Metadata = {
  title: { absolute: title }, description, alternates: { canonical: url },
  openGraph: { title, description, url, siteName: 'Merci Studio', locale: 'vi_VN', type: 'website', images: [`${SITE_URL}/og-merci-studio-v2.png`] }
};
export default function GuidesIndex() {
  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema([{ name: 'Kinh nghiệm', path: 'kinh-nghiem' }])) }} />
      <div className="max-w-3xl">
        <Breadcrumb items={[{ href: '/', label: 'Trang chủ' }, { label: 'Kinh nghiệm' }]} />
        <h1 className="font-serif text-4xl font-semibold leading-tight md:text-5xl">Kinh nghiệm cưới hỏi từ Merci</h1>
        <p className="mt-4 text-lg leading-8 text-[#463a2f]">Những điều đội ngũ Merci rút ra khi thử váy, chụp ảnh cưới và makeup cho cô dâu ở hai cơ sở Hà Nội và Việt Yên, Bắc Ninh. Xem thêm <a className="underline underline-offset-4" href="/blog">các bài kinh nghiệm cưới khác</a>.</p>
        {STUDIO_LOCATIONS.map((loc) => (
          <section key={loc.id} className="mt-12">
            <h2 className="font-serif text-2xl font-semibold md:text-3xl"><a className="underline-offset-4 hover:underline" href={`/co-so/${loc.slug}`}>{loc.shortLabel}</a></h2>
            <ul className="mt-3 divide-y divide-[#d9d0c3]">
              {branchGuides.filter((g) => g.branch === loc.id).map((g) => (
                <li key={g.slug} className="py-4">
                  <a className="text-lg font-semibold underline-offset-4 hover:underline md:text-xl" href={`/kinh-nghiem/${g.slug}`}>{g.title}</a>
                  <p className="mt-1 text-base leading-7 text-[#5c5044]">{g.description}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </SiteShell>
  );
}
