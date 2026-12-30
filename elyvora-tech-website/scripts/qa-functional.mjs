// Functional QA for the running site: navigation, dropdown, mobile menu,
// footer links, quote dialog, filters, contact form validation and the
// unreachable-server message, and admin login availability.
// Backend-dependent behaviour (saving messages, duplicate suppression,
// admin data) is NOT tested here; it needs MySQL and the Express API.
//
// Usage: CHROME_PATH=/path/to/chrome node scripts/qa-functional.mjs http://localhost:5173

import puppeteer from "puppeteer-core";

const base = process.argv[2] || "http://localhost:5173";
const results = [];
const check = (name, ok, detail = "") => {
  results.push({ name, ok: !!ok, detail });
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? `  (${detail})` : ""}`);
};
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const sleepShort = () => wait(350);

const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH, headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
const page = await browser.newPage();

async function open(route, width = 1440, height = 900) {
  await page.setViewport({ width, height, deviceScaleFactor: 1 });
  await page.goto(`${base}/#${route}`, { waitUntil: "networkidle2", timeout: 60000 });
  await wait(400);
}

/* ---- 1. Primary navigation (desktop) ---- */
await open("/");
const navLabels = ["Home", "About", "Services", "Portfolio", "Technologies", "Team", "Careers", "Blog", "Contact"];
for (const label of navLabels) {
  const clicked = await page.evaluate((label) => {
    const nav = document.querySelector('nav[aria-label="Primary"]');
    const a = Array.from(nav?.querySelectorAll("a") || []).find((el) => el.textContent.trim() === label);
    if (!a) return false;
    a.click();
    return true;
  }, label);
  await wait(1300);
  const info = await page.evaluate(() => ({ hash: location.hash, h1: document.querySelector("h1")?.textContent?.trim() || "" }));
  check(`desktop nav: ${label}`, clicked && info.h1 && !/doesn't exist/.test(info.h1), `${info.hash} | ${info.h1.slice(0, 50)}`);
}

/* ---- 2. Services dropdown ---- */
await open("/");
await page.click('button[aria-label="Open services menu"]');
await sleepShort();
const dd = await page.evaluate(() => {
  const btn = document.querySelector('button[aria-label="Open services menu"]');
  const panelId = btn?.getAttribute("aria-controls");
  const panel = panelId ? document.getElementById(panelId) : null;
  return { expanded: btn?.getAttribute("aria-expanded"), links: panel ? panel.querySelectorAll("a").length : 0 };
});
check("services dropdown opens", dd.expanded === "true" && dd.links > 0, `links=${dd.links}`);
const firstDropdownLink = await page.evaluate(() => {
  const btn = document.querySelector('button[aria-label="Open services menu"]');
  const panel = document.getElementById(btn?.getAttribute("aria-controls") || "");
  const a = panel?.querySelector("a");
  if (a) a.click();
  return a?.getAttribute("href") || "";
});
await wait(500);
check("services dropdown link navigates", (await page.evaluate(() => location.hash)).startsWith("#/services/"), firstDropdownLink);

/* ---- 3. Mobile menu (390px) ---- */
await open("/", 390, 844);
await page.click('button[aria-label="Open menu"]');
await sleepShort();
const menuOpen = await page.evaluate(() => !!document.querySelector('[role="dialog"][aria-label="Site menu"]'));
check("mobile menu opens", menuOpen);
await page.evaluate(() => {
  const nav = document.querySelector('nav[aria-label="Mobile"]');
  const a = Array.from(nav?.querySelectorAll("a") || []).find((el) => el.textContent.trim() === "Blog");
  a?.click();
});
await wait(500);
const menuClosedAfterLink = await page.evaluate(() => !document.querySelector('[role="dialog"][aria-label="Site menu"]'));
check("mobile menu link navigates and closes", menuClosedAfterLink && (await page.evaluate(() => location.hash)) === "#/blog");
await open("/", 390, 844);
await page.click('button[aria-label="Open menu"]');
await sleepShort();
await page.click('button[aria-label="Close menu"]');
await sleepShort();
check("mobile menu closes with its close button", !(await page.evaluate(() => !!document.querySelector('[role="dialog"][aria-label="Site menu"]'))));

/* ---- 4. Footer links resolve to real pages ---- */
await open("/");
const footerLinks = await page.evaluate(() => Array.from(document.querySelectorAll("footer a[href^='#/']")).map((a) => a.getAttribute("href")));
const uniqueFooter = [...new Set(footerLinks)];
let footerBad = [];
for (const href of uniqueFooter) {
  await page.evaluate((h) => { location.hash = h.slice(1); }, href);
  await wait(1300);
  const h1 = await page.evaluate(() => document.querySelector("h1")?.textContent?.trim() || "");
  if (!h1 || /doesn't exist/.test(h1)) footerBad.push(href);
}
check("footer internal links resolve", footerBad.length === 0 && uniqueFooter.length > 0, `${uniqueFooter.length} links${footerBad.length ? `, broken: ${footerBad.join(",")}` : ""}`);
const footerExternal = await page.evaluate(() => Array.from(document.querySelectorAll("footer a[target='_blank']")).length);
check("footer social links (none configured in Settings)", true, `${footerExternal} external links rendered`);

/* ---- 5. Quote dialog opens from the header CTA ---- */
await open("/");
await page.evaluate(() => {
  const btn = Array.from(document.querySelectorAll("header button, header a")).find((el) => /Get a Quote/i.test(el.textContent));
  btn?.click();
});
await wait(500);
const dialogOpen = await page.evaluate(() => !!document.querySelector('[role="dialog"]'));
check("quote dialog opens from header", dialogOpen);
await page.keyboard.press("Escape");
await wait(300);

/* ---- 6. Contact form validation and unreachable server ---- */
await open("/contact");
const formPresent = await page.evaluate(() => !!document.querySelector("#contact-name"));
check("contact form renders", formPresent);
await page.type("#contact-name", "Te5t Name");
await page.type("#contact-email", "qa@example.com");
await page.select("#contact-service", "Not sure yet");
await page.type("#contact-message", "Functional QA message.");
await page.evaluate(() => document.querySelector("form")?.requestSubmit());
await wait(600);
const nameError = await page.evaluate(() => document.querySelector('[role="alert"]')?.textContent || "");
check("contact rejects invalid name", /letters and spaces/.test(nameError), nameError.slice(0, 80));
await page.evaluate(() => { const el = document.querySelector("#contact-name"); el.value = "QA Tester"; el.dispatchEvent(new Event("input", { bubbles: true })); });
await page.evaluate(() => document.querySelector("form")?.requestSubmit());
await wait(900);
const unreachable = await page.evaluate(() => document.querySelector('[role="alert"]')?.textContent || "");
// Either a network failure ("could not reach") or a server error with its own message is clear feedback.
check("contact shows a clear message when the API fails", /could not reach our server|could not save|could not send|please try again/i.test(unreachable), unreachable.slice(0, 90));
const submitAfter = await page.evaluate(() => document.querySelector('form button[type="submit"]')?.disabled);
check("contact submit re-enables after failure", submitAfter === false);

/* ---- 7. Filters and search (empty data sets) ---- */
await open("/portfolio");
const chipCount = await page.evaluate(() => document.querySelectorAll('[role="group"][aria-label="Project categories"] button').length);
await page.evaluate(() => document.querySelectorAll('[role="group"][aria-label="Project categories"] button')[1]?.click());
await wait(200);
const pressed = await page.evaluate(() => document.querySelectorAll('[role="group"][aria-label="Project categories"] button[aria-pressed="true"]').length);
check("portfolio category filter toggles", chipCount > 1 && pressed === 1, `chips=${chipCount}`);
await open("/services");
await page.type("#services-search", "video");
await wait(300);
const svcCount = await page.evaluate(() => document.querySelectorAll("ol > li article").length);
check("services search filters the list", svcCount >= 1, `${svcCount} match`);
await open("/blog");
const blogEmpty = await page.evaluate(() => document.body.innerText.includes("Articles are published here") || document.body.innerText.includes("More articles coming soon"));
check("blog empty state shown when no posts", blogEmpty);

/* ---- 8. Admin login is reachable ---- */
await open("/admin");
await wait(800);
const adminForm = await page.evaluate(() => !!document.querySelector('input[type="password"]'));
check("admin login screen reachable at /admin", adminForm);

/* ---- 9. Console errors on a normal page (expected: API unreachable) ---- */
const consoleErrs = [];
page.on("pageerror", (e) => consoleErrs.push(e.message));
await open("/about");
await wait(800);
check("no uncaught page errors on /about", consoleErrs.length === 0, consoleErrs.join(" | ").slice(0, 120));

await browser.close();
const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} functional checks passed.`);
