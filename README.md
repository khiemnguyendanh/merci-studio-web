# Merci Studio

Next.js 16 website for Merci Studio with public galleries, booking, customer image selection, blog tools and an admin analytics dashboard.

## Development

Copy `.env.example` to `.env.local`, fill the public Firebase values and server integrations, then run:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Verification

```bash
npm run lint
npm test
npm run build
```

## Firebase server access

Sensitive writes use authenticated server routes. Configure `FIREBASE_SERVICE_ACCOUNT_JSON`, or these equivalent variables:

- `FIREBASE_PROJECT_ID`
- `FIREBASE_CLIENT_EMAIL`
- `FIREBASE_PRIVATE_KEY`

The Worker runtime calls Firestore through its REST API and verifies Firebase ID
tokens with Web Crypto. This avoids Node-only code generation in
`firebase-admin/firestore`, which Cloudflare Workers does not allow.
`firebase-admin` remains a development-only dependency for the claim-management
command below.

Grant admin access to a Firebase user:

```powershell
$env:FIREBASE_SERVICE_ACCOUNT_JSON = '{...}'
npm run admin:set-claim -- admin@example.com
```

The user must sign out and sign in again to refresh the ID token. Firestore Rules authorize administrators through the `admin=true` custom claim. `ADMIN_EMAILS` is a temporary server fallback only.

## Cloudflare Workers

This is a full-stack Next.js application, so deploy it to **Cloudflare Workers**
with OpenNext rather than using a static Cloudflare Pages export.

Test a production build in the Cloudflare runtime:

```powershell
Copy-Item .dev.vars.example .dev.vars
npm run preview
```

Keep the same public build values in `.env.local`. `.dev.vars` supplies secrets
and runtime values to the local Worker; neither file is committed.

Deploy from a Cloudflare-authenticated machine:

```bash
npm run deploy
```

For Git-based Workers Builds, use `npm run deploy` as the deploy command. Add
the `NEXT_PUBLIC_...` values as build variables because Next.js embeds them
during the build. Add `FIREBASE_SERVICE_ACCOUNT_JSON`, the Gemini and Telegram
credentials, and `ADMIN_EMAILS` as encrypted Worker secrets.

Before the first production deployment:

1. Copy every required key from `.env.example` into Cloudflare build variables
   or Worker secrets. Do not commit their values.
2. Deploy Firestore Rules with `firebase deploy --only firestore:rules`.
3. Set the admin custom claim for each staff Firebase account.
4. Run `npm run preview` and verify the API routes locally.
5. Attach `mercistudio.net` as a Workers custom domain, verify traffic, and only
   then disconnect the domain from Vercel.

Never commit `.env.local` or service-account credentials. Rotate Gemini and Telegram credentials if they have ever been exposed.

## Security Model

- Public visitors can read portfolio content and public wheel configuration.
- Booking, referral, loyalty-point and wheel-spin writes run through server routes.
- CMS, booking management, winner logs and customer lists require an admin token.
- Analytics and advertising scripts load only after consent.
- Client-selection pages remain shareable; owners control page updates and admin controls aggregate selection access.

## Cập nhật ảnh website (1 lần bấm)

Bỏ ảnh mới vào `E:\Mẫu\ANH WEB\<Danh mục>\<Tên album>\` rồi **double-click**
`CAP-NHAT-ANH-WEB.bat` (hoặc shortcut **"Cap nhat anh Merci"** trên Desktop).
Nó tự nén ảnh mới (bỏ qua ảnh đã có) và đẩy lên Cloudflare R2. **Không cần deploy
lại web** — ảnh hiện trên site ngay. Chạy lại bất cứ lúc nào.

Tương đương lệnh: `npm run update-photos`

Luồng: `scripts/build-photos.mjs` nén vào `.cache/photos/` → `scripts/upload-r2.mjs`
đẩy file mới lên bucket `merci-photos` (prefix `photos/`, so MD5 với
`.cache/r2-state.json`) → phục vụ qua `https://img.mercistudio.net/photos/...`.
Upload dùng token của `npx wrangler login`; token hết hạn thì login lại.
Xoá `.cache/` thì lần sau nén lại toàn bộ (vài phút) nhưng chỉ upload file khác MD5.

### Lọc ảnh theo người trong trang chọn ảnh

