// Visual QA helper: captures full-page or viewport screenshots of the
// running site with headless Chromium. Requires puppeteer-core and a
// Chromium binary. Set CHROME_PATH to the binary, e.g.
//   CHROME_PATH=/usr/bin/chromium node scripts/qa-screenshots.mjs
// Usage: node scripts/qa-screenshots.mjs <baseUrl> <outDir> <width> <height> <route...>
import puppeteer from "puppeteer-core";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const [base, outDir, w, h, ...routes] = process.argv.slice(2);
mkdirSync(outDir, { recursive: true });
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH,
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});
const page = await browser.newPage();
await page.setViewport({ width: Number(w), height: Number(h), deviceScaleFactor: 1 });
const errors = [];
page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
page.on("console", (m) => { if (m.type() === "error") errors.push(`console: ${m.text()}`); });
for (const route of routes) {
  await page.goto(`${base}/#${route}`, { waitUntil: "networkidle2", timeout: 60000 });
  await new Promise((r) => setTimeout(r, 1200));
  // Reveal animations are gated on in-view; scroll through to trigger them.
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 500) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo(0, 0);
  });
  await new Promise((r) => setTimeout(r, 700));
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  const name = (route === "/" ? "home" : route.replace(/\//g, "_").replace(/^_/, "")) + `_${w}.png`;
  await page.screenshot({ path: join(outDir, name), fullPage: true });
  console.log(`${route} -> ${name} horizontalOverflow=${overflow}px`);
  if (process.env.SECTIONS) {
    const els = await page.$$("main section, main footer, footer");
    for (let i = 0; i < els.length; i++) {
      await els[i].evaluate((el) => el.scrollIntoView({ block: "center" }));
      await new Promise((r) => setTimeout(r, 900));
      const id = await els[i].evaluate((el) => (el.getAttribute("aria-label") || el.id || el.tagName.toLowerCase()).replace(/[^a-z0-9-]+/gi, "_"));
      await els[i].screenshot({ path: join(outDir, `${(route === "/" ? "home" : route.replace(/\//g, "").replace(/^$/, "root"))}_${String(i).padStart(2, "0")}_${id}_${w}.png`) });
    }
  }
}
console.log(errors.length ? `ERRORS:\n${errors.join("\n")}` : "no console errors");
await browser.close();
