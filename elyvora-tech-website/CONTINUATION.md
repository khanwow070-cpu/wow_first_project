# Continuation notes

Start with `QA_REPORT.md` (results and evidence) and `FINAL_REDESIGN_REPORT.md` (blockers). Setup steps are in `README.md`, including Windows (section 11) and production (section 12).

## Current status (backend and production verification pass)

Verified in this sandbox:
- `npx tsc --noEmit`: exit 0. `npx vite build`: exit 0. Bundle hashes unchanged from the previous build.
- Dependency audit: **0 advisories** for all dependencies. The low esbuild advisory is fixed with `overrides: { esbuild: 0.28.2 }`, which is inside Vite's declared range. The build output is byte-identical.
- Functional browser tests: 26/26.
- Route QA: 162 page loads, 0 horizontal overflow, 0 hidden content.
- Axe: 0 violations on 15 routes at 1440 and 390 px.
- API suite, Part 1 (no database): 23/23 on Node 20.20.2 and Node 22.22.3.
- SMTP through a local sink (`127.0.0.1`): 8/8 positive and 2/2 wrong-password, on both Node versions.
- `package.json` declares `engines`: `^20.19.0 || >=22.12.0`.

## Not verified (do not treat as passed)

- **Database (11 checks, `scripts/qa-api.mjs` Part 2).** No MySQL server is available here, and no staging database was provided. Not run: connectivity, public content from the database, contact and quote persistence, duplicate suppression, admin login, admin CRUD, persistence after reload, login rate limit.
- **The Supabase connector is PostgreSQL.** It was not used, because the project is MySQL and a swap is not allowed.
- **Real SMTP delivery** (Gmail or another provider) and implicit TLS on port 465. Only a STARTTLS local sink was tested.
- **Windows.** The setup in README section 11 was not run on Windows.
- **Migrations on a real database.** `server/db/init.js` runs additive `ALTER TABLE` statements on every start. Not tested on a copy of real data.
- **Production build with a real `VITE_API_URL`.** Not tested with a real API host.

## Blockers

1. A MySQL server (or MariaDB) that the sandbox can reach, with a dedicated **staging** database and user.
2. A staging SMTP account, or permission to use a staging mailbox, for an end-to-end email test.
3. The real production domains: the site URL, the API URL, and the allowed origins.
4. A Windows machine for the setup walkthrough.

## Next steps (in order)

1. Back up the production database. Restore it into a staging database. Never run the new code's migrations against production first.
2. Start the API against staging (`npm run api` with a `.env` built from `.env.example`). Check `/api/health` reports `connected`.
3. Run `QA_API_DB=1 QA_ADMIN_EMAIL=... QA_ADMIN_PASSWORD=... node scripts/qa-api.mjs http://127.0.0.1:8787`. Credentials go in the shell only. Record the results in QA_REPORT.md section 4.
4. Send a real email to a staging mailbox through the configured provider. Record the result.
5. Build the frontend with `VITE_API_URL=https://<api>`, serve `dist/` over HTTPS, and repeat the functional checks against that URL.
6. Walk through README section 11 on a Windows machine. Record any differences.
7. Optional: add a lint script (none exists), and consider a process manager for the API.

## Known issues

- Projects, testimonials, blog posts and job openings are empty in the source ZIP. Empty states show until real content is added through the admin.
- `public/images/placeholder-project.jpg` is unreferenced. Kept.
- The team default location "Hazara University" comes from the original backend code. Review it against real team data.
- Render-blocking CSS (about 600 ms) and about 46 kB of unused JavaScript remain on the homepage.
- JetBrains Mono is defined but unused on any visible element.
