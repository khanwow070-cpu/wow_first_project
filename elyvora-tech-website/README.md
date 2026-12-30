# ElyvoraTech Website

Website for **ElyvoraTech**, a software house building websites, mobile apps
and custom software. Tagline: **Innovate • Build • Grow**.

- Frontend: React 19, TypeScript, Vite 7, Tailwind CSS 4, Framer Motion, React Router (HashRouter)
- Backend: Express 5 API with MySQL (`mysql2`); tables are created automatically on first start
- Admin panel: `/#/admin` (same site, signed-in management of content, enquiries and settings)

## Requirements

- Node.js 20 or newer
- npm
- MySQL 8 (or MariaDB / XAMPP MySQL) for the API and admin panel.
  The public website still renders without the API, using bundled fallback content.
  Forms, admin data and live content need the API and MySQL.

## 1. Install

```bash
npm ci                  # installs the exact versions in package-lock.json
cp .env.example .env    # then edit .env (see section 3)
```

Never commit `.env`. It is already listed in `.gitignore`.

## 2. Run in development

Two terminals:

```bash
# Terminal 1: API (needs MySQL and a configured .env)
npm run api             # node server/index.js, default port 8787

# Terminal 2: website
npm run dev             # Vite dev server, default http://localhost:5173
```

- Website: `http://localhost:5173`
- API health check: `http://localhost:8787/api/health`
- Admin panel: `http://localhost:5173/#/admin`

If the API is not running, the browser console shows connection errors for
`/api/public/*`. That is expected: the site falls back to its bundled content,
and forms show an error message instead of saving.

## 3. Environment variables

All backend settings are read from `.env` in the project root. `.env.example`
lists every key with a comment. Summary:

| Variable | Purpose |
| --- | --- |
| `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `DB_SSL` | MySQL connection. The database is created if missing (`CREATE DATABASE IF NOT EXISTS`). |
| `PORT` | API port (default `8787`) |
| `NODE_ENV` | `development` or `production` |
| `JWT_SECRET` | Long random secret (32+ characters) that signs admin sessions. Required in production. |
| `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` | First admin account, created only while no admin exists. Change the password on first sign-in. |
| `ALLOWED_ORIGINS`, `ALLOW_LOCALHOST_ORIGINS` | CORS origins allowed to call the API |
| `APP_URL`, `API_PUBLIC_URL` | Public URLs used in links and emails |
| `TRUST_PROXY` | Only enable behind a reverse proxy you control |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | Optional email for password resets and notifications. Use an app password, not your normal mailbox password. |

Frontend build variable (optional): `VITE_API_URL`, the API base URL. If it is
not set, the site uses the same host on port 8787. Never put secrets in a
`VITE_` variable: anything with that prefix is bundled into the public JavaScript.

## 4. MySQL

1. Start MySQL and create a user with rights on the database you name in `DB_NAME`
   (or let an administrator create it).
2. Set `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` in `.env`.
3. Start the API with `npm run api`. On first start it creates the database,
   tables and the first admin account.

Seed data in `server/db/seed/` supplies the service, technology and team
records. Projects, testimonials, blog posts and job openings are intentionally
empty; add them through the admin panel when they are real.

## 5. Production build

```bash
npm run build           # type-check is run separately; see below
npx tsc --noEmit        # TypeScript check
npm run preview         # serve dist/ locally for a final check
```

`npm run build` writes the static site to `dist/`. Serve `dist/` from any static
host, and run the API (`npm run api`) with `NODE_ENV=production` and a real
`JWT_SECRET` behind HTTPS.

## 6. Admin access

- Open `/#/admin` and sign in with the admin email and password.
- The first admin is created from `ADMIN_EMAIL` and `ADMIN_PASSWORD` when no
  admin exists. If `ADMIN_PASSWORD` is missing, the default placeholder, or too short,
  no admin is created and the server logs a `[security]` warning.
- The public footer does not link to the admin panel. Bookmark `/#/admin`.

## 7. Quality checks

```bash
npx tsc --noEmit                 # type check (passes)
npm run build                    # production build (passes)
```

Browser QA scripts live in `scripts/`. They use `puppeteer-core` and a Chrome
binary, which are not project dependencies. Install them in a separate folder
and point `CHROME_PATH` at Chrome or Chromium:

