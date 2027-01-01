import pricing from './pricing-2026.json';

// Nội dung chữ cho trang dịch vụ. Mọi con số lấy từ lib/pricing-2026.json (báo giá
// 2026 của tiệm). Mục nào báo giá không ghi thì nói "hỏi tiệm", không tự đặt số.

export type PriceTable = { caption: string; rows: { name: string; price: string; note: string }[]; footnote?: string };
export type ContentSection = { h2: string; p?: string[]; ul?: string[]; price?: PriceTable };
export type ContentLink = { href: string; label: string };
export type ServiceContent = {
  h1: string;
  intro: string;
  sections: ContentSection[];
  faqs: { q: string; a: string }[];
  links: ContentLink[];
};
export type ServicePage = ServiceContent & {
  slug: string;
  name: string;
  title: string;
  description: string;
  serviceType: string;
  /** Danh mục album làm ảnh minh hoạ (so khớp không dấu, chữ thường). */
  albumCategories: string[];
  /** Ưu tiên những album này lên đầu. */
  albumFirst?: string[];
  offers?: { name: string; price: number }[];
};

type Pkg = { name: string; price: string; unit?: string; note: string; rows?: { text: string; price: string; note?: string }[] };
const group = (id: string) => pricing.groups.find((g) => g.id === id)!;
const FOOT = 'Giá chưa gồm chi phí đi lại của ekip và vé vào điểm chụp. Báo giá có hiệu lực 30 ngày, giữ lịch khi cọc tối thiểu 1.000.000đ.';

export function priceTable(id: string, caption: string, only?: RegExp, footnote = FOOT): PriceTable {
  const rows = (group(id).packages as Pkg[])
    .filter((p) => !only || only.test(p.name))
    .flatMap((p) => p.rows?.length
      ? p.rows.map((r) => ({ name: r.text, price: `${r.price}đ`, note: r.note || '' }))
      : [{ name: p.name, price: `${p.price}đ`, note: p.note }]);
  return { caption, rows, footnote };
}
const offersOf = (id: string, only?: RegExp) => priceTable(id, '', only).rows.map((r) => ({ name: r.name, price: Number(r.price.replace(/\D/g, '')) }));

const ADDRESS_FAQ = {
  q: 'Merci ở đâu, có cần hẹn trước không?',
  a: 'Cơ sở Hà Nội ở 244 Đội Cấn, Ba Đình. Cơ sở Bắc Ninh ở 650 Thân Nhân Trung, Việt Yên. Bạn nên gọi 0888.999.545 trước để tiệm giữ phòng thử và người tư vấn.'
};

// ------------------------------------------------ Các mục có sẵn trên web

