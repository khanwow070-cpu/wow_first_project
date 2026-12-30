# Continuation notes

Read `FINAL_REDESIGN_REPORT.md` first. It holds the full audit, the fixes made
in the final pass, and the blocker list.

## Status (final pass)
- `npx tsc --noEmit` exit 0. `npx vite build` exit 0.
- Route × viewport QA: 162 loads (18 routes × 9 widths), 0 overflow, 0 hidden content, 0 unexpected errors. Output: `qa-screenshots/`.
- Functional QA: 26/26 at 1440 and 390 px. Log: `qa-screenshots/functional-run.log`.
- Homepage section captures (14 sections × 1920, 1440, 430, 390): `qa-screenshots/homepage-sections/`.
- Mobile sticky header verified under wheel scrolling: `qa-screenshots/mobile-sticky-header/`.
- Fonts are self-hosted (Fontsource, OFL 1.1). Bootstrap loads only on the admin.

## Not verified
- Backend and database: contact and quote saving, 5-minute duplicate suppression, rate limits, admin login and admin data. MySQL is not available in this sandbox. Run `npm run api` against MySQL and test these before release.
- Contact-page map embed (Google Maps iframe): blank in the sandbox because external hosts are blocked. Check it on a live site.
- Browsers: Chromium only.

## Known issues to decide on
- `npm audit --omit=dev` reports high-severity advisories in `mysql2`, `nodemailer` and `react-router`, plus a moderate one in `semver`. Versions were left unchanged on purpose; upgrade in a separate, database-tested change.
- No lint script exists in the project.
- Projects, testimonials, blog posts and job openings are empty in the source ZIP. Empty states show until real content is added through the admin.
- `public/images/placeholder-project.jpg` is an original asset that nothing references. Kept, not deleted.

## Next steps
1. Start MySQL and run `npm run api`. Test `POST /api/public/contact` and `POST /api/public/quotes` (validation, success, duplicate, rate limit) and admin login.
2. Decide on the dependency upgrades and test them against the database.
3. Add real content through the admin, then re-run `scripts/qa-routes.mjs` and `scripts/qa-functional.mjs`.
