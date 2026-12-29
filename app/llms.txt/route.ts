// llms.txt: ban tom tat cho cong cu AI (ChatGPT, Perplexity, Gemini...) doc nhanh
// site la gi, o dau, trang nao quan trong. Danh sach bai lay tu cache blog.
import { publicBlogs } from '@/lib/server/blogs';
import { STUDIO_LOCATIONS } from '@/lib/locations';
import { PRICE_PAGE, SERVICE_PAGES } from '@/lib/service-content';
import { branchGuides } from '@/lib/branch-guides';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const SITE = 'https://www.mercistudio.net';

export async function GET() {
  const { blogs } = await publicBlogs().catch(() => ({ blogs: [] as { slug: string; title: string; metaDesc: string }[] }));
  const lines = [
    '# Merci Studio (Merci Bridal)',
    '',
    '> Cho thuê váy cưới Douyin nhập khẩu, chụp ảnh cưới, prewedding, phóng sự cưới, makeup cô dâu và vest chú rể tại Hà Nội và Bắc Ninh.',
    '',
    ...STUDIO_LOCATIONS.map((l) => `- ${l.name}: ${l.fullAddress}`),
    '- Hotline: 0888.999.545 · 0877.999.545 — mở cửa 08:30–21:30 hằng ngày',
    '',
    '## Giá 2026',
    `- [Bảng giá đầy đủ](${SITE}/bang-gia)`,
    ...PRICE_PAGE.faqs.map((f) => `- ${f.q} ${f.a}`),
    `- Thuê váy cưới: ${PRICE_PAGE.dress.p[0]}`,
    '',
    '## Dịch vụ',
    ...SERVICE_PAGES.map((p) => `- [${p.name}](${SITE}/dich-vu/${p.slug}): ${p.description}`),
    ...STUDIO_LOCATIONS.map((l) => `- [${l.shortLabel}](${SITE}/co-so/${l.slug}): ${l.fullAddress}`),
    `- [Váy cưới](${SITE}/vay-cuoi): mẫu váy cưới Douyin, váy Luxury, váy đi bàn cho thuê`,
    `- [Bộ sưu tập ảnh cưới](${SITE}/bo-su-tap): album chụp ảnh cưới studio, ngoại cảnh, prewedding thực tế`,
    `- [Vest cưới](${SITE}/vest): vest chú rể cho thuê, size S–XXL`,
    `- [Phim phóng sự cưới](${SITE}/video): quay phim, chụp phóng sự ngày cưới`,
    `- [Feedback khách hàng](${SITE}/feedback)`,
    `- [Đặt lịch tư vấn](${SITE}/dat-lich)`,
    '',
    '## Kinh nghiệm cưới',
    ...branchGuides.map((g) => `- [${g.title}](${SITE}/kinh-nghiem/${g.slug}): ${g.description}`),
    ...blogs.slice(0, 120).map((b) => `- [${b.title}](${SITE}/${b.slug})${b.metaDesc ? ': ' + b.metaDesc : ''}`),
    '',
  ];
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600, s-maxage=3600' },
  });
}
