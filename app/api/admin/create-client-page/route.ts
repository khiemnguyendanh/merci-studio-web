import { ApiError, errorResponse, requireAdmin } from '@/lib/server/api-security';
import { adminDb } from '@/lib/server/firebase-admin';
import { enqueueFaceScan, localScanPath } from '@/lib/server/face-scan-queue';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// API tích hợp cho MERCI AUTO DRIVE: sau khi app desktop upload JPG lên Drive,
// app gọi endpoint này bằng Firebase ID token của admin để tạo trang chọn ảnh.
// Không nhận service-account key từ desktop.

const DRIVE_ID_RE = /^[a-zA-Z0-9_-]{10,200}$/;

// The Firebase Web API key is public configuration (it is already embedded in
// the website bundle). The desktop app asks for it instead of shipping a
// second copy in an installer.
export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    if (url.searchParams.get('config') === '1') {
      const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY || '';
      if (!apiKey) throw new ApiError(503, 'Thiếu Firebase Web API key.');
      return Response.json({ apiKey });
    }
    const token = await requireAdmin(request);
    return Response.json({ uid: token.uid, email: String(token.email || '') });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function POST(request: Request) {
  try {
    const token = await requireAdmin(request);
    const body = await request.json().catch(() => ({})) as Record<string, unknown>;
    const folderId = String(body.folderId || '').trim();
    const folderName = String(body.folderName || '').trim().slice(0, 200) || 'Album chọn ảnh';
    const sourcePath = localScanPath(body.sourcePath);
    if (!DRIVE_ID_RE.test(folderId)) throw new ApiError(400, 'folderId Google Drive không hợp lệ.');
    if (sourcePath && !/^[a-zA-Z]:[\\/]|^\\\\/.test(sourcePath)) throw new ApiError(400, 'Đường dẫn ảnh trên máy không hợp lệ.');

    const pageKey = folderId;
    const now = Date.now();
    const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.mercistudio.net').replace(/\/+$/, '');
    const link = `${siteUrl}?folder=${encodeURIComponent(folderId)}`;
    const ref = adminDb.collection('client_pages').doc(pageKey);
    const existing = await ref.get();
    const old = existing.data() || {};
    const folders = [{
      id: folderId,
      name: folderName,
      source: `https://drive.google.com/drive/folders/${folderId}`
    }];

    await ref.set({
      folderId,
      folderIds: [folderId],
      folders,
      link,
      ownerUid: token.uid,
      ownerEmail: String(token.email || ''),
      title: folderName,
      imageCount: Number(body.imageCount || old.imageCount || 0),
      createdAt: old.createdAt || now,
      updatedAt: now
    }, { merge: true });

    // MERCI AUTO DRIVE runs the local scan itself after this request completes;
    // the queue remains available for scans started from the website's admin UI.
    if (body.enqueueFaceScan !== false) {
      await enqueueFaceScan(folderId, sourcePath, String(token.email || token.uid), String(body.requestId || '').slice(0, 100));
    }

    return Response.json({
      pageKey,
      link,
      folderId,
      folderName,
      imageCount: Number(body.imageCount || old.imageCount || 0)
    });
  } catch (error) {
    return errorResponse(error);
  }
}
