// Chỉnh SEO cho bài viết đã đăng mà KHÔNG đụng vào bài gốc trong Firestore:
// - BLOG_REDIRECTS: bài trùng chủ đề gộp về một bài mạnh nhất (301). Bài gốc vẫn còn
//   nguyên; muốn mở lại chỉ cần xoá dòng tương ứng rồi deploy.
// - BLOG_OVERRIDES: tiêu đề/mô tả theo từ khoá, ảnh bìa hỏng, đoạn trả lời ngắn đầu bài.
//   Admin sửa bài trên web SAU mốc OVERRIDE_DATE thì bản admin được ưu tiên.

export const OVERRIDE_DATE = Date.parse('2026-12-30T00:00:00+07:00');

export const BLOG_REDIRECTS: Record<string, string> = {
  // 5 bài cùng nói về cách chọn váy đi bàn
  'cam-nang-chon-vay-di-ban-phu-hop': '/vay-di-ban-co-dau-gon-nhe-dap-anh',
  'vay-di-ban-thoai-mai-bac-giang': '/vay-di-ban-co-dau-gon-nhe-dap-anh',
  'xu-huong-vay-di-ban-2024-ha-noi': '/vay-di-ban-co-dau-gon-nhe-dap-anh',
  'vay-di-ban-quan-trong-bi-quyet-chon-vay-cuoi-bac-ninh': '/vay-di-ban-co-dau-gon-nhe-dap-anh',
  // 3 bài váy cưới Douyin
  'vay-cuoi-hot-douyin-bac-ninh': '/vay-cuoi-douyin-la-gi',
  'bi-kip-chon-vay-cuoi-douyin-2026': '/vay-cuoi-douyin-la-gi',
  // 2 bài xu hướng váy cưới 2026
  'vay-cuoi-trend-2026-merci-studio': '/xu-huong-vay-cuoi-dep-2026-2027',
  // Bài ghi năm 2024, nay đã có trang mới đúng giá
  'vay-cuoi-hot-tai-ha-noi': '/co-so/thue-vay-cuoi-ba-dinh',
  'bang-gia-thue-vay-cuoi-dep-2024-merci-studio': '/kinh-nghiem/thue-vay-cuoi-ba-dinh-gia-bao-nhieu',
  // Bài hỏng định dạng (lộ dấu ##), bảng giá trùng trang dịch vụ
  'bang-gia-chup-anh-ca-nhan-bac-ninh': '/dich-vu/chup-anh-concept',
  // Hỏi đáp chung chung, khuyên "thử trước 6-9 tháng" trái các trang khác
  'giai-ma-a-z-cau-hoi-ve-vay-cuoi-dep-cung-chuyen-gia-merci-studio': '/thue-vay-cuoi-ha-noi-nhung-dieu-can-hoi',
  // Hai bài cùng nói về thử makeup cô dâu Hà Nội
  'kinh-nghiem/thu-makeup-co-dau-ha-noi': '/makeup-co-dau-ha-noi-kinh-nghiem-thu-makeup'
};

// fixes: sửa lỗi chữ trong thân bài [đang viết, sửa thành]; bài gốc được sửa rồi thì tự hết tác dụng.
type Override = { title?: string; metaDesc?: string; coverUrl?: string; lead?: string; fixes?: [string, string][] };
const PHOTO = 'https://img.mercistudio.net/photos';

