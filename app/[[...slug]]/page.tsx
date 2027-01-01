import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { headers } from 'next/headers';
import { getDriveFolderOg } from '@/lib/server/drive-og';
import { findPublicContent, listPublicContent, publicContentLoaded, type PublicContentMetadata } from '@/lib/server/firestore-metadata';
import { blogsIncluding, findPublicBlogBySlug, publicBlogs } from '@/lib/server/blogs';
import { publicVideos } from '@/lib/server/videos';
import { faqs } from '@/lib/faq';
import { ROUTE_ALIAS, ROUTE_SEO } from '@/lib/seo';
import { relatedPosts, serviceLinksFor } from '@/lib/internal-links';
import { ROUTE_CONTENT } from '@/lib/service-content';
import { STUDIO_LOCATIONS } from '@/lib/locations';
import BlogBody from '@/components/BlogBody';
import SeoContent, { LinkList } from '@/components/SeoContent';
import SiteShell, { Breadcrumb } from '@/components/SiteShell';
import ClientOnlyHome from './ClientOnlyHome';

type PageProps = {
  params: Promise<{ slug?: string[] }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

// Link gửi khách có dạng /?folder=<id> hoặc /?folders=<id1>,<id2> — thumbnail
// phải là ảnh thật trong folder Drive đó thay vì ảnh OG chung của studio.
export async function generateMetadata({ params, searchParams }: PageProps): Promise<Metadata> {
  const [{ slug }, search] = await Promise.all([params, searchParams]);
  if (slug?.length) return {};

  const single = typeof search.folder === 'string' ? search.folder : '';
  const multi = typeof search.folders === 'string' ? search.folders.split(',')[0] : '';
  const folderId = (single || multi).trim();
  if (!folderId) return {};

  const hdrs = await headers();
  const ip = hdrs.get('cf-connecting-ip') || hdrs.get('x-real-ip') || 'unknown';
  const og = await getDriveFolderOg(folderId, ip).catch(() => null);
  if (!og) return {};

  const title = og.name ? `Album ${og.name}` : 'Album ảnh của bạn';
  const description = 'Mời bạn xem và chọn ảnh trong album của mình tại Merci Studio.';
  return {
    title,
    description,
    robots: { index: false, follow: false },
    openGraph: {
      title: `${title} | Merci Studio`,
      description,
      images: [{ url: og.imageUrl, width: 1200, height: 800, alt: title }]
    },
    twitter: { card: 'summary_large_image', title: `${title} | Merci Studio`, description, images: [og.imageUrl] }
  };
}

function stripToParagraphs(raw: string): string[] {
  if (!raw) return [];
  const text = raw
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<\/(p|div|h[1-6]|li|br|blockquote|section|article)>/gi, '\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1');

  return text
    .split(/\n+/)
    .map((line) => line.replace(/\s+/g, ' ').trim())
    .filter((line) => line.length > 0)
    .slice(0, 60);
}

const H1 = 'font-serif text-4xl font-semibold leading-tight md:text-5xl';
const plainText = (v: string) => v.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd').toLowerCase();

// Danh muc album hien o tung trang (trang khac khong co album).
const ALBUM_FILTER: Record<string, (category: string) => boolean> = {
  'bo-su-tap': () => true,
  'vay-cuoi': (c) => plainText(c).includes('vay'),
  'vest': (c) => plainText(c).includes('vest')
};

function AlbumGrid({ albums, images = 12 }: { albums: PublicContentMetadata[]; images?: number }) {
  return (
    <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-3">
      {albums.map((a, i) => (
        <li key={a.slug}>
          <a href={`/${a.slug}`} className="block text-lg font-semibold leading-snug underline-offset-4 hover:underline">
            {i < images && a.thumbUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={a.thumbUrl} alt={a.title} loading={i < 3 ? 'eager' : 'lazy'} decoding="async" className="mb-2 w-full" />
            )}
            {a.title}
          </a>
        </li>
      ))}
    </ul>
  );
}

