# ElyvoraTech Website: Final Visual Audit and Production Readiness Report

Scope: final quality-control pass on the completed redesign. No new features,
no new branding, no backend changes. Project: `elyvora-tech-website/`.

## 1. Verdict

The front end is ready for review and staging. It builds, type-checks, renders
every public route at nine viewport widths with no horizontal overflow, has zero
axe violations on 15 routes, and passes the 26 functional checks. The API passes 23
checks on Node 20 and Node 22 (validation, auth guards, CORS, headers, rate limits,
generic errors). Email delivery works through a local SMTP sink. **It is not
production-ready for data handling** until the database checks have been run against
a staging MySQL database. Contact and quote persistence, duplicate suppression at the
database layer, admin login and admin CRUD have not been run in this environment
(see section 7 and QA_REPORT.md section 4).

## 2. What was checked

| Check | Result |
| --- | --- |
| `npx tsc --noEmit` | exit 0 |
| `npx vite build` | exit 0 |
| Route × viewport QA (`scripts/qa-routes.mjs`): 18 routes × 9 widths (1920, 1600, 1440, 1366, 1024, 768, 430, 390, 375) = 162 loads | 0 horizontal overflow, 0 content hidden after scrolling, 0 unexpected console errors. The only console errors are the expected API connection refusals, because the API is not running. |
| Functional QA (`scripts/qa-functional.mjs`) | 26/26 pass, at 1440 and 390 |
| Homepage section captures (14 sections) at 1920, 1440, 430, 390 | 60 captures, 0 overflow |
| Mobile sticky header under real wheel scrolling (390 px; home, services, contact) | Header stays at `top: 0`, `position: fixed` at every sample. The mobile menu opens and closes. |
| Visual review, desktop 1440 and mobile 390, all 18 routes | Reviewed as contact sheets. Typography, spacing, hierarchy, empty states, footers and navigation states are consistent. |
| Images referenced in code exist in the package; no remote image URLs | All present. The one unmatched string was a false positive. |
| Fonts | Self-hosted via Fontsource (Inter, Manrope, JetBrains Mono). No third-party font requests. |
| Backend preservation | `server/` and `.env.example` are byte-identical to the original ZIP. The database schema and seeds are unchanged. `package.json` changed only for dependency upgrades (see QA_REPORT.md section 6). |

## 3. Issues found and fixed in this pass

1. **Captures were rendered in fallback fonts.** The Google Fonts request was
   blocked in the sandbox, so every earlier screenshot used a system sans. Fonts
   are now self-hosted via `@fontsource-variable/inter`, `manrope` and
   `jetbrains-mono` (SIL OFL 1.1). The Google Fonts links were removed. All QA was
   re-run on the final build.
2. **Bootstrap was loaded on the public site.** It added 321 kB of CSS to every
   page. Its `!important` utilities also overrode Tailwind classes that share names
   (`py-5`, `gap-3`, `mt-4`, `px-3`, `flex-wrap`, `text-white`). Public CSS is now
   about 106 kB (24 kB gzipped). Bootstrap loads only on `/admin` (separate chunk).
   Page heights changed as a result. The new layout follows the Tailwind design
   tokens, which is what the components were written against. I checked the
   affected pages visually; the spacing reads as intended.
3. **Large JavaScript entry chunk.** Framer Motion is now used through
   `LazyMotion` with `domAnimation`, so drag and layout code is not bundled. The
   Technologies fallback data moved out of the entry chunk into its own hook module.
   The entry chunk is 423 kB (139 kB gzipped), down from 519 kB (165 kB gzipped).
   Route-level lazy loading is unchanged.
4. **Oversized logo files.** The header and footer logos displayed at most 220 px
   wide but loaded 2172 px PNGs (340–412 kB). Two 480 px WebP copies of the same
   artwork are now used (`public/brand/…-480.webp`, 13–17 kB). The originals stay in
   `public/`. The logos are not redrawn or replaced.

## 4. Brand, palette and content

- Palette: ink `#0B1020`, brand `#2563EB`, brand-2 `#3B82F6`, accent `#22D3EE`,
  grey `#C9CED6`, paper `#F5F7FA`, white. No purple, pink, green or orange in the
  design system. The green WhatsApp button is a floating action control, not a
  palette colour.
- Logo: the original ElyvoraTech artwork only. No replacement mark.
- Content: only ZIP data. Projects, testimonials, blog posts and job openings are
  empty in the source. The public pages show explicit empty states for them.
  Statistics stay hidden while the underlying data is empty.
- Opening hours (`All 7 days, 9 AM to 6 PM`) come from the original ZIP.
- The contact-page map is a Google Maps embed. It is blank in this sandbox because
  external hosts are blocked. It should load normally on a live site.

