// Route and responsive QA for the running site (HashRouter routes).
// For every viewport and route it: loads the page, scrolls through it so
// reveal animations run, measures horizontal overflow, counts content that
// is still invisible after scrolling, records console/page errors, and
// saves full-page screenshots for the key viewports.
//
// Requires puppeteer-core and a Chromium binary (CHROME_PATH).
// Usage:
//   CHROME_PATH=/path/to/chrome node scripts/qa-routes.mjs http://localhost:5173 [outDir]
// Output: <outDir>/<WxH>/<route>.jpg and <outDir>/qa-report.json

import puppeteer from "puppeteer-core";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const base = process.argv[2] || "http://localhost:5173";
const outDir = process.argv[3] || "qa-screenshots";

const VIEWPORTS = [
  [1920, 1080], [1600, 900], [1440, 900], [1366, 768], [1024, 768],
  [768, 1024], [430, 932], [390, 844], [375, 812],
];
// Full-page screenshots are saved for the required desktop and mobile sizes.
const SHOT_SIZES = new Set(["1920x1080", "1440x900", "430x932", "390x844"]);

const ROUTES = [
  ["home", "/"],
  ["about", "/about"],
  ["services", "/services"],
  ["service-detail", "/services/video-editing"],
  ["portfolio", "/portfolio"],
  ["portfolio-detail-missing", "/portfolio/does-not-exist"],
  ["technologies", "/technologies"],
  ["technology-detail", "/technologies/react"],
  ["team", "/team"],
  ["team-detail", "/team/muhammad-ibrahim"],
  ["careers", "/careers"],
  ["career-apply-missing", "/careers/does-not-exist/apply"],
  ["blog", "/blog"],
  ["blog-detail-missing", "/blog/does-not-exist"],
  ["contact", "/contact"],
  ["privacy-policy", "/privacy-policy"],
  ["terms-and-conditions", "/terms-and-conditions"],
  ["not-found", "/this-page-does-not-exist"],
];

// Errors that are expected while the Express/MySQL API is not running.
const EXPECTED = [/ERR_CONNECTION_REFUSED/, /Failed to fetch/, /Public data could not be loaded/, /API returned/, /net::ERR_/];

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH,
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});

const report = { base, generatedAt: new Date().toISOString(), results: [] };

for (const [w, h] of VIEWPORTS) {
  const size = `${w}x${h}`;
  const dir = join(outDir, size);
  mkdirSync(dir, { recursive: true });
  const page = await browser.newPage();
  await page.setViewport({ width: w, height: h, deviceScaleFactor: 1 });
  for (const [name, route] of ROUTES) {
    const errors = [];
    page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
    page.on("console", (m) => { if (m.type() === "error") errors.push(`console: ${m.text()}`); });
    await page.goto(`${base}/#${route}`, { waitUntil: "networkidle2", timeout: 60000 });
    await new Promise((r) => setTimeout(r, 500));
    // Scroll through the whole page so every reveal fires.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 250) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 120));
      }
    });
    await new Promise((r) => setTimeout(r, 1800));
    const metrics = await page.evaluate(() => {
      const de = document.documentElement;
      const overflowPx = de.scrollWidth - de.clientWidth;
      // Elements still at opacity 0 after the scroll pass (content that would be invisible).
      const hidden = Array.from(document.querySelectorAll("main [style]"))
        .filter((el) => el.style.opacity === "0" && el.getBoundingClientRect().height > 0).length;
      const h1 = document.querySelector("h1")?.textContent?.trim() || "";
      return { overflowPx, hidden, h1, title: document.title };
    });
    if (SHOT_SIZES.has(size)) {
      await page.evaluate(() => window.scrollTo(0, 0));
      await new Promise((r) => setTimeout(r, 600));
      await page.screenshot({ path: join(dir, `${name}.jpg`), fullPage: true, type: "jpeg", quality: 80 });
    }
    const unexpected = errors.filter((e) => !EXPECTED.some((rx) => rx.test(e)));
    report.results.push({
      viewport: size, route, name, h1: metrics.h1, title: metrics.title,
      horizontalOverflowPx: metrics.overflowPx, invisibleAfterScroll: metrics.hidden,
      consoleErrors: errors.length, unexpectedErrors: unexpected,
    });
    console.log(`${size} ${route} -> h1="${metrics.h1.slice(0, 40)}" overflow=${metrics.overflowPx}px hidden=${metrics.hidden} errors=${errors.length} unexpected=${unexpected.length}`);
    page.removeAllListeners("console");
    page.removeAllListeners("pageerror");
  }
  await page.close();
}

await browser.close();
writeFileSync(join(outDir, "qa-report.json"), JSON.stringify(report, null, 2));
const failures = report.results.filter((r) => r.horizontalOverflowPx > 0 || r.invisibleAfterScroll > 0 || r.unexpectedErrors.length > 0);
console.log(`\nChecked ${report.results.length} page loads. Pages with overflow, hidden content or unexpected errors: ${failures.length}`);
