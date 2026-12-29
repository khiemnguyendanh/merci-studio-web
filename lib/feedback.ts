// Ảnh phản hồi khách. Nguồn chính: manifest R2 (mục "feedback", sinh từ
// E:\Mẫu\ANH WEB\Feedback bởi scripts/build-photos.mjs) — thay ảnh trong thư mục
// rồi bấm "Cap nhat anh Merci" là web đổi theo. Bộ dưới đây (public/home/feedback)
// chỉ dùng khi manifest chưa tải xong hoặc không có mục feedback.
// Thẻ nhỏ dùng bản _t, xem phóng to dùng bản 1080px. Không qua /_next/image: trên
// Workers bộ tối ưu ảnh của Next không resize, trả nguyên file gốc cho mọi kích thước.
//
// Tên file trong thư mục Feedback quyết định cách hiện:
//   the-001-khach.jpg          thẻ thiết kế, lời của khách
//   the-019-binh-luan.jpg      thẻ thiết kế, bình luận Facebook (không ghi là cô dâu chú rể)
//   the-031-them-khach.jpg     "them" = thẻ thứ 2 trở đi của cùng một người, chỉ hiện ở trang Feedback
//   tên khác                   ảnh chụp tin nhắn như trước
export type FeedbackImage = {
    src: string;
    thumb: string;
    alt: string;
    no: number; // số thứ tự trong loại của nó
    card?: boolean; // thẻ đã có sẵn tên, nguồn, chú thích ảnh: không phủ chữ lên
    comment?: boolean;
    extra?: boolean;
};

const altFor = (index: number) => `Tin nhắn cảm ơn của khách hàng Merci Studio số ${index + 1}`;

export const feedbackImages: FeedbackImage[] = Array.from({ length: 17 }, (_, index) => ({
    src: `/home/feedback/${index + 1}.webp`,
    thumb: `/home/feedback/${index + 1}_t.webp`,
    alt: altFor(index),
    no: index + 1
}));

export function feedbackFromManifest(items: unknown): FeedbackImage[] | null {
    if (!Array.isArray(items)) return null;
    const shots: FeedbackImage[] = [];
    const cards: FeedbackImage[] = [];
    const extras: FeedbackImage[] = [];
    for (const it of items as ({ name?: unknown; src?: unknown; thumb?: string } | null)[]) {
        if (!it || typeof it.src !== 'string') continue;
        const base = { src: it.src, thumb: it.thumb || it.src };
        const m = /^the-(\d+)-(them-)?(khach|binh-luan)\./.exec(typeof it.name === 'string' ? it.name : '');
        if (!m) {
            shots.push({ ...base, alt: altFor(shots.length), no: shots.length + 1 });
            continue;
        }
        const comment = m[3] === 'binh-luan';
        const no = Number(m[1]);
        const alt = comment ? `Bình luận Facebook về Merci Studio, thẻ ${no}` : `Cảm nhận của khách hàng Merci Studio, thẻ ${no}`;
        (m[2] ? extras : cards).push({ ...base, alt, no, card: true, comment, extra: !!m[2] });
    }
    // Mỗi người một thẻ trước, rồi ảnh chụp tin nhắn, thẻ lặp lại người cũ để cuối.
    const list = [...cards, ...shots, ...extras];
    return list.length ? list : null;
}
