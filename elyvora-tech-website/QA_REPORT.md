# ElyvoraTech website: QA, backend, security and performance report

Branch: `arena/fc668dc1-wow-first-project`.
This report covers the final backend and production verification pass. Earlier frontend, accessibility and performance results are kept below, updated where this pass changed them. Run `git log -1` for the final commit hash.

**Headline:** the frontend, API validation, auth guards, rate limits, SMTP delivery and dependency audit are verified in this sandbox. **Database persistence, duplicate suppression at the database layer, admin login, and admin CRUD are NOT verified.** No MySQL server and no staging database were available. The database test suite exists and is ready to run (section 4).

## 1. Summary of results

| Area | Result | Evidence |
| --- | --- | --- |
| TypeScript (`tsc --noEmit`) | Pass (exit 0) | run in this pass |
| Production build (`vite build`) | Pass (exit 0). Bundle output byte-identical to the previous build | `/tmp` build log; hashes unchanged |
| Dependency audit, production | 0 advisories | `npm audit --omit=dev` |
| Dependency audit, all (incl. dev) | **0 advisories** (was 1 low: esbuild) | `npm audit` after esbuild override (section 3.2) |
| Functional browser tests | **26 / 26 pass** | `scripts/qa-functional.mjs` |
| Route QA (9 widths, 162 loads) | 0 horizontal overflow, 0 hidden content, 0 unexpected errors | `scripts/qa-routes.mjs` |
| Accessibility (axe-core 4.14.1) | **30 / 30 OK**: 0 violations on 15 routes at 1440 and 390 px | axe run in this pass |
| Lighthouse, homepage, mobile | Performance 0.87 (earlier run 0.81), LCP 3.5 s, CLS 0, a11y 1.00, SEO 1.00, best practices 0.96 | `lh-run.mjs` |
| API suite, Part 1 (no DB) | **23 / 23 pass** on Node 20.20.2 and Node 22.22.3 | `scripts/qa-api.mjs` |
| API suite, Part 2 (database) | **11 skipped. NOT RUN.** Requires a staging database | `scripts/qa-api.mjs` with `QA_API_DB=1` |
| SMTP delivery (local sink) | **Pass**: positive 8/8, wrong-password rejection 2/2, on Node 20 and Node 22 | `scripts/qa-smtp-test.mjs` |
| MySQL persistence, duplicates, admin login/CRUD | **NOT RUN.** No database available | section 4 |
| Windows setup | **NOT RUN on Windows.** Instructions written from the documented commands; verify on a Windows machine | README section 11 |

## 2. Environment

- Sandbox: Linux, 2 cores, Node 22.22.3 (system) and Node 20.20.2 (installed from the npm registry for the backend test).
- Browser: headless Chromium (puppeteer-core). Lighthouse 12.8.2.
- No MySQL or MariaDB server, no Docker, apt blocked, conda-forge blocked. See section 4.
- No SMTP account. SMTP was tested against a local sink on `127.0.0.1` only (section 5).

## 3. Build, dependencies and Node version

### 3.1 Node version

- `package.json` now declares `"engines": { "node": "^20.19.0 || >=22.12.0" }`. This is the Vite 7.3.8 requirement, which the other upgraded packages also meet (`nodemailer` 11 and `react-router-dom` 7 need `>=20.0.0`; `mysql2` 3.27 needs `>=8`).
- Backend and frontend tests ran on **Node 20.20.2** and **Node 22.22.3**. Both pass the same checks.

### 3.2 esbuild advisory (GHSA-g7r4-m6w7-qqqr): fixed

- Advisory: esbuild `>=0.27.3 <0.28.1` allows an arbitrary file read **when running the development server on Windows**. The production build is not affected.
- Vite 7.3.8 declares `esbuild: ^0.27.0 || ^0.28.0`. The installed 0.27.7 was inside the vulnerable range. Moving to a patched 0.28.x stays inside Vite's own range, so it is not a Vite upgrade.
- Applied: `"overrides": { "esbuild": "0.28.2" }` in `package.json`. The lock diff touches only esbuild entries.
- Verification, done in a scratch copy first:
  - Type check: pass. Production build: pass, **output byte-identical** (same file hashes). Dev server: starts and transforms modules (HTTP 200 on the entry and on `App.tsx`).
  - Full audit: 0 vulnerabilities.
- Residual risk: none known for this advisory. Still avoid exposing any dev server to a network, which is good practice in any case.

### 3.3 Upgraded packages

