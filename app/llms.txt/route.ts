// llms.txt: ban tom tat cho cong cu AI (ChatGPT, Perplexity, Gemini...) doc nhanh
// site la gi, o dau, trang nao quan trong. Danh sach bai lay tu cache blog.
import { publicBlogs } from '@/lib/server/blogs';
import { STUDIO_LOCATIONS } from '@/lib/locations';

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
    '## Dịch vụ',
    `- [Váy cưới](${SITE}/vay-cuoi): mẫu váy cưới Douyin, váy Luxury, váy đi bàn cho thuê`,
    `- [Bộ sưu tập ảnh cưới](${SITE}/bo-su-tap): album chụp ảnh cưới studio, ngoại cảnh, prewedding thực tế`,
    `- [Vest cưới](${SITE}/vest): vest chú rể cho thuê, size S–XXXL`,
    `- [Phim phóng sự cưới](${SITE}/video): quay phim, chụp phóng sự ngày cưới`,
    `- [Feedback khách hàng](${SITE}/feedback)`,
    `- [Đặt lịch tư vấn](${SITE}/dat-lich)`,
    '',
    '## Kinh nghiệm cưới',
    ...blogs.slice(0, 120).map((b) => `- [${b.title}](${SITE}/${b.slug})${b.metaDesc ? ': ' + b.metaDesc : ''}`),
    '',
  ];
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600, s-maxage=3600' },
  });
}
