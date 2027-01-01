# Bàn giao SEO mercistudio.net — cập nhật 01/01/2027

Trạng thái: **đã deploy và kiểm tra trên web thật** (đợt 3; phiên bản đang chạy xem bằng `npx wrangler deployments list`).
Quay lui về đợt 1: `npx wrangler rollback 67ab28f6-69c0-41a8-99d9-b37d820039c6`. Về trước cả hai đợt: `npx wrangler rollback 675b8d4c-e554-453f-b0b4-678784602db5`.
Sao lưu file gốc: `K:\Code\_backup\merci-studio-cloudflare-20261229-seo\` và `...-20261229-seo2\`.
Backlink và khối thông tin để dán: xem `SEO_BACKLINK.md`.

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
| thuê váy cưới hà nội, ba đình, cầu giấy, tiệm váy cưới, thuê áo cưới | /co-so/thue-vay-cuoi-ba-dinh |
| thuê váy cưới giá bao nhiêu | /kinh-nghiem/thue-vay-cuoi-ba-dinh-gia-bao-nhieu |
| váy cưới douyin, váy cưới luxury | /vay-cuoi (hỏi đáp: /vay-cuoi-douyin-la-gi, /vay-lux) |
| thuê váy cưới, áo cưới bắc ninh, bắc giang | /thue-vay-cuoi-bac-ninh |
| thuê váy đi bàn | /merci-vay-di-ban (album) |
| cách chọn váy đi bàn | /vay-di-ban-co-dau-gon-nhe-dap-anh |
| váy cưới che bắp tay, tay dài | /kinh-nghiem/vay-cuoi-che-bap-tay-tay-dai |
| ăn hỏi mặc áo dài màu gì | /kinh-nghiem/an-hoi-mac-ao-dai-mau-gi |
| chụp ảnh cưới nên mặc gì | /kinh-nghiem/chup-anh-cuoi-nen-mac-gi |
| chụp ảnh cưới làm nail, tóc, đeo kính | /kinh-nghiem/chup-anh-cuoi-chuan-bi-toc-nail-kinh |
| kích thước ảnh cổng cưới | /kinh-nghiem/kich-thuoc-anh-cong-cuoi |
| thử makeup cô dâu | /makeup-co-dau-ha-noi-kinh-nghiem-thu-makeup |
| thuê áo dài ăn hỏi, bê tráp (hà nội, ba đình, đội cấn, bắc ninh, bắc giang) | /dich-vu/thue-ao-dai-cuoi |
| thuê vest cưới, vest chú rể (hà nội, đội cấn, bắc ninh, bắc giang) | /vest |
| địa điểm chụp ảnh đẹp việt yên, bắc giang | /kinh-nghiem/dia-diem-chup-anh-dep-viet-yen |
| chụp ảnh cưới bao lâu có ảnh | /kinh-nghiem/chup-anh-cuoi-bao-lau-co-anh |
| chụp ảnh cưới hồ tây, ngoại cảnh hà nội | /kinh-nghiem/chup-anh-cuoi-ngoai-canh-ha-noi |
| chụp ảnh cưới hà nội, trọn gói, phim trường | /dich-vu/chup-anh-cuoi-ha-noi |
| chụp ảnh cưới bắc ninh, bắc giang, việt yên; studio, ảnh viện áo cưới | /co-so/chup-anh-cuoi-viet-yen |
| chụp ảnh cưới bao nhiêu tiền | /kinh-nghiem/chup-anh-cuoi-ha-noi-gia-bao-nhieu, /kinh-nghiem/chup-anh-cuoi-viet-yen-gia-bao-nhieu |
| chụp phóng sự cưới, giá | /dich-vu/chup-phong-su-cuoi (quay phim: /video) |
| makeup cô dâu hà nội, giá | /dich-vu/makeup-co-dau |
| chụp ảnh concept, beauty | /dich-vu/chup-anh-concept |
| chụp ảnh gia đình (bắc ninh, bắc giang, hà nội) | /dich-vu/chup-anh-gia-dinh |
| bảng giá | /bang-gia |

## 3. Bài đã gộp (301)

Bài gốc vẫn còn trong Firestore. Mở lại: xoá dòng tương ứng ở `BLOG_REDIRECTS` trong `lib/blog-seo.ts` rồi deploy.

- /vay-di-ban-co-dau-gon-nhe-dap-anh nhận: cam-nang-chon-vay-di-ban-phu-hop, vay-di-ban-thoai-mai-bac-giang, xu-huong-vay-di-ban-2024-ha-noi, vay-di-ban-quan-trong-bi-quyet-chon-vay-cuoi-bac-ninh
- /vay-cuoi-douyin-la-gi nhận: vay-cuoi-hot-douyin-bac-ninh, bi-kip-chon-vay-cuoi-douyin-2026
- /xu-huong-vay-cuoi-dep-2026-2027 nhận: vay-cuoi-trend-2026-merci-studio
- /co-so/thue-vay-cuoi-ba-dinh nhận: vay-cuoi-hot-tai-ha-noi
- /kinh-nghiem/thue-vay-cuoi-ba-dinh-gia-bao-nhieu nhận: bang-gia-thue-vay-cuoi-dep-2024-merci-studio
- Đợt 2: bang-gia-chup-anh-ca-nhan-bac-ninh về /dich-vu/chup-anh-concept; giai-ma-a-z-cau-hoi-ve-vay-cuoi-dep-cung-chuyen-gia-merci-studio về /thue-vay-cuoi-ha-noi-nhung-dieu-can-hoi; /kinh-nghiem/thu-makeup-co-dau-ha-noi về /makeup-co-dau-ha-noi-kinh-nghiem-thu-makeup (bài này nằm trong `lib/branch-guides.ts`, đã xoá, lấy lại bằng git)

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

## 6. Đợt 2 (29/12/2026)

- Giờ mở cửa theo Google Maps: Hà Nội 08:00–21:00, Việt Yên 24/24.
- Bản đồ ở trang cơ sở trước đó bị chính sách bảo mật của web chặn, nay đã hiện.
- Trang album, bài viết giữ nội dung máy chủ gửi về kể cả khi API lỗi; trước đó có thể hiện nhầm trang chủ.
- `/api/public-videos` nặng 4,7 KB, thay cho lần tải 1,7 MB mỗi lượt xem.
- Trang chủ hết nhảy khung khi font tải xong: CLS từ 0,169 xuống 0,003 (giả lập điện thoại, mạng chậm). LCP trang chủ vẫn còn khoảng 5 đến 6 giây trong điều kiện đó, nên cải thiện tiếp.
- `robots.txt` cho Google đọc `/api/public-*`.
- Bỏ "5/5 sao" không có nguồn. Trang chủ ghi 5.0 là điểm Google Maps cơ sở Hà Nội (10 đánh giá, xem ngày 29/12/2026); điểm thay đổi thì sửa ở `components/HomeHub.tsx`.
- 5 bài mới ở `lib/branch-guides.ts`. Lỗi chữ trong bài cũ sửa bằng `fixes` ở `lib/blog-seo.ts`, không đụng Firestore.

### Khai báo với Google

- Sitemap: trạng thái "Thành công" (nộp lại 29/12), nay có 228 trang.
- Đã yêu cầu lập chỉ mục 9 trang: /vay-cuoi, /bang-gia, /dich-vu/chup-anh-cuoi-ha-noi, /dich-vu/makeup-co-dau, /dich-vu/chup-phong-su-cuoi, /dich-vu/thue-ao-dai-cuoi, /kinh-nghiem/thue-vay-cuoi-ba-dinh-gia-bao-nhieu, /co-so/thue-vay-cuoi-ba-dinh, /co-so/chup-anh-cuoi-viet-yen. Trước đó cả 9 đều chưa có trên Google. Được nhận yêu cầu chưa có nghĩa là đã lên.
- Hết hạn mức trong ngày. Lượt sau nên gửi 5 bài mới.
- IndexNow (Bing và các máy tìm kiếm dùng chung): gửi 36 trang, trả 200.
- 13 trang lỗi 404 trong Search Console: 12 của thiepcuoi, 1 của img; không có trang nào của www.

### Bài nên viết tiếp, cần tiệm xác nhận thông tin trước

| Bài | Cần xác nhận |
| --- | --- |
| Thử váy cưới có mất tiền không? | Tiệm có thu phí thử không |
| Mẹ cô dâu mặc gì? | Có áo dài, váy cho mẹ không |
| Chụp ảnh cưới mất bao lâu? | Số giờ một buổi, ngày trả ảnh |
| Lễ ăn hỏi cần bao nhiêu người bê tráp? | Giá thuê áo bê tráp |
| Chụp ảnh cưới Việt phục | Có nhận chụp không, giá |
| Chụp ảnh cưới mùa nào đẹp ở miền Bắc? | Không cần |

Các từ khoá trên có trong gợi ý của Google, chưa có số lượt tìm hàng tháng.

## 7. Đợt 3: SEO local hai cơ sở (01/01/2027)

Không tạo trang theo quận, huyện: Google coi đó là trang cửa ngõ. Mỗi địa danh gắn vào trang dịch vụ sẵn có.

- Hai trang cơ sở: thêm ảnh album thật (trước đó không có ảnh nào), tên đúng như Google Maps, quy trình thuê váy (Hà Nội); cọc, đổi lịch, thời gian trả ảnh, mục thuê váy cưới (Việt Yên).
- /thue-vay-cuoi-bac-ninh: từ bài kinh nghiệm thành trang thuê váy cho Bắc Ninh, Bắc Giang; có giá, mẫu, cách chọn thuê lẻ hay theo gói. Nội dung thêm nằm ở `lead` trong `lib/blog-seo.ts`.
- 3 bài mới: địa điểm chụp ảnh Việt Yên, bao lâu có ảnh, ngoại cảnh Hà Nội.
- /vest, áo dài, gia đình: thêm Bắc Giang và địa chỉ thử ở hai cơ sở.
- Link: bài có địa danh trong tiêu đề tự dẫn về đúng cơ sở (`BRANCH_LINKS` trong `lib/internal-links.ts`). Số trang dẫn về cơ sở Hà Nội tăng từ 13 lên 24, Việt Yên từ 15 lên 25.
- Link bản đồ dùng mã địa điểm (cid), đổi tên hồ sơ Google Maps không ảnh hưởng.
- Schema: mỗi cơ sở khai mạng xã hội, khu vực và dịch vụ của riêng mình.
- Cọc, đổi lịch, trả ảnh lấy từ ảnh `16b-prewedding-dieu-khoan` trong báo giá 2026, chỉ áp cho MERCI 1 đến 6. Đổi điều khoản thì sửa ở trang cơ sở Việt Yên, bài "bao lâu có ảnh", bài "7 gói" và bài địa điểm Việt Yên.

Sao lưu: `K:\Code\_backup\merci-studio-cloudflare-20270101-local\`.
Quay lui về trước đợt 3: `npx wrangler rollback d8216f9b-fe07-4435-931e-b46c03cb7c54`.

Đã gửi Google ngày 01/01/2027 (đã yêu cầu, chưa chắc đã lập chỉ mục): hai trang cơ sở, /thue-vay-cuoi-bac-ninh, 3 bài mới, và 4 bài cũ: mặc gì khi chụp, áo dài ăn hỏi màu gì, váy che bắp tay, kích thước ảnh cổng. IndexNow: 19 trang, máy chủ trả 200.
Trước ngày này /thue-vay-cuoi-bac-ninh chưa từng được Google quét. Sau 1 đến 2 tuần mở Search Console, mục Kiểm tra URL, xem lại trang này trước.

Mốc so sánh (Search Console, 28 ngày tới 01/01/2027): 29 lượt bấm, 1.380 lượt hiển thị, CTR 2,1%, vị trí 8,1.
"chụp ảnh cưới bắc ninh" vị trí 25,6. Trên Google, Merci chưa có ở trang đầu cho: thuê váy cưới hà nội, thuê váy cưới bắc giang, thuê áo dài bắc giang, studio chụp ảnh đội cấn.

Chờ chủ tiệm: 3 đến 5 ảnh thật mỗi cơ sở (mặt tiền, phòng thử); giá thuê lẻ áo dài, vest, Luxury; phí thử váy, phí chỉnh sửa, cọc và phí trả muộn khi thuê váy; gói Hà Nội có cùng điều khoản trả ảnh không; có chụp ảnh thẻ không (Google gợi ý nhiều "chụp ảnh thẻ đội cấn").