| Package | Before | Now | Verified |
| --- | --- | --- | --- |
| `mysql2` | `^3.24.6` (advisory, high) | `^3.27.0` | Static review of every `execute()` and `query()` call site (section 6.3). Not run against a database. |
| `nodemailer` | `^6.9.16` (advisory, high) | `^11.4.1` (major) | SMTP delivery and auth failure verified against a local sink (section 5). |
| `react-router-dom` | `^7.18.4` (advisory, high) | `^7.18.8` | Route QA and functional tests on the production build. |
| `vite` | `7.3.2` | `7.3.8` (exact) | Build, dev server and tests. |
| `esbuild` | 0.27.7 (advisory, low) | 0.28.2 via override | Section 3.2. |

### 3.4 Build results

- `npx tsc --noEmit`: exit 0.
- `npx vite build`: exit 0. Entry JS 423.89 kB (139.55 kB gzip). Home chunk 31.48 kB (7.83 kB gzip). Public CSS 105.62 kB (23.67 kB gzip).
- `dist/` contains `images/` (hero and About WebP copies, founder photo, placeholder) and `brand/` (480 px logo WebP copies). Verified.
- Build from the extracted ZIP in a clean folder (`npm ci`, then `tsc`, then `vite build`): exit 0 for all three, with the same bundle hashes. See section 8.

### 3.5 Audit results

| Scope | Before this pass | After |
| --- | --- | --- |
| Production dependencies | 0 (after the phase-1 upgrades; was 5 before phase 1) | 0 |
| All dependencies | 1 low (esbuild) | **0** |

This is an audit of the dependency tree. It is **not a security certification**.

## 4. Database: NOT VERIFIED

### 4.1 What was checked for a database

- `which mysqld mysql mariadb docker`: none.
- Package managers: the PyPI `mariadb-binary` package is a client connector only. PyPI `testing-mysqld` is a wrapper that needs an existing `mysqld` binary. No npm or PyPI package in the sandbox provides a MySQL server binary.
- Connected services: the Supabase connector is **PostgreSQL**. This project uses MySQL-specific SQL (`ALTER TABLE ... ADD UNIQUE KEY`, `DATE_SUB(NOW(), INTERVAL ...)`, `ER_DUP_ENTRY`) and the `mysql2` driver. Pointing it at Supabase would be a database swap, which the brief forbids, so it was not used.
- No `.env` exists in the repository. No `DB_*`, `SMTP_*` or `SUPABASE_*` variables are set in the environment.

### 4.2 Database checks that were NOT run

These checks are written in `scripts/qa-api.mjs` (Part 2) but **have not run**:

- Database connectivity (`/api/health` reports `connected`).
- Public content retrieval from the database.
- Contact message persistence and visibility in the admin panel.
- Duplicate contact suppression (same email and message within 5 minutes returns the first record).
- Quote request persistence and visibility, and duplicate quote suppression.
- Admin login success and wrong-password rejection.
- Authenticated `/me`.
- Admin CRUD (create, update, read, delete) on a test team record, with the record removed afterwards.
- Records persisting across reloads.
- Login failures rate limited per account (counts only 401 responses, so it needs a working database).

### 4.3 Migration risk: read before the first start on any real database

`server/db/init.js` runs `CREATE TABLE IF NOT EXISTS` and then **`ALTER TABLE` statements on every start**. These add columns (for example `admins.permissions`, `admins.must_change_password`, `admins.token_version`, `blog_posts.content_blocks`, `team_members.portfolio_url`) and unique keys (`job_applications (job_id, email)`, `technologies.slug`, and per-table `slug` keys). Adding a unique key fails if duplicate rows already exist.

Consequences for the production database:

- Take a full backup before the first start of this code.
- Run the first start against a **staging copy** of the database and check the logs.
- Do not start the new API against the production database until the staging run succeeds.

Existing tables are not dropped. The code has no `DROP` or `TRUNCATE` statements in `server/` (checked by search).

### 4.4 Static checks of the SQL layer (done, not executed)

- Every `pool.execute()` call binds values with `?` placeholders (19 call sites). No `LIMIT ?` placeholder is used inside `execute()`, which avoids a known `mysql2` prepared-statement issue. `LIMIT` values are literal constants.
- Admin CRUD builds SQL identifiers (`table`, column names) only from `server/repositories/configs/*`, through `buildData()`, which whitelists keys against `config.columns`. Request-body keys that are not whitelisted are dropped. Values are bound as parameters. Search input is `LIKE`-escaped and bound.
- No user input reaches an identifier. This is a code-review finding, not a test result.

## 5. Email (SMTP)

### 5.1 What the mailer does

- `server/utils/mailer.js` creates a transport from `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`. It uses implicit TLS on port 465 and STARTTLS (`requireTLS`) on other ports, with `TLSv1.2` as the minimum.
- If `SMTP_USER` or `SMTP_PASS` is empty, no mail is sent. In development the reset link is printed to the console. In production an error is logged and the reset email is not sent.
- Password reset: a mail failure is caught and logged, and the response is identical to the unknown-email path. This prevents account enumeration.
- Admin notifications (`notifyAdmin`) never throw into the request path.

