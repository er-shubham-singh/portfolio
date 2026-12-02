const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

const ipBuckets = new Map();

export function checkRateLimit(identifier) {
  const now = Date.now();
  const timestamps = ipBuckets.get(identifier) || [];
  const active = timestamps.filter((ts) => now - ts < WINDOW_MS);

  if (active.length >= MAX_REQUESTS) {
    const oldest = active[0];
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((WINDOW_MS - (now - oldest)) / 1000)
    );
    ipBuckets.set(identifier, active);
    return { allowed: false, retryAfterSeconds };
  }

  active.push(now);
  ipBuckets.set(identifier, active);

  // Prune stale buckets periodically to keep memory bounded
  if (ipBuckets.size > 500) {
    for (const [key, list] of ipBuckets.entries()) {
      if (list.every((ts) => now - ts >= WINDOW_MS)) {
        ipBuckets.delete(key);
      }
    }
  }

  return { allowed: true, retryAfterSeconds: 0 };
}
