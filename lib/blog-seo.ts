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
    title: '5 câu cần hỏi tiệm trước khi cọc thuê váy cưới',
    metaDesc: 'Trước khi cọc thuê váy cưới, hỏi tiệm 5 câu: phụ kiện đi kèm, lịch chỉnh sửa, ngày nhận váy, phí trả muộn hoặc làm bẩn, và cách đổi mẫu, dời ngày cưới.',
    lead: 'Hỏi rõ năm điều trước khi cọc: phụ kiện đi kèm, lịch chỉnh sửa, ngày nhận và trả, phí phát sinh, cách đổi mẫu hoặc dời ngày. Nếu đang tìm tiệm, xem mẫu, giá và địa chỉ ở trang [thuê váy cưới Hà Nội](/co-so/thue-vay-cuoi-ba-dinh).',
    fixes: [
      ['trước ngày cưới khoảng 3 đến 5 ngày', 'trước ngày cưới khoảng 2 đến 3 ngày'],
      ['Bài viết này từ ekip MERCI sẽ giúp bạn làm rõ những điều khoản ngầm để ngày vui diễn ra trọn vẹn và an tâm nhất.', 'Dưới đây là 5 câu nên hỏi trước khi ký để không bị bất ngờ về phụ kiện và phí.'],
      ['![Thuê váy cưới Hà Nội: 5 điều cần hỏi kỹ trước khi chốt tiệm - MERCI Thuê váy cưới Hà Nội và những chi tiết dễ bị bỏ qua]', '![Váy cưới Douyin trễ vai đính đá, phối găng satin và voan ren]'],
      ['![Thuê váy cưới Hà Nội: 5 điều cần hỏi kỹ trước khi chốt tiệm - MERCI 5 câu hỏi quan trọng bạn nhất định phải hỏi chủ tiệm]', '![Thân váy cưới đính kết kín, phối voan ren và găng hở ngón]'],
      ['![Thuê váy cưới Hà Nội: 5 điều cần hỏi kỹ trước khi chốt tiệm - MERCI Những sai lầm phổ biến khi ký hợp đồng thuê váy cưới]', '![Váy cưới satin xòe lớn, voan dài viền ren]'],
      ['Tại phần lớn các studio uy tín, việc bóp eo hay chỉnh chiều dài tùng váy cơ bản theo số đo của cô dâu đã được tính trọn gói trong giá thuê váy, không phát sinh thêm chi phí.', 'Tùy tiệm và tùy mức chỉnh sửa. Hãy hỏi trước khi cọc xem giá thuê đã gồm bóp eo, chỉnh độ dài chưa và nhờ ghi vào phiếu.'],
      ['Các gói thuê váy thường đã bao gồm voan đội đầu và tùng váy. Đối với', 'Hãy hỏi tiệm xem giá thuê đã gồm voan và tùng váy chưa. Đối với']
    ]
  },
  'thue-vay-cuoi-bac-ninh': {
    title: 'Thuê váy cưới Bắc Ninh, Bắc Giang: thử váy tại Việt Yên',
    metaDesc: 'Thuê váy cưới Bắc Ninh, Bắc Giang tại Merci, 650 Thân Nhân Trung, Việt Yên: váy Douyin từ khoảng 2 triệu, Luxury, áo dài, vest. Hẹn thử 0888.999.545.',
    lead: [
      'Merci cho thuê váy cưới tại 650 Thân Nhân Trung, Việt Yên, Bắc Ninh, tiện cho cô dâu ở Bắc Giang cũ muốn thử váy gần nhà. Váy cưới Douyin thuê từ khoảng 2.000.000đ, dòng Luxury cao hơn theo từng mẫu.',
      'Cơ sở mở 24/24. Bạn gửi mẫu thích và ngày cưới qua [0888.999.545](tel:+84888999545), tiệm kiểm tra lịch và chuẩn bị váy tại Việt Yên trước khi bạn tới. [Xem bản đồ và ảnh cưới của cơ sở Việt Yên](/co-so/chup-anh-cuoi-viet-yen).',
      '## Xem mẫu váy, áo cưới trước khi đến',
      '- [Váy cưới 1tr999](/vay-1tr999): cho ngân sách gọn.',
      '- [Váy cưới Douyin nhập khẩu](/vay-cuoi-douyin-nhap-khau-tq): đính kết bắt sáng, hợp sảnh tiệc.',
      '- [Váy cưới Luxury](/vay-lux): nhiều lớp ren và đính đá, hợp sảnh lớn.',
      '- [Váy đi bàn](/merci-vay-di-ban): gọn, dễ bước giữa các bàn khi đãi tiệc tại nhà.',
      '- [Áo dài cưới, áo dài bê tráp](/dich-vu/thue-ao-dai-cuoi) và [vest chú rể size S đến XXL](/vest).',
      '',
      '## Thuê lẻ hay lấy theo gói chụp ảnh cưới?',
      '| Bạn cần | Nên chọn |',
      '| --- | --- |',
      '| Chỉ cần váy cho ngày cưới | Thuê lẻ, váy Douyin từ khoảng 2.000.000đ |',
      '| Chụp studio, tự lo đồ ngày cưới | MERCI 1 giá 3.500.000đ, kèm voucher giảm 50% thuê váy cưới, áo dài |',
      '| Chụp ảnh và cần đồ cho cả ăn hỏi, ngày cưới | Từ MERCI 2A giá 5.250.000đ, có váy cưới, áo dài cô dâu, makeup hai buổi, 7 áo dài bê tráp nữ |',
      '',
      'Xem thêm [thuê váy cưới Bắc Ninh giá bao nhiêu](/kinh-nghiem/thue-vay-cuoi-bac-ninh-gia-bao-nhieu).',
      '',
      '## Trước khi đi thử váy'
    ].join('\n'),
    fixes: [
      [' Merci Studio sẽ giải đáp chi tiết từng bước để bạn an tâm chuẩn bị cho ngày trọng đại.', ''],
      ['![Thuê váy cưới Bắc Ninh: Thử váy, giữ lịch và nhận váy chuẩn - MERCI Thuê váy cưới Bắc Ninh: Lịch trình thử váy và đặt mọc chuẩn ]', '![Hai dáng chụp của cô dâu mặc váy satin trắng và chú rể mặc vest xám trong studio]'],
      ['![Thuê váy cưới Bắc Ninh: Thử váy, giữ lịch và nhận váy chuẩn - MERCI Cách giữ lịch váy cưới an toàn, không lo bị trùng mẫu]', '![Cô dâu chú rể nắm tay giữa những bình hoa rum trắng]'],
      ['![Thuê váy cưới Bắc Ninh: Thử váy, giữ lịch và nhận váy chuẩn - MERCI Quy trình nhận váy cưới và những chi tiết cần kiểm tra kỹ]', '![Váy cưới satin trước ngắn sau dài, tay lỡ, dáng gọn]'],
      ['Buổi chỉnh sửa váy lần cuối (fit váy) nên diễn ra trước ngày cưới khoảng 2-4 ngày', 'Buổi chỉnh sửa váy lần cuối (fit váy) nên diễn ra trước ngày cưới khoảng 2 đến 3 ngày'],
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
    title: 'Cách chọn studio ảnh cưới ở Bắc Ninh và lên lịch chụp',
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
