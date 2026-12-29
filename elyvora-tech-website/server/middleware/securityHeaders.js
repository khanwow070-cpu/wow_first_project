import env from "../config/env.js";

// Helmet-style security headers, hand-rolled so no new dependency is
// needed. This is an API server: responses are JSON or stored files,
// never HTML pages, so a locked-down CSP is safe here. The website
// itself is served by Vite/hosting and needs its own headers there.
export function securityHeaders(req, res, next) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "no-referrer");
  res.setHeader("Cross-Origin-Opener-Policy", "same-origin");
  // Stored files are embedded by the website from another origin
  // (<img src="http://host:8787/api/files/1">), so only that route may
  // be embedded cross-origin. The CSP sandbox also neutralises any
  // script inside an uploaded SVG when it is opened directly.
  if (req.path.startsWith("/api/files/")) {
    res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
    res.setHeader("Content-Security-Policy", "default-src 'none'; sandbox");
  } else {
    res.setHeader("Cross-Origin-Resource-Policy", "same-origin");
    res.setHeader("Content-Security-Policy", "default-src 'none'; frame-ancestors 'none'");
  }
  res.setHeader(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=(), payment=(), usb=()"
  );
  // HSTS only makes sense over HTTPS; sending it on plain-http
  // localhost would be ignored by browsers but confusing in audits.
  if (env.isProduction && (req.secure || req.headers["x-forwarded-proto"] === "https")) {
    res.setHeader("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
  }
  // Authenticated and account responses must never be cached by a
  // shared proxy or the browser back-forward cache.
  if (
    req.path.startsWith("/api/admin") ||
    req.path.startsWith("/api/auth") ||
    req.path.startsWith("/api/dashboard") ||
    req.path.startsWith("/api/notifications") ||
    req.path.startsWith("/api/activity-logs") ||
    req.path.startsWith("/api/services")
  ) {
    res.setHeader("Cache-Control", "no-store");
  }
  next();
}
