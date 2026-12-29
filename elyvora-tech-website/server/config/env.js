import path from "node:path";
import { fileURLToPath } from "node:url";
import crypto from "node:crypto";
import dotenv from "dotenv";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
dotenv.config({ path: path.join(rootDir, ".env") });

const isProduction = process.env.NODE_ENV === "production";

// Secrets that have shipped in examples or old defaults are public
// knowledge, so they must never sign real sessions.
const KNOWN_WEAK_SECRETS = new Set([
  "codecraft-dev-secret-change-me",
  "change-me",
  "changeme",
  "secret",
  "your-secret",
  "replace-with-a-long-random-secret",
  "change-this-secret",
]);

function resolveJwtSecret() {
  const configured = String(process.env.JWT_SECRET || "").trim();
  const strong = configured.length >= 32 && !KNOWN_WEAK_SECRETS.has(configured);
  if (strong) return configured;
  if (isProduction) {
    // Fail fast: a public deployment must not run with a guessable
    // signing key, because anyone could then forge an admin session.
    throw new Error(
      "JWT_SECRET is missing or too weak. Set a long random JWT_SECRET (32+ characters) in .env before starting in production."
    );
  }
  // Local development keeps working without setup, but with a random
  // per-start secret instead of a known one. Sessions simply need a
  // fresh sign-in after each API restart until JWT_SECRET is set.
  console.warn(
    "[security] JWT_SECRET is missing or weak. Using a temporary random secret for this run; set a long random JWT_SECRET in .env so sessions survive restarts."
  );
  return crypto.randomBytes(48).toString("hex");
}

const dbName = process.env.DB_NAME || "codecraft";
if (!/^[A-Za-z0-9_]+$/.test(dbName)) {
  // The name is interpolated into CREATE DATABASE in db/init.js, so it
  // is restricted to plain identifier characters.
  throw new Error("DB_NAME may only contain letters, numbers and underscores.");
}

const appUrl = (process.env.APP_URL || "http://localhost:5173").replace(/\/+$/, "");
try {
  const parsed = new URL(appUrl);
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") throw new Error("protocol");
} catch {
  throw new Error("APP_URL must be a valid http:// or https:// URL.");
}

// TRUST_PROXY: only enable behind a reverse proxy you control, so
// X-Forwarded-For cannot be spoofed to dodge rate limits. Accepts
// "true" or a hop count such as "1".
function resolveTrustProxy() {
  const raw = String(process.env.TRUST_PROXY || "").trim().toLowerCase();
  if (!raw || raw === "false") return false;
  if (raw === "true") return true;
  const hops = Number(raw);
  return Number.isInteger(hops) && hops > 0 ? hops : false;
}

const env = {
  isProduction,
  port: Number(process.env.PORT || 8787),
  trustProxy: resolveTrustProxy(),
  // Loopback CORS origins are a local-development convenience. In
  // production they stay off unless explicitly re-enabled, so a random
  // local app on a visitor's machine cannot call the live API.
  allowLocalhostOrigins:
    process.env.ALLOW_LOCALHOST_ORIGINS === "true" ||
    (!isProduction && process.env.ALLOW_LOCALHOST_ORIGINS !== "false"),
  // Public base URL of this API, used for uploaded-file URLs. When
  // unset, the request Host is used after a sanity check.
  apiPublicUrl: String(process.env.API_PUBLIC_URL || "").trim().replace(/\/+$/, ""),
  db: {
    host: process.env.DB_HOST || "127.0.0.1",
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    name: dbName,
    // Cloud databases (TiDB Cloud etc.) require a TLS connection;
    // local MySQL/MariaDB does not, so this stays off unless DB_SSL=true.
    ssl: process.env.DB_SSL === "true",
  },
  jwtSecret: resolveJwtSecret(),
  admin: {
    name: process.env.ADMIN_NAME || "ElyvoraTech Admin",
    email: (process.env.ADMIN_EMAIL || "admin@elyvora.local").trim().toLowerCase(),
    // Only used to create the very first admin account when the admins
    // table is empty (see db/seed/index.js). It is never re-applied to
    // an existing account.
    password: process.env.ADMIN_PASSWORD || "",
    passwordIsDefault:
      !process.env.ADMIN_PASSWORD ||
      ["admin12345", "change-this-password"].includes(process.env.ADMIN_PASSWORD),
  },
  appUrl,
  mail: {
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT || 465),
    user: process.env.SMTP_USER || "",
    pass: process.env.SMTP_PASS || "",
  },
  allowedOrigins: (process.env.ALLOWED_ORIGINS || "")
    .split(",")
    .map((o) => o.trim().replace(/\/+$/, ""))
    .filter(Boolean),
};

export default env;
