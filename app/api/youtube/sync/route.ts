// Dong bo kenh YouTube @mercifilmvn vao muc Video (Firestore merci_videos).
//
// POST, xac thuc bang BLOG_PUBLISH_TOKEN (cung ma voi he thong noi dung).
//   body {}                      -> doc RSS kenh (15 video moi nhat), them video chua co
//   body { videos: [{id,title,published?}] } -> them dung danh sach nay (nap video cu)
// Bo qua: Shorts (khong co trong danh sach truyen vao / RSS loc theo do dai khong duoc,
// nen loc theo tieu de co #hashtag), video da co (theo youtubeId).
// Thu tu hien thi = ngay dang (order = ms), video moi nhat len dau.
import { NextResponse } from 'next/server';
import { getCloudflareContext } from '@opennextjs/cloudflare';
import { ApiError, errorResponse } from '@/lib/server/api-security';
import { adminDb } from '@/lib/server/firebase-admin';
import { submitIndexNow } from '@/lib/server/indexnow';
import { VIDEO_SSR_CACHE_KEY } from '@/lib/server/videos';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const CHANNEL_ID = 'UCepPyUu3WCKD0S9q-P4zZmA';

type Video = { id: string; title: string; published?: string };

function sameSecret(a: string, b: string) {
  const x = new TextEncoder().encode(a);
  const y = new TextEncoder().encode(b);
  let diff = x.length ^ y.length;
  for (let i = 0; i < Math.max(x.length, y.length); i += 1) diff |= (x[i % x.length] || 0) ^ (y[i % y.length] || 0);
  return diff === 0;
}

function authorize(request: Request) {
  const expected = process.env.BLOG_PUBLISH_TOKEN || '';
  const given = (request.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  if (expected.length < 32 || !given || !sameSecret(given, expected)) throw new ApiError(401, 'Unauthorized.');
}

const decode = (s: string) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

async function fromRss(): Promise<Video[]> {
  const r = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`, { cache: 'no-store' });
  if (!r.ok) throw new ApiError(502, `Không đọc được RSS YouTube (${r.status}).`);
  const xml = await r.text();
  return [...xml.matchAll(/<entry>[\s\S]*?<yt:videoId>([\w-]{11})<\/yt:videoId>[\s\S]*?<title>([^<]*)<\/title>[\s\S]*?<published>([^<]+)<\/published>/g)]
    .map((m) => ({ id: m[1], title: decode(m[2]).trim(), published: m[3] }));
}

// merci_videos doc cong khai (Firestore Rules cho phep), chi lay truong youtubeId.
async function existingYoutubeIds() {
  const params = new URLSearchParams({ key: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || '', pageSize: '300' });
  params.append('mask.fieldPaths', 'youtubeId');
  const r = await fetch(`https://firestore.googleapis.com/v1/projects/${process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID}/databases/(default)/documents/merci_videos?${params}`, { cache: 'no-store' });
  if (!r.ok) throw new ApiError(502, `Không đọc được danh sách video (${r.status}).`);
  const j = await r.json() as { documents?: { fields?: { youtubeId?: { stringValue?: string } } }[] };
  return new Set((j.documents || []).map((d) => d.fields?.youtubeId?.stringValue || '').filter(Boolean));
}

// Shorts va clip ngan khong phai phim: tieu de toan hashtag, hoac ten nhap ("slide linh dong").
const isShortLike = (v: Video) => /#\w/.test(v.title) && !/phóng sự|wedding film|prewedding|quay phim/i.test(v.title);

export async function POST(request: Request) {
  try {
    authorize(request);
    const body = await request.json().catch(() => ({})) as { videos?: Video[] };
    const input = Array.isArray(body.videos) && body.videos.length
      ? body.videos.map((v) => ({ id: String(v.id || ''), title: String(v.title || '').trim(), published: v.published ? String(v.published) : undefined }))
      : await fromRss();
    const valid = input.filter((v) => /^[\w-]{11}$/.test(v.id) && v.title.length >= 4 && !isShortLike(v));

    const have = await existingYoutubeIds();
    const added: Video[] = [];
    for (const v of valid) {
      if (have.has(v.id)) continue;
      const order = v.published && !Number.isNaN(Date.parse(v.published)) ? Date.parse(v.published) : Date.now();
      const id = `yt_${v.id}`;
      await adminDb.collection('merci_videos').doc(id).set({
        id, title: v.title.slice(0, 200), youtubeId: v.id, order,
        createdAt: new Date().toISOString(), source: 'youtube-sync'
      });
      have.add(v.id);
      added.push(v);
    }
    if (added.length) {
      // Xoa cache danh sach video o bien de khach thay ngay, khong doi 1 gio.
      const cache = (globalThis as unknown as { caches?: { default?: { delete(r: Request): Promise<boolean> } } }).caches?.default;
      for (const key of ['public-content/videos-v2', VIDEO_SSR_CACHE_KEY]) {
        await cache?.delete(new Request(`https://mercistudio.net/__edge-cache/${key}`)).catch(() => false);
      }
      // custom-worker.ts con cache nguyen response /api/public-content va HTML /video
      // theo URL + phien ban deploy: xoa ca hai de khach thay ngay.
      const { env } = await getCloudflareContext({ async: true }).catch(() => ({ env: {} as Record<string, unknown> }));
      const version = String((env as { CF_VERSION_METADATA?: { id?: string } }).CF_VERSION_METADATA?.id || '');
      for (const host of ['https://www.mercistudio.net', 'https://mercistudio.net']) {
        for (const path of ['/api/public-content', '/video']) {
          for (const v of [version, 'dev'].filter(Boolean)) {
            await cache?.delete(new Request(`${host}${path}?__v=${v}`)).catch(() => false);
          }
        }
      }
      await submitIndexNow(['https://www.mercistudio.net/video']);
    }
    return NextResponse.json({ ok: true, checked: valid.length, added: added.map((v) => ({ id: v.id, title: v.title })) });
  } catch (error) {
    if (!(error instanceof ApiError) && error instanceof Error) {
      console.error('youtube sync:', error.message);
      return NextResponse.json({ error: 'Đồng bộ YouTube thất bại: ' + error.message.slice(0, 300) }, { status: 500 });
    }
    return errorResponse(error);
  }
}
