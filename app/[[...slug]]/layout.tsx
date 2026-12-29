import type { Metadata } from 'next';
import { findPublicContent, publicContentLoaded, type PublicContentMetadata } from '@/lib/server/firestore-metadata';
import { faqs } from '@/lib/faq';
import { ROUTE_CONTENT } from '@/lib/service-content';
import { BRAND, SITE_URL, canonicalUrl, metaDescription, pageTitle, routeSeo } from '@/lib/seo';
import { BUSINESS_ID, breadcrumbSchema, faqSchema, jsonLd } from '@/lib/schema';
import { findPublicBlogBySlug, type PublicBlog } from '@/lib/server/blogs';
import { publicVideos } from '@/lib/server/videos';

const defaultImage = `${SITE_URL}/og-merci-studio-v2.png`;

type Props = { params: Promise<{ slug?: string[] }> };

const slugOf = (parts?: string[]) => parts?.join('/') || '';
const NOINDEX: Metadata = { robots: { index: false, follow: false } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug: parts } = await params;
  const slug = slugOf(parts);
  const route = routeSeo(slug);
  if (route) {
    return {
      title: { absolute: route.title },
      description: route.description,
      alternates: { canonical: route.url },
      robots: route.noIndex ? { index: false, follow: false } : undefined,
      // Mỗi trang con phải tự khai báo OG, nếu không Facebook hiện tiêu đề trang chủ.
      openGraph: { title: route.title, description: route.description, url: route.url, siteName: BRAND, locale: 'vi_VN', type: 'website', images: [defaultImage] },
      twitter: { card: 'summary_large_image', title: route.title, description: route.description, images: [defaultImage] }
    };
  }
  if (parts?.length !== 1) return NOINDEX;

  try {
    const content = await findPublicContent(slug);
    // Chỉ gắn noindex khi chắc chắn slug không tồn tại. Kho ảnh/Firestore lỗi tạm thời
    // thì để trống, kẻo Google gỡ nhầm album và bài viết có thật.
    if (!content) return await publicContentLoaded() ? NOINDEX : { alternates: { canonical: canonicalUrl(slug) } };
    const url = canonicalUrl(content.slug);
    const image = /^https?:\/\//.test(content.coverUrl) ? content.coverUrl : `/api/og?title=${encodeURIComponent(content.title)}`;
    const title = content.seoTitle || pageTitle(content.title);
    const description = metaDescription(content.description);
    const isBlog = content.type === 'blog';
    return {
      title: { absolute: title },
      description,
      alternates: { canonical: url },
      openGraph: {
        title, description, url, siteName: BRAND, locale: 'vi_VN', images: [{ url: image, alt: content.title }],
        ...(isBlog ? {
          type: 'article' as const,
          publishedTime: content.publishedAt ? new Date(content.publishedAt).toISOString() : undefined,
          modifiedTime: content.updatedAt ? new Date(content.updatedAt).toISOString() : undefined
        } : { type: 'website' as const })
      },
      twitter: { card: 'summary_large_image', title, description, images: [image] }
    };
  } catch {
    return { alternates: { canonical: canonicalUrl(slug) } };
  }
}

