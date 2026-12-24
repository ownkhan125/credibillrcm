/*
  lib/rateLimit.js – counts requests per key in a time window, in memory.
  Usage:
    const limiter = createRateLimiter({ limit: 5, windowMs: 600000 });
    if (!limiter.allow(ip)) return tooMany();
*/
export function createRateLimiter({ limit, windowMs }) {
  const hits = new Map();

  return {
    allow(key) {
      const now = Date.now();
      const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);
      if (recent.length >= limit) {
        hits.set(key, recent);
        return false;
      }
      recent.push(now);
      hits.set(key, recent);
      // Forget keys that are quiet, so the map does not grow forever.
      if (hits.size > 5000) {
        for (const [oldKey, times] of hits) {
          if (times.every((time) => now - time >= windowMs)) hits.delete(oldKey);
        }
      }
      return true;
    },
  };
}
