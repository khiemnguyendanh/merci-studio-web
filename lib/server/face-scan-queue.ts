import { getCloudflareContext } from '@opennextjs/cloudflare';
import { ApiError } from './api-security';

type Job = { folderId: string; status: 'queued' | 'running' | 'done' | 'error'; requestedAt: number;
  requestId?: string; sourcePath?: string; startedAt?: number; finishedAt?: number; detail?: string;
  people?: number; faceCount?: number; by?: string };
type Queue = { jobs: Job[] };
const KEY = 'faces/queue.json';
const STALE = 30 * 60 * 1000;

export function localScanPath(value: unknown) {
  if (value == null || value === '') return '';
  if (typeof value !== 'string' || value.length > 1000 || !/^[a-z]:[\\/]/i.test(value.trim()) || /[\u0000-\u001f]/.test(value)) {
    throw new ApiError(400, 'Đường dẫn phải là thư mục cục bộ trên máy studio.');
  }
  return value.trim();
}

const bytes = (s: string) => Uint8Array.from(atob(s), c => c.charCodeAt(0));
function base64(data: Uint8Array) {
  let s = '';
  for (const b of data) s += String.fromCharCode(b);
  return btoa(s);
}

// The photo bucket has a public delivery domain. Keep local paths and links to
// customer galleries private; only the authenticated Worker/agent APIs see them.
async function queueKey() {
  const secret = process.env.FACE_AGENT_KEY;
  if (!secret) throw new ApiError(503, 'Chưa cấu hình agent quét mặt.');
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`merci/face-queue/v1:${secret}`));
  return crypto.subtle.importKey('raw', hash, 'AES-GCM', false, ['encrypt', 'decrypt']);
}

async function decode(raw: string): Promise<Queue> {
  const data = JSON.parse(raw);
  if (Array.isArray(data.jobs)) return { jobs: data.jobs }; // migrate existing jobs on the next write
  if (data.v !== 1) throw new ApiError(503, 'Không đọc được hàng đợi quét mặt.');
  const clear = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes(data.iv) }, await queueKey(), bytes(data.ciphertext));
  const q: Queue = JSON.parse(new TextDecoder().decode(clear));
  if (!Array.isArray(q.jobs)) throw new ApiError(503, 'Hàng đợi quét mặt không hợp lệ.');
  return q;
}

async function access<T>(change: (queue: Queue) => { value: T; write?: boolean }): Promise<T> {
  const { env } = await getCloudflareContext({ async: true });
  const bucket = (env as unknown as { PHOTOS?: R2Bucket }).PHOTOS;
  if (!bucket) throw new ApiError(503, 'Chưa gắn kho R2 cho Worker.');
  for (let n = 0; n < 6; n++) {
    const obj = await bucket.get(KEY);
    const q: Queue = obj ? await decode(await obj.text()) : { jobs: [] };
    const { value, write } = change(q);
    if (!write) return value;
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const cipher = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await queueKey(), new TextEncoder().encode(JSON.stringify(q)));
    const ok = await bucket.put(KEY, JSON.stringify({ v: 1, iv: base64(iv), ciphertext: base64(new Uint8Array(cipher)) }), {
      onlyIf: obj ? { etagMatches: obj.etag } : new Headers({ 'If-None-Match': '*' }),
      httpMetadata: { contentType: 'application/json', cacheControl: 'no-store' }
    });
    if (ok) return value;
  }
  throw new ApiError(409, 'Hàng đợi vừa thay đổi. Vui lòng thử lại.');
}

export function enqueueFaceScan(folderId: string, sourcePath: string, by: string, requestId?: string) {
  return access(q => {
    const now = Date.now();
    const old = q.jobs.find(j => j.folderId === folderId);
    if (old && ((requestId && old.requestId === requestId) || old.status === 'queued' || (old.status === 'running' && now - (old.startedAt || 0) < STALE))) {
      return { value: { job: old, alreadyQueued: true } };
    }
    const job: Job = { folderId, sourcePath, by, requestId, requestedAt: now, status: 'queued' };
    const rest = q.jobs.filter(j => j.folderId !== folderId);
    q.jobs = [job, ...rest.filter(j => j.status === 'queued' || j.status === 'running'), ...rest.filter(j => j.status === 'error' || j.status === 'done').slice(0, 100)];
    return { value: { job, alreadyQueued: false }, write: true };
  });
}

export function scanStatus(folderId: string) { return access(q => ({ value: q.jobs.find(j => j.folderId === folderId) || null })); }
export function claimScan() {
  return access<{ folderId: string; sourcePath: string } | null>(q => {
    const now = Date.now();
    const job = q.jobs.filter(j => j.status === 'queued' || (j.status === 'running' && now - (j.startedAt || 0) > STALE)).sort((a, b) => a.requestedAt - b.requestedAt)[0];
    if (!job) return { value: null };
    Object.assign(job, { status: 'running', startedAt: now, detail: '' });
    return { value: { folderId: job.folderId, sourcePath: job.sourcePath || '' }, write: true };
  });
}
export function finishScan(folderId: string, ok: boolean, detail: string, people: number, faceCount: number) {
  return access(q => {
    const job = q.jobs.find(j => j.folderId === folderId);
    if (!job) throw new ApiError(404, 'Không có yêu cầu quét cho folder này.');
    Object.assign(job, { status: ok ? 'done' : 'error', finishedAt: Date.now(), detail, people, faceCount });
    return { value: { ok: true }, write: true };
  });
}
