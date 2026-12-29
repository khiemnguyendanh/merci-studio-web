import 'server-only';
import { cache } from 'react';
import { cachedJson, type CacheStatus } from './edge-cache';
import { BLOG_REDIRECTS, applyBlogSeo } from '@/lib/blog-seo';

// Danh sach blog cong khai, dung chung cho:
//   - /api/public-blogs (trang Blog cua khach)
//   - metadata / sitemap (firestore-metadata.ts)
// Truoc day khach mo muc Blog la trinh duyet nghe thang Firestore (onSnapshot):
// moi luot mo = doc toan bo bai. 365 bai x vai tram luot/ngay vuot han muc
// mien phi 50.000 luot doc/ngay. Nay Firestore chi bi doc khi cache het han
// (1 gio, theo tung trung tam du lieu Cloudflare), khong phu thuoc so khach.
const BLOG_CACHE_SECONDS = 3600;
const PAGE = 300;

export type PublicBlog = {
  id: string;
  title: string;
  slug: string;
  metaDesc: string;
  content: string;
  coverUrl: string;
  hashtags: string[];
  createdAt: number;
  updatedAt: number;
};

type FirestoreValue = { stringValue?: string; integerValue?: string; doubleValue?: number; arrayValue?: { values?: FirestoreValue[] } };
type FirestoreDocument = { name: string; fields?: Record<string, FirestoreValue> };

const str = (d: FirestoreDocument, k: string) => d.fields?.[k]?.stringValue || '';
const num = (d: FirestoreDocument, k: string) => Number(d.fields?.[k]?.integerValue ?? d.fields?.[k]?.doubleValue ?? 0);

function toBlog(d: FirestoreDocument): PublicBlog {
  return {
    id: d.name.split('/').pop() || '',
    title: str(d, 'title'),
    slug: str(d, 'slug'),
    metaDesc: str(d, 'metaDesc'),
    content: str(d, 'content'),
    coverUrl: str(d, 'coverUrl'),
    hashtags: (d.fields?.hashtags?.arrayValue?.values || []).map((v) => v.stringValue || '').filter(Boolean),
    createdAt: num(d, 'createdAt'),
    updatedAt: num(d, 'updatedAt'),
  };
}

// Doc het cac trang (300 bai/trang). Loi giua chung -> null de cache dung ban cu.
async function loadAll(): Promise<PublicBlog[] | null> {
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  if (!projectId || !apiKey) return null;
  const out: PublicBlog[] = [];
  let pageToken = '';
  for (let i = 0; i < 20; i += 1) {
    const params = new URLSearchParams({ key: apiKey, pageSize: String(PAGE) });
    for (const f of ['title', 'slug', 'metaDesc', 'content', 'coverUrl', 'hashtags', 'createdAt', 'updatedAt']) params.append('mask.fieldPaths', f);
    if (pageToken) params.set('pageToken', pageToken);
    const response = await fetch(`https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/merci_blogs?${params}`, { cache: 'no-store' });
    if (!response.ok) return null;
    const json = await response.json() as { documents?: FirestoreDocument[]; nextPageToken?: string };
    out.push(...(json.documents || []).map(toBlog));
    if (!json.nextPageToken) break;
    pageToken = json.nextPageToken;
  }
  out.sort((a, b) => b.createdAt - a.createdAt);
  return out.length ? out : null;
}

// cache() cua React: layout, metadata va page cung goi trong mot luot render -> doc 1 lan.
export const publicBlogs = cache(async (): Promise<{ blogs: PublicBlog[]; status: CacheStatus }> => {
  const { data, status } = await cachedJson<PublicBlog[]>('public-content/blogs-v1', BLOG_CACHE_SECONDS, loadAll);
  // Chinh SEO ap SAU cache: sua lib/blog-seo.ts roi deploy la co hieu luc ngay.
  return { blogs: (data ?? []).filter((b) => !BLOG_REDIRECTS[b.slug]).map(applyBlogSeo), status };
});

function slugifyBlog(value: string) {
  return value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd')
    .replace(/\s+/g, '-').replace(/[^\w-]+/g, '').replace(/--+/g, '-').replace(/^-|-$/g, '');
}

// Bai vua dang chua co trong ban cache danh sach (1 gio): hoi thang Firestore
// theo slug, ket qua (ke ca "khong co") cache 10 phut cho tung slug. Neu khong,
// bai moi bi tra noindex suot mot gio dau dung luc Google vao lan dau.
async function loadBySlug(slug: string): Promise<PublicBlog[] | null> {
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  if (!projectId || !apiKey) return null;
  const response = await fetch(`https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents:runQuery?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ structuredQuery: { from: [{ collectionId: 'merci_blogs' }], where: { fieldFilter: { field: { fieldPath: 'slug' }, op: 'EQUAL', value: { stringValue: slug } } }, limit: 1 } }),
    cache: 'no-store'
  });
  if (!response.ok) return null;
  const rows = await response.json() as { document?: FirestoreDocument }[];
  return rows.filter((r) => r.document).map((r) => toBlog(r.document!));
}

export async function findPublicBlogBySlug(slug: string): Promise<PublicBlog | null> {
  const { blogs } = await publicBlogs();
  const hit = blogs.find((b) => b.slug === slug || slugifyBlog(b.title) === slug || b.id === slug);
  if (hit || !/^[a-z0-9]+(-[a-z0-9]+){2,}$/.test(slug) || slug.length > 100) return hit || null;
  const { data } = await cachedJson<PublicBlog[]>(`public-content/blog-slug/${slug}`, 600, () => loadBySlug(slug));
  return data?.[0] ? applyBlogSeo(data[0]) : null;
}

// Bai moi nhat co the chua nam trong ban cache: ghep them vao dau danh sach.
export async function blogsIncluding(blog: PublicBlog | null): Promise<PublicBlog[]> {
  const { blogs } = await publicBlogs();
  return blog && !blogs.some((b) => b.id === blog.id) ? [blog, ...blogs] : blogs;
}