export const ROUTE_CONTENT: Record<string, ServiceContent> = {
  'vay-cuoi': {
    h1: 'Váy cưới Douyin, váy cưới Luxury cho thuê',
    intro: 'Ảnh thật các mẫu váy cưới đang có tại Merci Bridal: váy cưới Douyin nhập khẩu, dòng Luxury, Signature và váy đi bàn. Chọn vài mẫu nàng thích, gửi kèm ngày cưới để tiệm kiểm tra lịch váy trước khi ghé thử.',
    sections: [
      { h2: 'Chọn dòng váy theo kiểu tiệc', ul: [
        'Váy cưới Douyin: đính kết bắt sáng, phom ôm eo, lên ảnh nổi dưới đèn sảnh. Hợp cô dâu thích váy lấp lánh, trẻ trung.',
        'Váy cưới Luxury: nhiều lớp ren và đính đá, tà dài. Hợp sảnh lớn, lối đi rộng.',
        'Váy đi bàn: gọn, nhẹ, dễ bước giữa các bàn. Nên có khi váy lễ quá xòe hoặc tiệc kéo dài.'
      ] },
      { h2: 'Giá thuê váy cưới tại Merci', p: [
        'Váy cưới Douyin cho thuê từ khoảng 2.000.000đ. Dòng Luxury cao hơn tùy độ cầu kỳ của mẫu; tiệm báo giá theo đúng chiếc váy và ngày cưới của nàng.',
        'Khi đặt gói chụp ảnh cưới, nàng được tặng 1 voucher giảm 50% thuê váy cưới, áo dài. Tại Việt Yên, từ gói MERCI 2A (5.250.000đ) đã kèm sẵn váy và áo dài cô dâu cho ngày cưới. Tại Hà Nội, hai gói phim trường kèm váy, vest và áo dài cô dâu cho ngày cưới.'
      ] },
      { h2: 'Thử váy thế nào cho đúng', p: [
        'Mang theo đôi giày định đi trong lễ, mặc nội y màu da. Khi thử, nàng nên ngồi xuống, giơ tay và bước vài bước như lúc chào bàn, vì váy đẹp khi đứng yên chưa chắc thoải mái cả ngày.',
        'Trước khi cọc, hỏi rõ bốn điều: ngày nhận và trả váy, phụ kiện đi kèm, phí chỉnh sửa, và điều kiện đổi mẫu.'
      ] }
    ],
    faqs: [
      { q: 'Nên đi thử váy cưới trước bao lâu?', a: 'Nên thử trước ngày cưới 1 đến 2 tháng để còn nhiều mẫu trống lịch và đủ thời gian chỉnh sửa. Mùa cưới cuối năm nên giữ váy sớm hơn.' },
      { q: 'Cô dâu bầu hoặc đầy đặn có váy mặc vừa không?', a: 'Có. Váy chữ A và váy xòe nhẹ là hai dáng dễ mặc nhất. Nàng gửi số đo và ngày cưới, tiệm chọn sẵn mẫu vừa người trước khi nàng tới.' },
      { q: 'Cô dâu thấp nên chọn váy cưới như thế nào?', a: 'Nên chọn váy có eo cao, thân trên gọn, tà suông hoặc chữ A nhẹ. Tránh chân váy quá bồng và tà quá dài vì dễ làm người trông thấp hơn. Khi thử nhớ mang đúng đôi giày cưới.' },
      { q: 'Đi thử váy cưới mặc áo lót gì?', a: 'Mặc áo lót không dây hoặc miếng dán ngực, quần lót liền màu da. Nhiều váy đã dựng gọng sẵn nên có thể không cần áo lót, nhưng nàng vẫn nên mang theo để so hai cách mặc.' },
      ADDRESS_FAQ
    ],
    links: [
      { href: '/co-so/thue-vay-cuoi-ba-dinh', label: 'Thuê váy cưới Hà Nội – 244 Đội Cấn' },
      { href: '/kinh-nghiem/thue-vay-cuoi-ba-dinh-gia-bao-nhieu', label: 'Thuê váy cưới Hà Nội giá bao nhiêu?' },
      { href: '/thue-vay-cuoi-bac-ninh', label: 'Thuê váy cưới Bắc Ninh, Bắc Giang' },
      { href: '/vay-cuoi-douyin-la-gi', label: 'Váy cưới Douyin là gì?' },
      { href: '/kinh-nghiem/vay-cuoi-che-bap-tay-tay-dai', label: 'Váy cưới che bắp tay, váy cưới tay dài' },
      { href: '/vay-di-ban-co-dau-gon-nhe-dap-anh', label: 'Cách chọn váy đi bàn' },
      { href: '/dich-vu/thue-ao-dai-cuoi', label: 'Thuê áo dài cưới, áo dài bê tráp' }
    ]
  },
  'vest': {
    h1: 'Thuê vest cưới chú rể Hà Nội, Bắc Ninh',
    intro: 'Ảnh thật các bộ vest chú rể tại Merci, xếp sẵn theo size S, M, L, XL, XXL. Chọn đúng size để xem những mẫu mặc vừa trước, rồi hẹn thử tại Hà Nội hoặc Bắc Ninh.',
    sections: [
      { h2: 'Chọn size vest chú rể', p: ['Vest vừa khi đường vai áo trùng với vai người, cài một cúc mà ngực không căng, tay áo dài tới xương cổ tay để lộ khoảng 1 cm tay sơ mi. Vai là chỗ khó sửa nhất, nên ưu tiên size vừa vai rồi mới chỉnh eo và ống quần.'] },
      { h2: 'Phối màu vest với váy cô dâu', ul: ['Váy trắng tinh hợp vest đen, xanh than, xám đậm.', 'Váy trắng ngà, champagne hợp vest be, nâu, xanh than.', 'Nên thử vest cùng buổi cô dâu thử váy để nhìn hai người đứng cạnh nhau.'] },
      { h2: 'Thuê lẻ hay lấy theo gói chụp', p: ['Các gói chụp ảnh cưới của Merci đã gồm vest chú rể khi chụp. Từ gói MERCI 2B (5.950.000đ) còn kèm một bộ vest hoặc áo dài chú rể cho ngày cưới. Nếu chỉ cần thuê vest, bạn gửi mẫu, size và ngày dùng để tiệm báo giá.'] },
      { h2: 'Thử vest ở Đội Cấn hay Việt Yên?', ul: [
        'Hà Nội: 244 Đội Cấn, Ba Đình, mở 08:00 đến 21:00 hằng ngày.',
        'Bắc Ninh, Bắc Giang: 650 Thân Nhân Trung, Việt Yên, mở 24/24.',
        'Gửi trước mẫu, chiều cao và cân nặng qua 0888.999.545 để tiệm xem size đó đang ở cơ sở nào và để sẵn cho bạn thử.'
      ] }
    ],
    faqs: [
      { q: 'Chú rể cao hoặc to người có vest vừa không?', a: 'Merci có vest từ size S đến XXL. Bạn gửi chiều cao, cân nặng và số đo vai, tiệm chọn sẵn vài bộ trước khi bạn tới thử.' },
      ADDRESS_FAQ
    ],
    links: [
      { href: '/chon-vest-chu-re-theo-dang-nguoi', label: 'Chọn vest chú rể theo dáng người' },
      { href: '/mau-vest-chu-re-hop-voi-vay-co-dau', label: 'Màu vest hợp với váy cô dâu' },
      { href: '/thue-vest-hay-may-vest-chu-re-chon-sao-cho-dung-y', label: 'Nên thuê hay may vest?' },
      { href: '/co-so/thue-vay-cuoi-ba-dinh', label: 'Thuê váy cưới Hà Nội, 244 Đội Cấn' },
      { href: '/thue-vay-cuoi-bac-ninh', label: 'Thuê váy cưới Bắc Ninh, Bắc Giang' },
      { href: '/vay-cuoi', label: 'Xem váy cưới' }
    ]
  },
  'bo-su-tap': {
    h1: 'Album ảnh cưới đẹp chụp tại Merci',
    intro: 'Ảnh thật của các cặp đôi đã chụp tại Merci Studio: ảnh cưới studio, phim trường, ngoại cảnh, phóng sự ăn hỏi và ngày cưới, concept cá nhân, kỷ yếu, gia đình.',
    sections: [
      { h2: 'Xem album theo kiểu ảnh bạn thích', ul: [
        'Ảnh cưới studio: phông trơn Hàn Quốc, phông màu, phông vải, bàn tiệc. Chủ động ánh sáng, không lo mưa.',
        'Ảnh cưới phim trường: Santorini, 5 Garden. Nhiều bối cảnh trong một buổi.',
        'Ảnh cưới ngoại cảnh: Ninh Bình, sân golf, đường phố, quán cafe.',
        'Phóng sự cưới: ảnh tự nhiên trong lễ dạm ngõ, ăn hỏi, ngày cưới.'
      ] },
      { h2: 'Giá chụp một bộ ảnh tương tự', p: ['Tại Việt Yên, chụp ảnh cưới studio từ 3.500.000đ, studio kèm ngoại cảnh từ 7.900.000đ. Tại Hà Nội, studio 5.500.000đ, phim trường 7.500.000đ. Phóng sự cưới từ 2.900.000đ. Gửi link album bạn thích qua Zalo 0888.999.545 để ekip báo đúng gói.'] }
    ],
    faqs: [],
    links: [
      { href: '/dich-vu/chup-anh-cuoi-ha-noi', label: 'Chụp ảnh cưới Hà Nội' },
      { href: '/co-so/chup-anh-cuoi-viet-yen', label: 'Chụp ảnh cưới Bắc Ninh, Bắc Giang' },
      { href: '/dich-vu/chup-phong-su-cuoi', label: 'Chụp phóng sự cưới' },
      { href: '/dich-vu/chup-anh-concept', label: 'Chụp ảnh concept, beauty' },
      { href: '/bang-gia', label: 'Bảng giá 2026' }
    ]
  },
  'video': {
    h1: 'Phim phóng sự cưới do Merci quay dựng',
    intro: 'Phim ngày cưới và pre-wedding của các cặp đôi tại Hà Nội, Bắc Ninh, do ekip Merci Studio quay và dựng.',
    sections: [
      { h2: 'Giá quay phim cưới 2026', price: priceTable('film', 'Các gói quay phim cưới', undefined, 'Mỗi buổi tối đa 5 giờ liên tục. Giá chưa gồm chi phí đi lại của ekip.') },
      { h2: 'Nên quay phim hay chụp phóng sự?', p: ['Phim giữ được giọng nói, tiếng cười và lời dặn của bố mẹ. Ảnh phóng sự thì dễ in, dễ gửi và xem lại nhanh. Nếu ngân sách chỉ đủ một, hãy nghĩ xem vài năm nữa hai bạn sẽ mở lại thứ nào nhiều hơn.'] }
    ],
    faqs: [],
    links: [
      { href: '/dich-vu/chup-phong-su-cuoi', label: 'Chụp phóng sự cưới: gói và giá' },
      { href: '/nen-chon-quay-hay-chup-phong-su-cuoi', label: 'Nên quay phim hay chụp phóng sự cưới?' },
      { href: '/lich-trinh-ngay-cuoi-chup-phong-su-khong-bo-lo', label: 'Lên lịch trình ngày cưới cho ekip' }
    ]
  },
  'feedback': {
    h1: 'Khách nói gì về Merci',
    intro: 'Tin nhắn và lời nhận xét thật của các cô dâu chú rể sau khi thuê váy, chụp ảnh cưới và makeup tại Merci.',
    sections: [], faqs: [],
    links: [{ href: '/bo-su-tap', label: 'Xem album ảnh cưới' }, { href: '/vay-cuoi', label: 'Xem váy cưới' }, { href: '/dat-lich', label: 'Đặt lịch tư vấn' }]
  },
  'dat-lich': {
    h1: 'Đặt lịch thử váy, chụp ảnh cưới',
    intro: 'Để lại ngày cưới, dịch vụ cần tư vấn và cơ sở muốn ghé. Tiệm gọi lại để xác nhận giờ hẹn và kiểm tra lịch váy, lịch chụp.',
    sections: [], faqs: [],
    links: [
      { href: '/co-so/thue-vay-cuoi-ba-dinh', label: 'Cơ sở 244 Đội Cấn, Ba Đình, Hà Nội' },
      { href: '/co-so/chup-anh-cuoi-viet-yen', label: 'Cơ sở 650 Thân Nhân Trung, Việt Yên, Bắc Ninh' },
      { href: '/bang-gia', label: 'Bảng giá 2026' }
    ]
  },
  'blog': {
    h1: 'Kinh nghiệm cưới từ Merci Studio',
    intro: 'Kinh nghiệm thuê váy cưới, chọn vest, chụp ảnh cưới, makeup cô dâu và chuẩn bị lễ cưới, viết từ những việc đội ngũ Merci gặp hằng ngày.',
    sections: [], faqs: [],
    links: [
      { href: '/kinh-nghiem', label: 'Kinh nghiệm theo cơ sở Hà Nội, Bắc Ninh' },
      { href: '/bang-gia', label: 'Bảng giá 2026' },
      { href: '/vay-cuoi', label: 'Xem váy cưới' },
      { href: '/dich-vu/chup-anh-cuoi-ha-noi', label: 'Chụp ảnh cưới Hà Nội' }
    ]
  }
};
ROUTE_CONTENT.booking = ROUTE_CONTENT['dat-lich'];

