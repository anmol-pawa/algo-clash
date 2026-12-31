// Usage: node scripts/smoke-problem.mjs <baseUrl> <region/problem-id>... Submits each package's reference and its first
// non-TLE wrong solution on /dev/problem through the WASM judge: the reference must be accepted, the wrong one rejected.
// TLE=1 also submits the package's TLE solution, which must run out of time in the browser as well.
import { createRequire } from "node:module";
import { execSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
const require = createRequire(import.meta.url);
const { chromium, devices } = require(require.resolve("playwright", { paths: [process.cwd(), execSync("npm root -g").toString().trim()] }));
const [base, ...paths] = process.argv.slice(2);
if (!base || paths.length === 0) throw new Error("usage: smoke-problem.mjs <baseUrl> <region/problem-id>...");
const sizes = [["desktop", { viewport: { width: 1280, height: 800 }, permissions: ["clipboard-read", "clipboard-write"] }], ["iphone", devices["iPhone 14"]]];
const browser = await chromium.launch({ channel: "chromium" });
const results = await Promise.all(sizes.map(async ([name, opts]) => {
  let ok = true;
  const ctx = await browser.newContext(opts);
  for (const path of paths) {
    const id = path.split("/")[1];
    const dir = `content/problems/${path}`;
    const wrong = readdirSync(`${dir}/wrong`).sort().find((f) => !/tle/i.test(f));
    const slow = process.env.TLE ? readdirSync(`${dir}/wrong`).sort().find((f) => /tle/i.test(f)) : undefined;
    const page = await ctx.newPage();
    const errors = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(String(e)));
    await page.goto(`${base}/dev/problem/?id=${id}`);
    await page.locator(".cm-content").waitFor();
    const shot = async (tag) => { if (process.env.SHOT_DIR) await page.screenshot({ path: `${process.env.SHOT_DIR}/${id}-${name}-${tag}.png`, fullPage: true }); };
    await shot("start");
    for (const [file, accepted] of [["solution.cpp", true], [`wrong/${wrong}`, false], ...(slow ? [[`wrong/${slow}`, false]] : [])]) {
      await page.locator(".cm-content").fill(readFileSync(`${dir}/${file}`, "utf8"));
      await page.getByRole("button", { name: /^Submit/ }).click();
      await page.getByRole("button", { name: "Judging…" }).waitFor({ timeout: 5000 }).catch(() => {});
      await page.getByRole("button", { name: /^Submit/ }).waitFor({ timeout: 180000 });
      const text = await page.getByTestId("verdict").textContent();
      const pass = accepted ? text === "Accepted" : file.includes(slow) ? text === "Time limit exceeded" : /^(Wrong answer|Runtime error)$/.test(text ?? "");
      console.log(pass ? "ok  " : "FAIL", name, id, file, text);
      ok &&= pass;
      await shot(accepted ? "accepted" : "rejected");
    }
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    if (overflow || errors.length) { ok = false; console.log("FAIL", name, id, { overflow, errors }); }
    await page.close();
  }
  return ok;
}));
await browser.close();
process.exit(results.every(Boolean) ? 0 : 1);