Sau khi tạo trang chọn ảnh cho khách, double-click `QUET-MAT-TRANG-CHON-ANH.bat`
và dán link folder Drive của trang đó. Máy quét khuôn mặt bằng InsightFace
(GPU nếu có), gom theo từng người rồi đẩy kết quả lên R2 (`faces/<folderId>/`).
Khách mở trang sẽ thấy thanh **"Lọc theo người"** — bấm một khuôn mặt để chỉ xem
ảnh có người đó. Khách không phải xử lý gì, trang vẫn mở nhanh như trước.

Tương đương lệnh: `python scripts/face-groups.py <link folder Drive>`
Tuỳ chọn: `--threshold 0.42` (cao hơn = gom chặt hơn), `--min-faces 3`
(nhóm ít ảnh hơn mức này thì bỏ), `--limit N` (thử nhanh), `--no-upload`.

Trong ô **"Thư mục ảnh gốc trên máy"** trên trang admin, có thể nhập đường dẫn
ví dụ `E:\Mẫu\ANH WEB\Váy cưới\Váy cưới Signature`. Agent sẽ khớp tên file
với danh sách Drive và đọc ảnh gốc trên máy; file nào không khớp tên vẫn tải
thumbnail từ Drive. Bỏ trống ô này thì dùng Drive toàn bộ như trước.

Cần một lần: `python -m pip install insightface`. Thêm ảnh mới vào folder Drive
thì chạy lại để quét bổ sung.

### Ảnh feedback khách

Ảnh trong `E:\Mẫu\ANH WEB\Feedback\` (không tạo thư mục con) là bộ feedback hiện
trên trang chủ và trang Feedback, xếp theo tên file. Thêm / xoá / thay ảnh rồi bấm
**"Cap nhat anh Merci"**: web hiện đúng các ảnh đang có trong thư mục (thay ảnh
trùng tên vẫn đổi theo vì tên file trên R2 theo nội dung ảnh). `public/home/feedback`
chỉ là bộ dự phòng khi manifest chưa tải được.

Thẻ thiết kế đặt tên `the-NNN-khach.jpg` (lời khách) hoặc `the-NNN-binh-luan.jpg`
(bình luận Facebook, có mục riêng ở trang Feedback, không lên trang chủ). Thẻ thứ 2 trở đi
của cùng một người thêm `them`: `the-NNN-them-khach.jpg`, chỉ hiện ở trang Feedback.

### Nạp ảnh từ Google Drive

Double-click `CAP-NHAT-ANH-TU-DRIVE.bat` (shortcut **"Cap nhat anh tu Drive"**),
dán link folder Drive (nhiều link thì mỗi dòng 1 link), chọn danh mục. Script tải
ảnh về `E:\Mẫu\ANH WEB\<Danh mục>\<Tên folder Drive>\` (bỏ qua ảnh đã có), rồi
nén và đưa lên Cloudflare như trên. Folder gốc có thư mục con thì mỗi thư mục con
là 1 album. Folder Drive phải để quyền "Bất kỳ ai có liên kết đều có thể xem".

Tương đương lệnh: `npm run update-photos-drive` (chỉ tải về: `npm run photos:drive`)

Web chỉ đọc album từ `https://img.mercistudio.net/photos/manifest.json` (đổi bằng
`NEXT_PUBLIC_PHOTOS_BASE`); album trong Firestore `merci_albums` không còn hiển thị
để tránh lặp. Firestore vẫn dùng cho auth, blog, video, booking, chọn ảnh khách,
tích điểm và bố cục album (`merci_albums/_album_layout`).

### Đồng bộ Drive → R2 ngay trên web (admin)

Ở tab Bộ sưu tập, admin bấm **"Đồng bộ Drive → R2"**, dán link folder Drive và chọn danh mục. Bấm **Quét ảnh mới** rồi **Đưa ảnh lên web**.
Chỉ ảnh mới được thêm. Web lấy bản WebP 1920px và thumbnail 640px mà Google tạo sẵn, ghi lên R2 dưới tên photos/<danh-mục>/<album>/d_<driveId>.webp, rồi gộp vào manifest.json. Không cần bật máy tính và không cần deploy lại.

Worker không giải mã được ảnh, nên ảnh **HEIC** hoặc ảnh Google chưa tạo bản xem trước sẽ vào hàng chờ photos/drive-pending.json. Lúc bật máy, double-click DONG-BO-ANH-CHO.bat (lệnh tương đương: 
pm run photos:pending). Script tải ảnh gốc, nén bằng sharp + ffmpeg rồi đưa lên web.

upload-r2.mjs giữ lại các ảnh web đã đồng bộ (có driveId) khi đẩy manifest build từ máy, nên hai cách cập nhật không xoá ảnh của nhau.