export const BLOG_OVERRIDES: Record<string, Override> = {
  // --- Ảnh cá nhân, concept
  'phoi-do-chup-anh-ca-nhan': {
    title: 'Phối đồ chụp ảnh cá nhân đẹp: mặc gì, tránh gì?',
    metaDesc: 'Gợi ý phối đồ chụp ảnh cá nhân theo concept, màu da và phông nền: nên mặc gì, tránh họa tiết nào, trang điểm ra sao để lên ảnh gọn và sáng mặt.'
  },
  'chon-studio-chup-anh-ca-nhan': {
    title: 'Chụp ảnh cá nhân: nên chọn studio hay freelancer?',
    metaDesc: 'So sánh studio và freelancer khi chụp ảnh cá nhân: chi phí, ánh sáng, trang phục, thời gian trả ảnh và những câu nên hỏi trước khi đặt lịch.'
  },
  '10-concept-chup-anh-ca-nhan-dep-khong-goc-chet': {
    title: '10 concept chụp ảnh cá nhân đẹp, dễ tạo dáng',
    metaDesc: '10 concept chụp ảnh cá nhân trong studio và ngoại cảnh, kèm gợi ý trang phục, đạo cụ và cách tạo dáng cho người ít chụp ảnh.'
  },
  'top-7-dia-diem-chup-anh-ca-nhan-ha-noi-sieu-chat': {
    title: '7 địa điểm chụp ảnh cá nhân đẹp ở Hà Nội',
    metaDesc: '7 địa điểm chụp ảnh cá nhân đẹp ở Hà Nội, mỗi nơi hợp kiểu ảnh nào, đi giờ nào đẹp nắng, kèm mẹo chọn trang phục và chuẩn bị trước khi đi.'
  },
  'kinh-nghiem-chup-anh-ca-nhan-dep-tu-nhien-ha-noi': {
    title: 'Kinh nghiệm chụp ảnh cá nhân đẹp tự nhiên ở Hà Nội',
    metaDesc: 'Kinh nghiệm chụp ảnh cá nhân tự nhiên cho người hay ngại ống kính: chọn concept, trang phục, tạo dáng, biểu cảm và cách làm việc với thợ chụp.'
  },
  'concept-couple-thanh-xuan-hoc-duong-studio': {
    title: 'Concept chụp ảnh couple thanh xuân học đường',
    metaDesc: 'Gợi ý concept chụp ảnh couple thanh xuân học đường trong studio: đồng phục, đạo cụ, dáng chụp tự nhiên cho hai người. Gói chụp couple 2.500.000đ.',
    coverUrl: `${PHOTO}/concept/thanhxuanquynhphu/001.webp`
  },
  'chup-anh-concept-hoc-sinh-thanh-xuan-tai-studio': {
    title: 'Chụp ảnh concept học sinh thanh xuân tại studio',
    metaDesc: 'Chụp ảnh concept học sinh tại studio cần chuẩn bị gì: đồng phục, tóc, đạo cụ lớp học và vài dáng dễ chụp để có bộ ảnh thanh xuân tự nhiên.',
    coverUrl: `${PHOTO}/concept/thanhxuanquynhphu/002.webp`
  },
  // --- Váy cưới
  'xu-huong-vay-cuoi-dep-2026-2027': {
    title: '5 kiểu váy cưới đẹp: tối giản, công chúa, ren, pastel',
    metaDesc: '5 kiểu váy cưới đẹp dễ chọn: tối giản, công chúa, ren, cắt xẻ, màu pastel. Kiểu nào hợp dáng người nào, hợp chụp studio hay ngoại cảnh.',
    fixes: [
      ['nhất 2026-2027 và khám phá', 'dễ chọn và khám phá'],
      ['## 1. Xu Hướng Váy Cưới Đẹp 2026-2027 Nổi Bật Nhất Hiện Nay ✨', '## 1. Năm kiểu váy cưới đẹp dễ chọn'],
      ['Năm 2024-2025 hứa hẹn sẽ là sự lên ngôi của vẻ đẹp', 'Điểm chung của các mẫu dưới đây là vẻ đẹp'],
      ['Trong năm 2026-2027, ren được', 'Ren nay được'],
      ['như rừng thông, bãi biển, hay phố cổ', 'như rừng thông, vườn cây hay phố cổ'],
      ['xu hướng váy cưới đẹp** 2024-2025', 'kiểu váy cưới đẹp**']
    ]
  },
  'vay-cuoi-douyin-la-gi': {
    title: 'Váy cưới Douyin là gì? Đặc điểm, giá thuê, ai hợp mặc',
    metaDesc: 'Váy cưới Douyin là gì, khác váy cưới thường ở đâu, giá thuê từ bao nhiêu và dáng người nào hợp mặc. Xem ảnh thật các mẫu tại Merci Bridal Hà Nội.',
    lead: 'Váy cưới Douyin là váy cưới theo phong cách thịnh hành trên Douyin (TikTok Trung Quốc). Điểm chung là thân trên dựng gọng, đính kết bắt sáng; dáng váy có cả đuôi cá, chữ A và xòe. Tại Merci Bridal, váy cưới Douyin cho thuê từ khoảng 2.000.000đ.'
  },
  'thue-vay-cuoi-ha-noi-nhung-dieu-can-hoi': {
    title: 'Thuê váy cưới ở Hà Nội: 5 điều cần hỏi trước khi cọc'
  },
  'thue-vay-cuoi-bac-ninh': {
    title: 'Kinh nghiệm thuê váy cưới Bắc Ninh: thử, giữ lịch, nhận váy',
    metaDesc: 'Kinh nghiệm thuê váy cưới Bắc Ninh, Bắc Giang: thử váy trước bao lâu, giữ lịch thế nào, kiểm tra gì khi nhận váy và cách tránh phát sinh chi phí.',
    fixes: [
      ['nộiวม màu nude', 'nội y màu da'],
      ['đặt mọc chuẩn', 'đặt cọc chuẩn'],
      ['can váy', 'tùng váy'],
      ['rụi form', 'nhăn phom']
    ]
  },
  'thu-vay-cuoi-truoc-ngay-cuoi-bao-lau': {
    title: 'Nên thử váy cưới trước ngày cưới bao lâu?',
    metaDesc: 'Nên thử váy cưới trước ngày cưới bao lâu để kịp chỉnh sửa, cần chuẩn bị gì khi đi thử và khi nào thử lại lần cuối. Mốc thời gian gợi ý từ Merci.'
  },
  // --- Chụp ảnh cưới
  'chup-anh-cuoi-bac-ninh-cach-chon-studio-va-len-lich': {
    title: 'Chụp ảnh cưới Bắc Ninh: cách chọn studio, lên lịch chụp',
    metaDesc: 'Kinh nghiệm chọn studio chụp ảnh cưới Bắc Ninh, Bắc Giang: xem album thật, so gói, lên lịch chụp và chuẩn bị trang phục. Gói studio từ 3.500.000đ.'
  },
  'chup-anh-cuoi-bao-lau-truoc-ngay-cuoi': {
    title: 'Nên chụp ảnh cưới trước ngày cưới bao lâu?'
  },
  'lich-trinh-ngay-cuoi-chup-phong-su-khong-bo-lo': {
    title: 'Lịch trình ngày cưới mẫu để chụp phóng sự đủ khoảnh khắc'
  },
  'chuan-bi-cuoi-cuoi-nam-can-chot-som': {
    title: 'Chuẩn bị cưới cuối năm: những dịch vụ cần chốt sớm'
  },
  'nen-chon-quay-hay-chup-phong-su-cuoi': {
    title: 'Nên quay phim hay chụp phóng sự cưới?',
    metaDesc: 'Nên quay phim hay chụp phóng sự cưới? So sánh thành phẩm, chi phí và lúc nào nên chọn cả hai. Phóng sự từ 2.900.000đ, quay phim từ 4.500.000đ.'
  },
  // --- Makeup
  'makeup-co-dau-ha-noi-kinh-nghiem-thu-makeup': {
    title: 'Makeup cô dâu Hà Nội: kinh nghiệm thử makeup trước cưới',
    metaDesc: 'Có nên thử makeup cô dâu trước ngày cưới, thử lúc nào, mặc gì và xem lớp nền ra sao. Kinh nghiệm và giá thử makeup cô dâu Hà Nội tại Merci.'
  },
  'makeup-co-dau-mua-dong': {
    metaDesc: 'Makeup cô dâu mùa đông dễ mốc nền, bong môi vì da khô. Cách cấp ẩm trước ngày cưới, chọn nền và dặm lại để lớp trang điểm mịn tới cuối tiệc.'
  }
};

