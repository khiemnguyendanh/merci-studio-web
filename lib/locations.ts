export type StudioLocation = {
  slug: string;
  placeId: string;
  id: string;
  shortLabel: string;
  name: string;
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  postalCode?: string;
  fullAddress: string;
  telephone: string;
  lat: number;
  lng: number;
  mapsUrl: string;
  embedUrl: string;
  areaServed: string;
  // Trang mạng xã hội riêng của cơ sở (trang chung khai ở Organization trong lib/schema.ts).
  sameAs: string[];
  // Khớp Hồ sơ doanh nghiệp trên Google Maps (đối chiếu 29/12/2026). Đổi giờ thì đổi cả hai nơi.
  hours: { opens: string; closes: string; label: string };
};

// Link bản đồ dùng mã địa điểm (cid): đổi tên hồ sơ Google Maps vẫn đúng chỗ.
export const STUDIO_LOCATIONS: StudioLocation[] = [
  {
    id: 'branch-hanoi',
    slug: 'thue-vay-cuoi-ba-dinh',
    placeId: 'ChIJHfccxjNTNDERotlt0cNSU6I',
    shortLabel: 'Cơ sở 1 · Hà Nội',
    name: 'Merci Bridal - Váy cưới thiết kế cao cấp',
    streetAddress: '244 Đội Cấn',
    addressLocality: 'Ba Đình',
    addressRegion: 'Hà Nội',
    postalCode: '10000',
    fullAddress: '244 Đội Cấn, Ba Đình, Hà Nội',
    telephone: '+84888999545',
    lat: 21.035453,
    lng: 105.818115,
    mapsUrl:
      'https://www.google.com/maps?cid=11696783658197047714',
    embedUrl:
      'https://maps.google.com/maps?cid=11696783658197047714&hl=vi&z=16&output=embed',
    areaServed: 'Hà Nội',
    sameAs: ['https://www.facebook.com/mercibridalvn', 'https://www.tiktok.com/@mercibridal'],
    hours: { opens: '08:00', closes: '21:00', label: '08:00 – 21:00 hằng ngày' },
  },
  {
    id: 'branch-bacninh',
    slug: 'chup-anh-cuoi-viet-yen',
    placeId: 'ChIJWcoArDMTNTERk6iwiP7Tisc',
    shortLabel: 'Cơ sở 2 · Bắc Ninh',
    name: 'Merci Studio - Chụp ảnh cưới Việt Yên, Bắc Ninh',
    streetAddress: '650 Thân Nhân Trung',
    addressLocality: 'Việt Yên',
    addressRegion: 'Bắc Ninh',
    postalCode: '230000',
    fullAddress: '650 Thân Nhân Trung, Việt Yên, Bắc Ninh',
    telephone: '+84888999545',
    lat: 21.2790587,
    lng: 106.0914141,
    mapsUrl:
      'https://www.google.com/maps?cid=14378537850502162579',
    embedUrl:
      'https://maps.google.com/maps?cid=14378537850502162579&hl=vi&z=16&output=embed',
    areaServed: 'Bắc Ninh, Bắc Giang',
    sameAs: ['https://www.facebook.com/MerciStudioBN'],
    // 00:00–23:59 là cách schema.org/Google quy ước cho mở cả ngày.
    hours: { opens: '00:00', closes: '23:59', label: 'mở cửa 24/24' },
  },
];
