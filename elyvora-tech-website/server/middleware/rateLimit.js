// In-memory rate limiter (no extra dependency). Counts are per process,
// so limits reset on restart and are not shared between multiple API
// instances; that is acceptable for this single-server deployment and
// still stops credential stuffing and form spam from one source.
// Behind a reverse proxy, set TRUST_PROXY in .env so req.ip is the real
// client address instead of the proxy's (see config/env.js).

const buckets = new Map();

// Periodically drop expired buckets so the map cannot grow forever
// under a flood of distinct keys.
const sweep = setInterval(() => {
  const now = Date.now();
  for (const [key, bucket] of buckets) {
    if (bucket.resetAt <= now) buckets.delete(key);
  }
}, 60_000);
sweep.unref?.();

function clientKey(req, extra) {
  const ip = req.ip || req.socket?.remoteAddress || "unknown";
  return extra ? `${ip}|${extra}` : ip;
}

// Options:
//   windowMs  length of the counting window
//   max       requests allowed per key inside the window
//   key       optional fn(req) returning an extra key part (e.g. email)
//   countWhen optional fn(statusCode) deciding whether a finished
//             response counts (login uses it to count failures only)
//   message   error text sent with the 429
export function rateLimit({ windowMs, max, key, countWhen, message }) {
  const name = `${windowMs}:${max}:${message || ""}`;
  return (req, res, next) => {
    const extra = key ? String(key(req) || "").trim().toLowerCase().slice(0, 254) : "";
    const bucketKey = `${name}|${clientKey(req, extra)}`;
    const now = Date.now();
    let bucket = buckets.get(bucketKey);
    if (!bucket || bucket.resetAt <= now) {
      bucket = { count: 0, resetAt: now + windowMs };
      buckets.set(bucketKey, bucket);
    }
    if (bucket.count >= max) {
      const retryAfter = Math.max(1, Math.ceil((bucket.resetAt - now) / 1000));
      res.setHeader("Retry-After", String(retryAfter));
      return res.status(429).json({
        error: message || "Too many requests. Please wait a little and try again.",
      });
    }
    if (countWhen) {
      res.on("finish", () => {
        if (countWhen(res.statusCode)) bucket.count += 1;
      });
    } else {
      bucket.count += 1;
    }
    return next();
  };
}

// Key helper: the submitted email, so limits follow the targeted
// account as well as the source address.
export function emailKey(req) {
  return String(req.body?.email || "");
}