```bash
CHROME_PATH=/path/to/chrome node scripts/qa-routes.mjs http://localhost:5173 qa-screenshots
CHROME_PATH=/path/to/chrome node scripts/qa-functional.mjs http://localhost:5173
SECTIONS=1 CHROME_PATH=/path/to/chrome node scripts/qa-screenshots.mjs http://localhost:5173 qa-screenshots/homepage-sections 1440 900 /
```

- `qa-routes.mjs`: every public route at nine viewports, horizontal overflow,
  content left invisible after scrolling, console errors. Writes `qa-screenshots/`.
- `qa-functional.mjs`: navigation, dropdown, mobile menu, footer links, quote dialog,
  filters, contact-form validation and the unreachable-server message, admin login screen.
- `qa-screenshots.mjs`: homepage full-page and per-section captures.

## 8. Project structure

```
src/
  App.tsx                   HashRouter and all routes (lazy loaded)
  index.css                 design tokens (:root), Tailwind import and page system (.ely-*)
  components/layout/        Header (incl. Services dropdown), Footer, PageHero, CTASection, quote modal
  components/ui/            Reveal, SectionHeading, Counter, icons, filter and search fields
  sections/home/            homepage sections, one component per section
  sections/careers/         openings list and perks band
  pages/                    one file per public route (About, Services, Portfolio, Technologies,
                            Team, Careers, CareerApply, Blog, Contact, legal, NotFound)
  pages/DetailPages.tsx     service, project, team, technology and article detail pages
  data/                     fallback content used until the API answers, plus OPENING_HOURS
  hooks/                    public-data hooks: API first, fallback second
  admin/                    admin panel (unchanged backend contract)
server/
  index.js, app.js          Express API entry point
  routes/, controllers/, services/, middleware/
  db/schema/, db/seed/      MySQL schema and seed data
public/                     logos, icons, local photographs, robots.txt
qa-screenshots/             QA screenshots and report for the redesigned site
```

## 9. Content and data

- Public pages show only data from the API or the bundled fallback. Empty
  collections render an explicit empty state rather than sample content.
- Statistics (projects, clients, industries, satisfaction) are calculated from
  published data only. They stay hidden while the underlying data is empty.
- The opening-hours line (`All 7 days, 9 AM to 6 PM`) comes from the original
  website's admin Settings help text. It is a constant in `src/data/site.ts`, not
  a database field, so it cannot be edited in the admin panel.

## Notes

- The brand logo files in `public/` are the original ElyvoraTech artwork. Do not
  replace them with other marks.
- The repository's `elyvora-tech-website.zip` is the packaged, source-only copy of this
  project (no `node_modules`, `dist` or `.env`).

## 10. Fonts, performance and dependencies

- **Fonts are self-hosted.** Inter, Manrope and JetBrains Mono come from the
  `@fontsource-variable/*` packages and are bundled with the site, so no
  third-party font request is made. All three are licensed under the SIL Open
  Font License 1.1 (see the package licence files in `node_modules/@fontsource-variable/`).
- **Bootstrap is admin-only.** The public site does not load Bootstrap. The admin
  panel imports it from `src/admin/bootstrap.css`, so its styles do not touch the
  public pages. The layer order is declared in `src/index.css`.
- **framer-motion uses `LazyMotion`** with `domAnimation` (set in `src/main.tsx`).
  Components use the lightweight `m` element, aliased as `motion`. Drag and layout
  animation are not used anywhere, so they are not bundled.
- **Technologies fallback data** is loaded only by the Technologies pages and the
  homepage technology preview (`src/hooks/usePublicTechnologies.ts`).
- **Logo files:** `public/brand/elyvora-logo-*-480.webp` are 480 px WebP copies of
  the original logo PNGs in `public/`, used in the header and footer. The originals
  are unchanged and remain the master artwork.
- Build output: the entry chunk is about 423 kB (139 kB gzipped). Public CSS is about
  106 kB (24 kB gzipped), including the self-hosted font-face rules.
- **Dependencies:** production `npm audit` is clean (it reported 5 advisories
  before). `mysql2` ^3.27.0, `nodemailer` ^11.4.1 (major upgrade),
  `react-router-dom` ^7.18.8 and `vite` 7.3.8 were upgraded for this reason. The
  upgraded backend packages are not yet tested against MySQL. See `QA_REPORT.md`.
