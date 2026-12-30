# ElyvoraTech Website

Website for **ElyvoraTech**, a software house building websites, mobile apps
and custom software. Tagline: **Innovate • Build • Grow**.

- Frontend: React 19, TypeScript, Vite 7, Tailwind CSS 4, Framer Motion, React Router (HashRouter)
- Backend: Express 5 API with MySQL (`mysql2`); tables are created automatically on first start
- Admin panel: `/#/admin` (same site, signed-in management of content, enquiries and settings)

## Requirements

- Node.js `^20.19.0` or `>=22.12.0` (Node 22 LTS recommended). Vite 7 requires this, and
  `package.json` declares it in `engines`. Tested on Node 20.20.2 and 22.22.3.
- npm
- MySQL 8 (or MariaDB / XAMPP MySQL) for the API and admin panel. **Not yet tested
  against a live MySQL server in this project's verification;** see `QA_REPORT.md`.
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

**Set `VITE_API_URL` before you build.** It is read at build time. Without it, a
built site calls `http://<its-own-hostname>:8787`, which browsers block on an HTTPS
site and which is usually not where your API runs. Example:

```bash
VITE_API_URL=https://api.your-domain.example npm run build    # macOS / Linux
```

Windows: see section 11.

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
- `qa-api.mjs`: API tests. Part 1 needs no database. Part 2 (database) runs only with
  `QA_API_DB=1` and must point at a **staging** database. See section 13.
- `qa-smtp-sink.mjs` and `qa-smtp-test.mjs`: test the real mailer against a local SMTP
  sink on `127.0.0.1`. No email leaves the machine. See section 13.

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

## 11. Windows setup (step by step)

These steps are written from the project's commands. **They have not been run on a
Windows machine yet.** Please report any step that differs.

### 11.1 Install the tools

1. **Node.js 22 LTS** from nodejs.org (Windows Installer, `.msi`). Open a new PowerShell
   window and check: `node -v` should print `v22.x` (or at least `v20.19`).
2. **MySQL 8 or MariaDB.** Either install MySQL Server 8 from dev.mysql.com, or install
   XAMPP and start its **MySQL** module from the XAMPP control panel.
3. Unzip `elyvora-tech-website.zip` into a folder without spaces, for example
   `C:\Projects\elyvora-tech-website`.

### 11.2 Create the database and an application user

Open the MySQL command line (MySQL Shell, or `mysql -u root -p` in XAMPP) and run, with
your own password in place of the placeholder. Do not use `root` for the application.

```sql
CREATE DATABASE codecraft CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'elyvora_app'@'localhost' IDENTIFIED BY 'CHOOSE-A-STRONG-PASSWORD';
GRANT ALL PRIVILEGES ON codecraft.* TO 'elyvora_app'@'localhost';
FLUSH PRIVILEGES;
```

Creating the database yourself means the application does not have to create it. The
application still creates its tables on first start. Use a **new, empty** database for
testing. Never point this code at a production database before the backup and staging
steps in section 12.

### 11.3 Configure the project

Open PowerShell in the project folder:

```powershell
cd C:\Projects\elyvora-tech-website
npm ci
Copy-Item .env.example .env
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Copy the printed value. Open `.env` in Notepad (`notepad .env`) and set at least:

- `DB_HOST=127.0.0.1`, `DB_PORT=3306`, `DB_USER=elyvora_app`, `DB_PASSWORD=` (the password
  from 11.2), `DB_NAME=codecraft`
- `JWT_SECRET=` (the value you copied; 32+ characters)
- `ADMIN_EMAIL=` (your admin email) and `ADMIN_PASSWORD=` (a strong password, not
  `admin12345`; the app asks you to change it when you first sign in)
- `NODE_ENV=development` for local work
- `APP_URL=http://localhost:5173`
- `ALLOWED_ORIGINS=` can stay empty for local work (localhost origins are allowed)

