import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { ROUTE_SEO, albumSeo, albumTitle, canonicalUrl, metaDescription, pageTitle, routeSeo } from './seo';
import { BLOG_OVERRIDES, BLOG_REDIRECTS, OVERRIDE_DATE, applyBlogSeo } from './blog-seo';
import { redirectFor } from './redirects';
import { createLinker, relatedPosts, serviceLinksFor } from './internal-links';
import { FOOTER_LINKS, PRICE_PAGE, ROUTE_CONTENT, SERVICE_PAGES, findServicePage } from './service-content';
import { branchGuides } from './branch-guides';
import { STUDIO_LOCATIONS } from './locations';

const W = 'https://www.mercistudio.net';

describe('tiêu đề và mô tả', () => {
  const pages = [
    ...Object.entries(ROUTE_SEO).filter(([, s]) => !s.noIndex).map(([slug]) => ({ at: `/${slug}`, title: routeSeo(slug)!.title, description: routeSeo(slug)!.description })),
    ...SERVICE_PAGES.map((p) => ({ at: p.slug, title: p.title, description: p.description })),
    { at: 'bang-gia', title: PRICE_PAGE.title, description: PRICE_PAGE.description }
  ];
  it.each(pages)('$at vừa khung hiển thị của Google', ({ title, description }) => {
    expect(title.length).toBeLessThanOrEqual(65);
    expect(description.length).toBeGreaterThanOrEqual(70);
    expect(description.length).toBeLessThanOrEqual(160);
  });
  it('không trang nào trùng tiêu đề hoặc mô tả', () => {
    expect(new Set(pages.map((p) => p.title)).size).toBe(pages.length);
    expect(new Set(pages.map((p) => p.description)).size).toBe(pages.length);
  });
  it('chỉ thêm tên thương hiệu khi còn chỗ', () => {
    expect(pageTitle('Váy cưới')).toBe('Váy cưới | Merci Studio');
    expect(pageTitle('Album Merci')).toBe('Album Merci');
    expect(pageTitle('x'.repeat(60))).toBe('x'.repeat(60));
  });
  it('mô tả dài được cắt ở ranh giới từ', () => {
    const cut = metaDescription('chụp ảnh cưới '.repeat(30));
    expect(cut.length).toBeLessThanOrEqual(158);
    expect(cut).toMatch(/(chụp|ảnh|cưới)…$/);
  });
  it('canonical luôn là www, /booking trỏ về /dat-lich', () => {
    expect(canonicalUrl('/vay-cuoi/')).toBe(`${W}/vay-cuoi`);
    expect(routeSeo('booking')!.url).toBe(`${W}/dat-lich`);
    expect(routeSeo('khong-co')).toBeNull();
  });
  it('album thiếu dữ liệu vẫn có tiêu đề', () => {
    expect(albumTitle(null)).toBeTypeOf('string');
    expect(albumSeo({ slug: 'vay-lux', title: 'Váy LUX', category: 'Váy cưới' }).title).toContain('Luxury');
  });
});

describe('chuyển hướng 301', () => {
  const go = (u: string, method = 'GET') => redirectFor(method, new URL(u));
  it('gom apex và http về https://www', () => {
    expect(go('https://mercistudio.net/vay-cuoi?utm_source=fb')).toBe(`${W}/vay-cuoi?utm_source=fb`);
    expect(go('http://www.mercistudio.net/')).toBe(`${W}/`);
    expect(go(`${W}/vay-cuoi`)).toBeNull();
  });
  it('không đụng API, đăng nhập, app TV, trang chọn ảnh', () => {
    for (const p of ['/api/blog/publish', '/api/youtube/sync', '/__/auth/handler', '/_next/static/a.js', '/tv-update.json', '/MerciStudioTV.apk', '/sw.js', '/robots.txt', '/chon-anh/abc', '/tool', '/?folder=123', '/admin']) {
      expect(go(`https://mercistudio.net${p}`), p).toBeNull();
    }
    expect(go('https://mercistudio.net/', 'POST')).toBeNull();
  });
  it('bản xem thử (workers.dev, localhost) giữ nguyên host', () => {
    expect(go('http://localhost:8787/')).toBeNull();
    expect(go('http://localhost:8787/booking')).toBe('http://localhost:8787/dat-lich');
  });
  it('bài gộp đi thẳng một bước, không vòng lặp', () => {
    expect(go('https://mercistudio.net/vay-cuoi-hot-douyin-bac-ninh')).toBe(`${W}/vay-cuoi-douyin-la-gi`);
    expect(go(`${W}/vay-cuoi-hot-douyin-bac-ninh/`)).toBe(`${W}/vay-cuoi-douyin-la-gi`);
    expect(go(`${W}/constructor`)).toBeNull();
    for (const target of Object.values(BLOG_REDIRECTS)) expect(BLOG_REDIRECTS[target.slice(1)]).toBeUndefined();
  });
});