### 5.2 Results against a local SMTP sink

The sink (`scripts/qa-smtp-sink.mjs`, based on `smtp-server`) listens on `127.0.0.1:2525` and requires STARTTLS and AUTH. It only records messages. It sends nothing to the internet.

| Test | Node 20.20.2 | Node 22.22.3 |
| --- | --- | --- |
| Send through STARTTLS + AUTH | pass | pass |
| Exactly one message reaches the sink | pass | pass |
| Envelope recipient is the requested address | pass | pass |
| Authenticated as the configured sender | pass | pass |
| Subject is "ElyvoraTech Admin. Password Reset" | pass | pass |
| Reset link present in the body | pass | pass |
| From header is "ElyvoraTech <sender>" | pass | pass |
| Multipart text and HTML body | pass | pass |
| Wrong password is rejected (`535 Invalid username or password`) and surfaces an error | pass | pass |
| Rejected attempt delivers nothing | pass | pass |

Notes:

- The test process sets `NODE_TLS_REJECT_UNAUTHORIZED=0` **only** to trust the sink's self-signed certificate. Do not use that setting in production.
- **Not tested:** a real provider such as Gmail or a corporate SMTP server, real delivery to an inbox, or implicit TLS on port 465 (the sink only offers STARTTLS). Test these with a staging mailbox before go-live.

## 6. Backend and API

### 6.1 API suite, Part 1 (no database). Result: 23 / 23 on both Node versions

Covered:
- Health endpoint returns JSON and reports the database state.
- Public contact and quote endpoints reject an empty body (400), malformed JSON (400), an invalid name (400), and an oversized body (413).
- With the database down, public reads return a generic 500 with no stack trace and no SQL text.
- All 28 protected admin routes return 401 without a token. This covers the admin modules, settings, admins, activity, dashboard, notifications, `/auth/me`, `/auth/password`, `/auth/profile` and uploads.
- Malformed token, `alg: none` forged token, and tampered token are rejected (401).
- Login with empty credentials returns 400.
- Unknown API routes return 404 JSON.
- Security headers: `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Content-Security-Policy` present, `X-Powered-By` hidden.
- CORS allows the configured origin and denies an unknown origin (no `Access-Control-Allow-Origin` header).
- Contact form rate limit: 8 requests per 10 minutes per IP. The test sends until a 429 appears, so the exact count depends on how many requests the same API process already counted. The 429 has `Retry-After` and a JSON message.

Run it:

```bash
node scripts/qa-api.mjs http://127.0.0.1:8787
```

### 6.2 Production startup checks

- With `NODE_ENV=production` and no `JWT_SECRET`, the API **refuses to start** with a clear error. Verified (the first start attempt in this pass failed for exactly this reason).
- With a strong `JWT_SECRET` and a closed database port, the API starts, logs that MySQL is unreachable, retries every 15 seconds, and `/api/health` returns `503` with `status: degraded`. Verified on Node 20 and Node 22.

### 6.3 Other backend findings

- `server/` is unchanged from the original ZIP. The only backend-adjacent changes are the dependency versions in `package.json`.
- Login brute-force limit counts only failed sign-ins (401). It needs a working database to be exercised.
- The admin list endpoints apply a 5000-row `LIMIT`. This is a practical cap, not pagination.
- `server/repositories/configs/people.js` sets a default team `location` of "Hazara University". This comes from the original backend code. It is not a fabrication introduced in this pass, but review it against real team data before go-live.

## 7. Frontend tests

### 7.1 Functional browser tests. Result: 26 / 26

Run against the production preview (`vite preview`). The API on port 8787 was running but had no database, so it returned 500 for data requests. The UI showed its empty states.

Covered: all nine desktop nav links, services dropdown open and navigate, mobile menu open, navigate and close, footer internal links (17), footer social links (none configured, so none rendered), quote dialog, contact form rendering, invalid-name validation, API failure message with the submit button re-enabling, portfolio category filter, services search, blog empty state, `/admin` login reachable, no uncaught page errors on `/about`.

Note on the contact failure message: the check accepts either the network-failure text ("could not reach our server") or the server's own error text ("Could not save your message"). The second applies when the API answers 500. Both are clear to the user, and the form re-enables.

### 7.2 Route QA (9 widths, 162 page loads)

- Horizontal overflow: 0 px on all 162 loads.
- Hidden content after scrolling: 0 on all loads.
- Unexpected console errors: 0. This run was made with **no API process running**, so the browser saw connection-refused errors for `/api/*`. The script treats those as expected. Earlier runs, with the API up but no database, showed `500` responses instead. Both states show the empty UI and no layout breakage.

