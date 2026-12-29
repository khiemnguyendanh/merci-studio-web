import { NextResponse } from 'next/server';
import { publicVideos } from '@/lib/server/videos';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Danh sách video cho khách (vài KB). Dùng chung cache với trang /video dựng ở máy chủ.
export async function GET() {
  return NextResponse.json(
    { videos: await publicVideos() },
    { headers: { 'Cache-Control': 'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400' } }
  );
}