describe('bài viết', () => {
  const post = { slug: '', title: 'Cũ', metaDesc: 'cũ', content: 'a\n![x](https://example.com/1.jpg)\n![y](https://img.mercistudio.net/2.webp)', coverUrl: '', updatedAt: 1 };
  it('chỉnh theo từ khoá và bỏ ảnh hỏng, giữ ảnh thật', () => {
    const out = applyBlogSeo({ ...post, slug: 'chon-studio-chup-anh-ca-nhan' });
    expect(out.title).toBe(BLOG_OVERRIDES['chon-studio-chup-anh-ca-nhan'].title);
    expect(out.content).not.toContain('example.com');
    expect(out.content).toContain('2.webp');
  });
  it('admin sửa bài sau này thì giữ bản admin', () => {
    expect(applyBlogSeo({ ...post, slug: 'chon-studio-chup-anh-ca-nhan', updatedAt: OVERRIDE_DATE + 1 }).title).toBe('Cũ');
  });
  it('tiêu đề, mô tả chỉnh sửa vừa khung Google', () => {
    for (const [slug, o] of Object.entries(BLOG_OVERRIDES)) {
      if (o.title) expect(o.title.length, slug).toBeLessThanOrEqual(65);
      if (o.metaDesc) { expect(o.metaDesc.length, slug).toBeLessThanOrEqual(160); expect(o.metaDesc.length, slug).toBeGreaterThan(100); }
    }
  });
  it('link tự động: tối đa 5, không tự trỏ về mình, giữ nguyên chữ', () => {
    const text = 'Thuê váy cưới Hà Nội, chụp ảnh cưới Bắc Ninh, váy cưới Douyin, váy đi bàn, áo dài cưới, makeup cô dâu, bảng giá';
    const parts = createLinker('/vay-cuoi')(text);
    expect(parts.map((p) => p.text).join('')).toBe(text);
    const links = parts.filter((p) => p.href);
    expect(links.length).toBe(5);
    expect(links.some((p) => p.href === '/vay-cuoi')).toBe(false);
  });
  it('bài liên quan không gồm chính nó', () => {
    const all = [{ id: '1', title: 'váy cưới' }, { id: '2', title: 'váy cưới đẹp' }, { id: '3', title: 'makeup' }];
    expect(relatedPosts(all[0], all).map((b) => b.id)).toEqual(['2', '3']);
  });
});

describe('link nội bộ', () => {
  it('mọi link viết tay đều trỏ tới trang có thật', () => {
    const known = new Set<string>([
      '/', '/bang-gia', '/kinh-nghiem',
      ...Object.keys(ROUTE_SEO).map((s) => `/${s}`),
      ...SERVICE_PAGES.map((p) => `/dich-vu/${p.slug}`),
      ...STUDIO_LOCATIONS.map((l) => `/co-so/${l.slug}`),
      ...branchGuides.map((g) => `/kinh-nghiem/${g.slug}`)
    ]);
    const hrefs = [
      ...FOOTER_LINKS.flatMap((c) => c.links), ...SERVICE_PAGES.flatMap((p) => p.links),
      ...Object.values(ROUTE_CONTENT).flatMap((c) => c.links || []), ...PRICE_PAGE.tables, ...serviceLinksFor('váy makeup vest')
    ].map((l) => l.href);
    // Link một tầng còn lại là slug bài viết/album: không được là bài đã gộp.
    const loose = hrefs.filter((h) => h.startsWith('/') && !known.has(h));
    expect(loose.filter((h) => h.split('/').length > 2 || BLOG_REDIRECTS[h.slice(1)])).toEqual([]);
    for (const target of Object.values(BLOG_REDIRECTS)) if (target.split('/').length > 2) expect(known.has(target), target).toBe(true);
  });
  it('trang dịch vụ lạ trả về không có', () => expect(findServicePage('khong-co')).toBeFalsy());
  it('bảng giá không còn chữ lỗi mã hoá', () => {
    const file = 'lib/pricing-2026.json';
    expect(existsSync(file)).toBe(true);
    expect(readFileSync(file, 'utf8')).not.toMatch(/[├┤╗╣║╝]|ß[╗║]/);
  });
});
