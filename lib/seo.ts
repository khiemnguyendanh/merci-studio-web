// Nguồn DUY NHẤT cho tiêu đề, mô tả, canonical của mọi trang công khai.
// Dùng chung cho server (layout.tsx) và trình duyệt (HomeClient.tsx): Google đọc
// trang SAU khi chạy JavaScript, nên hai bên phải ra đúng cùng một kết quả.

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.mercistudio.net').replace(/\/+$/, '');
export const BRAND = 'Merci Studio';

export function canonicalUrl(path = '') {
  const clean = path.replace(/^\/+|\/+$/g, '');
  return clean ? `${SITE_URL}/${clean}` : SITE_URL;
}

// Google cắt tiêu đề quanh 60 ký tự: chỉ thêm tên thương hiệu khi còn chỗ.
export function pageTitle(title: string) {
  const clean = title.replace(/\s+/g, ' ').trim();
  if (/merci/i.test(clean) || clean.length + BRAND.length + 3 > 62) return clean;
  return `${clean} | ${BRAND}`;
}

// Cắt mô tả ở ranh giới từ, không cụt giữa chữ.
export function metaDescription(text: string, max = 158) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,.;:–-]+$/, '')}…`;
}

export type RouteSeo = { title: string; description: string; name: string; noIndex?: boolean };

export const ROUTE_SEO: Record<string, RouteSeo> = {
  '': {
    name: 'Trang chủ',
    title: 'Thuê váy cưới, chụp ảnh cưới Hà Nội, Bắc Ninh | Merci Studio',
    description: 'Merci Studio cho thuê váy cưới Douyin, chụp ảnh cưới từ 3.500.000đ, phóng sự cưới từ 2.900.000đ và makeup cô dâu tại Ba Đình, Hà Nội và Việt Yên, Bắc Ninh.'
  },
  'vay-cuoi': {
    name: 'Váy cưới',
    title: 'Váy cưới Douyin, váy cưới Luxury cho thuê | Merci Bridal',
    description: 'Xem ảnh thật các mẫu váy cưới Douyin nhập khẩu, váy cưới Luxury và váy đi bàn cho thuê tại Merci Bridal. Thử váy ở 244 Đội Cấn, Hà Nội và Việt Yên, Bắc Ninh.'
  },
  'vest': {
    name: 'Vest cưới',
    title: 'Thuê vest cưới chú rể S–XXL: Hà Nội, Bắc Ninh, Bắc Giang',
    description: 'Thuê vest cưới chú rể tại Merci: xem ảnh thật từng mẫu theo size S, M, L, XL, XXL, thử trực tiếp ở Ba Đình, Hà Nội hoặc Việt Yên, Bắc Ninh.'
  },
  'bo-su-tap': {
    name: 'Bộ sưu tập',
    title: 'Album ảnh cưới đẹp: studio, phim trường, ngoại cảnh',
    description: 'Album ảnh cưới thật của các cặp đôi chụp tại Merci Studio: ảnh cưới studio Hàn Quốc, phim trường Santorini, ngoại cảnh, phóng sự ăn hỏi và ngày cưới.'
  },
  'video': {
    name: 'Phim cưới',
    title: 'Quay phim phóng sự cưới Hà Nội, Bắc Ninh từ 4,5 triệu',
    description: 'Xem phim phóng sự cưới do ekip Merci Studio quay dựng tại Hà Nội, Bắc Ninh. Gói quay phim cưới từ 4.500.000đ, đã gồm hậu kỳ, clip Full HD 4–6 phút.'
  },
  'blog': {
    name: 'Kinh nghiệm cưới',
    title: 'Kinh nghiệm cưới: chọn váy, chụp ảnh, makeup cô dâu',
    description: 'Cẩm nang cưới của Merci Studio: kinh nghiệm thuê váy cưới, chọn vest chú rể, chụp ảnh cưới, makeup cô dâu và chuẩn bị lễ ăn hỏi, ngày cưới.'
  },
  'feedback': {
    name: 'Feedback khách hàng',
    title: 'Feedback khách thuê váy, chụp ảnh cưới tại Merci Studio',
    description: 'Tin nhắn và lời nhận xét thật của cô dâu chú rể đã thuê váy cưới, chụp ảnh cưới, makeup tại Merci Studio Hà Nội và Bắc Ninh.'
  },
  'dat-lich': {
    name: 'Đặt lịch',
    title: 'Đặt lịch thử váy cưới, chụp ảnh cưới | Merci Studio',
    description: 'Đặt lịch thử váy cưới và tư vấn chụp ảnh cưới tại 244 Đội Cấn, Ba Đình, Hà Nội hoặc 650 Thân Nhân Trung, Việt Yên, Bắc Ninh. Hotline 0888.999.545.'
  },
  'tool': { name: 'Công cụ', title: 'Công cụ khách hàng', description: 'Công cụ dành cho khách hàng Merci Studio.', noIndex: true },
  'tao-trang': { name: 'Tạo trang', title: 'Tạo trang chọn ảnh', description: 'Công cụ nội bộ Merci Studio.', noIndex: true },
  'chon-anh': { name: 'Chọn ảnh', title: 'Chọn ảnh', description: 'Trang chọn ảnh dành cho khách hàng Merci Studio.', noIndex: true },
  'loc-anh': { name: 'Lọc ảnh', title: 'Lọc ảnh', description: 'Công cụ lọc ảnh Merci Studio.', noIndex: true },
  'thong-ke': { name: 'Thống kê', title: 'Thống kê', description: 'Khu vực quản trị Merci Studio.', noIndex: true }
};

// /booking là địa chỉ cũ của /dat-lich: cùng nội dung, canonical về /dat-lich.
export const ROUTE_ALIAS: Record<string, string> = { booking: 'dat-lich' };

export function routeSeo(slug: string) {
  const key = ROUTE_ALIAS[slug] ?? slug;
  const seo = ROUTE_SEO[key];
  return seo ? { ...seo, title: pageTitle(seo.title), url: canonicalUrl(key), slug: key } : null;
}

// ---------------------------------------------------------------- Album

const plain = (s: string) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd').toLowerCase().trim();

type AlbumLike = { slug?: string; title?: string; category?: string; sub?: string; imageCount?: number; images?: unknown[] };

// Album có người tìm trên Google: đặt tên theo đúng cụm từ khách gõ.
const ALBUM_TITLES: Record<string, string> = {
  'vay-cuoi-signature': 'Váy cưới Signature thiết kế cho thuê',
  'vay-lux': 'Váy cưới Luxury cho thuê tại Hà Nội, Bắc Ninh',
  'vay-cuoi-douyin-nhap-khau-tq': 'Váy cưới Douyin nhập khẩu Trung Quốc cho thuê',
  'vay-1tr999': 'Thuê váy cưới giá 1tr999',
  'merci-vay-di-ban': 'Váy đi bàn cô dâu cho thuê',
  'ao-trap-merci': 'Áo dài bê tráp cho thuê',
  'hoa-cuoi': 'Hoa cưới cầm tay cô dâu',
  'vest-size-s': 'Vest cưới chú rể size S', 'vest-size-m': 'Vest cưới chú rể size M', 'vest-size-l': 'Vest cưới chú rể size L',
  'vest-size-xl': 'Vest cưới chú rể size XL', 'vest-size-xxl': 'Vest cưới chú rể size XXL',
  'makeup-co-dau': 'Makeup cô dâu: ảnh thật các layout',
  'makeup-me-sui': 'Makeup mẹ cô dâu, mẹ chú rể',
  'academy': 'Merci Academy: lớp học makeup',
  'khoa-hoc-makeup-chuyen-nghiep': 'Khóa học makeup chuyên nghiệp',
  'phim-truong-santorini': 'Chụp ảnh cưới phim trường Santorini',
  'prewedding-xuan-thang-santorini': 'Ảnh cưới Santorini – Xuan Thang',
  'prewedding-xuan-thang-5-garden': 'Ảnh cưới phim trường 5 Garden – Xuan Thang',
  'prewedding-minh-anh-ninh-binh': 'Ảnh cưới ngoại cảnh Ninh Bình – Minh Anh',
  'pre-phim-truong-2026': 'Chụp ảnh cưới phim trường 2026',
  'studio-han-quoc-tron': 'Ảnh cưới studio Hàn Quốc phông trơn',
  'concept-studio-2026': 'Concept chụp ảnh cưới studio 2026',
  'concept-studio-basic-2026': 'Ảnh cưới studio tối giản 2026',
  'concept-studio-basic': 'Ảnh cưới studio tối giản',
  'concept-studio-phong': 'Ảnh cưới studio phông màu',
  'concept-studio-ban-tiec': 'Ảnh cưới studio concept bàn tiệc',
  'concept-studio-phong-hoa': 'Ảnh cưới studio phông hoa',
  'concept-studio-phong-vai': 'Ảnh cưới studio phông vải',
  'concept-studio-phong-den': 'Ảnh cưới studio phông đen',
  'concept-san-golf': 'Ảnh cưới ngoại cảnh sân golf',
  'concept-vin-ocean': 'Ảnh cưới ngoại cảnh Vinhomes Ocean Park',
  'concept-cafe': 'Ảnh cưới concept quán cafe',
  'concept-couple': 'Ảnh couple concept',
  'concept-viet-phuc': 'Ảnh cưới Việt phục',
  'conceptvietphuc': 'Concept chụp ảnh Việt phục',
  'anh-cuoi-studio': 'Ảnh cưới studio đẹp',
  'anh-cuoi-phong-cach-duong-pho': 'Ảnh cưới phong cách đường phố',
  'tong-hop-phong-su-cuoi': 'Tổng hợp ảnh phóng sự cưới',
  'psc-chi-le-an-hoi': 'Phóng sự lễ ăn hỏi – Chi',
  'psc-giang-le-dam-ngo': 'Phóng sự lễ dạm ngõ – Giang',
  'phongsuanhoinamoanh': 'Phóng sự lễ ăn hỏi – Nam Oanh',
  'aodai': 'Concept chụp ảnh áo dài',
  'aodaixmercistudio': 'Ảnh áo dài chụp tại Merci Studio',
  'coupleaodai': 'Ảnh couple áo dài',
  'coupletrado': 'Ảnh couple concept trà đá',
  'concept-co-trang': 'Concept chụp ảnh cổ trang',
  'concept-sinh-nhat': 'Concept chụp ảnh sinh nhật',
  'concepttrungthu': 'Concept chụp ảnh Trung thu',
  'conceptmidautumnfestival': 'Concept ảnh Trung thu trong studio',
  'pretrang3thai': 'Ảnh cưới Trang – Thai',
  'aodaixtolanhuong': 'Ảnh áo dài – To Lan Huong',
  'linhtruongxknd': 'Ảnh concept Linh Truong x KND',
  'merconceptxhienphuong': 'Ảnh concept Hien Phuong x Merconcept',
  'merconceptxlinhnghia': 'Ảnh concept Linh Nghia x Merconcept',
  'musexphuongly': 'Ảnh concept Muse Phuong Ly',
  'musequynhanhxmerconcept': 'Ảnh concept Muse Quynh Anh x Merconcept',
  'museconcept': 'Ảnh concept Muse',
  'trnganxchukhiem': 'Ảnh concept Tr Ngan x Chu Khiem',
  'tuoi18': 'Ảnh concept tuổi 18',
  'thanhxuanquynhphu': 'Ảnh couple thanh xuân học đường – Quynh Phu',
  'kyyeukhanhlinhtran2020': 'Ảnh kỷ yếu Khanh Linh Tran 2020',
  'luudiecphixgraduation': 'Ảnh tốt nghiệp Luu Diec Phi',
  'totnghiepcuaminhkhoilopgreenearth220242025': 'Ảnh tốt nghiệp Minh Khoi, lớp Green Earth 2024–2025',
  'bau-lan-anh': 'Ảnh bầu concept – Lan Anh'
};

// "PreBinhNgan" -> "Binh Ngan". Giữ nguyên cách viết của tiệm, KHÔNG đoán dấu.
function splitName(value: string) {
  return value.replace(/([a-zà-ỹ])([A-ZĐ])/g, '$1 $2').replace(/([A-Z]{2,})([A-Z][a-z])/g, '$1 $2').replace(/\s+/g, ' ').replace(/^[\s–-]+|[\s–-]+$/g, '').trim();
}

export function albumTitle(album?: AlbumLike | null) {
  // Vài album gõ tên bằng dấu tách rời (NFD): chuẩn hoá mới so khớp được.
  const raw = String(album?.title || '').normalize('NFC').trim();
  const known = ALBUM_TITLES[album?.slug || ''];
  if (known) return known;
  const category = plain(album?.category || album?.sub || '');
  if (category === 'phong su cuoi') {
    const name = splitName(raw.replace(/^(album\s+)?(phóng sự cưới|phóng sự|phongsucuoi|phongsuanhoi|psc|weddingof|wedding)\s*/i, ''));
    return name ? `Phóng sự cưới ${name}` : raw;
  }
  if (category === 'wedding') {
    if (/^(ảnh cưới|concept)/i.test(raw)) return raw;
    const name = splitName(raw.replace(/^(anh cuoi|pre\s*wedding|pre)\s*/i, '').replace(/by\s*merci$/i, '').replace(/merci$/i, ''));
    return name ? `Ảnh cưới ${name}` : raw;
  }
  if (category === 'concept') return /^concept/i.test(raw) ? splitName(raw) : `Ảnh concept ${splitName(raw.replace(/x?mer(ci|concept)(studio)?$/i, ''))}`;
  if (category === 'baby / family') return `Ảnh gia đình, em bé – ${splitName(raw)}`;
  return splitName(raw) || raw;
}

const ALBUM_BLURB: Record<string, string> = {
  'wedding': 'Xem trọn bộ ảnh cưới thật do Merci Studio chụp, trang phục và makeup chuẩn bị theo từng cặp đôi. Gói chụp ảnh cưới từ 3.500.000đ.',
  'vay cuoi': 'Ảnh thật từng mẫu váy tại Merci Bridal. Gửi ngày cưới để tiệm kiểm tra lịch váy, thử tại Hà Nội và Bắc Ninh.',
  'vest': 'Xem ảnh thật từng mẫu, thử trực tiếp tại 244 Đội Cấn, Hà Nội hoặc 650 Thân Nhân Trung, Việt Yên, Bắc Ninh.',
  'phong su cuoi': 'Ảnh ngày cưới thật do ekip Merci chụp tự nhiên theo diễn biến buổi lễ. Gói phóng sự cưới từ 2.900.000đ, giao toàn bộ file gốc.',
  'concept': 'Bộ ảnh concept, beauty và couple chụp tại studio Merci. Gói beauty từ 1.500.000đ, concept cá nhân 2.200.000đ, trả toàn bộ ảnh gốc.',
  'make up': 'Hình ảnh thật do đội makeup Merci thực hiện tại Hà Nội và Bắc Ninh. Đặt lịch thử qua hotline 0888.999.545.',
  'ky yeu': 'Ảnh kỷ yếu, tốt nghiệp do ekip Merci chụp. Gói kỷ yếu từ 160.000đ mỗi bạn, đã gồm bộ cử nhân.',
  'baby / family': 'Ảnh gia đình và em bé chụp tại Merci Studio. Gói gia đình tại studio từ 2.500.000đ, chụp bé từ 500.000đ.',
  'event': 'Ảnh sự kiện do ekip Merci Studio thực hiện.',
  'ao trap': 'Mẫu áo dài bê tráp cho đội bê lễ ăn hỏi tại Merci Bridal, Hà Nội và Bắc Ninh.',
  'hoa cuoi': 'Mẫu hoa cưới cầm tay tại Merci Bridal.'
};

export function albumSeo(album?: AlbumLike | null) {
  const heading = albumTitle(album);
  const count = album?.imageCount || album?.images?.length || 0;
  const blurb = ALBUM_BLURB[plain(album?.category || album?.sub || '')] || 'Bộ ảnh thật do Merci Studio thực hiện tại Hà Nội và Bắc Ninh.';
  return {
    heading,
    title: pageTitle(heading),
    description: metaDescription(`${heading}${count > 1 ? ` (${count} ảnh)` : ''}. ${blurb}`)
  };
}

// Album ngoài mảng cưới/chân dung (sự kiện công ty, họp khóa…): vẫn xem được trên
// web nhưng không đưa vào sitemap để Google dồn lượt quét cho trang dịch vụ.
export const albumInSitemap = (category?: string) => plain(category || '') !== 'event';
