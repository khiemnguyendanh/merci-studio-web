import 'server-only';
import { cache } from 'react';
import { getCloudflareContext } from '@opennextjs/cloudflare';
import { cachedJson } from './edge-cache';
import { MANIFEST_KEY } from './photo-manifest';
import { albumSeo } from '@/lib/seo';
import { findPublicBlogBySlug, publicBlogs } from './blogs';

type FirestoreValue = { stringValue?: string; integerValue?: string; doubleValue?: number };
type FirestoreDocument = { name: string; fields?: Record<string, FirestoreValue> };

export type PublicContentMetadata = {
  type: 'album' | 'blog';
  title: string;
  /** Tieu de trang (the <title>), da kem ten thuong hieu neu con cho. */
  seoTitle?: string;
  slug: string;
  description: string;
  coverUrl: string;
  thumbUrl?: string;
  imageCount?: number;
  category?: string;
  publishedAt?: number;
  updatedAt?: number;
};

type ManifestAlbum = {
  id: string;
  slug?: string;
  title?: string;
  sub?: string;
  category?: string;
  coverUrl?: string;
  coverImageUrl?: string;
  shareUrl?: string;
  imageCount?: number;
  images?: { url?: string }[];
};

// Metadata/sitemap được gọi ở MỌI lượt render trang album/blog (kể cả bot) —
// phải cache ở biên, nếu không mỗi lượt xem = ~150 lượt đọc Firestore.
const METADATA_CACHE_SECONDS = 3600;
// Album hiển thị trên web lấy từ manifest R2 (không còn từ Firestore merci_albums).
// 1 giờ: mỗi lần hết hạn phải tải + parse manifest ~800 KB (vài trăm ms CPU).
const MANIFEST_CACHE_SECONDS = 3600;
const PHOTOS_BASE = (process.env.NEXT_PUBLIC_PHOTOS_BASE || 'https://img.mercistudio.net/photos').replace(/\/+$/, '');

function field(document: FirestoreDocument, name: string) {
  return document.fields?.[name]?.stringValue || '';
}

function createSlug(value: string) {
  return value.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd')
    .replace(/\s+/g, '-').replace(/[^\w-]+/g, '').replace(/--+/g, '-').replace(/^-|-$/g, '');
}

