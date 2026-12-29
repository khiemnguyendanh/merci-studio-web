# Bàn giao SEO mercistudio.net — 29/12/2026

Trạng thái: **đã deploy và kiểm tra trên web thật** (Worker `67ab28f6`, commit `da53ecc`).
Bản trước để quay lui: `npx wrangler rollback 675b8d4c-e554-453f-b0b4-678784602db5`.
Sao lưu file gốc: `K:\Code\_backup\merci-studio-cloudflare-20261229-seo\`.

## 1. Lỗi gốc đã sửa

| Lỗi trước đây | Bây giờ |
| --- | --- |
| Sau khi JavaScript chạy, /vay-cuoi, /vest, /blog, /video, /bo-su-tap đều khai canonical là trang chủ | Mỗi trang tự khai đúng địa chỉ của mình |
| mercistudio.net và www cùng mở được, Google tính hai trang chủ | 301 về `https://www.mercistudio.net` |
| Địa chỉ sai vẫn trả 200 | Trả 404 thật |
| 122 trang không có link nào trỏ tới | 0 trang |
| 58 tiêu đề dài quá 65 ký tự, 14 mô tả quá 160 | Còn 2 tiêu đề (68 và 70 ký tự), 0 mô tả |
| 16 ảnh hỏng trong bài viết | Đã bỏ, hai bài thay bìa bằng ảnh album thật |
| Bảng giá nhóm concept bị lỗi chữ | Đã phục hồi |

## 2. Từ khoá và trang phụ trách

Mỗi nhóm từ khoá chỉ một trang chính, viết bài mới đừng nhắm trùng. Nguồn: gợi ý tìm kiếm của
Google và Search Console. Chưa có số lượt tìm hàng tháng.

| Từ khoá | Trang |
| --- | --- |
| thuê váy cưới hà nội, tiệm váy cưới | /co-so/thue-vay-cuoi-ba-dinh |
| thuê váy cưới giá bao nhiêu | /kinh-nghiem/thue-vay-cuoi-ba-dinh-gia-bao-nhieu |
| váy cưới douyin, váy cưới luxury | /vay-cuoi (hỏi đáp: /vay-cuoi-douyin-la-gi, /vay-lux) |
| thuê váy cưới bắc ninh, bắc giang | /thue-vay-cuoi-bac-ninh |
| váy đi bàn | /vay-di-ban-co-dau-gon-nhe-dap-anh |
| thuê áo dài ăn hỏi, áo dài bê tráp | /dich-vu/thue-ao-dai-cuoi |
| thuê vest cưới, vest chú rể | /vest |
| chụp ảnh cưới hà nội, trọn gói, phim trường | /dich-vu/chup-anh-cuoi-ha-noi |
| chụp ảnh cưới bắc ninh, bắc giang | /co-so/chup-anh-cuoi-viet-yen |
| chụp ảnh cưới bao nhiêu tiền | /kinh-nghiem/chup-anh-cuoi-ha-noi-gia-bao-nhieu, /kinh-nghiem/chup-anh-cuoi-viet-yen-gia-bao-nhieu |
| chụp phóng sự cưới, giá | /dich-vu/chup-phong-su-cuoi (quay phim: /video) |
| makeup cô dâu hà nội, giá | /dich-vu/makeup-co-dau |
| chụp ảnh concept, beauty | /dich-vu/chup-anh-concept |
| chụp ảnh gia đình | /dich-vu/chup-anh-gia-dinh |
| bảng giá | /bang-gia |

## 3. Bài đã gộp (301)

Bài gốc vẫn còn trong Firestore. Mở lại: xoá dòng tương ứng ở `BLOG_REDIRECTS` trong `lib/blog-seo.ts` rồi deploy.

- /vay-di-ban-co-dau-gon-nhe-dap-anh nhận: cam-nang-chon-vay-di-ban-phu-hop, vay-di-ban-thoai-mai-bac-giang, xu-huong-vay-di-ban-2024-ha-noi, vay-di-ban-quan-trong-bi-quyet-chon-vay-cuoi-bac-ninh
- /vay-cuoi-douyin-la-gi nhận: vay-cuoi-hot-douyin-bac-ninh, bi-kip-chon-vay-cuoi-douyin-2026
- /xu-huong-vay-cuoi-dep-2026-2027 nhận: vay-cuoi-trend-2026-merci-studio
- /co-so/thue-vay-cuoi-ba-dinh nhận: vay-cuoi-hot-tai-ha-noi
- /kinh-nghiem/thue-vay-cuoi-ba-dinh-gia-bao-nhieu nhận: bang-gia-thue-vay-cuoi-dep-2024-merci-studio

## 4. Sửa ở đâu

| Muốn sửa | File |
| --- | --- |
| Tiêu đề, mô tả các mục và tên album | `lib/seo.ts` |
| Tiêu đề, mô tả bài viết cũ, gộp bài | `lib/blog-seo.ts` |
| Nội dung trang dịch vụ, bảng giá, chân trang | `lib/service-content.ts` |
| Con số giá | `lib/pricing-2026.json` |
| Link tự động trong bài | `lib/internal-links.ts` |
| Chuyển hướng | `lib/redirects.ts` |
| Dữ liệu có cấu trúc | `lib/schema.ts` |

- Chỉnh sửa trong `lib/blog-seo.ts` chỉ áp cho khách và Google. Admin đăng nhập vẫn thấy tiêu đề gốc.
  Admin lưu lại một bài sau 30/12/2026 thì bản admin được dùng thay.
- KHÔNG chuyển hướng `/api/`, `/__/auth`, file app TV, trang chọn ảnh: Content Studio và app đang gọi `mercistudio.net/api/...`.
- 7 album sự kiện vẫn mở được, chỉ bỏ khỏi sitemap.
- `npm test` kiểm tra độ dài tiêu đề/mô tả, link nội bộ và chuyển hướng.

## 5. Mốc so sánh (Search Console, 10–27/12/2026)

20 lượt bấm, 1.160 lượt hiển thị, CTR 1,7%, vị trí trung bình 8,1. Đã lập chỉ mục 337, chưa lập chỉ mục 481.
Xem lại sau 4 đến 6 tuần; số có thể dao động trong lúc Google đọc lại chuyển hướng.
