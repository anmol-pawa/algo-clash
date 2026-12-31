// Usage: node scripts/smoke-library.mjs <baseUrl>. Drives the Library visualisers; checks stepping, custom input, errors, overflow.
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium, devices } = require("playwright");
const base = process.argv[2] ?? "http://localhost:3000";
const dir = process.env.SHOT_DIR ?? ".";
const browser = await chromium.launch({ channel: "chromium" });
let bad = 0;
const check = (name, ok, extra = "") => { console.log(ok ? "ok  " : "FAIL", name, extra); if (!ok) bad++; };
for (const [name, opts] of [["desktop", { viewport: { width: 1280, height: 800 } }], ["iphone", devices["iPhone 14"]]]) {
  const ctx = await browser.newContext(opts);
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  await page.goto(`${base}/library/`);
  await page.waitForSelector("[data-testid=vis-player]");
  check(`${name} starts at step 1`, (await page.textContent("[data-testid=vis-count]")).startsWith("Step 1 of"));
  for (let i = 0; i < 6; i++) await page.click("[data-testid=vis-next]");
  check(`${name} stepped`, (await page.textContent("[data-testid=vis-count]")).startsWith("Step 7 of"));
  await page.screenshot({ path: `${dir}/library-sort-${name}.png`, fullPage: true });
  await page.click("[data-vis=pair]");
  await page.fill("[data-testid=vis-input]", "2 7 11 15 20 31");
  await page.fill("[data-testid=vis-param]", "35");
  for (let i = 0; i < 20; i++) { if (await page.isDisabled("[data-testid=vis-next]")) break; await page.click("[data-testid=vis-next]"); }
  check(`${name} pair found`, (await page.textContent("[data-testid=vis-note]")).includes("Found the pair"), await page.textContent("[data-testid=vis-note]"));
  await page.screenshot({ path: `${dir}/library-pair-${name}.png`, fullPage: true });
  for (const id of ["lomuto", "hoare", "threeway", "heap", "counting", "radix", "bucket"]) {
    await page.click(`[data-vis=${id}]`);
    const total = Number((await page.textContent("[data-testid=vis-count]")).match(/of (\d+)/)[1]);
    const mid = Math.floor(total * 0.6);
    for (let i = 0; i < mid; i++) await page.click("[data-testid=vis-next]");
    await (await page.$("[data-testid=vis-player]")).screenshot({ path: `${dir}/library-${id}-${name}.png` });
    for (let i = mid; i < total - 1; i++) await page.click("[data-testid=vis-next]");
    const shown = (await page.$$eval("[data-testid=vis-player] [aria-label=Array] [data-mark]", (els) => els.map((e) => Number(e.textContent))));
    check(`${name} ${id} ends sorted`, shown.length > 0 && shown.every((v, i) => i === 0 || shown[i - 1] <= v), shown.join(" "));
    check(`${name} ${id} no horizontal overflow`, !(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)));
  }
  await page.click("[data-vis=counting]");
  await page.fill("[data-testid=vis-input]", "1 5000");
  check(`${name} counting refuses a huge range`, (await page.textContent("[data-testid=vis-note]")).includes("5000 counters"));
  await page.click("[data-vis=heap]");
  await page.fill("[data-testid=vis-input]", "12 -9999 7 30 5 18 2 9 41 3 27 8 16 1 9999 10");
  for (let i = 0; i < 3; i++) await page.click("[data-testid=vis-next]");
  await page.screenshot({ path: `${dir}/library-heap16-${name}.png`, fullPage: true });
  await page.click("[data-vis=distinct]");
  await page.click("[data-testid=vis-play]");
  await page.waitForFunction(() => /Replay/.test(document.querySelector("[data-testid=vis-play]")?.textContent ?? ""), null, { timeout: 15000 });
  check(`${name} autoplay reaches the end`, true);
  await page.fill("[data-testid=vis-input]", "1 two");
  check(`${name} bad input shows error`, !!(await page.$("[data-testid=vis-error]")));
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
  check(`${name} no horizontal overflow`, !overflow);
  check(`${name} no console errors`, errors.length === 0, errors.join("|"));
  await ctx.close();
}
await browser.close();
process.exit(bad ? 1 : 0);
