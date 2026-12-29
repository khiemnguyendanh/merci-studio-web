import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SiteShell, { Breadcrumb, CtaButtons } from '@/components/SiteShell';
import { FaqList, LinkList, Sections } from '@/components/SeoContent';
import { STUDIO_LOCATIONS } from '@/lib/locations';
import { branchGuides } from '@/lib/branch-guides';
import { SITE_URL, canonicalUrl } from '@/lib/seo';
import { breadcrumbSchema, faqSchema, jsonLd, serviceSchema } from '@/lib/schema';
import { priceTable, type ContentLink, type ContentSection } from '@/lib/service-content';

type Copy = {
  title: string; h1: string; description: string; intro: string; serviceType: string; cta: string;
  sections: ContentSection[]; faqs: { q: string; a: string }[]; links: ContentLink[];
};

const COPY: Record<string, Copy> = {
  'branch-hanoi': {
    title: 'Thuê váy cưới Hà Nội: Merci Bridal 244 Đội Cấn, Ba Đình',
    h1: 'Thuê váy cưới Hà Nội tại Merci Bridal',
    description: 'Thuê váy cưới Hà Nội tại Merci Bridal, 244 Đội Cấn, Ba Đình: váy Douyin từ khoảng 2 triệu, Luxury, váy đi bàn, áo dài, vest chú rể. Hẹn thử 0888.999.545.',
    intro: 'Phòng thử váy của Merci Bridal ở 244 Đội Cấn, Ba Đình. Nàng xem mẫu trước trên web, gửi vài mẫu thích cùng ngày cưới để tiệm kiểm tra lịch váy rồi mới ghé thử.',
    serviceType: 'Cho thuê váy cưới', cta: 'Hẹn thử váy',
    sections: [
      { h2: 'Có gì để thử ở 244 Đội Cấn', ul: [
        'Váy cưới Douyin nhập khẩu, cho thuê từ khoảng 2.000.000đ.',
        'Váy cưới Luxury và Signature cho sảnh tiệc lớn, giá theo từng mẫu.',
        'Váy đi bàn, áo dài cô dâu, áo dài bê tráp.',
        'Vest chú rể size S đến XXL.'
      ] },
      { h2: 'Mang gì khi đến thử váy?', p: [
        'Nếu đã chọn giày cưới, hãy mang theo để thử độ dài tà. Khi thử váy lễ hoặc váy đi bàn, nàng nên ngồi xuống và bước vài bước như khi chào bàn tiệc.',
        'Muốn biết một mẫu còn trống hay không, hãy hỏi tiệm theo đúng ngày nhận và ngày trả váy.'
      ] },
      { h2: 'Chụp ảnh cưới tại cơ sở Hà Nội', price: priceTable('prewedding-hanoi', 'Đã gồm váy, vest, makeup trong buổi chụp') },
      { h2: 'Đường đến phòng thử váy', ul: [
        'Từ Ba Đình: gần Liễu Giai, Vạn Phúc và Ngọc Hà.',
        'Từ Đống Đa: đi hướng Giảng Võ, Cát Linh hoặc Nguyễn Chí Thanh.',
        'Từ Cầu Giấy, Tây Hồ: đi hướng Nguyễn Khánh Toàn, Bưởi hoặc Thụy Khuê.'
      ] }
    ],
    faqs: [
      { q: 'Thuê váy cưới ở Hà Nội giá bao nhiêu?', a: 'Tại Merci Bridal, váy cưới Douyin cho thuê từ khoảng 2.000.000đ. Dòng Luxury cao hơn, tính theo từng mẫu. Khách đặt gói chụp ảnh cưới có voucher giảm 50% thuê váy, áo dài.' },
      { q: 'Có cần hẹn trước khi đến thử váy không?', a: 'Nên hẹn trước qua 0888.999.545 để tiệm giữ phòng thử và kiểm tra mẫu nàng thích có trống ngày cưới không.' },
      { q: 'Nên đi thử váy cưới trước bao lâu?', a: 'Nên thử trước ngày cưới 1 đến 2 tháng. Mùa cưới cuối năm nên giữ váy sớm hơn.' }
    ],
    links: [
      { href: '/vay-cuoi', label: 'Xem toàn bộ váy cưới' },
      { href: '/dich-vu/thue-ao-dai-cuoi', label: 'Thuê áo dài cưới, bê tráp' },
      { href: '/vest', label: 'Thuê vest chú rể' },
      { href: '/dich-vu/makeup-co-dau', label: 'Makeup cô dâu' },
      { href: '/dich-vu/chup-anh-cuoi-ha-noi', label: 'Chụp ảnh cưới Hà Nội' },
      { href: '/thue-vay-cuoi-ha-noi-nhung-dieu-can-hoi', label: '5 điều cần hỏi trước khi cọc váy' }
    ]
  },
  'branch-bacninh': {
    title: 'Chụp ảnh cưới Bắc Ninh, Bắc Giang từ 3,5 triệu | Merci',
    h1: 'Chụp ảnh cưới Bắc Ninh, Bắc Giang',
    description: 'Studio chụp ảnh cưới Bắc Ninh, Bắc Giang tại 650 Thân Nhân Trung, Việt Yên: gói studio từ 3.500.000đ, ngoại cảnh từ 7.900.000đ, đã gồm váy, vest, makeup.',
    intro: 'Merci Studio ở 650 Thân Nhân Trung, Việt Yên, thuận đường cho các cặp đôi ở Bắc Ninh và Bắc Giang. Bảy gói chụp từ studio tới ngoại cảnh, gói nào cũng gồm váy cưới, vest, makeup và trả toàn bộ ảnh gốc.',
    serviceType: 'Chụp ảnh cưới', cta: 'Hẹn tư vấn chụp ảnh',
    sections: [
      { h2: 'Bảng giá chụp ảnh cưới Bắc Ninh 2026', price: priceTable('prewedding', 'Gói chụp Merci House') },
      { h2: 'Gói nào đã kèm đồ cho ngày cưới?', p: [
        'MERCI 1 chỉ gồm trang phục trong buổi chụp. Từ MERCI 2A trở lên, gói kèm váy cưới và áo dài cô dâu cho ngày cưới, makeup ăn hỏi và ngày cưới tại studio, 7 áo dài bê tráp nữ. Đội nam có nơ hoặc cà vạt ở gói 2A, 2B và có áo từ MERCI 3.',
        'MERCI 5 và MERCI 6 kèm váy cưới dòng Luxury trị giá 8 đến 10 triệu cho ngày cưới.'
      ] },
      { h2: 'Chọn buổi chụp phù hợp', p: ['Thích bộ ảnh gọn, ít di chuyển thì chọn studio. Muốn ngoại cảnh, hai bạn nên trao đổi trước về địa điểm, thời gian đi lại và phương án khi trời mưa. Lưu vài khung hình mình thích sẽ dễ nói chuyện hơn chỉ nói tên phong cách.'] },
      { h2: 'Đường đến studio Việt Yên', ul: [
        'Quanh Thân Nhân Trung: khu Bích Động, Hồng Thái.',
        'Từ Quốc lộ 1 và các khu công nghiệp: Nếnh, Quang Châu, Vân Trung.',
        'Phía tây Việt Yên: Tự Lạn, Việt Tiến, Thượng Lan.'
      ] }
    ],
    faqs: [
      { q: 'Chụp ảnh cưới ở Bắc Ninh giá bao nhiêu?', a: 'Tại Merci Studio Việt Yên, gói studio từ 3.500.000đ đến 6.900.000đ, studio kèm ngoại cảnh từ 7.900.000đ, đi tỉnh như Ninh Bình, Quảng Ninh 12.000.000đ.' },
      { q: 'Ở Bắc Giang có chụp tại Merci được không?', a: 'Được. Studio ở Việt Yên, gần trung tâm Bắc Giang cũ. Nếu muốn ekip tới tận nơi, bạn gửi địa điểm để báo chi phí đi lại.' },
      { q: 'Cơ sở Việt Yên có cho thuê váy cưới không?', a: 'Có. Bạn gửi mẫu váy và ngày cưới trước để tiệm kiểm tra lịch và chuẩn bị váy tại cơ sở.' },
      { q: 'Có chụp phóng sự ngày cưới không?', a: 'Có, từ 2.900.000đ một buổi. Quay phim cưới từ 4.500.000đ.' }
    ],
    links: [
      { href: '/bo-su-tap', label: 'Xem album ảnh cưới thật' },
      { href: '/kinh-nghiem/chup-anh-cuoi-viet-yen-gia-bao-nhieu', label: 'So 7 gói chụp ảnh cưới Bắc Ninh' },
      { href: '/chup-anh-cuoi-bac-ninh-cach-chon-studio-va-len-lich', label: 'Cách chọn studio ở Bắc Ninh' },
      { href: '/chup-anh-cuoi-viet-yen-chuan-bi-gi', label: 'Chuẩn bị gì trước buổi chụp?' },
      { href: '/dich-vu/chup-phong-su-cuoi', label: 'Chụp phóng sự cưới' },
      { href: '/thue-vay-cuoi-bac-ninh', label: 'Thuê váy cưới Bắc Ninh' }
    ]
  }
};

