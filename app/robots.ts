import { MetadataRoute } from 'next';
import { SITE_URL as siteUrl } from '@/lib/seo';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      // Trình duyệt của Google cần mấy API công khai này để dựng đúng trang.
      allow: ['/', '/api/public-'],
      disallow: '/api/',
    },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
