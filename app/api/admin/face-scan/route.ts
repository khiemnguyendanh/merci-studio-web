import { ApiError, errorResponse, requireAdmin } from '@/lib/server/api-security';
import { claimScan, enqueueFaceScan, finishScan, localScanPath, scanStatus } from '@/lib/server/face-scan-queue';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const DRIVE_ID_RE = /^[a-zA-Z0-9_-]{10,200}$/;
const agentOk = (request: Request) => process.env.FACE_AGENT_KEY && request.headers.get('x-agent-key') === process.env.FACE_AGENT_KEY;
const cleanId = (value: unknown) => {
  const id = String(value || '').trim();
  if (!DRIVE_ID_RE.test(id)) throw new ApiError(400, 'folderId không hợp lệ.');
  return id;
};

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    if (url.searchParams.get('action') === 'claim') {
      if (!agentOk(request)) throw new ApiError(401, 'Sai khóa agent.');
      return Response.json({ job: await claimScan() });
    }
    await requireAdmin(request);
    return Response.json({ job: await scanStatus(cleanId(url.searchParams.get('folderId'))) });
  } catch (error) { return errorResponse(error); }
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({})) as Record<string, unknown>;
    const action = String(body.action || '');
    if (action === 'done') {
      if (!agentOk(request)) throw new ApiError(401, 'Sai khóa agent.');
      return Response.json(await finishScan(cleanId(body.folderId), Boolean(body.ok), String(body.detail || '').slice(0, 300), Number(body.people) || 0, Number(body.faceCount) || 0));
    }
    const admin = await requireAdmin(request);
    if (action !== 'enqueue') throw new ApiError(400, 'action không hợp lệ.');
    const folderId = cleanId(body.folderId);
    const sourcePath = localScanPath(body.sourcePath);
    return Response.json(await enqueueFaceScan(folderId, sourcePath, String(admin.email || admin.uid), String(body.requestId || '').slice(0, 100)));
  } catch (error) { return errorResponse(error); }
}