// ------------------------------------------------ Trang đích /dich-vu/<slug>

export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: 'chup-anh-cuoi-ha-noi', name: 'Chụp ảnh cưới Hà Nội', serviceType: 'Chụp ảnh cưới',
    title: 'Chụp ảnh cưới Hà Nội trọn gói từ 5,5 triệu | Merci Studio',
    description: 'Chụp ảnh cưới Hà Nội trọn gói tại Merci, 244 Đội Cấn: studio 5.500.000đ, phim trường 7.500.000đ, kèm ngoại cảnh 9.500.000đ. Đã gồm váy, vest, makeup.',
    h1: 'Chụp ảnh cưới Hà Nội trọn gói',
    intro: 'Merci Hanoi ở 244 Đội Cấn, Ba Đình có ba gói chụp ảnh cưới: trong studio, ở phim trường, hoặc phim trường kèm ngoại cảnh. Cả ba gói đều đã gồm váy cưới, vest, makeup, hoa cầm tay và trả toàn bộ ảnh gốc.',
    sections: [
      { h2: 'Bảng giá chụp ảnh cưới Hà Nội 2026', price: priceTable('prewedding-hanoi', 'Gói chụp tại Merci Hanoi') },
      { h2: 'Mỗi gói gồm những gì', ul: [
        'STUDIO 1: 1 váy, 1 vest, 1 lần makeup, 2 ảnh phóng 60 × 90, 2 ảnh để bàn, 10 ảnh Photoshop.',
        'PHIM TRƯỜNG: thêm 1 áo dài hoặc đồ thường, bộ 5 khung Hàn Quốc, 20 ảnh Photoshop, slide ảnh. Kèm váy cưới, vest và áo dài cô dâu cho ngày cưới.',
        'PHIM TRƯỜNG + NGOẠI CẢNH: 2 váy, 2 vest, bộ 9 khung Hàn Quốc, 30 ảnh Photoshop. Kèm váy cưới, vest và áo dài cô dâu cho ngày cưới.'
      ] },
      { h2: 'Chọn studio, phim trường hay ngoại cảnh?', p: [
        'Studio hợp với hai bạn cần bộ ảnh gọn, chủ yếu để in cổng và treo phòng. Ánh sáng ổn định, không phụ thuộc thời tiết.',
        'Phim trường có nhiều bối cảnh dựng sẵn, đổi được nhiều kiểu ảnh trong một buổi. Merci từng chụp ở phim trường Santorini và 5 Garden.',
        'Ngoại cảnh cho ảnh rộng và tự nhiên nhất, bù lại cần tính thời gian đi lại và phương án khi trời mưa.'
      ] },
      { h2: 'Quy trình từ lúc hẹn tới khi nhận ảnh', ul: [
        'Hẹn tư vấn, xem album thật và thử váy tại 244 Đội Cấn.',
        'Chốt gói, cọc tối thiểu 1.000.000đ để giữ lịch chụp.',
        'Trao đổi concept, trang phục, giờ makeup trước buổi chụp.',
        'Nhận trang chọn ảnh online có mã riêng, thả tim những tấm muốn sửa.',
        'Duyệt ảnh sửa rồi nhận ảnh phóng và khung.'
      ] }
    ],
    faqs: [
      { q: 'Chụp ảnh cưới ở Hà Nội hết bao nhiêu tiền?', a: 'Tại Merci Hanoi, gói studio 5.500.000đ, phim trường 7.500.000đ, phim trường kèm ngoại cảnh 9.500.000đ. Chi phí đi lại của ekip và vé vào điểm chụp tính riêng.' },
      { q: 'Nên chụp ảnh cưới trước ngày cưới bao lâu?', a: 'Nên chụp trước 1 đến 3 tháng để kịp chọn ảnh, chỉnh sửa và in ảnh cổng, ảnh phóng.' },
      { q: 'Gói chụp có gồm váy cưới không?', a: 'Có. Mọi gói đều gồm váy cưới, vest, makeup và phụ kiện trong buổi chụp. Hai gói phim trường còn kèm váy, vest và áo dài cô dâu cho ngày cưới.' },
      { q: 'Có được lấy ảnh gốc không?', a: 'Có. Merci bàn giao toàn bộ file ảnh gốc ở tất cả các gói.' },
      ADDRESS_FAQ
    ],
    links: [
      { href: '/kinh-nghiem/chup-anh-cuoi-ha-noi-gia-bao-nhieu', label: 'Chụp ảnh cưới Hà Nội giá bao nhiêu?' },
      { href: '/chup-anh-cuoi-studio-hay-ngoai-canh', label: 'Studio hay ngoại cảnh?' },
      { href: '/phim-truong-santorini', label: 'Album phim trường Santorini' },
      { href: '/studio-han-quoc-tron', label: 'Album studio Hàn Quốc' },
      { href: '/kinh-nghiem/chup-anh-cuoi-ngoai-canh-ha-noi', label: 'Chụp ngoại cảnh Hà Nội: Hồ Gươm, Ngô Quyền, Hồ Tây' },
      { href: '/co-so/thue-vay-cuoi-ba-dinh', label: 'Phòng thử váy 244 Đội Cấn' },
      { href: '/co-so/chup-anh-cuoi-viet-yen', label: 'Chụp ảnh cưới Bắc Ninh, Bắc Giang' }
    ],
    albumCategories: ['wedding'],
    albumFirst: ['phim-truong-santorini', 'studio-han-quoc-tron', 'pre-phim-truong-2026', 'concept-studio-2026', 'prewedding-xuan-thang-5-garden', 'prewedding-minh-anh-ninh-binh'],
    offers: offersOf('prewedding-hanoi')
  },
  {
    slug: 'chup-phong-su-cuoi', name: 'Chụp phóng sự cưới', serviceType: 'Chụp phóng sự cưới',
    title: 'Chụp phóng sự cưới Hà Nội, Bắc Ninh: giá từ 2,9 triệu',
    description: 'Chụp phóng sự cưới, ăn hỏi tại Hà Nội, Bắc Ninh, Bắc Giang từ 2.900.000đ/buổi. Không giới hạn số ảnh, giao toàn bộ file gốc, hoàn thiện sau 5–7 ngày.',
    h1: 'Chụp phóng sự cưới Hà Nội, Bắc Ninh',
    intro: 'Phóng sự cưới là kiểu chụp đi theo diễn biến thật của ngày cưới: ekip không dàn dựng nhiều mà bắt lại lúc mẹ chỉnh khăn cho con, lúc hai nhà trao lễ, lúc cô dâu bật cười. Merci nhận chụp lễ dạm ngõ, ăn hỏi, lễ gia tiên và tiệc cưới.',
    sections: [
      { h2: 'Giá chụp phóng sự cưới 2026', price: priceTable('phong-su', 'Gói chụp phóng sự', undefined, `Mỗi buổi tối đa 5 giờ liên tục. Thêm 1 thợ chụp 2.000.000đ. ${FOOT}`) },
      { h2: 'Giá quay phim phóng sự cưới', price: priceTable('film', 'Gói quay phim cưới', undefined, 'Clip phóng sự Full HD 4–6 phút. Thêm một thợ quay 3.000.000đ, thêm flycam 1.500.000đ, thêm 1 giờ quay 500.000đ.') },
      { h2: 'Phóng sự khác chụp truyền thống ở đâu?', p: ['Chụp truyền thống tập trung ảnh xếp hàng, chụp chung từng gia đình, từng bàn. Phóng sự kể lại cả ngày theo trình tự thời gian và ưu tiên cảm xúc. Bạn vẫn có thể nhờ ekip chụp đủ ảnh gia đình, chỉ cần gửi trước danh sách nhóm cần chụp.'] },
      { h2: 'Chọn gói theo lịch hai nhà', ul: [
        'Chỉ có một buổi, một địa điểm: gói C1.',
        'Hai nhà làm lễ cùng lúc ở hai nơi: gói C2, mỗi nhà một thợ.',
        'Có cả ăn hỏi và ngày cưới: gói C3.',
        'Tiệc đông, muốn nhiều góc máy trong ngày cưới: gói C4 hoặc C5.'
      ] }
    ],
    faqs: [
      { q: 'Chụp phóng sự cưới giá bao nhiêu?', a: 'Từ 2.900.000đ cho một buổi với một thợ. Chụp cả ăn hỏi và ngày cưới 5.000.000đ. Gói đầy đủ hai thợ cho cả hai ngày 8.200.000đ.' },
      { q: 'Bao lâu thì nhận được ảnh?', a: 'Ảnh được lọc, chỉnh màu và retouch da, hoàn thiện sau 5 đến 7 ngày kể từ ngày chụp. Merci giao toàn bộ file ảnh gốc.' },
      { q: 'Có chụp ở tỉnh khác không?', a: 'Có. Chi phí di chuyển ngoại tỉnh được báo riêng theo địa điểm trước ngày chụp.' },
      { q: 'Nên đặt lịch trước bao lâu?', a: 'Đặt ngay khi đã chốt ngày cưới, nhất là mùa cưới cuối năm. Lịch được giữ khi cọc tối thiểu 1.000.000đ.' }
    ],
    links: [
      { href: '/video', label: 'Xem phim cưới Merci đã quay' },
      { href: '/phong-su-cuoi-le-gia-tien-chup-sao-cho-tu-nhien', label: 'Chụp lễ gia tiên sao cho tự nhiên' },
      { href: '/lich-trinh-ngay-cuoi-chup-phong-su-khong-bo-lo', label: 'Lịch trình ngày cưới mẫu cho ekip' },
      { href: '/nen-chon-quay-hay-chup-phong-su-cuoi', label: 'Nên quay hay chụp phóng sự?' },
      { href: '/co-so/chup-anh-cuoi-viet-yen', label: 'Chụp ảnh cưới Bắc Ninh, Bắc Giang' },
      { href: '/co-so/thue-vay-cuoi-ba-dinh', label: 'Thuê váy cưới Hà Nội' }
    ],
    albumCategories: ['phong su cuoi'],
    albumFirst: ['psc-van-anh', 'psc-chi-le-an-hoi', 'psc-khanh-linh', 'phong-su-cuoi-thinh-uyen', 'psc-hien-phuong-xuan-truong'],
    offers: offersOf('phong-su')
  },
  {
    slug: 'makeup-co-dau', name: 'Makeup cô dâu', serviceType: 'Trang điểm cô dâu',
    title: 'Makeup cô dâu Hà Nội, Bắc Ninh: bảng giá, lịch thử',
    description: 'Makeup cô dâu ngày cưới 1.500.000đ, ăn hỏi 1.300.000đ, thử layout 1.000.000đ tại Merci Studio Hà Nội, Bắc Ninh. Có makeup mẹ cô dâu và người nhà.',
    h1: 'Makeup cô dâu Hà Nội, Bắc Ninh',
    intro: 'Đội makeup Merci trang điểm và làm tóc cho cô dâu ngày ăn hỏi, ngày cưới và tiệc tối, kèm makeup mẹ và người nhà. Nàng có thể hẹn một buổi thử trước để chốt layout.',
    sections: [
      { h2: 'Bảng giá makeup cô dâu 2026', price: priceTable('makeup', 'Giá makeup và làm tóc', undefined, 'Giá chưa gồm phụ phí makeup tại nhà và chi phí đi lại của ekip. Báo giá có hiệu lực 30 ngày.') },
      { h2: 'Có nên thử makeup trước ngày cưới?', p: [
        'Nên thử nếu da nàng dễ kích ứng, nàng chưa từng trang điểm đậm, hoặc đã có một layout rất thích nhưng chưa biết có hợp không. Buổi thử nên cách ngày cưới 2 đến 4 tuần.',
        'Hôm thử, mặc áo cùng màu với váy, mang ảnh váy và voan. Chụp vài tấm gần cửa sổ và dưới đèn vàng để so màu nền.'
      ] },
      { h2: 'Tính giờ makeup buổi sáng', p: ['Makeup và làm tóc cô dâu thường mất 1,5 đến 2 tiếng. Lấy giờ nhà trai tới, lùi lại thêm khoảng 30 phút để mặc váy và chụp ảnh riêng, rồi mới ra giờ bắt đầu.'] }
    ],
    faqs: [
      { q: 'Makeup cô dâu giá bao nhiêu?', a: 'Tại Merci: ngày cưới 1.500.000đ, ăn hỏi 1.300.000đ, đãi khách hoặc tiệc tối 1.000.000đ, buổi thử 1.000.000đ. Dặm lại và đổi tóc 500.000đ.' },
      { q: 'Makeup mẹ cô dâu giá bao nhiêu?', a: 'Makeup và làm tóc mẹ cô dâu hoặc mẹ chú rể 700.000đ. Người nhà makeup nhẹ 400.000đ.' },
      { q: 'Merci có makeup tại nhà không?', a: 'Có. Phụ phí makeup tại nhà và chi phí đi lại được báo riêng theo địa điểm và giờ làm.' },
      { q: 'Gói chụp ảnh cưới có kèm makeup ngày cưới không?', a: 'Tùy cơ sở. Tại Việt Yên, các gói từ MERCI 2A (5.250.000đ) kèm 1 lần makeup ăn hỏi và 1 lần makeup ngày cưới, làm tại studio. Ba gói chụp tại Hà Nội chỉ gồm makeup trong buổi chụp.' }
    ],
    links: [
      { href: '/makeup-co-dau', label: 'Ảnh thật các layout cô dâu' },
      { href: '/makeup-me-sui', label: 'Ảnh makeup mẹ cô dâu, chú rể' },
      { href: '/makeup-co-dau-ha-noi-kinh-nghiem-thu-makeup', label: 'Kinh nghiệm thử makeup cô dâu Hà Nội' },
      { href: '/makeup-co-dau-trong-veo-hay-sac-net', label: 'Chọn layout trong veo hay sắc nét?' },
      { href: '/chuan-bi-da-truoc-ngay-cuoi-cho-makeup-co-dau', label: 'Chuẩn bị da trước ngày cưới' },
      { href: '/co-so/thue-vay-cuoi-ba-dinh', label: 'Thuê váy cưới Hà Nội' },
      { href: '/thue-vay-cuoi-bac-ninh', label: 'Thuê váy cưới Bắc Ninh, Bắc Giang' }
    ],
    albumCategories: ['make up'],
    albumFirst: ['makeup-co-dau', 'makeup-me-sui'],
    offers: offersOf('makeup')
  },
  {
    slug: 'thue-ao-dai-cuoi', name: 'Thuê áo dài cưới, bê tráp', serviceType: 'Cho thuê áo dài cưới',
    title: 'Thuê áo dài cưới, ăn hỏi, bê tráp Hà Nội, Bắc Ninh, Bắc Giang',
    description: 'Thuê áo dài cô dâu ăn hỏi, áo dài chú rể và áo dài bê tráp tại Merci Bridal, 244 Đội Cấn, Hà Nội và Việt Yên, Bắc Ninh. Xem mẫu thật, thử tại tiệm.',
    h1: 'Thuê áo dài cưới, áo dài ăn hỏi và bê tráp',
    intro: 'Merci Bridal cho thuê áo dài cô dâu, áo dài chú rể và áo dài cho đội bê tráp. Nếu hai bạn chụp ảnh cưới tại Merci, nhiều gói đã kèm sẵn các món này cho ngày ăn hỏi.',
    sections: [
      { h2: 'Áo dài đi kèm gói chụp ảnh cưới', ul: [
        'MERCI 2A (5.250.000đ): áo dài cô dâu, 7 áo dài bê tráp nữ và 7 nơ hoặc cà vạt cho đội nam.',
        'MERCI 2B (5.950.000đ): như trên, thêm vest hoặc áo dài chú rể.',
        'MERCI 3 (6.900.000đ): áo dài cô dâu và 7 cặp áo bê tráp cho nhà trai, nhà gái.',
        'MERCI 4 (7.900.000đ) trở lên: cặp áo dài cô dâu chú rể và 7 cặp áo bê tráp.',
        'PHIM TRƯỜNG (7.500.000đ) và PHIM TRƯỜNG + NGOẠI CẢNH (9.500.000đ) tại Hà Nội: áo dài cô dâu dòng Luxury cho ngày cưới, không kèm áo bê tráp.'
      ] },
      { h2: 'Thuê lẻ thì tính thế nào?', p: ['Giá thuê lẻ tùy mẫu áo, số lượng và số ngày giữ áo. Bạn gửi ngày ăn hỏi, số người trong đội bê tráp kèm chiều cao, cân nặng từng người qua Zalo 0888.999.545, tiệm báo giá theo đúng bộ. Khách có voucher từ gói chụp được giảm 50% khi thuê váy cưới, áo dài.'] },
      { h2: 'Thử áo dài ở Hà Nội và Bắc Ninh, Bắc Giang', ul: [
        'Hà Nội: 244 Đội Cấn, Ba Đình, mở 08:00 đến 21:00 hằng ngày.',
        'Bắc Ninh, Bắc Giang: 650 Thân Nhân Trung, Việt Yên, mở 24/24.',
        'Báo trước màu áo và số bộ muốn thử. Đồ có thể đang ở cơ sở kia nên tiệm cần thời gian chuẩn bị.'
      ] },
      { h2: 'Chọn áo dài ăn hỏi cho hợp', ul: [
        'Chọn màu áo cô dâu trước, rồi mới chọn màu đội bê tráp để cô dâu vẫn nổi trong ảnh chung.',
        'Áo đỏ, hồng, vàng ánh kim hợp phông ăn hỏi truyền thống; áo trắng, pastel hợp phông tối giản.',
        'Đội bê tráp nên thử trước ít nhất một người mỗi cỡ, vì áo dài khó sửa gấp trong ngày.'
      ] }
    ],
    faqs: [
      { q: 'Đội bê tráp thường có mấy người?', a: 'Miền Bắc thường dùng số tráp lẻ như 5, 7, 9, và mỗi bên cử số người bằng số tráp. Các gói từ MERCI 2A đến MERCI 6 tại Việt Yên tính sẵn cho 7 nữ và 7 nam; ở 2A, 2B đội nam nhận nơ hoặc cà vạt.' },
      { q: 'Thuê áo dài ăn hỏi trước bao lâu?', a: 'Nên giữ áo trước ngày ăn hỏi 3 đến 4 tuần, sớm hơn nếu cần đồng bộ cả đội bê tráp.' },
      ADDRESS_FAQ
    ],
    links: [
      { href: '/ao-trap-merci', label: 'Ảnh thật áo dài bê tráp Merci' },
      { href: '/thu-tu-le-an-hoi-va-le-cuoi-mien-bac', label: 'Thứ tự lễ ăn hỏi miền Bắc' },
      { href: '/vay-cuoi', label: 'Xem váy cưới cho thuê' },
      { href: '/kinh-nghiem/an-hoi-mac-ao-dai-mau-gi', label: 'Ăn hỏi mặc áo dài màu gì?' },
      { href: '/co-so/thue-vay-cuoi-ba-dinh', label: 'Phòng thử 244 Đội Cấn, Hà Nội' },
      { href: '/co-so/chup-anh-cuoi-viet-yen', label: 'Cơ sở 650 Thân Nhân Trung, Việt Yên' }
    ],
    albumCategories: ['ao trap'],
    albumFirst: ['ao-trap-merci', 'psc-chi-le-an-hoi', 'phongsuanhoinamoanh', 'aodai', 'coupleaodai']
  },
  {
    slug: 'chup-anh-concept', name: 'Chụp ảnh concept, beauty', serviceType: 'Chụp ảnh concept cá nhân',
    title: 'Chụp ảnh concept, beauty Hà Nội, Bắc Ninh: bảng giá',
    description: 'Chụp ảnh beauty 1.500.000đ, concept cá nhân 2.200.000đ, couple 2.500.000đ, em bé 500.000đ tại Merci Studio. Miễn phí studio, trả toàn bộ ảnh gốc.',
    h1: 'Chụp ảnh concept, beauty, couple tại studio',
    intro: 'Chụp ảnh cá nhân, sinh nhật, áo dài, cổ trang, thanh xuân học đường hoặc ảnh đôi tại studio Merci. Giá đã gồm một trang phục theo concept, phí studio và người hướng dẫn tạo dáng.',
    sections: [
      { h2: 'Giá chụp ảnh concept 2026', price: priceTable('concept', 'Gói chụp concept', undefined, 'Đi cùng bạn giảm thêm 100.000đ/người với gói beauty và concept cá nhân. Chụp ngoại cảnh phụ thu 500.000đ/concept.') },
      { h2: 'Trong giá đã có gì?', ul: ['1 trang phục theo concept, hoặc bạn tự mang đồ.', 'Miễn phí studio Merci.', '5 ảnh Photoshop với gói beauty, 10 ảnh với gói concept và couple.', 'Trả toàn bộ ảnh gốc.'] },
      { h2: 'Chuẩn bị gì trước buổi chụp?', p: ['Lưu 5 đến 10 tấm ảnh tham khảo và ghi rõ bạn thích gì ở mỗi tấm: ánh sáng, dáng, hay trang phục. Makeup cá nhân tính riêng 400.000đ, nên đặt cùng lúc để ekip sắp giờ.'] }
    ],
    faqs: [
      { q: 'Chụp ảnh cá nhân tại studio bao nhiêu tiền?', a: 'Tại Merci, gói beauty 1.500.000đ gồm 5 ảnh Photoshop, gói concept cá nhân 2.200.000đ gồm 10 ảnh Photoshop. Cả hai đều trả toàn bộ ảnh gốc.' },
      { q: 'Chụp thêm concept thứ hai thì tính sao?', a: 'Với gói concept cá nhân và couple, thêm concept thứ hai 500.000đ.' },
      { q: 'Merci có chụp gia đình, em bé không?', a: 'Có. Chụp bé 500.000đ một concept. Gói gia đình tại studio 2.500.000đ, ngoại cảnh 3.500.000đ, đã gồm trang phục cho bố, mẹ và bé.' }
    ],
    links: [
      { href: '/phoi-do-chup-anh-ca-nhan', label: 'Phối đồ chụp ảnh cá nhân' },
      { href: '/10-concept-chup-anh-ca-nhan-dep-khong-goc-chet', label: '10 concept chụp ảnh cá nhân' },
      { href: '/chup-anh-concept-hoc-sinh-thanh-xuan-tai-studio', label: 'Concept thanh xuân học sinh' },
      { href: '/dich-vu/chup-anh-gia-dinh', label: 'Chụp ảnh gia đình' }
    ],
    albumCategories: ['concept'],
    albumFirst: ['beauty-phuong-anh', 'beauty-mai-ha', 'aodai', 'concept-gau-bong', 'concept-co-trang', 'tuoi18', 'thanhxuanquynhphu'],
    offers: offersOf('concept')
  },
  {
    slug: 'chup-anh-gia-dinh', name: 'Chụp ảnh gia đình', serviceType: 'Chụp ảnh gia đình',
    title: 'Chụp ảnh gia đình Bắc Ninh, Bắc Giang, Hà Nội từ 2,5 triệu',
    description: 'Chụp ảnh gia đình tại studio 2.500.000đ, ngoại cảnh 3.500.000đ, chụp bé 500.000đ tại Merci Studio Hà Nội, Bắc Ninh. Đã gồm trang phục và 1 lần makeup.',
    h1: 'Chụp ảnh gia đình, em bé tại Bắc Ninh và Hà Nội',
    intro: 'Merci chụp ảnh gia đình trong studio hoặc ngoại cảnh. Giá đã gồm trang phục cho bố, mẹ và bé, một lần makeup làm tóc cho một người, cùng ảnh in.',
    sections: [
      { h2: 'Giá chụp ảnh gia đình 2026', price: priceTable('gia-dinh-su-kien', 'Gói chụp gia đình', /GIA ĐÌNH/) },
      { h2: 'Bạn nhận được gì?', ul: ['Gói studio: 1 ảnh ép gỗ 50 × 75, 2 ảnh để bàn, 5 ảnh ép lụa.', 'Gói ngoại cảnh: 1 ảnh tráng gương 60 × 90, 2 ảnh để bàn, 5 ảnh ép lụa.', 'Chụp riêng cho bé: 5 ảnh Photoshop, 2 ảnh 15 × 21, trả toàn bộ ảnh gốc.'] },
      { h2: 'Mẹo để bé chụp ngoan', p: ['Hẹn vào giờ bé vừa ngủ dậy và ăn no. Mang theo món đồ chơi quen, chụp ảnh cả nhà trước khi bé mệt rồi mới chụp từng nhóm nhỏ.'] }
    ],
    faqs: [
      { q: 'Chụp ảnh gia đình giá bao nhiêu?', a: 'Tại Merci, gói studio 2.500.000đ và gói ngoại cảnh 3.500.000đ, đã gồm trang phục, một lần makeup và ảnh in.' },
      { q: 'Có chụp gia đình nhiều thế hệ không?', a: 'Có. Bạn báo trước số người và độ tuổi để ekip chuẩn bị trang phục và xếp chỗ. Trang phục hoặc lượt makeup thêm được tính giá ưu đãi hơn mua lẻ.' },
      ADDRESS_FAQ
    ],
    links: [
      { href: '/dich-vu/chup-anh-concept', label: 'Chụp ảnh concept, em bé' },
      { href: '/kinh-nghiem/chup-anh-cuoi-bac-ninh-lich-chup-gia-dinh', label: 'Xếp lượt chụp cùng ông bà, bố mẹ' },
      { href: '/co-so/chup-anh-cuoi-viet-yen', label: 'Studio Việt Yên, 650 Thân Nhân Trung' },
      { href: '/bang-gia', label: 'Bảng giá 2026' }
    ],
    albumCategories: ['baby / family'],
    offers: offersOf('gia-dinh-su-kien', /GIA ĐÌNH/)
  }
];

