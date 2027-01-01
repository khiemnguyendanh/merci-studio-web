import { STUDIO_LOCATIONS } from '@/lib/locations';
import { SITE_URL, canonicalUrl } from '@/lib/seo';

// Dữ liệu có cấu trúc (JSON-LD). Chỉ dùng kiểu có thật trên schema.org và con số
// có thật trong báo giá; không khai đánh giá sao vì web không tự thu thập đánh giá.

export const BUSINESS_ID = `${SITE_URL}/#business`;
export const jsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');

const PHONE = '+84888999545';
const EMAIL = 'vaycuoidouyin@gmail.com';
const IMAGE = `${SITE_URL}/og-merci-studio-v2.png`;
const LOGO = `${SITE_URL}/merci-logo-watermark.png`;
const SAME_AS = [
  'https://www.facebook.com/merciwedding.vn',
  'https://www.facebook.com/mercibridalvn',
  'https://www.facebook.com/MerciStudioBN',
  'https://www.instagram.com/merciwedding.vn/',
  'https://www.tiktok.com/@mercistudiovn',
  'https://www.tiktok.com/@mercibridal'
];
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
// Cơ sở Hà Nội chính là tiệm váy; cơ sở Việt Yên chính là studio chụp ảnh.
const BRANCH_TYPE: Record<string, string[]> = {
  'branch-hanoi': ['LocalBusiness', 'ClothingStore'],
  'branch-bacninh': ['LocalBusiness', 'ProfessionalService']
};

const areas = (list: string) => list.split(',').map((name) => ({ '@type': 'AdministrativeArea', name: name.trim() }));

export function siteSchema(description: string) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite', '@id': `${SITE_URL}/#website`, name: 'Merci Studio', alternateName: ['Merci Wedding Studio', 'Merci Bridal'],
        url: SITE_URL, inLanguage: 'vi-VN', publisher: { '@id': BUSINESS_ID }
      },
      {
        '@type': 'Organization', '@id': BUSINESS_ID, name: 'Merci Studio', alternateName: ['Merci Wedding Studio', 'Merci Bridal'],
        url: SITE_URL, image: IMAGE, logo: LOGO, description, email: EMAIL, telephone: PHONE, sameAs: SAME_AS,
        knowsAbout: ['Thuê váy cưới', 'Váy cưới Douyin', 'Chụp ảnh cưới', 'Phóng sự cưới', 'Makeup cô dâu', 'Thuê vest cưới', 'Áo dài cưới'],
        subOrganization: STUDIO_LOCATIONS.map((l) => ({ '@id': `${SITE_URL}/#${l.id}` }))
      },
      ...STUDIO_LOCATIONS.map((l) => ({
        '@type': BRANCH_TYPE[l.id] || 'LocalBusiness',
        '@id': `${SITE_URL}/#${l.id}`,
        name: l.name, url: canonicalUrl(`co-so/${l.slug}`), image: IMAGE, logo: LOGO,
        telephone: l.telephone, email: EMAIL, priceRange: '500.000đ - 20.000.000đ', currenciesAccepted: 'VND',
        hasMap: l.mapsUrl, areaServed: areas(l.areaServed),
        openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: DAYS, opens: l.hours.opens, closes: l.hours.closes }], sameAs: l.sameAs, parentOrganization: { '@id': BUSINESS_ID },
        address: {
          '@type': 'PostalAddress', streetAddress: l.streetAddress, addressLocality: l.addressLocality,
          addressRegion: l.addressRegion, postalCode: l.postalCode, addressCountry: 'VN'
        },
        geo: { '@type': 'GeoCoordinates', latitude: l.lat, longitude: l.lng }
      }))
    ]
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Trang chủ', path: '' }, ...items].map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: canonicalUrl(it.path) }))
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
  };
}

export function serviceSchema(s: { name: string; serviceType: string; description: string; path: string; offers?: { name: string; price: number }[]; branch?: { id: string; areaServed: string } }) {
  const url = canonicalUrl(s.path);
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: s.name, serviceType: s.serviceType, description: s.description, url,
    provider: { '@id': s.branch ? `${SITE_URL}/#${s.branch.id}` : BUSINESS_ID },
    areaServed: areas(s.branch?.areaServed || 'Hà Nội, Bắc Ninh, Bắc Giang'),
    ...(s.offers?.length ? {
      hasOfferCatalog: {
        '@type': 'OfferCatalog', name: `Bảng giá ${s.name.toLowerCase()} 2026`,
        itemListElement: s.offers.map((o) => ({ '@type': 'Offer', name: o.name, price: o.price, priceCurrency: 'VND', url }))
      }
    } : {})
  };
}
