interface KVNamespaceLike {
  get(key: string, type: 'text' | 'json'): Promise<unknown>;
  put(key: string, value: string): Promise<void>;
}

interface PagesEnv {
  ACTIVITY_KV?: KVNamespaceLike;
  ACTIVITY_SYNC_TOKEN?: string;
}

interface ContextLike {
  request: Request;
  env: PagesEnv;
}

type NormalizedStatus = 'verified' | 'refunded' | 'failed' | 'pending';

interface AttemptEntry {
  date: string;
  status: NormalizedStatus;
}

interface ActivitySnapshot {
  updatedAt: string;
  maxSlots: number;
  summary: {
    verified: number;
    refunded: number;
    failed: number;
    pending: number;
  };
  attempts: AttemptEntry[];
}

const VALID_STATUSES = new Set<string>(['verified', 'success', 'refunded', 'failed', 'pending']);

function normalizeStatus(raw: unknown): NormalizedStatus {
  if (raw === 'verified' || raw === 'success') return 'verified';
  if (raw === 'refunded') return 'refunded';
  if (raw === 'failed') return 'failed';
  return 'pending';
}

async function constantTimeEqual(a: string, b: string): Promise<boolean> {
  const enc = new TextEncoder();
  const [ha, hb] = await Promise.all([
    crypto.subtle.digest('SHA-256', enc.encode(a)),
    crypto.subtle.digest('SHA-256', enc.encode(b)),
  ]);
  const va = new Uint8Array(ha);
  const vb = new Uint8Array(hb);
  let diff = 0;
  for (let i = 0; i < va.length; i += 1) {
    diff |= (va[i] ?? 0) ^ (vb[i] ?? 0);
  }
  return diff === 0 && a.length > 0 && b.length > 0;
}

function sanitizeSnapshot(raw: unknown): ActivitySnapshot | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  if (!Array.isArray(obj.attempts)) return null;

  const attempts: AttemptEntry[] = [];
  for (const item of obj.attempts.slice(-50)) {
    if (!item || typeof item !== 'object') return null;
    const entry = item as Record<string, unknown>;
    if (typeof entry.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(entry.date)) return null;
    if (typeof entry.status !== 'string' || !VALID_STATUSES.has(entry.status)) return null;
    attempts.push({ date: entry.date, status: normalizeStatus(entry.status) });
  }

  const summary = attempts.reduce(
    (acc, a) => {
      acc[a.status] += 1;
      return acc;
    },
    { verified: 0, refunded: 0, failed: 0, pending: 0 }
  );

  const updatedAt =
    typeof obj.updatedAt === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(obj.updatedAt)
      ? obj.updatedAt
      : new Date(Date.now() + 7 * 3600 * 1000).toISOString().slice(0, 10);

  return {
    updatedAt,
    maxSlots: 50,
    summary,
    attempts,
  };
}

export async function onRequestGet(context: ContextLike): Promise<Response> {
  const { env } = context;
  if (!env.ACTIVITY_KV) {
    return Response.json(
      { ok: false, fallback: true },
      { status: 200, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const cached = await env.ACTIVITY_KV.get('snapshot', 'json');
  const sanitized = sanitizeSnapshot(cached);
  if (!sanitized) {
    return Response.json(
      { ok: false, fallback: true },
      { status: 200, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  return Response.json(sanitized, {
    status: 200,
    headers: {
      'Cache-Control': 'public, max-age=30, s-maxage=30',
    },
  });
}

export async function onRequestPost(context: ContextLike): Promise<Response> {
  const { request, env } = context;
  if (!env.ACTIVITY_KV || !env.ACTIVITY_SYNC_TOKEN) {
    return Response.json({ ok: false, error: 'Activity KV/token not configured' }, { status: 503 });
  }

  const auth = request.headers.get('Authorization') || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
  if (!(await constantTimeEqual(token, env.ACTIVITY_SYNC_TOKEN))) {
    return Response.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: 'Invalid JSON' }, { status: 400 });
  }

  const sanitized = sanitizeSnapshot(body);
  if (!sanitized) {
    return Response.json({ ok: false, error: 'Invalid snapshot payload' }, { status: 400 });
  }

  await env.ACTIVITY_KV.put('snapshot', JSON.stringify(sanitized));
  return Response.json({
    ok: true,
    count: sanitized.attempts.length,
    updatedAt: sanitized.updatedAt,
  });
}
