// Usage: node scripts/audit-judge.mjs <baseUrl> [region or region/id ...]   (default: every problem)
// Submits each package's reference and its TLE solution on /dev/problem through the WASM judge. The reference must be
// accepted; the TLE solution must run out of time. REFS=1 submits only the references; WRONG=1 submits every
// other wrong solution instead, which must get a verdict other than Accepted without crashing the tab. One line per submission; PAGES (default 2) pages run side by side.
import { createRequire } from "node:module";
import { execSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
const require = createRequire(import.meta.url);
const { chromium } = require(require.resolve("playwright", { paths: [process.cwd(), execSync("npm root -g").toString().trim()] }));
const [base, ...only] = process.argv.slice(2);
if (!base) throw new Error("usage: audit-judge.mjs <baseUrl> [region or region/id ...]");
const root = "content/problems";
const queue = readdirSync(root).sort().flatMap((r) => readdirSync(`${root}/${r}`).sort().map((id) => `${r}/${id}`))
  .filter((p) => existsSync(`${root}/${p}/meta.ts`) && (only.length === 0 || only.some((o) => p === o || p.startsWith(`${o}/`))));
// The full browser, not Playwright's default headless shell: the shell's tab crashes on any out-of-bounds wasm access,
// where real Chromium throws a RuntimeError that the judge reports as a runtime error.
const browser = await chromium.launch({ channel: "chromium" });
let bad = 0;
await Promise.all(Array.from({ length: Number(process.env.PAGES ?? 2) }, async () => {
  let page = await (await browser.newContext()).newPage();
  for (let path = queue.shift(); path; path = queue.shift()) {
    const dir = `${root}/${path}`;
    const wrong = readdirSync(`${dir}/wrong`).sort().map((f) => `wrong/${f}`);
    const slow = wrong.filter((f) => /tle/i.test(f));
    const files = process.env.WRONG ? wrong.filter((f) => !slow.includes(f)) : process.env.REFS ? ["solution.cpp"] : ["solution.cpp", ...slow];
    try {
      const url = `${base}/dev/problem/?id=${path.split("/")[1]}`;
      if (page.url() === "about:blank") await page.goto(url);
      else {
        // Stay on the page, so that the 100 MB compiler is loaded only once.
        await page.locator(".cm-content").evaluate((el) => el.setAttribute("data-old", ""));
        await page.evaluate((u) => { history.pushState(null, "", u); dispatchEvent(new PopStateEvent("popstate")); }, url);
      }
      await page.locator(".cm-content:not([data-old])").waitFor();
      for (const file of files) {
        await page.locator(".cm-content").fill(readFileSync(`${dir}/${file}`, "utf8"));
        await page.getByRole("button", { name: /^Submit/ }).click();
        await page.getByRole("button", { name: "Judging…" }).waitFor({ timeout: 5000 }).catch(() => {});
        await page.getByRole("button", { name: /^Submit/ }).waitFor({ timeout: 180000 });
        const verdict = await page.getByTestId("verdict").textContent();
        const slowest = /Slowest test: [\d.]+ m?s/.exec(await page.locator("main").innerText())?.[0] ?? "";
        const pass = file === "solution.cpp" ? verdict === "Accepted" : verdict !== "Accepted";
        if (!pass) ++bad;
        console.log(pass ? "ok  " : "FAIL", path, file, verdict, slowest);
      }
    } catch (e) {
      ++bad;
      console.log("FAIL", path, String(e).split("\n")[0]);
      await page.close().catch(() => {});
      page = await (await browser.newContext()).newPage(); // a crashed tab cannot be used again
    }
  }
}));
await browser.close();
console.log(bad ? `${bad} problem(s) to fix` : "all good");
process.exit(bad ? 1 : 0);
