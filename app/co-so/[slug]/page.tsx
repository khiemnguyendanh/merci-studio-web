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
  gallery: { h2: string; note: string; items: Photo[] };
};
// Ảnh thật trong album. w, h là kích thước gốc để trình duyệt giữ chỗ đúng tỷ lệ, không cắt ảnh.
type Photo = { href: string; src: string; w: number; h: number; alt: string; label: string };
const PHOTOS = 'https://img.mercistudio.net/photos';

const COPY: Record<string, Copy> = {
  'branch-hanoi': {
    title: 'Thuê váy cưới Hà Nội từ 2 triệu | 244 Đội Cấn, Ba Đình',
    h1: 'Thuê váy cưới Hà Nội tại Merci Bridal',
    description: 'Thuê váy cưới Hà Nội tại Merci Bridal, 244 Đội Cấn, Ba Đình: váy Douyin từ khoảng 2 triệu, Luxury, váy đi bàn, áo dài, vest chú rể. Hẹn thử 0888.999.545.',
    intro: 'Phòng thử váy của Merci Bridal ở 244 Đội Cấn, Ba Đình. Nàng xem mẫu trước trên web, gửi vài mẫu thích cùng ngày cưới để tiệm kiểm tra lịch váy rồi mới ghé thử.',
    serviceType: 'Cho thuê váy cưới', cta: 'Hẹn thử váy',
    gallery: { h2: 'Mẫu váy cưới, áo dài cho thuê', note: 'Bấm vào ảnh để xem cả album. Gặp mẫu thích, nàng gửi ảnh kèm ngày cưới để tiệm kiểm tra lịch váy.', items: [
      { href: '/vay-1tr999', src: `${PHOTOS}/vay-cuoi/vay-1tr999/021_t.webp`, w: 1281, h: 1920, alt: 'Váy cưới ren tay dài, chân váy xòe', label: 'Váy cưới 1tr999' },
      { href: '/vay-cuoi-douyin-nhap-khau-tq', src: `${PHOTOS}/vay-cuoi/vay-cuoi-douyin-nhap-khau-tq/097_t.webp`, w: 1440, h: 1888, alt: 'Váy cưới Douyin cúp ngực đính kết, chân váy satin xòe', label: 'Váy cưới Douyin nhập khẩu' },
      { href: '/vay-lux', src: `${PHOTOS}/vay-cuoi/vay-lux/035_t.webp`, w: 1280, h: 1920, alt: 'Váy cưới Luxury trễ vai, chân váy ren', label: 'Váy cưới Luxury' },
      { href: '/vay-cuoi-signature', src: `${PHOTOS}/vay-cuoi/vay-cuoi-signature/087_t.webp`, w: 1280, h: 1920, alt: 'Cô dâu mặc váy cưới Signature màu ngà bên giá treo váy', label: 'Váy cưới Signature' },
      { href: '/merci-vay-di-ban', src: `${PHOTOS}/vay-cuoi/merci-vay-di-ban/047_t.webp`, w: 1230, h: 1920, alt: 'Váy đi bàn satin màu kem, dáng chữ A', label: 'Váy đi bàn' },
      { href: '/ao-trap-merci', src: `${PHOTOS}/ao-trap/ao-trap-merci/001_t.webp`, w: 1208, h: 1920, alt: 'Cặp áo dài bê tráp nam nữ màu vàng', label: 'Áo dài bê tráp' }
    ] },
    sections: [
      { h2: 'Có gì để thử ở 244 Đội Cấn', ul: [
        'Váy cưới Douyin nhập khẩu, cho thuê từ khoảng 2.000.000đ.',
        'Váy cưới Luxury và Signature cho sảnh tiệc lớn, giá theo từng mẫu.',
        'Váy đi bàn, áo dài cô dâu, áo dài bê tráp.',
        'Vest chú rể size S đến XXL.'
      ] },
      { h2: 'Thuê váy cưới gồm mấy bước?', ul: [
        'Gửi ảnh mẫu thích và ngày cưới qua Zalo 0888.999.545. Tiệm kiểm tra lịch của từng váy.',
        'Đến thử theo giờ hẹn. Nàng nên để dành vài mẫu khác dáng nhau để so trong gương.',
        'Chốt mẫu, đặt cọc và ghi vào phiếu: mã váy, ngày nhận, ngày trả, phụ kiện đi kèm, phí nếu có.',
        'Thử lại sát ngày cưới, kiểm tra khóa kéo, đính kết và gấu váy rồi mới nhận về.'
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
      { q: 'Nên đi thử váy cưới trước bao lâu?', a: 'Nên thử trước ngày cưới 1 đến 2 tháng. Mùa cưới cuối năm nên giữ váy sớm hơn.' },
      { q: 'Cô dâu bầu hoặc đầy đặn thuê váy được không?', a: 'Được. Váy chữ A và váy xòe nhẹ là hai dáng dễ mặc nhất. Nàng gửi số đo ba vòng, chiều cao và ngày cưới để tiệm chọn sẵn mẫu vừa người.' },
      { q: 'Ở Cầu Giấy, Tây Hồ, Đống Đa thì đến cơ sở nào?', a: 'Đến 244 Đội Cấn, Ba Đình. Đây là cơ sở Merci tại Hà Nội, mở 08:00 đến 21:00 hằng ngày.' }
    ],
    links: [
      { href: '/vay-cuoi', label: 'Xem toàn bộ váy cưới' },
      { href: '/kinh-nghiem/thue-vay-cuoi-ba-dinh-gia-bao-nhieu', label: 'Thuê váy cưới Hà Nội giá bao nhiêu?' },
      { href: '/dich-vu/thue-ao-dai-cuoi', label: 'Thuê áo dài cưới, bê tráp' },
      { href: '/vest', label: 'Thuê vest chú rể' },
      { href: '/dich-vu/makeup-co-dau', label: 'Makeup cô dâu' },
      { href: '/dich-vu/chup-anh-cuoi-ha-noi', label: 'Chụp ảnh cưới Hà Nội' },
      { href: '/thue-vay-cuoi-ha-noi-nhung-dieu-can-hoi', label: '5 câu cần hỏi trước khi cọc váy' }
    ]
  },
  'branch-bacninh': {
    title: 'Chụp ảnh cưới Bắc Ninh, Bắc Giang từ 3,5 triệu | Merci',
    h1: 'Chụp ảnh cưới Bắc Ninh, Bắc Giang tại Việt Yên',
    description: 'Studio chụp ảnh cưới Bắc Ninh, Bắc Giang tại 650 Thân Nhân Trung, Việt Yên: gói studio từ 3.500.000đ, ngoại cảnh từ 7.900.000đ, đã gồm váy, vest, makeup.',
    intro: 'Merci Studio ở 650 Thân Nhân Trung, Việt Yên, thuận đường cho các cặp đôi ở Bắc Ninh và Bắc Giang. Bảy gói chụp từ studio tới ngoại cảnh, gói nào cũng gồm váy cưới, vest, makeup và trả toàn bộ ảnh gốc.',
    serviceType: 'Chụp ảnh cưới', cta: 'Hẹn tư vấn chụp ảnh',
    gallery: { h2: 'Album ảnh cưới Merci đã chụp', note: 'Bấm vào ảnh để xem cả album. Gửi link album bạn thích để ekip báo gói phù hợp.', items: [
      { href: '/prehungmy', src: `${PHOTOS}/prewedding/prehungmy/006_t.webp`, w: 1283, h: 1920, alt: 'Ảnh cưới studio phông trắng, cô dâu ngồi cầm hoa', label: 'Studio phông trắng' },
      { href: '/pre-hai-linh-studio', src: `${PHOTOS}/prewedding/pre-hai-linh-studio/035_t.webp`, w: 1281, h: 1920, alt: 'Cô dâu chú rể giữa khung hoa trong studio', label: 'Studio khung hoa' },
      { href: '/pretrang3thai', src: `${PHOTOS}/prewedding/pretrang3thai/021_t.webp`, w: 1280, h: 1920, alt: 'Cô dâu chú rể đọc lời thề bên hoa trắng', label: 'Ngoại cảnh sân vườn' },
      { href: '/prewedding-minh-anh-ninh-binh', src: `${PHOTOS}/prewedding/prewedding-minh-anh-ninh-binh/001_t.webp`, w: 1277, h: 1920, alt: 'Ảnh cưới ngoại cảnh Ninh Bình của Minh Anh', label: 'Ngoại cảnh Ninh Bình' },
      { href: '/studio-han-quoc-tron', src: `${PHOTOS}/prewedding/studio-han-quoc-tron/001_t.webp`, w: 1280, h: 1920, alt: 'Ảnh cưới studio phông trơn kiểu Hàn Quốc', label: 'Studio Hàn Quốc phông trơn' },
      { href: '/concept-viet-phuc', src: `${PHOTOS}/prewedding/concept-viet-phuc/001_t.webp`, w: 1288, h: 1920, alt: 'Ảnh cưới concept Việt phục', label: 'Concept Việt phục' }
    ] },
    sections: [
      { h2: 'Bảng giá chụp ảnh cưới Bắc Ninh 2026', price: priceTable('prewedding', 'Gói chụp Merci House') },
      { h2: 'Gói nào đã kèm đồ cho ngày cưới?', p: [
        'MERCI 1 chỉ gồm trang phục trong buổi chụp. Từ MERCI 2A trở lên, gói kèm váy cưới và áo dài cô dâu cho ngày cưới, makeup ăn hỏi và ngày cưới tại studio, 7 áo dài bê tráp nữ. Đội nam có nơ hoặc cà vạt ở gói 2A, 2B và có áo từ MERCI 3.',
        'MERCI 5 và MERCI 6 kèm váy cưới dòng Luxury trị giá 8 đến 10 triệu cho ngày cưới.'
      ] },
      { h2: 'Cọc, đổi lịch và thời gian trả ảnh', p: ['Áp dụng cho các gói MERCI 1 đến MERCI 6, theo điều khoản trong báo giá 2026.'], ul: [
        'Cọc 1.000.000đ khi ký hợp đồng để giữ lịch. Thanh toán 80% gói sau buổi chụp, phần còn lại khi nhận sản phẩm.',
        'Đổi lịch miễn phí một lần nếu báo trước ít nhất 7 ngày. Thời tiết xấu hôm chụp ngoại cảnh thì dời lịch, không phát sinh phí.',
        'Khách hủy lịch thì khoản cọc không hoàn lại.',
        'File gốc trả trong 3 ngày sau buổi chụp. Ảnh Photoshop trong 10 ngày kể từ khi chốt ảnh. Ảnh phóng, ảnh để bàn, khung trong 5 ngày sau khi chốt in.'
      ] },
      { h2: 'Thuê váy cưới, áo cưới tại Việt Yên', p: [
        'Cơ sở này cũng cho thuê váy cưới, áo dài và vest, hợp cho cô dâu ở Việt Yên, thành phố Bắc Giang cũ, Hiệp Hòa muốn thử váy gần nhà. Váy cưới Douyin thuê từ khoảng 2.000.000đ, dòng Luxury cao hơn theo từng mẫu.',
        'Nếu chụp ảnh cưới tại Merci, bạn có voucher giảm 50% thuê váy cưới, áo dài. Từ gói MERCI 2A, váy và áo dài cô dâu cho ngày cưới đã nằm trong gói.'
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
      { q: 'Chụp ảnh cưới xong bao lâu có ảnh?', a: 'File gốc có trong 3 ngày. Ảnh Photoshop xong trong 10 ngày kể từ khi bạn chốt ảnh, ảnh phóng và khung trong 5 ngày sau khi chốt in.' },
      { q: 'Hôm chụp ngoại cảnh trời mưa thì sao?', a: 'Được dời lịch và không phát sinh phí.' },
      { q: 'Cơ sở Việt Yên có cho thuê váy cưới không?', a: 'Có. Bạn gửi mẫu váy và ngày cưới trước để tiệm kiểm tra lịch và chuẩn bị váy tại cơ sở.' },
      { q: 'Có chụp phóng sự ngày cưới không?', a: 'Có, từ 2.900.000đ một buổi. Quay phim cưới từ 4.500.000đ.' }
    ],
    links: [
      { href: '/bo-su-tap', label: 'Xem album ảnh cưới thật' },
      { href: '/kinh-nghiem/chup-anh-cuoi-viet-yen-gia-bao-nhieu', label: 'So 7 gói chụp ảnh cưới Bắc Ninh' },
      { href: '/chup-anh-cuoi-bac-ninh-cach-chon-studio-va-len-lich', label: 'Cách chọn studio ở Bắc Ninh' },
      { href: '/chup-anh-cuoi-viet-yen-chuan-bi-gi', label: 'Chuẩn bị gì trước buổi chụp?' },
      { href: '/dich-vu/chup-phong-su-cuoi', label: 'Chụp phóng sự cưới' },
      { href: '/kinh-nghiem/chup-anh-cuoi-bao-lau-co-anh', label: 'Chụp ảnh cưới bao lâu có ảnh?' },
      { href: '/thue-vay-cuoi-bac-ninh', label: 'Thuê váy cưới Bắc Ninh, Bắc Giang' },
      { href: '/dich-vu/thue-ao-dai-cuoi', label: 'Thuê áo dài cưới, bê tráp' },
      { href: '/vest', label: 'Thuê vest chú rể' },
      { href: '/dich-vu/makeup-co-dau', label: 'Makeup cô dâu' }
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
    serviceSchema({ name: info.h1, serviceType: info.serviceType, description: info.description, path, branch: loc }),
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
        <address className="mt-4 text-lg not-italic"><strong className="block">{loc.name}</strong>{loc.fullAddress} · <a className="underline underline-offset-4" href={`tel:${loc.telephone}`}>0888.999.545</a> · {loc.hours.label}</address>
        <CtaButtons label={info.cta} mapsUrl={loc.mapsUrl} />
      </div>
      <section className="mt-14">
        <h2 className="font-serif text-2xl font-semibold md:text-3xl">{info.gallery.h2}</h2>
        <p className="mt-3 max-w-3xl text-lg leading-8 text-[#463a2f]">{info.gallery.note}</p>
        <ul className="mt-6 grid grid-cols-2 items-end gap-x-4 gap-y-7 md:grid-cols-3">
          {info.gallery.items.map((g) => (
            <li key={g.href}>
              <a href={g.href} className="block text-lg font-semibold leading-snug underline-offset-4 hover:underline">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={g.src} alt={g.alt} width={g.w} height={g.h} loading="lazy" decoding="async" className="mb-2 h-auto w-full" />
                {g.label}
              </a>
            </li>
          ))}
        </ul>
      </section>
      <div className="max-w-3xl">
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