async function fetchCollection(collection: string, masks: string[]): Promise<FirestoreDocument[]> {
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  if (!projectId || !apiKey) return [];
  const { data } = await cachedJson<FirestoreDocument[]>(
    `metadata/${collection}/${masks.join(',')}`,
    METADATA_CACHE_SECONDS,
    async () => {
      const params = new URLSearchParams({ key: apiKey, pageSize: '300' });
      masks.forEach((mask) => params.append('mask.fieldPaths', mask));
      const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/${collection}?${params}`;
      const response = await fetch(url, { cache: 'no-store' });
      if (!response.ok) return null;
      const json = await response.json() as { documents?: FirestoreDocument[] };
      return Array.isArray(json.documents) ? json.documents : [];
    }
  );
  return data ?? [];
}

// Đọc thẳng từ binding R2 (không qua mạng tới img.mercistudio.net — đường đó hay lỗi
// và phải chờ subrequest); chỉ fetch công khai khi không có binding (next dev).
async function readManifest(): Promise<{ albums?: ManifestAlbum[] } | null> {
  try {
    const { env } = await getCloudflareContext({ async: true });
    const bucket = (env as unknown as { PHOTOS?: R2Bucket }).PHOTOS;
    if (bucket) {
      const object = await bucket.get(MANIFEST_KEY);
      return object ? await object.json() : null;
    }
  } catch {
    // không có Cloudflare context -> dùng fetch bên dưới
  }
  const response = await fetch(`${PHOTOS_BASE}/manifest.json`, { cache: 'no-store' });
  return response.ok ? await response.json() : null;
}

// Chỉ giữ trường cần cho SEO để bản cache nhỏ (manifest gốc ~800 KB vì có danh sách ảnh).
const fetchManifestAlbums = cache(async (): Promise<ManifestAlbum[]> => {
  const { data } = await cachedJson<ManifestAlbum[]>('metadata/photos-manifest-v2', MANIFEST_CACHE_SECONDS, async () => {
    const json = await readManifest();
    if (!json) return null;
    if (!Array.isArray(json.albums)) return null;
    return json.albums.map((a) => ({
      id: a.id,
      slug: a.slug,
      title: a.title,
      sub: a.sub,
      category: a.category,
      coverUrl: a.coverUrl,
      coverImageUrl: a.coverImageUrl,
      shareUrl: a.shareUrl,
      imageCount: a.imageCount || a.images?.length || 0
    }));
  });
  return data ?? [];
});

function albumToContent(album: ManifestAlbum): PublicContentMetadata {
  const count = album.imageCount || 0;
  const seo = albumSeo(album);
  return {
    type: 'album',
    title: seo.heading,
    seoTitle: seo.title,
    slug: album.slug || createSlug(String(album.title || '')) || album.id,
    description: seo.description,
    thumbUrl: album.coverUrl || album.coverImageUrl || '',
    // Ưu tiên share-*.jpg 1200x630 (Facebook không đọc ổn định WebP), rồi mới tới ảnh bìa 1920px.
    coverUrl: album.shareUrl || album.coverImageUrl || album.coverUrl || '',
    imageCount: count,
    category: album.category || album.sub || ''
  };
}

function blogToContent(document: FirestoreDocument, slug?: string): PublicContentMetadata {
  const title = field(document, 'title');
  const canonicalSlug = slug || field(document, 'slug') || createSlug(title) || document.name.split('/').pop() || '';
  const publishedAt = Number(document.fields?.createdAt?.integerValue ?? document.fields?.createdAt?.doubleValue ?? 0) || undefined;
  const updatedAt = Number(document.fields?.updatedAt?.integerValue ?? document.fields?.updatedAt?.doubleValue ?? 0) || undefined;
  return {
    type: 'blog',
    title,
    slug: canonicalSlug,
    description: field(document, 'metaDesc') || title,
    coverUrl: field(document, 'coverUrl'),
    publishedAt,
    updatedAt
  };
}

// Dung chung ban cache voi trang Blog (lib/server/blogs.ts): mot lan doc
// Firestore moi gio cho ca khach lan bot/sitemap.
async function fetchBlogs(): Promise<FirestoreDocument[]> {
  const { blogs } = await publicBlogs();
  return blogs.map((b) => ({
    name: 'merci_blogs/' + b.id,
    fields: {
      title: { stringValue: b.title },
      slug: { stringValue: b.slug },
      metaDesc: { stringValue: b.metaDesc },
      coverUrl: { stringValue: b.coverUrl },
      createdAt: { doubleValue: b.createdAt || 0 },
      updatedAt: { doubleValue: b.updatedAt || 0 },
    },
  }));
}

export async function findPublicContent(slug: string): Promise<PublicContentMetadata | null> {
  const [albums, blogs] = await Promise.all([fetchManifestAlbums(), fetchBlogs()]);
  const album = albums.find((a) => a.slug === slug || createSlug(a.title || '') === slug || a.id === slug);
  if (album) return albumToContent(album);
  const blog = blogs.find((document) => {
    const id = document.name.split('/').pop() || '';
    const title = field(document, 'title');
    return field(document, 'slug') === slug || createSlug(title) === slug || id === slug;
  });
  if (blog) return blogToContent(blog);
  // Bai vua dang, danh sach cache chua co.
  const fresh = await findPublicBlogBySlug(slug).catch(() => null);
  return fresh ? {
    type: 'blog', title: fresh.title, slug: fresh.slug, description: fresh.metaDesc || fresh.title,
    coverUrl: fresh.coverUrl, publishedAt: fresh.createdAt || undefined, updatedAt: fresh.updatedAt || undefined
  } : null;
}

// Du danh sach album VA blog da tai duoc chua. Trang 404 chi duoc tra khi chac chan
// slug khong ton tai; mang loi thi khong ket luan (tranh go nham trang khoi Google).
export async function publicContentLoaded(): Promise<boolean> {
  const [albums, blogs] = await Promise.all([fetchManifestAlbums(), fetchBlogs()]);
  return albums.length > 0 && blogs.length > 0;
}

export async function listPublicContent(): Promise<PublicContentMetadata[]> {
  const [albums, blogs] = await Promise.all([fetchManifestAlbums(), fetchBlogs()]);
  const seen = new Set<string>();
  const content = [...albums.map(albumToContent), ...blogs.map((blog) => blogToContent(blog))];
  return content.filter((item) => {
    if (!item.title || !item.slug || seen.has(item.slug)) return false;
    seen.add(item.slug);
    return true;
  });
}
