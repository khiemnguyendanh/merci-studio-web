import type { MetadataRoute } from 'next';
import { STUDIO_LOCATIONS } from '@/lib/locations';
import { branchGuides } from '@/lib/branch-guides';
import { SERVICE_PAGES } from '@/lib/service-content';
import { SITE_URL as siteUrl, albumInSitemap } from '@/lib/seo';
import { listPublicContent } from '@/lib/server/firestore-metadata';

const xmlSafe = (url: string) => url.replace(/&(?!amp;|lt;|gt;|quot;|apos;)/g, '&amp;').replace(/</g, '%3C').replace(/>/g, '%3E').replace(/"/g, '%22');

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/bang-gia`, changeFrequency: 'monthly', priority: 0.9 },
    ...SERVICE_PAGES.map((p) => ({ url: `${siteUrl}/dich-vu/${p.slug}`, priority: 0.9 })),
    { url: `${siteUrl}/kinh-nghiem`, changeFrequency: 'weekly', priority: 0.8 },
    ...branchGuides.map(g => ({ url: `${siteUrl}/kinh-nghiem/${g.slug}`, lastModified: g.date, priority: 0.7 })),
    ...STUDIO_LOCATIONS.map(loc => ({ url: `${siteUrl}/co-so/${loc.slug}`, priority: 0.9 })),
    { url: siteUrl, changeFrequency: 'weekly', priority: 1, images: [`${siteUrl}/og-merci-studio-v2.png`] },
    { url: `${siteUrl}/bo-su-tap`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${siteUrl}/vay-cuoi`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${siteUrl}/vest`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/video`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/blog`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${siteUrl}/feedback`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/dat-lich`, changeFrequency: 'monthly', priority: 0.8 }
  ];

  try {
    const content = await listPublicContent();
    const taken = new Set(staticRoutes.map((r) => r.url));
    const dynamicRoutes: MetadataRoute.Sitemap = content.filter((item) => (item.type === 'blog' || albumInSitemap(item.category)) && !taken.has(`${siteUrl}/${item.slug}`)).map((item) => {
      const ts = item.updatedAt || item.publishedAt;
      return {
        url: `${siteUrl}/${item.slug}`,
        lastModified: ts && ts > 0 ? new Date(ts) : undefined,
        changeFrequency: item.type === 'blog' ? 'monthly' : 'weekly',
        priority: item.type === 'blog' ? 0.7 : 0.8,
        // Next.js ghi URL anh nguyen van vao XML: '&' tran (link Drive "?id=..&sz=..")
        // lam Google bao loi phan tich cu phap ca sitemap.
        images: item.coverUrl ? [xmlSafe(item.coverUrl)] : undefined
      };
    });
    return [...staticRoutes, ...dynamicRoutes];
  } catch {
    return staticRoutes;
  }
}
