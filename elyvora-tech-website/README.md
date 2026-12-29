# ElyvoraTech Website (`elyvora-tech-website`)

Full-stack software house website for **ElyvoraTech**, tagline
**Innovate • Build • Grow**. A React + TypeScript + Vite frontend and an
Express + MySQL backend.

## Requirements

- Node.js 20 or newer (the dependency versions are pinned in `package-lock.json`)
- npm
- MySQL 8 (or XAMPP's MySQL) for the API. The frontend runs without it, using
  bundled fallback content, but forms and admin-managed data need the API.

## Install

```bash
npm ci          # installs exactly the locked dependency versions
cp .env.example .env   # then edit .env (see Environment variables)
```

## Environment variables

All backend settings live in `.env` (never commit it). See `.env.example`
for the full, commented list. Key values:

| Variable | Purpose |
| --- | --- |
| `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `DB_SSL` | MySQL connection (database and tables are created automatically) |
| `PORT` | API port (default `8787`) |
| `JWT_SECRET` | Long random secret that signs admin sessions (required in production) |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | First admin account, created only while no admin exists |
| `ALLOWED_ORIGINS`, `ALLOW_LOCALHOST_ORIGINS` | CORS origins allowed to call the API |
| `APP_URL`, `API_PUBLIC_URL`, `TRUST_PROXY` | Public URLs and reverse-proxy settings |
| `SMTP_*` | Optional email for password resets and notifications |

Frontend build variables: `VITE_API_URL` (optional; defaults to the same host
on port 8787). Never put secrets in a `VITE_` variable.

## Run in development

Terminal 1 (API, requires MySQL):

```bash
npm run api
```

Terminal 2 (website):

```bash
npm run dev
```

Open the address Vite prints (usually http://localhost:5173). Check the API
at http://localhost:8787/api/health.

## Production build

```bash
npm run build      # Vite production build into dist/
npm run preview    # serve dist/ locally for a final check
npx tsc --noEmit   # type-check
```

## Project structure

```
src/
  components/layout/   Header (incl. Services dropdown), Footer, Logo, quote modal
  components/ui/       shared UI (Reveal, SectionHeading, icons, Counter)
  sections/home/       homepage sections, one component per section
  sections/about|careers/
  pages/               one file per route
  data/                fallback content shown until the API answers
  hooks/               public-data hooks (API first, fallback second)
  admin/               admin panel
  index.css            design tokens (@theme and :root) and global styles
server/                Express API, MySQL schema, seeds (unchanged)
public/                logos, icons, images, robots.txt
```

## Design system

- Colours: `#FFFFFF` and `#F5F7FA` surfaces, `#0B1020` headings, `#2563EB`
  primary actions, `#3B82F6` secondary blue, `#22D3EE` cyan accent sparingly,
  `#C9CED6` borders. Defined in `src/index.css` (`@theme` and `:root` tokens).
- Typography: Inter (body) and Manrope (display), loaded from Google Fonts
  (both SIL Open Font License).
- Motion: short reveals and hover transitions; `prefers-reduced-motion` is
  respected.

## Backend and database

The `server/` directory, database schema, seeds and API contracts are
unchanged from the original project. The public contact and quote endpoints
(`POST /api/public/contact`, `POST /api/public/quotes`) keep their validation,
duplicate-submission check (identical email and message within five minutes)
and rate limits.

## Known limitations

- The site uses hash routing (`/#/about`), so search engines index the root
  URL only. A sitemap is not generated for hash URLs.
- Projects, testimonials, blog posts and job listings are empty until they are
  added in the admin panel. The site shows empty states instead of sample
  content.
- Some homepage and About imagery is loaded from Pexels. Replace these with
  owned photography before launch.

## Visual QA (this revision)

`scripts/qa-screenshots.mjs` captures full-page and per-section screenshots
with headless Chromium (`puppeteer-core` plus a Chromium binary via
`CHROME_PATH`). Screenshots from this revision are in `qa-screenshots/`.

Verified in this revision: type-check, production build, no horizontal
overflow at 1440px and 390px for the homepage, and screenshots of the hero,
services, stats band, process and footer areas.

Not yet redesigned in this revision: Portfolio, Technologies, Team, Founder,
Testimonials and Blog homepage sections, footer, and the dedicated pages
(About, Services, Portfolio, Team, Careers, Blog, Contact). They keep the
previous styling.
