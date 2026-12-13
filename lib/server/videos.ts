import 'server-only';
import { cachedJson } from './edge-cache';

// Danh sach video cong khai cho trang /video (SSR + schema VideoObject).
// Khoa cache rieng (du lieu da gon), /api/youtube/sync xoa ca khoa nay lan khoa
// cua /api/public-content khi them video moi.
export const VIDEO_SSR_CACHE_KEY = 'public-content/videos-ssr-v1';
export type PublicVideo = { id: string; title: string; youtubeId: string; order: number };

async function load(): Promise<PublicVideo[] | null> {
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  if (!projectId || !apiKey) return null;
  const params = new URLSearchParams({ key: apiKey, pageSize: '300' });
  for (const f of ['title', 'url', 'youtubeId', 'order', 'thumbnail']) params.append('mask.fieldPaths', f);
  const r = await fetch(`https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/merci_videos?${params}`, { cache: 'no-store' });
  if (!r.ok) return null;
  const j = await r.json() as { documents?: { name: string; fields?: Record<string, { stringValue?: string; integerValue?: string; doubleValue?: number }> }[] };
  // Cung dang du lieu voi public-content (id + cac truong da giai ma).
  return (j.documents || []).map((d) => ({
    id: d.name.split('/').pop() || '',
    title: d.fields?.title?.stringValue || '',
    youtubeId: d.fields?.youtubeId?.stringValue || '',
    order: Number(d.fields?.order?.integerValue ?? d.fields?.order?.doubleValue ?? 0)
  }));
}

export async function publicVideos(): Promise<PublicVideo[]> {
  const { data } = await cachedJson<PublicVideo[]>(VIDEO_SSR_CACHE_KEY, 3600, load);
  return (data || [])
    .filter((v) => /^[\w-]{11}$/.test(v.youtubeId) && v.title)
    .sort((a, b) => (b.order || 0) - (a.order || 0));
}
