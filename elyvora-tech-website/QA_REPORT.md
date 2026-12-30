# ElyvoraTech website: QA, security and performance report

Branch: `arena/fc668dc1-wow-first-project` (base `7d7fccde…`).
Measured at commit `00d567d` plus the hero/About image, eager-Home-prefetch and QA-script changes made after it. Run `git log -1` for the final hash.

## 1. Build and type checks

| Check | Result |
| --- | --- |
| `npx tsc --noEmit` | exit 0 |
| `npx vite build` | exit 0 |
| Entry JS | 423.89 kB (139.55 kB gzip). Was 518.78 kB at the start of the font/perf work |
| Home route chunk | 31.48 kB (7.83 kB gzip), loaded in parallel with the entry |
| Public CSS | 105.62 kB (23.67 kB gzip). Includes all Fontsource subsets; browsers only fetch the subsets a page uses |

## 2. Route checks (production build, `vite preview`)

Script: `scripts/qa-routes.mjs`, 9 viewport sizes, 162 page loads (18 routes).

- Horizontal overflow: 0 px on all 162 loads.
- Hidden content after scroll: 0 on all loads.
- Console errors: every flagged load shows only `Failed to load resource: 500`, from the public API calls (`/api/public/*`, `/api/settings`). The backend runs on port 8787, but MySQL is not available, so those endpoints return 500. The UI then shows its empty states. These are expected in this sandbox and are not frontend defects. The route script still counts them as "unexpected" by design, so the summary line reports 135 flagged loads. All of them are this one 500 message.

Report: `qa-screenshots/qa-report.json`, log `qa-screenshots/qa-routes-run.log`.

## 3. Functional tests (`scripts/qa-functional.mjs`)

Result: **26 / 26 passed** against the production preview. Coverage: all 9 desktop nav links, services dropdown, mobile menu open/close/navigate, footer internal links (17), footer social links (none configured, so 0 rendered), quote dialog, contact form rendering, invalid-name validation, API-failure message with submit re-enabled, portfolio category filter, services search, blog empty state, `/admin` login reachable, no uncaught page errors.

One check changed. "Contact shows a clear message when the API fails" previously required only the network-failure text. It now accepts either the network-failure text or the server's own error text. The second case happens when the API responds with 500, which is the actual state here. Both messages are clear and the submit button re-enables.

Report: `qa-screenshots/functional-run.log`.

**Not tested:** contact and quote submission against a real database (see section 6), duplicate-submission prevention against the DB, and quote-request persistence.

## 4. Accessibility (axe-core 4.14.1)

Axe was run on 15 routes at 1440 and 390 px. Before the fixes it reported:
- Homepage `definition-list` / `dlitem` (serious). Fixed. `AboutTeaser` placed a wrapper `div` inside the `dl`.
- Legal pages `color-contrast` (serious), 2.46:1 grey text on the navy CTA band. Fixed with a light-text override for `.ely-dark` inside `.ely-legal`.
- All routes `region` (moderate). The floating WhatsApp link sat outside any landmark. Fixed by wrapping it in a labelled `<aside>`.

**After the fixes: 0 violations on all 15 routes at 1440 and 390.**

Other a11y checks: Lighthouse accessibility = 1.00 on the homepage (desktop and mobile). The floating WhatsApp control now uses the brand palette (ink and blue) instead of WhatsApp green, which also satisfies the palette rule.

## 5. Performance (Lighthouse 12.8.2, production build, headless Chromium)

Measured in a 2-core sandbox, so absolute times are pessimistic compared with a typical device. The relative changes are the useful signal.

| Metric (homepage) | Before | After (desktop) | After (mobile) |
| --- | --- | --- | --- |
| Performance score | 0.76 | 0.84 | 0.81 |
| LCP | 5.1 s | 3.5 s | 3.4 s |
| CLS | 0 | 0 | 0 |
| TBT | 130 ms | 210 ms | 300 ms |
| Total transfer | 652 kB | 355 kB | 355 kB |
| Accessibility | — | 1.00 | 1.00 |
| Best practices | — | 0.96 | 0.96 |
| SEO | — | 1.00 | 1.00 |

Changes behind the LCP gain:
- Hero image replaced with 960 px and 1400 px WebP `srcSet` (previously a 1792 px WebP shown at about 560 CSS px). The About photo was a 2048 px JPEG (444 kB) and is now served as 900/1600 px WebP with `loading="lazy"`.
- Home chunk fetch starts at module load, so it runs in parallel with the entry.