export const findServicePage = (slug: string) => SERVICE_PAGES.find((p) => p.slug === slug);

// ------------------------------------------------ /bang-gia

export const PRICE_PAGE = {
  title: 'Bảng giá chụp ảnh cưới, makeup, phóng sự cưới 2026',
  description: 'Bảng giá Merci Studio 2026: chụp ảnh cưới Việt Yên từ 3,5 triệu, Hà Nội từ 5,5 triệu, phóng sự cưới từ 2,9 triệu, makeup 1,5 triệu, thuê váy từ 2 triệu.',
  h1: 'Bảng giá dịch vụ cưới Merci 2026',
  intro: 'Toàn bộ giá chụp ảnh cưới, phóng sự, quay phim, makeup, concept, gia đình và kỷ yếu tại Merci Studio, lấy theo báo giá 2026 của tiệm.',
  tables: [
    { h2: 'Giá chụp ảnh cưới Bắc Ninh, Bắc Giang (Merci House Việt Yên)', href: '/co-so/chup-anh-cuoi-viet-yen', label: 'Chụp ảnh cưới Bắc Ninh', price: priceTable('prewedding', 'Đã gồm váy, vest, makeup, ảnh gốc') },
    { h2: 'Giá chụp ảnh cưới Hà Nội', href: '/dich-vu/chup-anh-cuoi-ha-noi', label: 'Chụp ảnh cưới Hà Nội', price: priceTable('prewedding-hanoi', 'Gói tại Merci Hanoi, 244 Đội Cấn') },
    { h2: 'Giá chụp phóng sự cưới', href: '/dich-vu/chup-phong-su-cuoi', label: 'Chi tiết gói phóng sự', price: priceTable('phong-su', 'Mỗi buổi tối đa 5 giờ, giao toàn bộ ảnh gốc') },
    { h2: 'Giá quay phim cưới', href: '/video', label: 'Xem phim đã quay', price: priceTable('film', 'Đã gồm hậu kỳ') },
    { h2: 'Giá makeup cô dâu', href: '/dich-vu/makeup-co-dau', label: 'Chi tiết makeup cô dâu', price: priceTable('makeup', 'Makeup và làm tóc', undefined, 'Chưa gồm phụ phí makeup tại nhà và chi phí đi lại.') },
    { h2: 'Giá chụp concept, beauty, em bé', href: '/dich-vu/chup-anh-concept', label: 'Chi tiết chụp concept', price: priceTable('concept', 'Miễn phí studio, trả toàn bộ ảnh gốc', undefined, 'Chụp ngoại cảnh phụ thu 500.000đ/concept.') },
    { h2: 'Giá chụp gia đình, sự kiện', href: '/dich-vu/chup-anh-gia-dinh', label: 'Chi tiết chụp gia đình', price: priceTable('gia-dinh-su-kien', 'Gia đình và sự kiện') },
    { h2: 'Giá chụp kỷ yếu', href: '/dat-lich', label: 'Hỏi lịch chụp kỷ yếu', price: priceTable('ky-yeu', 'Giá tính trên mỗi bạn') }
  ],
  dress: {
    h2: 'Giá thuê váy cưới',
    p: [
      'Váy cưới Douyin cho thuê từ khoảng 2.000.000đ. Dòng Luxury cao hơn, tính theo từng mẫu. Gửi mẫu váy và ngày cưới qua Zalo 0888.999.545 để nhận đúng giá.',
      'Khách đặt gói chụp ảnh cưới được tặng 1 voucher giảm 50% thuê váy cưới, áo dài Merci Bridal.'
    ]
  },
  faqs: [
    { q: 'Chụp ảnh cưới hết bao nhiêu tiền?', a: 'Tại Việt Yên, gói chụp ảnh cưới studio từ 3.500.000đ, studio kèm ngoại cảnh từ 7.900.000đ, đi tỉnh như Ninh Bình, Quảng Ninh 12.000.000đ. Tại Hà Nội, studio 5.500.000đ, phim trường 7.500.000đ, phim trường kèm ngoại cảnh 9.500.000đ. Giá đã gồm váy, vest, makeup và toàn bộ ảnh gốc.' },
    { q: 'Giá trên đã gồm những gì, chưa gồm gì?', a: 'Đã gồm hậu kỳ và các hạng mục ghi trong gói. Chưa gồm chi phí đi lại của ekip và vé vào cửa điểm chụp.' },
    { q: 'Đặt cọc bao nhiêu để giữ lịch?', a: 'Cọc tối thiểu 1.000.000đ. Báo giá có hiệu lực 30 ngày kể từ ngày gửi.' },
    { q: 'Gói nào kèm váy và makeup cho ngày cưới?', a: 'Từ gói MERCI 2A (5.250.000đ) tại Merci House và gói PHIM TRƯỜNG (7.500.000đ) tại Merci Hanoi có kèm trang phục ngày cưới. Riêng makeup ăn hỏi và ngày cưới tại studio có trong các gói từ MERCI 2A đến MERCI 6.' }
  ]
};

