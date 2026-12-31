// Browser smoke test for the interactive judge: node scripts/smoke-interactive.mjs <baseUrl>. Judges First Flood (reference, over-budget, overflow) via the WASM toolchain.
import { createRequire } from "node:module";
import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";
const require = createRequire(import.meta.url);
const { chromium, devices } = require(require.resolve("playwright", { paths: [process.cwd(), execSync("npm root -g").toString().trim()] }));
const base = process.argv[2];
const dir = "content/problems/R8/first-flood";
const CASES = [["solution.cpp", /verdict AC[\s\S]*probes 31\/31/], ["wrong/closed-range-extra-probe.cpp", /verdict WA failedAt=1[\s\S]*probe budget exceeded: more than 2 calls/], ["wrong/overflow-mid.cpp", /verdict WA failedAt=3[\s\S]*outside the allowed range/]];
let failed = false;
for (const [name, ctx] of [["desktop", { viewport: { width: 1280, height: 900 } }], ["iphone14", devices["iPhone 14"]]]) {
  const browser = await chromium.launch({ channel: "chromium" });
  const page = await (await browser.newContext(ctx)).newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.goto(`${base}/dev/judge/`);
  for (const [i, [file, want]] of CASES.entries()) {
    if (name === "iphone14" && i > 1) break;
    await page.getByLabel("source").fill(readFileSync(`${dir}/${file}`, "utf8"));
    await page.locator("#judge-interactive").click();
    await page.waitForFunction(() => /^verdict/.test(document.querySelector("#log")?.textContent ?? ""), null, { timeout: 180000 });
    const log = await page.locator("#log").textContent();
    const ok = want.test(log);
    console.log(`${name} ${file}: ${ok ? "ok" : "FAIL"}\n${log}`);
    if (!ok) failed = true;
    await page.screenshot({ path: process.env.SHOT_DIR ? `${process.env.SHOT_DIR}/first-flood-${name}-${i}.png` : undefined, fullPage: true });
  }
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
  if (overflow) { console.log(`${name}: horizontal overflow`); failed = true; }
  if (errors.length) { console.log(`${name}: console errors`, errors); failed = true; }
  await browser.close();
}
process.exit(failed ? 1 : 0);