// JSON-LD theo trang: FAQ ở trang chủ, BlogPosting ở bài viết, ImageGallery ở album, BreadcrumbList ở trang con.
// Rut cap hoi-dap tu muc "## Câu hỏi thường gặp" (dang "### <hoi>" + doan tra loi).
function blogFaq(markdown: string) {
  const lines = markdown.replace(/\r/g, '').split('\n').map((l) => l.trim());
  const start = lines.findIndex((l) => /^##\s.*(câu hỏi thường gặp|hỏi đáp|giải đáp|faq)/i.test(l));
  if (start < 0) return [];
  const out: { q: string; a: string }[] = [];
  for (let i = start + 1; i < lines.length && !/^##\s/.test(lines[i]); i += 1) {
    if (/^###\s/.test(lines[i])) out.push({ q: lines[i].replace(/^###\s+/, ''), a: '' });
    else if (out.length && lines[i] && !/^!\[/.test(lines[i])) out[out.length - 1].a += (out[out.length - 1].a ? ' ' : '') + lines[i].replace(/^[-*]\s+/, '');
  }
  return out.filter((x) => x.q && x.a).slice(0, 8);
}

function structuredDataFor(slug: string, content: PublicContentMetadata | null, blog: PublicBlog | null = null): unknown[] {
  if (slug === '') return [faqSchema(faqs)];
  const route = routeSeo(slug);
  if (route) {
    if (route.noIndex) return [];
    const faq = ROUTE_CONTENT[slug]?.faqs || [];
    return [breadcrumbSchema([{ name: route.name, path: route.slug }]), ...(faq.length ? [faqSchema(faq)] : [])];
  }
  if (!content) return [];
  const url = canonicalUrl(content.slug);
  if (content.type === 'blog') {
    const iso = (t?: number) => (t ? new Date(t).toISOString() : undefined);
    const faq = blog ? blogFaq(blog.content) : [];
    const words = blog ? blog.content.replace(/!\[[^\]]*\]\([^)]*\)/g, '').split(/\s+/).filter(Boolean).length : undefined;
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: content.title,
        description: content.description,
        url,
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        image: content.coverUrl || defaultImage,
        inLanguage: 'vi-VN',
        datePublished: iso(content.publishedAt),
        dateModified: iso(content.updatedAt || content.publishedAt),
        wordCount: words,
        keywords: blog?.hashtags?.length ? blog.hashtags.join(', ') : undefined,
        author: { '@type': 'Organization', name: BRAND, url: SITE_URL, '@id': BUSINESS_ID },
        publisher: { '@id': BUSINESS_ID }
      },
      ...(faq.length >= 2 ? [faqSchema(faq)] : []),
      breadcrumbSchema([{ name: 'Kinh nghiệm cưới', path: 'blog' }, { name: content.title, path: content.slug }])
    ];
  }
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'ImageGallery',
      name: content.title,
      description: content.description,
      url,
      image: content.coverUrl || undefined,
      genre: content.category || undefined,
      author: { '@id': BUSINESS_ID }
    },
    breadcrumbSchema([{ name: 'Bộ sưu tập', path: 'bo-su-tap' }, { name: content.title, path: content.slug }])
  ];
}

export default async function CatchAllLayout({ children, params }: { children: React.ReactNode } & Props) {
  const { slug: parts } = await params;
  const slug = slugOf(parts);
  let content: PublicContentMetadata | null = null;
  let blog: PublicBlog | null = null;
  if (parts?.length === 1 && !routeSeo(slug)) {
    content = await findPublicContent(slug).catch(() => null);
    if (content?.type === 'blog') blog = await findPublicBlogBySlug(slug).catch(() => null);
  }
  const data = structuredDataFor(slug, content, blog);
  if (slug === 'video') {
    // Danh sach phim cho Google (tab Video) va AI: ItemList cac VideoObject.
    // Google bat buoc uploadDate la ngay that: phim khong co ngay dang thi bo qua, khong tu dat.
    const videos = (await publicVideos().catch(() => [])).filter((v) => v.order > 1e12).slice(0, 50);
    if (videos.length) data.push({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Phim phóng sự cưới Merci Studio',
      itemListElement: videos.map((v, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'VideoObject',
          name: v.title,
          description: `${v.title} - phim do ekip Merci Studio quay dựng.`,
          thumbnailUrl: `https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`,
          uploadDate: new Date(v.order).toISOString(),
          embedUrl: `https://www.youtube.com/embed/${v.youtubeId}`,
          contentUrl: `https://www.youtube.com/watch?v=${v.youtubeId}`,
          publisher: { '@id': BUSINESS_ID }
        }
      }))
    });
  }
  return (
    <>
      {data.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(data) }}
        />
      )}
      {children}
    </>
  );
}