type Props = { params: Promise<{ slug: string }> };
function branch(slug: string) {
  const loc = STUDIO_LOCATIONS.find((l) => l.slug === slug);
  if (!loc || !COPY[loc.id]) notFound();
  return { loc, info: COPY[loc.id], path: `co-so/${slug}` };
}
export function generateStaticParams() { return STUDIO_LOCATIONS.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { info, path } = branch((await params).slug);
  const images = [`${SITE_URL}/og-merci-studio-v2.png`];
  return {
    title: { absolute: info.title }, description: info.description, alternates: { canonical: canonicalUrl(path) },
    openGraph: { title: info.title, description: info.description, url: canonicalUrl(path), siteName: 'Merci Studio', locale: 'vi_VN', type: 'website', images },
    twitter: { card: 'summary_large_image', title: info.title, description: info.description, images }
  };
}

export default async function BranchPage({ params }: Props) {
  const { loc, info, path } = branch((await params).slug);
  const url = canonicalUrl(path);
  const schema = [
    { '@context': 'https://schema.org', '@type': 'WebPage', '@id': url, url, name: info.title, mainEntity: { '@id': `${SITE_URL}/#${loc.id}` } },
    serviceSchema({ name: info.h1, serviceType: info.serviceType, description: info.description, path }),
    breadcrumbSchema([{ name: loc.shortLabel, path }]),
    faqSchema(info.faqs)
  ];
  const guides = branchGuides.filter((g) => g.branch === loc.id).map((g) => ({ href: `/kinh-nghiem/${g.slug}`, label: g.title }));
  return (
    <SiteShell cta>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <div className="max-w-3xl">
        <Breadcrumb items={[{ href: '/', label: 'Trang chủ' }, { label: loc.shortLabel }]} />
        <h1 className="font-serif text-4xl font-semibold leading-tight md:text-6xl">{info.h1}</h1>
        <p className="mt-5 text-lg leading-8 text-[#463a2f] md:text-xl md:leading-9">{info.intro}</p>
        <address className="mt-4 text-lg not-italic">{loc.fullAddress} · <a className="underline underline-offset-4" href={`tel:${loc.telephone}`}>0888.999.545</a> · {loc.hours.label}</address>
        <CtaButtons label={info.cta} mapsUrl={loc.mapsUrl} />
        <div className="mt-14 space-y-12">
          <Sections sections={info.sections} />
          <section>
            <h2 className="mb-4 font-serif text-2xl font-semibold md:text-3xl">Bản đồ {loc.streetAddress}</h2>
            <iframe title={`Bản đồ ${loc.fullAddress}`} src={loc.embedUrl} loading="lazy" className="h-80 w-full border-0" referrerPolicy="no-referrer-when-downgrade" />
            <p className="mt-4 text-lg leading-8">Đã ghé {loc.streetAddress}? <a className="underline underline-offset-4" href={`https://search.google.com/local/writereview?placeid=${loc.placeId}`}>Viết nhận xét trên Google</a>.</p>
          </section>
          <FaqList faqs={info.faqs} />
          <LinkList title="Dịch vụ tại cơ sở này" links={info.links} />
          <LinkList title="Kinh nghiệm từ Merci" links={guides} />
        </div>
      </div>
    </SiteShell>
  );
}
