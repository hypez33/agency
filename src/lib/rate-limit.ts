const WINDOW_MS = 60_000;
const MAX_REQUESTS = 5;

const bucket = new Map<string, { count: number; expires: number }>();

export function rateLimit(ip: string | null | undefined) {
  if (!ip) return { success: true };

  const now = Date.now();
  const entry = bucket.get(ip);

  if (!entry || entry.expires < now) {
    bucket.set(ip, { count: 1, expires: now + WINDOW_MS });
    return { success: true };
  }

  entry.count += 1;

  if (entry.count > MAX_REQUESTS) {
    return {
      success: false,
      retryAfter: Math.ceil((entry.expires - now) / 1000),
    };
  }

  bucket.set(ip, entry);
  return { success: true };
}