If PowerShell reports that scripts are disabled when you run `npm`, run
`Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` once, or use `npm.cmd` instead.

### 11.4 Run it

Use **two** PowerShell windows, both in the project folder.

Window 1, the API:

```powershell
npm run api
```

Check `http://localhost:8787/api/health` in a browser. It should report the database as
`connected`. If it says `disconnected`, check `DB_*` in `.env` and that MySQL is running.

Window 2, the website:

```powershell
npm run dev
```

Open `http://localhost:5173/#/` for the site and `http://localhost:5173/#/admin` for the
admin panel. Sign in with `ADMIN_EMAIL` and `ADMIN_PASSWORD`, and change the password when
asked.

### 11.5 Production build on Windows

PowerShell:

```powershell
$env:VITE_API_URL = "https://api.your-domain.example"
npm run build
npm run preview
```

Command Prompt (`cmd`): `set VITE_API_URL=https://api.your-domain.example` then `npm run build`.

Use `npm run preview` only on your own machine for a final check. Serve the `dist` folder
from a real static host for the public site. Do **not** expose the Vite dev server
(`npm run dev`) to a network. This is also the esbuild advisory case described in
`QA_REPORT.md`.

### 11.6 Tests on Windows

```powershell
node scripts\qa-api.mjs http://127.0.0.1:8787
```

Part 2 (database tests) is off unless you set `QA_API_DB=1`, and must run against a
staging database only (section 13).

## 12. Production deployment checklist

Do these in order. Nothing here has been run against a production server.

1. **Back up the existing database** before the first start of this code. Startup runs
   additive `ALTER TABLE` statements (new columns and unique keys). A unique key fails if
   duplicate rows already exist.
2. **Test on a staging copy first.** Restore the backup into a staging database, start the
   new API against it, and check the logs and `/api/health`.
3. **Set production environment variables:** `NODE_ENV=production`; a strong random
   `JWT_SECRET` (32+ characters); a strong `DB_PASSWORD` for a least-privilege database
   user; `APP_URL=https://<site>`; `API_PUBLIC_URL=https://<api>`;
   `ALLOWED_ORIGINS=https://<site>`; `ALLOW_LOCALHOST_ORIGINS=false`;
   `TRUST_PROXY=1` (only behind your own reverse proxy).
4. **Build the frontend with `VITE_API_URL=https://<api>`** (section 5).
5. **Serve both over HTTPS** through a reverse proxy you control. The site uses HashRouter
   (`/#/...`), so the static host needs no rewrite rules.
6. **Keep the API running** under a process manager (for example a Windows service or
   another supervisor). This is not set up or tested by the project.
7. **Configure email** with a real provider and an app password. Test with a staging
   mailbox. Real SMTP delivery is not tested in this project.
8. **Smoke test** the public forms, the admin login, and one admin edit on staging, then
   production. Then run `node scripts/qa-api.mjs https://<api>` (Part 1 only).

## 13. Backend test suites

```bash
# Part 1: always safe. Needs only a running API.
node scripts/qa-api.mjs http://127.0.0.1:8787

# Part 2: database tests. STAGING database only. It creates test records whose
# names start with QA-TEST and removes them at the end.
QA_API_DB=1 QA_ADMIN_EMAIL=... QA_ADMIN_PASSWORD=... node scripts/qa-api.mjs http://127.0.0.1:8787
```

Set the credentials in your shell only. Do not put them in a file that is committed.

SMTP test (local sink only):

```bash
# 1. One-time setup in a folder outside the project (see the header of scripts/qa-smtp-sink.mjs)
# 2. Start the sink with SINK_USER, SINK_PASS and SINK_LOG
# 3. Run the test with SMTP_HOST=127.0.0.1, SMTP_PORT=2525, SMTP_USER, SMTP_PASS,
#    MODE=positive (then MODE=negative with a wrong password), SINK_LOG
node scripts/qa-smtp-test.mjs
```
