// Usage: node scripts/smoke-bay-world.mjs <baseUrl>. Starts on Recursion Ruins' stairs landing, walks down into
// Bisect Bay, screenshots it, walks back up to the ruins, then talks to Tidewatcher Nell and Pier-hand Corin.
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium, devices } = require("playwright");
const base = process.argv[2] ?? "http://localhost:3000";
const dir = process.env.SHOT_DIR ?? ".";
const browser = await chromium.launch({ channel: "chromium" });
let bad = 0;
const step = async (page, k) => { await page.keyboard.down(k); await page.waitForTimeout(80); await page.keyboard.up(k); await page.waitForTimeout(450); };
const text = (page) => page.locator("body").innerText();
const watch = (page, errors) => {
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(String(e)));
};
const talk = async (ctx, name, errors, at, key, who, shot) => {
  const p = await ctx.newPage();
  watch(p, errors);
  await p.addInitScript((s) => sessionStorage.setItem("algo-clash.world", s), JSON.stringify({ map: "bisect-bay", ...at }));
  await p.goto(`${base}/play/`);
  await p.waitForTimeout(1500);
  await step(p, key);
  await p.keyboard.press("Enter");
  await p.waitForTimeout(2500);
  const ok = (await text(p)).includes(who);
  await p.screenshot({ path: `${dir}/${shot}-${name}.png` });
  console.log(name, who, ok ? "ok" : "FAIL", errors.length ? errors : "");
  return ok;
};
for (const [name, opts] of [["desktop", { viewport: { width: 1280, height: 800 } }], ["iphone", devices["iPhone 14"]]]) {
  const ctx = await browser.newContext(opts);
  const page = await ctx.newPage();
  const errors = [];
  watch(page, errors);
  await page.addInitScript(() => sessionStorage.setItem("algo-clash.world", JSON.stringify({ map: "recursion-ruins", x: 22, y: 10 })));
  await page.goto(`${base}/play/`);
  await page.waitForTimeout(1200);
  await step(page, "ArrowDown");
  await page.waitForTimeout(900);
  const inBay = (await text(page)).includes("Bisect Bay");
  await page.screenshot({ path: `${dir}/bay-world-${name}.png` });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
  console.log(name, "bay", inBay ? "ok" : "FAIL", "overflow", overflow, errors.length ? errors : "");
  if (!inBay || overflow || errors.length) bad++;
  // The arrival is one tile right of the stairs: step left, then down onto them.
  await step(page, "ArrowLeft");
  let back = false;
  for (let i = 0; i < 3 && !back; i++) {
    await step(page, "ArrowDown");
    await page.waitForTimeout(900);
    back = (await text(page)).includes("Recursion Ruins");
  }
  console.log(name, "back to ruins", back ? "ok" : "FAIL");
  if (!back) bad++;
  // Nell stands at (3,11) on the flats; Corin at (15,1) on the last walkway, facing the gate path.
  if (!(await talk(ctx, name, errors, { x: 3, y: 12 }, "ArrowUp", "Nell", "bay-nell"))) bad++;
  if (!(await talk(ctx, name, errors, { x: 14, y: 1 }, "ArrowRight", "Corin", "bay-corin"))) bad++;
  if (errors.length) bad++;
  await ctx.close();
}
await browser.close();
process.exit(bad ? 1 : 0);
