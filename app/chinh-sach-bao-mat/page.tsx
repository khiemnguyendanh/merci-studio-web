import type { Metadata } from 'next';

const site = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.mercistudio.net').replace(/\/$/, '');
const url = `${site}/chinh-sach-bao-mat`;

export const metadata: Metadata = {
  title: { absolute: 'Chính sách bảo mật — MERCI STUDIO' },
  description: 'Chính sách bảo mật của MERCI STUDIO (MERCI BRIDAL) — mercistudio.net',
  alternates: { canonical: url },
  openGraph: { title: 'Chính sách bảo mật — MERCI STUDIO', description: 'Chính sách bảo mật của MERCI STUDIO (MERCI BRIDAL) — mercistudio.net', url },
};

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12 leading-relaxed text-stone-800">
      <nav><a href="/" className="underline">MERCI Studio</a> / Chính sách bảo mật</nav>
      <h1 className="my-6 font-serif text-4xl">Chính sách bảo mật — MERCI STUDIO</h1>
      <p className="mb-6 text-sm text-stone-500">Cập nhật lần cuối: 17/12/2026</p>

      <p className="mb-4">
        MERCI STUDIO (MERCI BRIDAL) vận hành website <a className="underline" href="https://mercistudio.net">mercistudio.net</a> và
        các hồ sơ doanh nghiệp trên Google Maps tại 244 Đội Cấn, Ba Đình, Hà Nội và 650 Thân Nhân Trung, Việt Yên, Bắc Ninh.
        Hotline: <a className="underline" href="tel:0888999545">0888.999.545</a>.
      </p>

      <h2 className="mb-3 mt-10 font-serif text-2xl">Thông tin chúng tôi thu thập</h2>
      <p className="mb-4">
        Khi bạn liên hệ đặt lịch, chúng tôi thu thập họ tên, số điện thoại và thông tin buổi chụp/thử váy mà bạn cung cấp.
        Khi bạn truy cập website, hệ thống có thể ghi nhận dữ liệu kỹ thuật cơ bản như loại thiết bị và trang đã xem để cải thiện trải nghiệm.
      </p>

      <h2 className="mb-3 mt-10 font-serif text-2xl">Mục đích sử dụng</h2>
      <p className="mb-4">
        Thông tin được dùng để tư vấn dịch vụ, giữ lịch chụp/thử váy, chăm sóc khách hàng và cải thiện chất lượng dịch vụ.
        Chúng tôi không bán thông tin cá nhân của bạn cho bên thứ ba.
      </p>

      <h2 className="mb-3 mt-10 font-serif text-2xl">Ứng dụng quản lý hồ sơ Google (Merci Maps Auto)</h2>
      <p className="mb-4">
        Ứng dụng nội bộ “Merci Maps Auto” do MERCI STUDIO vận hành, dùng Google Business Profile API để quản lý chính các hồ sơ
        doanh nghiệp của MERCI STUDIO trên Google Maps: cập nhật thông tin cơ sở, đăng bài, thêm ảnh và đọc/trả lời đánh giá của khách hàng.
        Ứng dụng chỉ truy cập dữ liệu hồ sơ doanh nghiệp thuộc quyền quản lý của MERCI STUDIO sau khi chủ tài khoản cấp quyền qua Google OAuth,
        và không thu thập dữ liệu cá nhân của người dùng Google khác.
      </p>

      <h2 className="mb-3 mt-10 font-serif text-2xl">Chia sẻ thông tin</h2>
      <p className="mb-4">
        Thông tin chỉ được chia sẻ khi cần thiết để thực hiện dịch vụ bạn đã đặt (ví dụ ekip chụp, trang điểm) hoặc khi pháp luật yêu cầu.
      </p>

      <h2 className="mb-3 mt-10 font-serif text-2xl">Quyền của bạn</h2>
      <p className="mb-4">
        Bạn có thể yêu cầu xem, sửa hoặc xóa thông tin cá nhân của mình bằng cách liên hệ hotline{' '}
        <a className="underline" href="tel:0888999545">0888.999.545</a>.
      </p>

      <h2 className="mb-3 mt-10 font-serif text-2xl">Liên hệ</h2>
      <p className="mb-4">
        MERCI STUDIO — 244 Đội Cấn, Ba Đình, Hà Nội; 650 Thân Nhân Trung, Việt Yên, Bắc Ninh.
        Hotline/Zalo: <a className="underline" href="tel:0888999545">0888.999.545</a>.
        Website: <a className="underline" href="https://mercistudio.net">mercistudio.net</a>
      </p>
    </main>
  );
}
