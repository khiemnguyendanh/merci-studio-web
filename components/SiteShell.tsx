import type { ReactNode } from 'react';
import { STUDIO_LOCATIONS } from '@/lib/locations';
import { FOOTER_LINKS } from '@/lib/service-content';

// Khung trang dựng ở server: đầu trang, chân trang và link tới mọi trang dịch vụ.
// Dùng cho trang đích (/dich-vu, /bang-gia, /co-so, /kinh-nghiem), trang 404 và lớp
// chữ hiện ra trước khi ứng dụng phía trình duyệt tải xong.

const NAV = [
  { href: '/vay-cuoi', label: 'Váy cưới' },
  { href: '/bo-su-tap', label: 'Album' },
  { href: '/dich-vu/chup-anh-cuoi-ha-noi', label: 'Chụp ảnh cưới' },
  { href: '/bang-gia', label: 'Bảng giá' },
  { href: '/blog', label: 'Kinh nghiệm' },
  { href: '/dat-lich', label: 'Đặt lịch' }
];

export function FooterLinks({ className = '' }: { className?: string }) {
  return (
    <div className={`grid gap-8 sm:grid-cols-3 ${className}`}>
      {FOOTER_LINKS.map((col) => (
        <nav key={col.title} aria-label={col.title}>
          <p className="mb-2 font-semibold text-[#2b241e]">{col.title}</p>
          <ul>{col.links.map((l) => (
            <li key={l.href}><a href={l.href} className="block py-1.5 text-[#5c5044] underline-offset-4 hover:underline">{l.label}</a></li>
          ))}</ul>
        </nav>
      ))}
    </div>
  );
}

export default function SiteShell({ children, cta = false }: { children: ReactNode; cta?: boolean }) {
  return (
    <div className={`min-h-screen bg-[#faf7f1] text-[#2b241e] ${cta ? 'pb-20 md:pb-0' : ''}`}>
      <header className="border-b border-[#d9d0c3]">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-5 py-5 md:flex-row md:items-center md:justify-between md:px-8">
          <a href="/" className="font-serif text-3xl font-semibold">Merci Studio</a>
          <nav aria-label="Điều hướng chính" className="flex flex-wrap gap-x-5 gap-y-1 text-base font-medium text-[#5c5044]">
            {NAV.map((n) => <a key={n.href} href={n.href} className="py-1.5 underline-offset-4 hover:underline">{n.label}</a>)}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-5 py-10 md:px-8 md:py-14">{children}</main>
      <footer className="border-t border-[#d9d0c3] bg-[#f1ebe0]">
        <div className="mx-auto max-w-5xl px-5 py-12 text-base md:px-8">
          <FooterLinks />
          <ul className="mt-10 space-y-2 border-t border-[#d9d0c3] pt-6 text-[#5c5044]">
            {STUDIO_LOCATIONS.map((loc) => (
              <li key={loc.id}>{loc.shortLabel}: <a href={`/co-so/${loc.slug}`} className="underline underline-offset-4">{loc.fullAddress}</a>, {loc.hours.label}</li>
            ))}
            <li>Hotline: <a href="tel:0888999545" className="underline underline-offset-4">0888.999.545</a> · <a href="tel:0877999545" className="underline underline-offset-4">0877.999.545</a></li>
          </ul>
        </div>
      </footer>
      {cta && (
        <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-[#d9d0c3] bg-[#faf7f1] pb-[env(safe-area-inset-bottom)] text-center text-base font-semibold md:hidden">
          <a href="tel:0888999545" className="py-4 text-[#3d2f26]">Gọi 0888.999.545</a>
          <a href="https://zalo.me/0888999545" className="bg-[#3d2f26] py-4 text-[#f5f0e8]">Nhắn Zalo</a>
        </div>
      )}
    </div>
  );
}

export function Breadcrumb({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav aria-label="Đường dẫn" className="mb-5 text-base text-[#7d6a52]">
      {items.map((it, i) => (
        <span key={it.label}>
          {i > 0 && ' › '}
          {it.href ? <a href={it.href} className="underline-offset-4 hover:underline">{it.label}</a> : it.label}
        </span>
      ))}
    </nav>
  );
}

export function CtaButtons({ label = 'Đặt lịch tư vấn', mapsUrl }: { label?: string; mapsUrl?: string }) {
  const outline = 'border border-[#b7a992] px-6 py-3.5 text-[#3d2f26]';
  return (
    <div className="mt-7 flex flex-wrap gap-3 text-base font-semibold">
      <a href="/dat-lich" className="bg-[#3d2f26] px-6 py-3.5 text-[#f5f0e8]">{label}</a>
      <a href="https://zalo.me/0888999545" className={outline}>Nhắn Zalo</a>
      {mapsUrl && <a href={mapsUrl} className={outline}>Chỉ đường</a>}
    </div>
  );
}
