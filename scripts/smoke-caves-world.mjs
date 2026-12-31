// Usage: node scripts/smoke-caves-world.mjs <baseUrl>. Starts at Stackspire's east gate, walks into Chainlink Caves,
// talks to Keeper Tamsin by the gate (story beat), screenshots both, then walks back to Stackspire.
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium, devices } = require("playwright");
const base = process.argv[2] ?? "http://localhost:3000";
const dir = process.env.SHOT_DIR ?? ".";
const browser = await chromium.launch({ channel: "chromium" });
let bad = 0;
const step = async (page, k) => { await page.keyboard.down(k); await page.waitForTimeout(80); await page.keyboard.up(k); await page.waitForTimeout(450); };
const text = (page) => page.locator("body").innerText();
for (const [name, opts] of [["desktop", { viewport: { width: 1280, height: 800 } }], ["iphone", devices["iPhone 14"]]]) {
  const ctx = await browser.newContext(opts);
  const page = await ctx.newPage();
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.addInitScript(() => sessionStorage.setItem("algo-clash.world", JSON.stringify({ map: "stackspire", x: 20, y: 11 })));
  await page.goto(`${base}/play/`);
  await page.waitForTimeout(1200);
  await step(page, "ArrowRight");
  await page.waitForTimeout(900);
  const inCaves = (await text(page)).includes("Chainlink Caves");
  await page.screenshot({ path: `${dir}/caves-world-${name}.png` });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
  console.log(name, "caves", inCaves ? "ok" : "FAIL", "overflow", overflow, errors.length ? errors : "");
  if (!inCaves || overflow || errors.length) bad++;
  // Walk back out to the spire.
  // A held key can carry the player one tile past the arrival point, so allow a few steps back.
  let back = false;
  for (let i = 0; i < 3 && !back; i++) {
    await step(page, "ArrowLeft");
    await page.waitForTimeout(900);
    back = (await text(page)).includes("Stackspire");
  }
  console.log(name, "back to spire", back ? "ok" : "FAIL");
  if (!back) bad++;
  // Teleport next to Keeper Tamsin (14,3) and talk.
  const p2 = await ctx.newPage();
  p2.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  p2.on("pageerror", (e) => errors.push(String(e)));
  await p2.addInitScript(() => sessionStorage.setItem("algo-clash.world", JSON.stringify({ map: "chainlink-caves", x: 13, y: 3 })));
  await p2.goto(`${base}/play/`);
  await p2.waitForTimeout(1500);
  await step(p2, "ArrowRight");
  await p2.keyboard.press("Enter");
  await p2.waitForTimeout(2500);
  const talk = (await text(p2)).includes("Tamsin");
  await p2.screenshot({ path: `${dir}/caves-tamsin-${name}.png` });
  console.log(name, "tamsin", talk ? "ok" : "FAIL", errors.length ? errors : "");
  if (!talk || errors.length) bad++;
  await ctx.close();
}
await browser.close();
process.exit(bad ? 1 : 0);
