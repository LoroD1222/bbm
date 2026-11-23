const requestLog = new Map<string, number[]>()

export async function readJsonBody<T>(request: Request, maxBytes = 12_000): Promise<T> {
  const declaredSize = Number(request.headers.get('content-length') ?? 0)
  if (declaredSize > maxBytes) throw new Error('PAYLOAD_TOO_LARGE')

  const raw = await request.text()
  if (new TextEncoder().encode(raw).byteLength > maxBytes) throw new Error('PAYLOAD_TOO_LARGE')

  const parsed: unknown = JSON.parse(raw)
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('INVALID_PAYLOAD')
  return parsed as T
}

export function requestAddress(request: Request) {
  return request.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
    || request.headers.get('cf-connecting-ip')?.trim()
    || 'unknown'
}

/** Best-effort local guard. Configure a platform/WAF rate limit for distributed production enforcement. */
export function isRateLimited(key: string, limit = 5, windowMs = 10 * 60 * 1000) {
  const now = Date.now()
  const recent = (requestLog.get(key) ?? []).filter((timestamp) => now - timestamp < windowMs)
  if (recent.length >= limit) return true
  recent.push(now)
  requestLog.set(key, recent)
  return false
}
