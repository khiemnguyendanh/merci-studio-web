// Link nội bộ cho bài viết: gắn vào đúng cụm từ trong câu, và gợi ý trang dịch vụ.
// Dùng chung server + trình duyệt nên không import gì phía server.

type Rule = { re: RegExp; href: string };

// Cụm dài/cụ thể đứng trước. Mỗi đích chỉ gắn 1 lần, tối đa MAX_LINKS link/bài.
const RULES: Rule[] = [
  { re: /thuê váy cưới (?:tại |ở )?Hà Nội/i, href: '/co-so/thue-vay-cuoi-ba-dinh' },
  { re: /thuê váy cưới (?:tại |ở )?(?:Bắc Ninh|Bắc Giang|Việt Yên)/i, href: '/thue-vay-cuoi-bac-ninh' },
  { re: /chụp ảnh cưới (?:tại |ở )?(?:Bắc Ninh|Bắc Giang|Việt Yên)/i, href: '/co-so/chup-anh-cuoi-viet-yen' },
  { re: /chụp ảnh cưới (?:tại |ở )?Hà Nội/i, href: '/dich-vu/chup-anh-cuoi-ha-noi' },
  { re: /váy cưới Douyin|váy cưới Luxury/i, href: '/vay-cuoi' },
  { re: /váy đi bàn/i, href: '/vay-di-ban-co-dau-gon-nhe-dap-anh' },
  { re: /áo dài (?:ăn hỏi|cưới|cô dâu|bê tráp)/i, href: '/dich-vu/thue-ao-dai-cuoi' },
  { re: /(?:chụp )?phóng sự cưới/i, href: '/dich-vu/chup-phong-su-cuoi' },
  { re: /(?:thử )?makeup cô dâu|trang điểm cô dâu/i, href: '/dich-vu/makeup-co-dau' },
  { re: /vest chú rể|vest cưới/i, href: '/vest' },
  { re: /chụp ảnh cá nhân|chụp (?:ảnh )?concept/i, href: '/dich-vu/chup-anh-concept' },
  { re: /bảng giá|báo giá/i, href: '/bang-gia' }
];
const MAX_LINKS = 5;

export type TextPart = { text: string; href?: string; bold?: boolean };

export function createLinker(selfPath = '') {
  const used = new Set<string>([selfPath]);
  let count = 0;
  return (text: string): TextPart[] => {
    let parts: TextPart[] = [{ text }];
    for (const rule of RULES) {
      if (count >= MAX_LINKS) break;
      if (used.has(rule.href)) continue;
      const index = parts.findIndex((p) => !p.href && rule.re.test(p.text));
      if (index < 0) continue;
      const source = parts[index].text;
      const match = rule.re.exec(source)!;
      parts = [
        ...parts.slice(0, index),
        { text: source.slice(0, match.index) },
        { text: match[0], href: rule.href },
        { text: source.slice(match.index + match[0].length) },
        ...parts.slice(index + 1)
      ].filter((p) => p.text);
      used.add(rule.href);
      count += 1;
    }
    return parts;
  };
}

const SERVICE_LINKS: { re: RegExp; href: string; label: string }[] = [
  { re: /áo dài|bê tráp|ăn hỏi/i, href: '/dich-vu/thue-ao-dai-cuoi', label: 'Thuê áo dài cưới, áo dài bê tráp' },
  { re: /váy|đầm|douyin/i, href: '/vay-cuoi', label: 'Xem mẫu váy cưới Douyin, Luxury cho thuê' },
  { re: /vest|chú rể/i, href: '/vest', label: 'Thuê vest cưới chú rể theo size' },
  { re: /makeup|trang điểm|lớp nền/i, href: '/dich-vu/makeup-co-dau', label: 'Makeup cô dâu: bảng giá và lịch thử' },
  { re: /phóng sự|quay phim|phim cưới/i, href: '/dich-vu/chup-phong-su-cuoi', label: 'Chụp phóng sự cưới từ 2.900.000đ' },
  { re: /ảnh cá nhân|học đường|học sinh/i, href: '/dich-vu/chup-anh-concept', label: 'Chụp ảnh beauty, concept từ 1.500.000đ' },
  { re: /chụp|concept|prewedding|ảnh cưới|album/i, href: '/dich-vu/chup-anh-cuoi-ha-noi', label: 'Chụp ảnh cưới Hà Nội: các gói và giá' }
];
// Bài có địa danh trong tiêu đề thì dẫn về đúng cơ sở ở đó.
const BRANCH_LINKS = [
  { re: /Bắc Ninh|Bắc Giang|Việt Yên/i, href: '/co-so/chup-anh-cuoi-viet-yen', label: 'Chụp ảnh cưới Bắc Ninh, Bắc Giang tại Merci Việt Yên' },
  { re: /Hà Nội|Ba Đình|Đội Cấn/i, href: '/co-so/thue-vay-cuoi-ba-dinh', label: 'Thuê váy cưới Hà Nội tại 244 Đội Cấn' }
];

// Xét tiêu đề trước (chủ đề chính của bài), thiếu mới xét nội dung.
export function serviceLinksFor(title: string, content = '') {
  const branch = BRANCH_LINKS.filter((l) => l.re.test(title));
  // Bài Bắc Ninh, Bắc Giang: không kéo người đọc sang trang chụp ảnh Hà Nội.
  const northOnly = branch.length === 1 && branch[0] === BRANCH_LINKS[0];
  const services = northOnly ? SERVICE_LINKS.filter((l) => l.href !== '/dich-vu/chup-anh-cuoi-ha-noi') : SERVICE_LINKS;
  const picked = services.filter((l) => l.re.test(title));
  for (const l of services) if (picked.length < 2 && !picked.includes(l) && l.re.test(content.slice(0, 3000))) picked.push(l);
  return [
    ...[...branch, ...picked.slice(0, 2)].map(({ href, label }) => ({ href, label })),
    { href: '/bang-gia', label: 'Bảng giá Merci 2026' },
    { href: '/dat-lich', label: 'Đặt lịch thử váy và tư vấn' }
  ];
}

export function relatedPosts<T extends { id: string; title: string; hashtags?: string[] }>(post: T, all: T[], limit = 6): T[] {
  const words = (s: string) => new Set(s.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((w) => w.length > 2));
  const mine = words(`${post.title} ${(post.hashtags || []).join(' ')}`);
  return all
    .filter((b) => b.id !== post.id)
    .map((b) => ({ b, score: [...words(`${b.title} ${(b.hashtags || []).join(' ')}`)].filter((w) => mine.has(w)).length }))
    .sort((x, y) => y.score - x.score)
    .slice(0, limit)
    .map((x) => x.b);
}
