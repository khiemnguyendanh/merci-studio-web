import type { Metadata, Viewport } from 'next';
import { Be_Vietnam_Pro, Cormorant_Garamond } from 'next/font/google';
import AnalyticsConsent from '@/components/AnalyticsConsent';
import PwaRegister from '@/components/PwaRegister';
import { ROUTE_SEO, SITE_URL } from '@/lib/seo';
import { jsonLd, siteSchema } from '@/lib/schema';
import './globals.css';

const sansFont = Be_Vietnam_Pro({
  variable: '--font-be-vietnam-pro',
  subsets: ['latin', 'vietnamese'],
  weight: ['300', '400', '500', '600'],
  display: 'swap'
});

const serifFont = Cormorant_Garamond({
  variable: '--font-cormorant-garamond',
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  display: 'swap'
});

// Viewport kiểu app: tràn vùng tai thỏ, màu thanh trạng thái đồng bộ nền kem.
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#faf7f1'
};

const home = ROUTE_SEO[''];
const image = { url: '/og-merci-studio-v2.png', width: 1200, height: 630, alt: 'Merci Studio: thuê váy cưới, chụp ảnh cưới Hà Nội, Bắc Ninh' };

// Mặc định chung. Từng trang tự khai title/description/canonical (xem lib/seo.ts);
// KHÔNG đặt canonical ở đây để trang quên khai không bị trỏ nhầm về trang chủ.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: home.title, template: '%s | Merci Studio' },
  description: home.description,
  applicationName: 'Merci Studio',
  appleWebApp: { capable: true, statusBarStyle: 'default', title: 'Merci Studio' },
  formatDetection: { telephone: true },
  robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  openGraph: { title: home.title, description: home.description, siteName: 'Merci Studio', images: [image], locale: 'vi_VN', type: 'website' },
  twitter: { card: 'summary_large_image', title: home.title, description: home.description, images: [image.url] }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" className={`${sansFont.variable} ${serifFont.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(siteSchema(home.description)) }} />
        <AnalyticsConsent gtmId={process.env.NEXT_PUBLIC_GTM_ID} gaId={process.env.NEXT_PUBLIC_GA_ID} />
        {children}
        <PwaRegister />
      </body>
    </html>
  );
}
