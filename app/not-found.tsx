import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import { LinkList } from '@/components/SeoContent';

export const metadata: Metadata = { title: { absolute: 'Không tìm thấy trang | Merci Studio' }, robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <SiteShell>
      <div className="max-w-3xl">
        <h1 className="font-serif text-4xl font-semibold md:text-5xl">Trang này không còn nữa</h1>
        <p className="mb-10 mt-4 text-lg leading-8 text-[#463a2f]">Đường dẫn có thể đã đổi hoặc gõ thiếu. Bạn xem các mục dưới đây, hoặc gọi 0888.999.545 để Merci gửi đúng album bạn cần.</p>
        <LinkList title="Đi tới" links={[
          { href: '/vay-cuoi', label: 'Váy cưới cho thuê' },
          { href: '/bo-su-tap', label: 'Album ảnh cưới' },
          { href: '/bang-gia', label: 'Bảng giá 2026' },
          { href: '/blog', label: 'Kinh nghiệm cưới' }
        ]} />
      </div>
    </SiteShell>
  );
}
