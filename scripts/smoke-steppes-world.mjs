// Usage: node scripts/smoke-steppes-world.mjs <baseUrl>. Walks off Bisect Bay's east beach into the Sorting Steppes,
// screenshots the trail, walks back, talks to Drover Bex and Wagoner Maude (both pages of advice), shoots the canyon
// and walks through the gate into the gym.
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
const talk = async (ctx, name, errors, at, key, who, shot, choice, advice) => {
  const p = await ctx.newPage();
  watch(p, errors);
  await p.addInitScript((s) => sessionStorage.setItem("algo-clash.world", s), JSON.stringify({ map: "sorting-steppes", ...at }));
  await p.goto(`${base}/play/`);
  await p.waitForTimeout(1500);
  await step(p, key);
  await p.keyboard.press("Enter");
  await p.waitForTimeout(2500);
  const ok = (await text(p)).includes(who);
  await p.screenshot({ path: `${dir}/${shot}-${name}.png` });
  // Page through to the first choice, take it, and check that the advice node opens.
  for (let i = 0; i < 8 && !(await text(p)).includes(choice); i++) { await p.keyboard.press("Enter"); await p.waitForTimeout(500); }
  await p.getByText(choice).first().click();
  await p.waitForTimeout(3500);
  await p.screenshot({ path: `${dir}/${shot}-advice-${name}.png` });
  const advised = (await text(p)).includes(advice);
  console.log(name, who, ok ? "ok" : "FAIL", "advice", advised ? "ok" : "FAIL", errors.length ? errors : "");
  await p.close();
  return ok && advised;
};
for (const [name, opts] of [["desktop", { viewport: { width: 1280, height: 800 } }], ["iphone", devices["iPhone 14"]]]) {
  const ctx = await browser.newContext(opts);
  const errors = [];
  const open = async (at) => {
    const p = await ctx.newPage();
    watch(p, errors);
    await p.addInitScript((s) => { if (!sessionStorage.getItem("smoke")) { sessionStorage.setItem("smoke", "1"); sessionStorage.setItem("algo-clash.world", s); } }, JSON.stringify(at));
    await p.goto(`${base}/play/`);
    await p.waitForTimeout(1500);
    return p;
  };
  const page = await open({ map: "bisect-bay", x: 22, y: 12 });
  await page.screenshot({ path: `${dir}/steppes-from-bay-${name}.png` });
  await step(page, "ArrowRight");
  await page.waitForTimeout(600);
  const there = (await text(page)).includes("Sorting Steppes");
  await page.screenshot({ path: `${dir}/steppes-world-${name}.png` });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
  console.log(name, "steppes", there ? "ok" : "FAIL", "overflow", overflow);
  if (!there || overflow) bad++;
  let back = false;
  for (let i = 0; i < 3 && !back; i++) { await step(page, "ArrowLeft"); await page.waitForTimeout(600); back = (await text(page)).includes("Bisect Bay"); }
  console.log(name, "back to the bay", back ? "ok" : "FAIL");
  if (!back) bad++;
  if (!(await talk(ctx, name, errors, { x: 4, y: 11 }, "ArrowUp", "Bex", "steppes-bex", "Could a cleverer sort beat that?", "40,320"))) bad++;
  if (!(await talk(ctx, name, errors, { x: 11, y: 11 }, "ArrowUp", "Maude", "steppes-maude", "How do I keep track of her?", "Remember her index"))) bad++;
  const gate = await open({ map: "sorting-steppes", x: 12, y: 2 });
  await gate.screenshot({ path: `${dir}/steppes-canyon-${name}.png` });
  for (let i = 0; i < 5 && !gate.url().includes("/gym/steppes"); i++) await step(gate, "ArrowUp");
  await gate.waitForTimeout(1500);
  const gym = gate.url().includes("/gym/steppes") && (await text(gate)).includes("Cogsorter");
  await gate.screenshot({ path: `${dir}/steppes-gate-${name}.png` });
  console.log(name, "gate", gym ? "ok" : "FAIL", errors.length ? errors : "");
  if (!gym || errors.length) bad++;
  await ctx.close();
}
await browser.close();
process.exit(bad ? 1 : 0);
