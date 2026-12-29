import type { Metadata } from 'next';
import SiteShell, { Breadcrumb, CtaButtons } from '@/components/SiteShell';
import { FaqList, PriceList } from '@/components/SeoContent';
import { SITE_URL, canonicalUrl } from '@/lib/seo';
import { breadcrumbSchema, faqSchema, jsonLd } from '@/lib/schema';
import { PRICE_PAGE } from '@/lib/service-content';

const url = canonicalUrl('bang-gia');
const images = [`${SITE_URL}/og-merci-studio-v2.png`];
export const metadata: Metadata = {
  title: { absolute: PRICE_PAGE.title }, description: PRICE_PAGE.description, alternates: { canonical: url },
  openGraph: { title: PRICE_PAGE.title, description: PRICE_PAGE.description, url, siteName: 'Merci Studio', locale: 'vi_VN', type: 'website', images },
  twitter: { card: 'summary_large_image', title: PRICE_PAGE.title, description: PRICE_PAGE.description, images }
};

const H2 = 'font-serif text-2xl font-semibold leading-snug md:text-3xl';
const LINK = 'mt-4 inline-block text-lg text-[#7a5c44] underline underline-offset-4';

export default function PricePage() {
  return (
    <SiteShell cta>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd([breadcrumbSchema([{ name: 'Bảng giá', path: 'bang-gia' }]), faqSchema(PRICE_PAGE.faqs)]) }} />
      <div className="max-w-3xl">
        <Breadcrumb items={[{ href: '/', label: 'Trang chủ' }, { label: 'Bảng giá' }]} />
        <h1 className="font-serif text-4xl font-semibold leading-tight md:text-6xl">{PRICE_PAGE.h1}</h1>
        <p className="mt-5 text-lg leading-8 text-[#463a2f] md:text-xl md:leading-9">{PRICE_PAGE.intro}</p>
        <CtaButtons label="Hỏi giá theo ngày cưới" />
        <div className="mt-14 space-y-14">
          {PRICE_PAGE.tables.map((t) => (
            <section key={t.h2}>
              <h2 className={H2}>{t.h2}</h2>
              <PriceList table={t.price} />
              <a href={t.href} className={LINK}>{t.label}</a>
            </section>
          ))}
          <section>
            <h2 className={H2}>{PRICE_PAGE.dress.h2}</h2>
            {PRICE_PAGE.dress.p.map((p) => <p key={p} className="mt-3 text-lg leading-8 text-[#463a2f]">{p}</p>)}
            <a href="/vay-cuoi" className={LINK}>Xem mẫu váy cưới</a>
          </section>
          <FaqList faqs={PRICE_PAGE.faqs} />
        </div>
      </div>
    </SiteShell>
  );
}