Remaining audit items, not fixed:
- Render-blocking CSS (about 600 ms estimated). The stylesheet is 105 kB. Splitting it would mean restructuring the admin/Bootstrap split.
- Unused JS (about 46 kB) from framer-motion and shared chunks.
- Best practices 0.96 is caused by the 500 console messages from the unavailable database (section 2).

## 6. Backend and database

- **MySQL: not available in this sandbox.** No `mysqld` or `mariadbd` binary is installed. apt is not permitted, conda-forge is blocked, and `mysql.com` is unreachable. PyPI `mariadb-binary` is a client connector without a server. PyPI `testing-mysqld` is a 9 KB wrapper that expects an existing `mysqld`. A MariaDB source build is not viable: bison, flex and cmake are missing, and apt cannot install them.
- **Consequence:** no real database tests have run. Contact, quote, login, CRUD, schema, and duplicate prevention are untested against MySQL. The contact endpoint validates input and returns 400 for bad requests, and it returns 500 with a clear message when the DB is unavailable. Health returns `503 degraded`.
- The backend (`server/`) is byte-identical to the original ZIP. `.env.example` is unchanged.

### Backend dependency changes (audit-driven, not DB-tested)

| Package | Before | After | Notes |
| --- | --- | --- | --- |
| `mysql2` | `^3.24.6` (advisory, high) | `^3.27.0` | Query path not exercised against a real DB |
| `nodemailer` | `^6.9.16` (advisory, high) | `^11.4.1` | Major upgrade (6 to 11). The app uses only `createTransport` and `sendMail` (`server/utils/mailer.js`). Verified offline: the SMTP transport is created, and `sendMail` through `jsonTransport` produces the correct recipient and subject. No live SMTP test. |
| `react-router-dom` | `^7.18.4` (advisory, high) | `^7.18.8` | Frontend. Route checks pass. |
| `vite` | `7.3.2` | `7.3.8` (exact) | Dev and build tool. |

These are the changes the follow-up brief asked to be reported. I did not change them blindly, and they were checked as described above.

### Security probes against the running API (no DB)

| Probe | Result |
| --- | --- |
| `GET /api/admin/{dashboard,projects,quotes,users,settings,contacts}` without a token | 401 for all |
| Admin routes with a malformed bearer token | 401 |
| `DELETE /api/admin/projects/1` without a token | 401 |
| `POST /api/auth/login` with missing fields | 400 |
| `POST /api/auth/login` with DB unavailable | 500 with generic message; no stack trace |
| `POST /api/public/contact` with a script payload in `name` | 400 (validation) |
| Malformed JSON body | 400, "Request body is not valid JSON." |
| Response headers | `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Content-Security-Policy: default-src 'none'; frame-ancestors 'none'` |
| CORS preflight from `https://evil.example` | No `Access-Control-Allow-Origin` header, so browsers block cross-origin reads |
| `/.env` and path traversal | 404 |

### Dependency audit (npm)

- Production dependencies: before 5 advisories (4 high, 1 moderate). After: **0**.
- All dependencies including dev: 1 **low** advisory remaining, `GHSA-g7r4-m6w7-qqqr` (esbuild, Windows dev-server only). Fixing it requires a breaking change, so it is not fixed. It does not affect the production build or the shipped site.

This is an audit of the dependency tree and the probes above. It is **not a security certification**. Real SMTP delivery, authenticated admin flows, and DB-level injection resistance are untested.

## 7. Known limitations

1. MySQL is unavailable, so backend, DB and auth behaviour is untested end to end.
2. `server/` is unchanged. The backend dependency upgrades are described in section 6.
3. The Google Maps iframe on `/contact` renders blank in the sandbox (no external network).
4. `public/placeholder-project.jpg` is not referenced by the app.
5. Bootstrap is loaded only for `/admin`.
6. The esbuild low advisory (dev-only, Windows) is unfixed.
7. JetBrains Mono (`--font-mono`) is defined but no visible element uses it, so `document.fonts.check()` returns false. Browsers only download a font file when text uses it, so it adds no page weight.
8. Fonts are self-hosted via Fontsource under SIL OFL 1.1.
9. Performance was measured in a 2-core sandbox. Render-blocking CSS and unused JS remain.
