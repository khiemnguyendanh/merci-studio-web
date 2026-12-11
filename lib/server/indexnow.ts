// IndexNow: bao ngay cho Bing (Copilot, ChatGPT Search), Yandex, Naver, Seznam
// khi co URL moi. Khoa la cong khai theo thiet ke giao thuc: file
// public/<key>.txt phai tra dung noi dung khoa. Google khong dung IndexNow,
// Google doc lai sitemap.xml (lastmod tu cap nhat).
import 'server-only';

const KEY = '498a6903ac234790fa64fdf13c546d8a';
const HOST = 'www.mercistudio.net';

export async function submitIndexNow(urls: string[]) {
  const list = [...new Set(urls.filter((u) => u.startsWith(`https://${HOST}/`) || u === `https://${HOST}`))].slice(0, 100);
  if (!list.length) return { ok: false, status: 0 };
  try {
    const response = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: list }),
      signal: AbortSignal.timeout(10000)
    });
    return { ok: response.status === 200 || response.status === 202, status: response.status };
  } catch {
    return { ok: false, status: 0 };
  }
}
