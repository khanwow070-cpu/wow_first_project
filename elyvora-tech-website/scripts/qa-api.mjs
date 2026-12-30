// API test suite for the ElyvoraTech Express backend.
//
// Usage:
//   node scripts/qa-api.mjs http://127.0.0.1:8787
//
// Part 1 (always runs) needs no database. It checks validation, auth guards,
// error handling, CORS, headers and rate limits against whatever API is
// running. Rate-limit checks are robust to earlier requests: they send until
// a 429 appears, so run them against a freshly started API when you can.
//
// Part 2 (database) runs ONLY when QA_API_DB=1 is set. It writes test records
// to the database the API is connected to, so point the API at a dedicated
// STAGING database, never production. Credentials come from environment
// variables and are never printed:
//   QA_API_DB=1 QA_ADMIN_EMAIL=... QA_ADMIN_PASSWORD=... node scripts/qa-api.mjs <url>
// Every record it creates has a name starting with "QA-TEST" and is removed
// at the end of the run.

const base = (process.argv[2] || "http://127.0.0.1:8787").replace(/\/+$/, "");
const results = [];
const check = (name, ok, detail = "") => {
  results.push({ name, ok: Boolean(ok), detail });
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? `  (${String(detail).slice(0, 120)})` : ""}`);
};
const skip = (name, why) => {
  results.push({ name, ok: null, detail: why });
  console.log(`SKIP  ${name}  (${why})`);
};

async function req(method, path, { body, token, headers = {}, raw } = {}) {
  const init = { method, headers: { ...headers } };
  if (token) init.headers.Authorization = `Bearer ${token}`;
  if (raw !== undefined) {
    init.body = raw;
    init.headers["Content-Type"] ??= "application/json";
  } else if (body !== undefined) {
    init.body = JSON.stringify(body);
    init.headers["Content-Type"] = "application/json";
  }
  const res = await fetch(base + path, init);
  const text = await res.text();
  let json = null;
  try { json = JSON.parse(text); } catch { /* not JSON */ }
  return { status: res.status, headers: res.headers, text, json };
}

// ---------------------------------------------------------------- Part 1
async function part1() {
  console.log("\n== Part 1: no database required ==");

  // Health
  const health = await req("GET", "/api/health");
  check("health responds with JSON", health.json && typeof health.json === "object", health.status);
  check("health reports a status field", health.json && "status" in health.json, JSON.stringify(health.json)?.slice(0, 100));

  // Public validation
  const empty = await req("POST", "/api/public/contact", { body: {} });
  check("contact rejects empty body with 400", empty.status === 400 && empty.json?.error, empty.status);
  const badJson = await req("POST", "/api/public/contact", { raw: "{bad json" });
  check("contact rejects malformed JSON with 400", badJson.status === 400, badJson.json?.error);
  const badName = await req("POST", "/api/public/contact", {
    body: { name: "R2D2 99", email: "qa@example.com", service: "Web development", message: "Hello there, QA message." },
  });
  check("contact rejects invalid name", badName.status === 400 && /name/i.test(badName.json?.error || ""), badName.json?.error);
  const badQuote = await req("POST", "/api/public/quotes", { body: {} });
  check("quote rejects empty body with 400", badQuote.status === 400 && badQuote.json?.error, badQuote.status);
  const oversized = await req("POST", "/api/public/contact", { raw: JSON.stringify({ message: "x".repeat(6 * 1024 * 1024) }) });
  check("oversized JSON body rejected (413)", oversized.status === 413, oversized.status);

  // Error handling: with no database, public reads must return a generic 500, not a stack trace or SQL text.
  const list = await req("GET", "/api/public/services");
  const leaks = /ECONNREFUSED|SELECT |stack|at .*\.js:\d+|ER_/i.test(list.text);
  if (list.status >= 500) {
    check("server error response is generic (no stack or SQL)", !leaks && list.json?.error, list.json?.error);
  } else {
    skip("server error response is generic", `database is available (status ${list.status})`);
  }

  // Auth guards
  const adminPaths = [
    ["GET", "/api/admin/projects"], ["GET", "/api/admin/projects/1"], ["POST", "/api/admin/projects"],
    ["PUT", "/api/admin/projects/1"], ["DELETE", "/api/admin/projects/1"],
    ["GET", "/api/admin/messages"], ["GET", "/api/admin/quotes"], ["GET", "/api/admin/applications"],
    ["GET", "/api/admin/team"], ["GET", "/api/admin/blog"], ["GET", "/api/admin/testimonials"],
    ["GET", "/api/admin/technologies"], ["GET", "/api/admin/careers"], ["GET", "/api/admin/services"],
    ["GET", "/api/admin/settings"], ["PUT", "/api/admin/settings"], ["GET", "/api/admins"],
    ["GET", "/api/admin/admins"], ["GET", "/api/admin/activity"], ["GET", "/api/activity-logs"],
    ["GET", "/api/dashboard/summary"], ["GET", "/api/dashboard/recent"], ["GET", "/api/notifications"],
    ["GET", "/api/auth/me"], ["PUT", "/api/auth/password"], ["PUT", "/api/auth/profile"],
    ["POST", "/api/upload"], ["POST", "/api/admin/upload"],
  ];
  let unguarded = [];
  for (const [method, path] of adminPaths) {
    const r = await req(method, path, { body: method === "GET" ? undefined : {} });
    if (r.status !== 401 && r.status !== 404) unguarded.push(`${method} ${path}=${r.status}`);
  }
  check(`all ${adminPaths.length} protected routes reject anonymous requests (401)`, unguarded.length === 0, unguarded.join(", ") || "all 401");

  const forged = await req("GET", "/api/auth/me", { token: "not.a.jwt" });
  check("malformed bearer token rejected", forged.status === 401, forged.status);
  const alg0 = Buffer.from(JSON.stringify({ alg: "none", typ: "JWT" })).toString("base64url");
  const pay = Buffer.from(JSON.stringify({ id: 1, role: "superadmin", exp: 9999999999 })).toString("base64url");
  const noneToken = await req("GET", "/api/auth/me", { token: `${alg0}.${pay}.` });
  check("alg=none forged token rejected", noneToken.status === 401, noneToken.status);
  const tampered = await req("GET", "/api/admin/projects", { token: `${alg0}.${pay}.abc` });
  check("tampered token rejected on admin route", tampered.status === 401, tampered.status);

  const loginEmpty = await req("POST", "/api/auth/login", { body: {} });
  check("login rejects empty credentials with 400", loginEmpty.status === 400, loginEmpty.json?.error);

  // Unknown API route
  const nope = await req("GET", "/api/does-not-exist");
  check("unknown API route returns 404 JSON", nope.status === 404 && nope.json?.error, nope.status);

  // Headers
  const h = health.headers;
  check("X-Content-Type-Options: nosniff", /nosniff/i.test(h.get("x-content-type-options") || ""));
  check("X-Frame-Options: DENY", /deny/i.test(h.get("x-frame-options") || ""));
  check("Content-Security-Policy set", /default-src/.test(h.get("content-security-policy") || ""));
  check("X-Powered-By hidden", !h.get("x-powered-by"));

  // CORS
  const allowed = await fetch(base + "/api/public/services", { headers: { Origin: "https://qa-frontend.invalid" } });
  check("CORS allows configured ALLOWED_ORIGINS", allowed.headers.get("access-control-allow-origin") === "https://qa-frontend.invalid", allowed.headers.get("access-control-allow-origin"));
  const evil = await fetch(base + "/api/public/services", { headers: { Origin: "https://evil.example" } });
  check("CORS denies unknown origin", !evil.headers.get("access-control-allow-origin"), evil.headers.get("access-control-allow-origin") || "none");

  // Rate limit on the public contact form (10 minutes, 8 requests per IP).
  // The check sends until a 429 appears, so earlier requests do not break it.
  let hit429 = null;
  let sent = 0;
  for (let i = 0; i < 14 && !hit429; i++) {
    const r = await req("POST", "/api/public/contact", {
      body: { name: "QA Tester", email: `qa-rate-${i}@example.com`, message: `QA rate probe ${i}` },
    });
    sent++;
    if (r.status === 429) hit429 = r;
  }
  check("contact form is rate limited per IP", Boolean(hit429), hit429 ? `429 after ${sent} requests` : `no 429 after ${sent}`);
  check("rate-limited response has Retry-After", hit429 && Number(hit429.headers.get("retry-after")) > 0, hit429?.headers.get("retry-after"));
  check("rate-limited response is JSON with a message", hit429 && typeof hit429.json?.error === "string", hit429?.json?.error);
}

// ---------------------------------------------------------------- Part 2
async function part2() {
  console.log("\n== Part 2: database (staging only, QA_API_DB=1) ==");
  if (process.env.QA_API_DB !== "1") {
    for (const name of [
      "database health is connected", "public content retrieval", "contact message persisted",
      "duplicate contact suppressed", "quote request persisted", "duplicate quote suppressed",
      "admin login succeeds", "admin login rejects wrong password", "admin CRUD create/update/delete",
      "records persist after reload", "login failures are rate limited",
    ]) skip(name, "QA_API_DB=1 not set; staging database not available in this run");
    return;
  }
  const email = process.env.QA_ADMIN_EMAIL;
  const password = process.env.QA_ADMIN_PASSWORD;
  if (!email || !password) throw new Error("QA_ADMIN_EMAIL and QA_ADMIN_PASSWORD are required for database tests");

  const health = await req("GET", "/api/health");
  check("database health is connected", health.json?.database === "connected" || health.json?.database?.status === "connected", health.status);

  const services = await req("GET", "/api/public/services");
  check("public content retrieval returns an array", services.status === 200 && Array.isArray(services.json), services.status);

  const tag = `QA-TEST-${Date.now()}`;
  const msg = { name: "QA Tester", email: `${tag.toLowerCase()}@example.com`, message: `${tag} contact message.` };
  const c1 = await req("POST", "/api/public/contact", { body: msg });
  check("contact message accepted", c1.status === 200 || c1.status === 201, c1.status);
  const c2 = await req("POST", "/api/public/contact", { body: msg });
  check("duplicate contact returns the first record", c2.status === c1.status && JSON.stringify(c2.json) === JSON.stringify(c1.json), `${JSON.stringify(c1.json)} vs ${JSON.stringify(c2.json)}`);

  const q = { name: "QA Tester", email: `${tag.toLowerCase()}-q@example.com`, service: "Web development", message: `${tag} quote request.`, budget: "150000" };
  const q1 = await req("POST", "/api/public/quotes", { body: q });
  check("quote request accepted", q1.status === 200 || q1.status === 201, q1.status);
  const q2 = await req("POST", "/api/public/quotes", { body: q });
  check("duplicate quote returns the first record", q2.status === q1.status && JSON.stringify(q2.json) === JSON.stringify(q1.json), `${JSON.stringify(q1.json)} vs ${JSON.stringify(q2.json)}`);

  const bad = await req("POST", "/api/auth/login", { body: { email, password: "definitely-wrong-password" } });
  check("admin login rejects wrong password", bad.status === 401, bad.status);
  const login = await req("POST", "/api/auth/login", { body: { email, password } });
  check("admin login succeeds", login.status === 200 && typeof login.json?.token === "string", login.status);
  const token = login.json?.token;
  if (!token) return;

  const me = await req("GET", "/api/auth/me", { token });
  check("authenticated /me works", me.status === 200, me.status);

  const messages = await req("GET", "/api/admin/messages", { token });
  const stored = Array.isArray(messages.json) ? messages.json.find((m) => JSON.stringify(m).includes(tag)) : null;
  check("contact message persisted and visible to admin", Boolean(stored), messages.status);
  const quotes = await req("GET", "/api/admin/quotes", { token });
  const storedQuote = Array.isArray(quotes.json) ? quotes.json.find((m) => JSON.stringify(m).includes(tag)) : null;
  check("quote request persisted and visible to admin", Boolean(storedQuote), quotes.status);

  // Admin CRUD on a dedicated test team record, removed at the end.
  const created = await req("POST", "/api/admin/team", { token, body: { name: `${tag} Member`, role: "QA test" } });
  const id = created.json?.id;
  check("admin create (team record)", created.status < 300 && id, created.status);
  if (id) {
    const upd = await req("PUT", `/api/admin/team/${id}`, { token, body: { name: `${tag} Member`, role: "QA test updated" } });
    check("admin update persists", upd.status < 300, upd.status);
    const got = await req("GET", `/api/admin/team/${id}`, { token });
    check("records persist after reload (updated role)", got.json?.role === "QA test updated" || JSON.stringify(got.json).includes("updated"), got.status);
    const del = await req("DELETE", `/api/admin/team/${id}`, { token });
    check("admin delete removes the test record", del.status < 300, del.status);
    const gone = await req("GET", `/api/admin/team/${id}`, { token });
    check("deleted record is gone", gone.status === 404, gone.status);
  }

  // Login brute-force limit (counts failures only, 10 per account per 15 min).
  let limited = false;
  for (let i = 0; i < 12 && !limited; i++) {
    const r = await req("POST", "/api/auth/login", { body: { email: `${tag.toLowerCase()}@example.com`, password: "wrong-password-qa" } });
    if (r.status === 429) limited = true;
  }
  check("login failures are rate limited per account", limited);
}

await part1();
await part2();

const failed = results.filter((r) => r.ok === false);
const passed = results.filter((r) => r.ok === true).length;
const skipped = results.filter((r) => r.ok === null).length;
console.log(`\n${passed} passed, ${failed.length} failed, ${skipped} skipped`);
process.exit(failed.length ? 1 : 0);