function BlogLinks({ blogs, withDesc = false }: { blogs: { id: string; slug: string; title: string; metaDesc: string }[]; withDesc?: boolean }) {
  return (
    <ul className="mt-6 divide-y divide-[#d9d0c3]">
      {blogs.map((b) => (
        <li key={b.id} className="py-4">
          <a href={`/${b.slug || b.id}`} className="font-serif text-xl font-semibold underline-offset-4 hover:underline md:text-2xl">{b.title}</a>
          {withDesc && b.metaDesc && <p className="mt-1.5 text-base leading-7 text-[#5c5044]">{b.metaDesc}</p>}
        </li>
      ))}
    </ul>
  );
}

async function buildSsrContent(slugParts?: string[]) {
  const slug = slugParts?.join('/') || '';

  // 1. Cac muc co san: /vay-cuoi, /vest, /bo-su-tap, /video, /blog, /feedback, /dat-lich
  const content = ROUTE_CONTENT[slug];
  if (content) {
    const filter = ALBUM_FILTER[slug];
    const albums = filter
      ? (await listPublicContent().catch(() => [])).filter((c) => c.type === 'album' && filter(c.category || ''))
      : [];
    const videos = slug === 'video' ? await publicVideos().catch(() => []) : [];
    const blogs = slug === 'blog' ? (await publicBlogs().catch(() => ({ blogs: [] }))).blogs : [];
    return (
      <SiteShell>
        <h1 className={H1}>{content.h1}</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-[#463a2f]">{content.intro}</p>
        {videos.length > 0 && (
          <ul className="mt-8 grid gap-6 sm:grid-cols-2">
            {videos.map((v) => (
              <li key={v.youtubeId}>
                <a href={`https://www.youtube.com/watch?v=${v.youtubeId}`} target="_blank" rel="noopener noreferrer" className="block text-lg font-semibold">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`} alt={v.title} loading="lazy" className="mb-2 w-full" />
                  {v.title}
                </a>
              </li>
            ))}
          </ul>
        )}
        {albums.length > 0 && <AlbumGrid albums={albums} />}
        {blogs.length > 0 && <BlogLinks blogs={blogs} withDesc />}
        <SeoContent content={content} />
      </SiteShell>
    );
  }

  // 2. Bai viet hoac album: /<slug>
  if (slugParts?.length === 1 && !ROUTE_SEO[slug] && !(slug in ROUTE_ALIAS)) {
    const blog = await findPublicBlogBySlug(slug).catch(() => null);
    if (blog) {
      const related = relatedPosts(blog, await blogsIncluding(null).catch(() => []));
      const isHtml = /<\/?(p|div|h[1-6])\b/i.test(blog.content);
      const published = blog.createdAt ? new Date(blog.createdAt) : null;
      return (
        <SiteShell>
          <article className="mx-auto max-w-3xl">
            <Breadcrumb items={[{ href: '/', label: 'Trang chủ' }, { href: '/blog', label: 'Kinh nghiệm cưới' }, { label: blog.title }]} />
            <h1 className={H1}>{blog.title}</h1>
            <p className="mt-3 text-base text-[#7d6a52]">
              Merci Studio
              {published && <> · <time dateTime={published.toISOString()}>{published.toLocaleDateString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' })}</time></>}
            </p>
            {blog.coverUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={blog.coverUrl} alt={blog.title} className="mt-6 max-h-96 w-full rounded-xl object-cover" />
            )}
            <div className="mt-6 space-y-5 text-lg leading-8">
              {isHtml
                ? stripToParagraphs(blog.content).map((p, i) => <p key={i}>{p}</p>)
                : <BlogBody content={blog.content} path={`/${blog.slug}`} />}
            </div>
            <div className="mt-12 space-y-12 border-t border-[#d9d0c3] pt-10">
              <LinkList title="Dịch vụ liên quan" links={serviceLinksFor(blog.title, blog.content)} />
              <LinkList title="Bài viết liên quan" links={related.map((b) => ({ href: `/${b.slug || b.id}`, label: b.title }))} />
            </div>
          </article>
        </SiteShell>
      );
    }

    const album = await findPublicContent(slug).catch(() => null);
    if (album?.type === 'album') {
      const similar = (await listPublicContent().catch(() => []))
        .filter((c) => c.type === 'album' && c.slug !== album.slug && c.category === album.category)
        .slice(0, 9);
      return (
        <SiteShell>
          <article>
            <Breadcrumb items={[{ href: '/', label: 'Trang chủ' }, { href: '/bo-su-tap', label: 'Bộ sưu tập' }, { label: album.title }]} />
            <h1 className={H1}>{album.title}</h1>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-[#463a2f]">{album.description}</p>
            {album.coverUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={album.coverUrl} alt={album.title} className="mt-6 w-full" />
            )}
          </article>
          {similar.length > 0 && (
            <section className="mt-12">
              <h2 className="font-serif text-2xl font-semibold md:text-3xl">Album tương tự</h2>
              <AlbumGrid albums={similar} images={3} />
            </section>
          )}
          <div className="mt-12"><LinkList title="Dịch vụ liên quan" links={serviceLinksFor(`${album.category || ''} ${album.title}`)} /></div>
        </SiteShell>
      );
    }
    // Khong khop bai viet hay album nao. Chi tra 404 khi ca hai danh sach deu da tai
    // duoc; dang loi mang thi de trinh duyet tu tai lai (layout.tsx gan noindex).
    if (await publicContentLoaded().catch(() => false)) notFound();
  }
  if (slugParts && slugParts.length > 1) notFound();

  // 3. Trang chu (va cac trang cong cu: noi dung that do trinh duyet dung)
  const [allContent, { blogs }] = await Promise.all([
    listPublicContent().catch(() => []),
    publicBlogs().catch(() => ({ blogs: [] })),
  ]);
  const wedding = allContent.filter((c) => c.type === 'album' && /wedding|vay/.test(plainText(c.category || ''))).slice(0, 12);

  return (
    <SiteShell>
      <h1 className={H1}>Thuê váy cưới, chụp ảnh cưới tại Hà Nội và Bắc Ninh</h1>
      {/* Mỗi ý một dòng ngắn: đoạn văn dài bị ngắt dòng lại khi font tải xong, làm cả trang nhảy (CLS). */}
      <ul className="mt-5 space-y-1 text-lg leading-8 text-[#463a2f]">
        <li><a href="/vay-cuoi" className="underline underline-offset-4">Thuê váy cưới Douyin, Luxury</a></li>
        <li><a href="/dich-vu/chup-anh-cuoi-ha-noi" className="underline underline-offset-4">Chụp ảnh cưới Hà Nội</a></li>
        <li><a href="/dich-vu/chup-phong-su-cuoi" className="underline underline-offset-4">Chụp phóng sự cưới</a></li>
        <li><a href="/dich-vu/makeup-co-dau" className="underline underline-offset-4">Makeup cô dâu</a></li>
        <li><a href="/bang-gia" className="underline underline-offset-4">Bảng giá 2026</a></li>
        {STUDIO_LOCATIONS.map((l) => <li key={l.id}><a href={`/co-so/${l.slug}`} className="underline underline-offset-4">{l.fullAddress}</a></li>)}
      </ul>
      {wedding.length > 0 && (
        <section className="mt-12">
          <h2 className="font-serif text-2xl font-semibold md:text-3xl">Album ảnh cưới, váy cưới</h2>
          <AlbumGrid albums={wedding} images={6} />
        </section>
      )}
      {blogs.length > 0 && (
        <section className="mt-12">
          <h2 className="font-serif text-2xl font-semibold md:text-3xl">Kinh nghiệm cưới mới nhất</h2>
          <BlogLinks blogs={blogs.slice(0, 8)} />
        </section>
      )}
      <section className="mt-12">
        <h2 className="font-serif text-2xl font-semibold md:text-3xl">Câu hỏi thường gặp</h2>
        <dl className="mt-4 space-y-5 text-lg leading-8">
          {faqs.map((f) => (
            <div key={f.q}>
              <dt className="font-semibold">{f.q}</dt>
              <dd className="mt-1 text-[#463a2f]">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>
    </SiteShell>
  );
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const ssrContent = await buildSsrContent(slug);
  return <ClientOnlyHome ssrContent={ssrContent} />;
}
