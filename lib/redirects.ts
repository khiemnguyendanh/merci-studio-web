import { BLOG_REDIRECTS } from './blog-seo';

// Chuyển hướng 301 chạy ngay ở worker, trước khi vào Next (đỡ CPU).
// 1. mercistudio.net và http:// -> https://www.mercistudio.net: Google đang tính
//    trang chủ thành hai địa chỉ, chia đôi lượt hiển thị.
// 2. Bài viết trùng chủ đề -> bài chính (lib/blog-seo.ts).

const CANONICAL_HOST = 'www.mercistudio.net';
const APEX_HOST = 'mercistudio.net';

// Không đụng tới:
// - /api/: Content Studio, app TV và Agent gọi thẳng mercistudio.net/api/...; đổi host
//   sẽ làm rơi thân request hoặc header xác thực.
// - /__/auth: Firebase đăng nhập phải ở đúng host đang mở.
// - File cập nhật app, service worker và khoá xác minh.
const KEEP_PATH = /^\/(api|__|_next|cdn-cgi|\.well-known)(\/|$)|^\/sw\.js$|\.(apk|json|txt|webmanifest|exe|zip)$/i;
// Trang chọn ảnh: ảnh khách đang chọn dở lưu trong trình duyệt theo từng địa chỉ, đổi
// host giữa chừng là mất danh sách đã chọn.
const TOOL_PAGE = /^\/(tool|tao-trang|chon-anh|loc-anh|thong-ke|admin)(\/|$)/;
const isTool = (url: URL) => TOOL_PAGE.test(url.pathname) || ['folder', 'folders'].some((k) => url.searchParams.has(k));

export function redirectFor(method: string, url: URL): string | null {
  if (method !== 'GET' && method !== 'HEAD') return null;
  if (KEEP_PATH.test(url.pathname) || isTool(url)) return null;
  const path = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, '') : url.pathname;

  const slug = path.slice(1);
  const moved = Object.hasOwn(BLOG_REDIRECTS, slug) ? BLOG_REDIRECTS[slug] : path === '/booking' ? '/dat-lich' : null;
  const production = url.hostname === APEX_HOST || url.hostname === CANONICAL_HOST;
  const wrongHost = url.hostname === APEX_HOST || (production && url.protocol === 'http:');
  if (!moved && !wrongHost) return null;

  const next = new URL(url.toString());
  next.pathname = moved || url.pathname;
  if (production) {
    next.protocol = 'https:';
    next.hostname = CANONICAL_HOST;
    next.port = '';
  }
  return next.toString();
}
