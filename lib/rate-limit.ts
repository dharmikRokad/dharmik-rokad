const WINDOW_MS = 60 * 60 * 1000; // 1 hour
const MAX_REQUESTS = 5;

const ipHits = new Map<string, number[]>();

export function checkRateLimit(ip: string): {
  allowed: boolean;
  remaining: number;
} {
  const now = Date.now();
  const windowStart = now - WINDOW_MS;
  const recent = (ipHits.get(ip) ?? []).filter((ts) => ts > windowStart);

  if (recent.length >= MAX_REQUESTS) {
    ipHits.set(ip, recent);
    return { allowed: false, remaining: 0 };
  }

  recent.push(now);
  ipHits.set(ip, recent);
  return { allowed: true, remaining: MAX_REQUESTS - recent.length };
}