// Ảnh mẫu chưa từng được thay (example.com, LINK_ANH…) và ảnh Drive đã mất quyền xem.
const BROKEN_IMAGE = /example\.com|i\.imgur\.com\/example|LINK_ANH|1Q8XECxAmZguDrhFyiY3dlXVNs8WygeKi|1ewzhLRV7dsF3831A8X4f5iUHqV-QgsDr|17u0VkJOA6YZI_9tWxRl5sY2LBFv8ruGZ|1rT-w5N66HBrTjpxL5FGBl6ul_edokcKH|1dd5QEQrQg-y8ZuBZ24w2yAcAaNbD0rZq|186y8ypWpNX13Jxkaq-uTl4e9POaapywF|1v-tiAmG14KhP_7dLOjcPEON8QUWUpCIh/;

export function applyBlogSeo<T extends { slug: string; title: string; metaDesc: string; content: string; coverUrl: string; updatedAt: number }>(blog: T): T {
  const o = BLOG_OVERRIDES[blog.slug];
  // Bài hỏng ảnh đều nằm trong BLOG_OVERRIDES: khỏi quét chữ của mọi bài ở mỗi lượt xem
  // (Workers Free chỉ có 10 ms CPU).
  if (!o) return blog;
  let content = blog.content
    .split('\n')
    .filter((line) => !(/^\s*!\[[^\]]*\]\([^)]*\)\s*$/.test(line) && (BROKEN_IMAGE.test(line) || !/\]\(https:\/\//.test(line))))
    .join('\n');
  for (const [from, to] of o.fixes || []) content = content.split(from).join(to);
  const base = { ...blog, content, coverUrl: BROKEN_IMAGE.test(blog.coverUrl) ? '' : blog.coverUrl };
  if (blog.updatedAt > OVERRIDE_DATE) return base;
  return {
    ...base,
    title: o.title || base.title,
    metaDesc: o.metaDesc || base.metaDesc,
    coverUrl: o.coverUrl || base.coverUrl,
    content: o.lead ? `${o.lead}\n\n${content}` : content
  };
}