## 5. Pages and components

- Homepage sections: Hero, Services, About, Why Choose Us, Stats, Process,
  Featured Projects, Technologies, Team, Founder, Testimonials, Blog, Final CTA,
  Footer. One component per section.
- Dedicated pages: About, Services (+ detail), Portfolio (+ detail), Technologies
  (+ detail), Team (+ detail), Careers (+ apply), Blog (+ detail), Contact, Privacy
  Policy, Terms and Conditions, NotFound.
- Shared: sticky header with Services dropdown and mobile menu, PageHero,
  CTASection, Footer, quote dialog, `Reveal` (respects `prefers-reduced-motion`).

## 6. Files of record

- `README.md`: install, run, environment, MySQL, build, admin, QA, structure, fonts,
  performance and dependency notes.
- `CONTINUATION.md`: status, unverified items and next steps.
- `qa-screenshots/`:
  - `1920x1080/`, `1600x900/`, `1440x900/`, `1366x768/`, `1024x768/`, `768x1024/`,
    `430x932/`, `390x844/`, `375x812/`: full-page captures of all 18 routes.
  - `homepage-sections/`: per-section captures at 1920, 1440, 430 and 390.
  - `mobile-sticky-header/`: sticky-header captures and `sticky-check.json`.
  - `contact-sheets/`: top-of-page overviews at 390 and 1440.
  - `qa-report.json`, `qa-routes-run.log`, `functional-run.log`.

## 7. Blockers and limitations (honest list)

**Blocking for production data handling**

- **Database not verified.** No MySQL server is available in this sandbox, and no
  staging database was provided. Contact and quote persistence, the 5-minute duplicate
  suppression at the database layer, admin login, admin CRUD and record persistence
  have **not** been run. The 11 database checks in `scripts/qa-api.mjs` are written and
  ready (`QA_API_DB=1`). See QA_REPORT.md section 4.
- **First start runs database migrations.** The API applies additive `ALTER TABLE`
  statements on startup. Back up the database and test on staging first
  (README section 12).
- **Backend dependency upgrades are not database-tested.** `mysql2` ^3.27.0 and
  `nodemailer` ^11.4.1 (a major upgrade) are the audit-driven changes. The mailer was
  verified against a local SMTP sink, on Node 20 and Node 22, and the wrong-password
  path fails correctly. Real SMTP delivery is not tested.
- **Production build needs `VITE_API_URL`** set at build time (README sections 5 and 12).
- **Windows setup is written, not tested on Windows** (README section 11).
- **Dependency audit: 0 advisories** for all dependencies. The remaining low esbuild
  advisory was fixed with an override to esbuild 0.28.2, which is inside Vite's declared
  range. The production build output is unchanged. See QA_REPORT.md section 3.2.

**Content gaps (by design)**

- Projects, testimonials, blog posts and job openings are empty in the source ZIP.
  Pages show empty states until real content is added in the admin panel.
- Team contains only the founder, as in the ZIP.
- Opening hours cannot be edited in the admin panel (no field in the settings schema).

**Tooling and environment**

- No lint script is configured in the project. Only type-checking and build exist.
- Browser QA ran in Chromium only. Firefox and Safari were not tested.
- Screenshots are Chromium renders at the stated widths.
- The contact-page map embed cannot load without internet access.
- `puppeteer-core` is not a project dependency. The QA scripts must be run from a
  folder where it is installed (see README §7).

**Optional optimisation, not blocking**

- `elyvora-tech-icon-gradient.png` (favicon source, 1536×1024, about 1 MB) and the
  Open Graph image (6000×3375, about 1.1 MB) are not resized. Browsers fetch the
  favicon once, and the OG image only for social previews.
- `public/images/placeholder-project.jpg` is an original ZIP asset that nothing
  references. It is kept, not deleted, because it came from the original package.
  It is not used anywhere on the site.

## 8. Recommended next steps

1. Back up the database. Restore it into a **staging** database, and start the API
   against it (README section 12).
2. Run `node scripts/qa-api.mjs` with `QA_API_DB=1` and staging credentials. This tests
   persistence, duplicate suppression, admin login and CRUD, and login rate limits.
3. Send one real test email through the configured SMTP provider, to a staging mailbox.
4. Add real projects, testimonials, blog posts and job openings through the admin.
   Re-run `scripts/qa-routes.mjs` and `scripts/qa-functional.mjs`.
5. Test the Windows setup on a Windows machine (README section 11).
6. Optional: add a lint script, convert the hero and About photos to WebP/AVIF,
   and resize the favicon source.