// ------------------------------------------------ Link chân trang

export const FOOTER_LINKS: { title: string; links: ContentLink[] }[] = [
  { title: 'Váy cưới & trang phục', links: [
    { href: '/vay-cuoi', label: 'Váy cưới Douyin, Luxury' },
    { href: '/co-so/thue-vay-cuoi-ba-dinh', label: 'Thuê váy cưới Hà Nội' },
    { href: '/dich-vu/thue-ao-dai-cuoi', label: 'Thuê áo dài cưới, bê tráp' },
    { href: '/vest', label: 'Thuê vest chú rể' }
  ] },
  { title: 'Chụp ảnh & quay phim', links: [
    { href: '/dich-vu/chup-anh-cuoi-ha-noi', label: 'Chụp ảnh cưới Hà Nội' },
    { href: '/co-so/chup-anh-cuoi-viet-yen', label: 'Chụp ảnh cưới Bắc Ninh' },
    { href: '/dich-vu/chup-phong-su-cuoi', label: 'Chụp phóng sự cưới' },
    { href: '/video', label: 'Phim cưới' },
    { href: '/dich-vu/chup-anh-concept', label: 'Chụp concept, beauty' },
    { href: '/dich-vu/chup-anh-gia-dinh', label: 'Chụp ảnh gia đình' }
  ] },
  { title: 'Xem thêm', links: [
    { href: '/bang-gia', label: 'Bảng giá 2026' },
    { href: '/dich-vu/makeup-co-dau', label: 'Makeup cô dâu' },
    { href: '/bo-su-tap', label: 'Album ảnh cưới' },
    { href: '/blog', label: 'Kinh nghiệm cưới' },
    { href: '/kinh-nghiem', label: 'Kinh nghiệm theo cơ sở' },
    { href: '/feedback', label: 'Feedback khách hàng' },
    { href: '/dat-lich', label: 'Đặt lịch' }
  ] }
];