### 7.3 Accessibility (axe-core 4.14.1)

- 15 routes at 1440 px and 390 px: **30 / 30 OK, 0 violations**.
- Fixed in the previous phase and re-confirmed here: homepage `definition-list` structure, legal-page contrast on the navy CTA band, and the landmark for the floating contact button.
- Lighthouse accessibility: 1.00 (mobile and desktop).

### 7.4 Performance (Lighthouse 12.8.2, production build, 2-core sandbox)

| Metric (homepage) | Start of phase 1 | Phase 1 end (desktop) | This pass (mobile) |
| --- | --- | --- | --- |
| Performance | 0.76 | 0.84 | 0.87 (earlier mobile run 0.81) |
| LCP | 5.1 s | 3.5 s | 3.5 s |
| CLS | 0 | 0 | 0 |
| TBT | 130 ms | 210 ms | 90 ms |
| Total transfer | 652 kB | 355 kB | 346 kB |
| Accessibility | — | 1.00 | 1.00 |
| Best practices | — | 0.96 | 0.96 |
| SEO | — | 1.00 | 1.00 |

Notes: scores vary between runs on this 2-core sandbox, so treat them as approximate. The best-practices score of 0.96 comes from console errors while the database is unavailable. Remaining opportunities: render-blocking CSS (about 600 ms estimated), and about 46 kB of unused JavaScript.

## 8. Clean-folder test of the ZIP

The final `elyvora-tech-website.zip` was extracted into an empty folder, then `npm ci`, `tsc --noEmit` and `vite build` were run. All passed. The bundle hashes matched the source build (`index-CHL58BwO.js`, `Home-BoaAFaBa.js`, `index-D0UwRHzl.css`).

## 9. Security audit summary

| Check | Result |
| --- | --- |
| Admin routes without a token | 401 (28 of 28) |
| Forged, `alg: none` and tampered tokens | Rejected |
| Weak `JWT_SECRET` in production | Startup refused |
| Default or missing admin password | Admin creation refused (per README; not re-tested this pass) |
| Security headers | nosniff, DENY, CSP present |
| CORS | Only configured origins allowed |
| Public form rate limits | Enforced (contact tested) |
| Login rate limits | Implemented; **not tested** (needs database) |
| Password-reset email and enumeration | Mail failure returns the same response as unknown email |
| Secrets in the repository | Git scan: no key or secret patterns. Only `.env.example` is tracked, with empty values |
| `.env`, `node_modules`, `dist` ignored by Git | Confirmed |
| SQL injection (code review) | Identifiers whitelisted, values bound (section 4.4). Not tested against a database |
| Dependency advisories | 0 (all dependencies) |

Not covered: penetration testing, authenticated admin flows, real SMTP, TLS configuration of the public host, and anything requiring the database. This is not a security certification.

## 10. Known limitations and blockers

1. **MySQL is not available** in this environment. The 11 database checks have not run. Persistence, duplicate suppression at the database layer, admin login and admin CRUD are unverified.
2. **No staging database or SMTP account** was available. Supabase is PostgreSQL and was not used, because it would be a database swap.
3. **The first start of this code runs `ALTER TABLE` migrations** against whatever database it is pointed at. Back up, and test on staging first (section 4.3).
4. **Production frontend build needs `VITE_API_URL`.** Without it, the site calls `http://<its-hostname>:8787`. Browsers block that mixed-content request on an HTTPS site, and the API is usually not on that host. Set it at build time (README section 5 and 12).
5. **Windows setup is written but not tested on Windows.**
6. The Google Maps iframe on `/contact` renders blank in the sandbox (no external access).
7. `public/images/placeholder-project.jpg` is unreferenced by the app.
8. Bootstrap is loaded only for `/admin`.
9. JetBrains Mono (`--font-mono`) is defined but unused on any visible element. Browsers only download a font file when text uses it.
10. Render-blocking CSS (about 600 ms) and about 46 kB of unused JavaScript remain on the homepage.
11. Fonts are self-hosted via Fontsource under SIL OFL 1.1.
12. The team default location "Hazara University" in the backend (section 6.3) should be reviewed.

Logs for the runs in this report are in `qa-logs/` (see its README.txt).

## 11. Commands to reproduce

```bash
npx tsc --noEmit
npm run build
npm audit --omit=dev
npm audit
node scripts/qa-api.mjs http://127.0.0.1:8787                       # Part 1 always; Part 2 needs QA_API_DB=1
node scripts/qa-smtp-test.mjs                                      # needs the local sink; see the script header
```

Browser suites (`scripts/qa-routes.mjs`, `scripts/qa-functional.mjs`, `scripts/qa-screenshots.mjs`) need `puppeteer-core` and `CHROME_PATH`; see README section 7.
