# Continuation notes

## Status
- Redesign implemented across homepage, dedicated pages and design system (`src/index.css`).
- `npx tsc --noEmit` passes. `npx vite build` passes (exit 0).
- Frontend functional QA (`scripts/qa-functional.mjs`): 26/26 at 1440 and 390 px.
- Route × viewport QA (`scripts/qa-routes.mjs`): 162 page loads, 0 horizontal overflow, 0 hidden-after-scroll, 0 unexpected console errors.
- Homepage section captures (14 sections × 1920, 1440, 430, 390) in `qa-screenshots/homepage-sections/`.

## Not verified
- Backend-dependent behaviour: contact and quote saving, duplicate suppression (5 minutes), rate limits, admin data. MySQL is not available in the sandbox, so these were not tested end to end. Run the API against MySQL and test `POST /api/public/contact` and `POST /api/public/quotes` before release.
- The 390 px hero capture shows the sticky header over the top of the section. This is an artefact of element screenshots; confirm in a normal browser scroll.
- QA screenshots in `qa-screenshots/` were captured before the final footer hours change; the change is a text-only substitution.

## Known limitations
- Projects, testimonials, blog posts and job openings are empty in the source ZIP. Those sections show empty states until real content is entered in the admin panel.
- Opening hours are a constant (`OPENING_HOURS` in `src/data/site.ts`), not an admin setting.
- `puppeteer-core` is not a project dependency; the QA scripts must be run from a folder where it is installed.
- Unused legacy CSS rules (`.hero-glow`, `.bg-grid-dark`) remain in `src/index.css`; they are no longer applied anywhere.
- Main JS bundle is above Vite's 500 kB warning threshold; route-level lazy loading is in place, further splitting is optional.

## Next steps
1. Start MySQL, run `npm run api`, and test contact and quote forms (validation, success, duplicate, rate limit) and admin login.
2. Add real projects, testimonials, blog posts and job openings through the admin panel when available.
3. Re-run `scripts/qa-routes.mjs` and `scripts/qa-functional.mjs` after any content change.
