# Continuation notes

Read `FINAL_REDESIGN_REPORT.md` first (design and blocker list) and `QA_REPORT.md` (build, tests, security probes, performance).

## Status (completion pass)
- `npx tsc --noEmit` exit 0. `npx vite build` exit 0. Entry JS 423.89 kB (139.55 kB gzip); Home chunk 31.48 kB; CSS 105.62 kB.
- Route QA on the production build: 162 loads, 0 horizontal overflow, 0 hidden content. The only flagged messages are `500` responses from `/api/*` while MySQL is unavailable (expected empty states).
- Functional QA: 26/26 (`qa-screenshots/functional-run.log`).
- axe-core: 0 violations on 15 routes at 1440 and 390 px (fixed a `dl` structure, legal CTA-band contrast, and the landmark for the floating contact button).
- Lighthouse, homepage, production build: performance 0.84 desktop / 0.81 mobile, LCP 3.4–3.5 s (was 5.1 s), a11y 1.00, SEO 1.00.
- Production dependency audit: 0 advisories (was 5). One low dev-only esbuild advisory remains.
- Screenshots refreshed: `qa-screenshots/<WxH>/` for every route, `qa-screenshots/homepage-sections/` at 1920, 1440, 430, 390.

## Not verified
- **Backend and database.** MySQL is not installable here: no `mysqld` binary, apt is blocked, conda-forge is blocked, and PyPI only has a connector (`mariadb-binary`) or a wrapper that needs an existing server (`testing-mysqld`). Untested: contact and quote saving, duplicate suppression, rate limits, admin login, admin CRUD, and the schema against a real database.
- **Upgraded backend dependencies.** `mysql2` ^3.27.0, `nodemailer` ^11.4.1 (major, 6→11), and `react-router-dom` ^7.18.8 were upgraded for audit reasons. None of this has been tested against MySQL or a live SMTP server. `nodemailer` was checked offline only.
- Google Maps iframe on `/contact`: blank in the sandbox (external hosts blocked).
- Browsers: Chromium only.
- JetBrains Mono is defined but not used on any visible element.

## Known issues
- esbuild low advisory (GHSA-g7r4-m6w7-qqqr): dev server on Windows only. The fix is a breaking change, so it is not applied.
- No lint script exists in the project.
- Projects, testimonials, blog posts and job openings are empty in the source ZIP. Empty states show until content is added through the admin.
- `public/images/placeholder-project.jpg` is unreferenced. Kept.
- Render-blocking CSS (about 600 ms) and about 46 kB unused JS remain on the homepage.

## Next steps
1. Obtain MySQL (or MariaDB) with a usable server binary. Start it, set up `.env` from `.env.example` against a non-production database, and run `npm run api`.
2. Test `POST /api/public/contact` and `POST /api/public/quotes` (validation, success, duplicate, rate limit), admin login, and admin CRUD.
3. Test the upgraded `mysql2` query paths and a real SMTP send through `nodemailer` 11.
4. Add real content through the admin, then re-run `scripts/qa-routes.mjs`, `scripts/qa-functional.mjs` and `scripts/qa-screenshots.mjs`.
