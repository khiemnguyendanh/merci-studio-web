import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { STUDIO_LOCATIONS } from '@/lib/locations';
import { branchGuides } from '@/lib/branch-guides';

const site = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.mercistudio.net').replace(/\/$/, '');
const copy = {
  'branch-hanoi': {
    title: 'Thuê váy cưới Hà Nội – Merci Bridal',
    intro: 'Phòng thử váy của Merci Bridal ở 244 Đội Cấn, Ba Đình. Nàng có thể xem bộ sưu tập trước, gửi mẫu mình thích cùng ngày cưới để tiệm kiểm tra lịch váy trước khi ghé thử.',
    nearbyTitle: 'Đến phòng thử từ các khu vực quanh Ba Đình',
    nearby: ['Khu vực Ba Đình: Đội Cấn, Liễu Giai, Vạn Phúc và Ngọc Hà.', 'Từ phía Đống Đa: khu Giảng Võ, Cát Linh và Nguyễn Chí Thanh.', 'Từ phía Cầu Giấy, Tây Hồ: khu Nguyễn Khánh Toàn, Bưởi và đường Thụy Khuê.'],
    heading: 'Mang gì khi đến thử váy?',
    tip: 'Nếu đã chọn giày cưới, hãy mang theo để thử độ dài tà. Khi thử váy lễ hoặc váy đi bàn, nàng nên ngồi xuống và bước vài bước như khi chào bàn tiệc. Muốn biết một mẫu còn trống ngày cưới hay không, hãy hỏi tiệm theo đúng ngày nhận và trả váy.',
    related: '/vay-cuoi', label: 'Xem bộ sưu tập váy cưới', cta: 'Hẹn thử váy'
  },
  'branch-bacninh': {
    title: 'Chụp ảnh cưới Bắc Ninh – Merci Studio Việt Yên',
    intro: 'Studio ảnh cưới của MERCI ở 650 Thân Nhân Trung, Việt Yên. Khi hẹn xem album, hai bạn nên cho ekip biết ngày cần ảnh để cùng chọn buổi chụp và dành đủ thời gian chọn ảnh trước lễ.',
    nearbyTitle: 'Đến studio từ các khu vực quanh Việt Yên',
    nearby: ['Quanh đường Thân Nhân Trung: khu Bích Động và Hồng Thái.', 'Phía tuyến Quốc lộ 1 và các khu công nghiệp: Nếnh, Quang Châu và Vân Trung.', 'Phía tây Việt Yên: khu Tự Lạn, Việt Tiến và Thượng Lan.'],
    heading: 'Chọn buổi chụp phù hợp với hai bạn',
    tip: 'Nếu thích một bộ ảnh gọn, ít di chuyển, hãy xem các bộ chụp studio. Nếu muốn chụp ngoại cảnh, hai bạn nên trao đổi trước về địa điểm, thời gian đi lại và phương án khi trời mưa. Lưu lại vài khung hình mình thích sẽ dễ trao đổi hơn chỉ nói tên phong cách.',
    related: '/chup-anh-cuoi-viet-yen-chuan-bi-gi', label: '5 điều nên chuẩn bị trước buổi chụp ở Việt Yên', cta: 'Hẹn tư vấn chụp ảnh'
  }
} as const;
type Props = { params: Promise<{slug: string}> };
function branch(slug: string) {
  const loc = STUDIO_LOCATIONS.find(l => l.slug === slug);
  if (!loc || !(loc.id in copy)) notFound();
  return {loc, info: copy[loc.id as keyof typeof copy], url: `${site}/co-so/${slug}`};
}
export function generateStaticParams() { return STUDIO_LOCATIONS.map(({slug}) => ({slug})); }
export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {info,url} = branch((await params).slug);
  return {title: {absolute: info.title}, description: info.intro, alternates: {canonical: url}, openGraph: {title: info.title, description: info.intro, url}, twitter: {title: info.title, description: info.intro}};
}
export default async function BranchPage({params}: Props) {
  const {loc,info,url} = branch((await params).slug);
  const schema = {'@context':'https://schema.org','@type':'WebPage','@id':url,url,name:info.title,mainEntity:{'@id':`${(process.env.NEXT_PUBLIC_SITE_URL || 'https://mercistudio.net').replace(/\/$/, '')}/#${loc.id}`}};
  return <main className="mx-auto max-w-3xl px-6 py-12 text-stone-800">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}} />
    <nav><a href="/" className="underline">MERCI Studio</a> / {loc.shortLabel}</nav>
    <h1 className="my-6 font-serif text-4xl">{info.title}</h1>
    <p className="text-lg leading-relaxed">{info.intro}</p>
    <address className="my-5 not-italic">{loc.fullAddress} · <a className="underline" href={`tel:${loc.telephone}`}>0888.999.545</a></address>
    <div className="flex flex-wrap gap-4"><a href="/dat-lich" className="rounded bg-stone-800 px-5 py-3 text-white">{info.cta}</a><a className="rounded border px-5 py-3" href={loc.mapsUrl}>Chỉ đường trên Google Maps</a></div>
    <section className="mt-10"><h2 className="mb-3 font-serif text-2xl">{info.nearbyTitle}</h2>
      <ul className="list-disc space-y-2 pl-5">{info.nearby.map(area => <li key={area}>{area}</li>)}</ul>
      <p className="mt-3">Điểm hẹn: <a className="underline" href={loc.mapsUrl}>{loc.fullAddress}</a>. Mở bản đồ và chọn vị trí xuất phát để xem đường đi.</p>
    </section>
    <h2 className="mt-10 mb-3 font-serif text-2xl">{info.heading}</h2><p className="leading-relaxed">{info.tip}</p>
    <a className="mt-3 inline-block underline" href={info.related}>{info.label} →</a>
    <section className="mt-8"><h2 className="mb-2 font-serif text-2xl">Kinh nghiệm từ MERCI</h2><ul className="list-disc space-y-2 pl-5">{branchGuides.filter(g => g.branch === loc.id).map(g => <li key={g.slug}><a className="underline" href={`/kinh-nghiem/${g.slug}`}>{g.title}</a></li>)}</ul></section>
    <h2 className="mt-10 mb-3 font-serif text-2xl">Bản đồ {loc.streetAddress}</h2>
    <iframe title={`Bản đồ ${loc.fullAddress}`} src={loc.embedUrl} loading="lazy" className="h-80 w-full rounded border-0" referrerPolicy="no-referrer-when-downgrade" />
    <p className="mt-5">Đã ghé {loc.streetAddress}? <a className="underline" href={`https://search.google.com/local/writereview?placeid=${loc.placeId}`}>Chia sẻ trải nghiệm tại cơ sở này trên Google</a>.</p>
  </main>;
}
