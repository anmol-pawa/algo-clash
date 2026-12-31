// Usage: node scripts/smoke-gym-bay.mjs <baseUrl>. Bisect Bay gym smoke: intro, blitz (one miss), core battle (Tide Span) with the reference, signature battle (First Flood, Counted probes): a partition_point solution the rule rejects, a closed-range solution the judge rejects over budget, then the reference with the probe tally, then the badge screen + persistence.
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const require = createRequire(import.meta.url);
const { chromium, devices } = require("playwright");
const base = process.argv[2] ?? "http://localhost:3000";
const shots = process.env.SHOT_DIR;
const answers = [...readFileSync("content/gyms/r8.ts", "utf8").matchAll(/answer: "((?:[^"\\]|\\.)*)"/g)].map((m) => m[1].replace(/\\"/g, '"'));
const sol = (id) => readFileSync(`content/problems/R8/${id}/solution.cpp`, "utf8");
const bad = `class Solution {
public:
    int firstFlooded(int n) {
        auto it = std::ranges::partition_point(std::views::iota(1, n), [](int c) { return !isFlooded(c); });
        return *it;
    }
};`;
const closed = `class Solution {
public:
    int firstFlooded(int n) {
        long long lo = 1, hi = n;
        int ans = n;
        while (lo <= hi) {
            const long long mid = lo + (hi - lo) / 2;
            if (isFlooded(static_cast<int>(mid))) { ans = static_cast<int>(mid); hi = mid - 1; }
            else lo = mid + 1;
        }
        return ans;
    }
};`;
const browser = await chromium.launch({ channel: "chromium" });
let failed = false;
const fail = (m) => { console.error("FAIL", m); failed = true; };
for (const [name, opts] of [["desktop", { viewport: { width: 1280, height: 800 } }], ["iphone", devices["iPhone 14"]]]) {
  const ctx = await browser.newContext(opts);
  const page = await ctx.newPage();
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(String(e)));
  const shot = async (n) => { if (shots) await page.screenshot({ path: `${shots}/gym-bay-${name}-${n}.png`, fullPage: true }); };
  const overflow = async (n) => { if (await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)) fail(`${name}: overflow at ${n}`); };
  await page.goto(`${base}/gym/bay/`);
  await page.getByTestId("gym-intro").waitFor();
  await shot("intro"); await overflow("intro");
  await page.getByRole("button", { name: /Challenge the Bisect Sage/ }).click();
  for (let i = 0; i < answers.length; ++i) {
    await page.getByTestId("blitz").waitFor();
    const group = page.getByRole("group", { name: "Options" });
    if (i === 3) await group.getByRole("button").filter({ hasNotText: answers[i] }).first().click();
    else await group.getByRole("button", { name: answers[i], exact: true }).click();
    await page.getByTestId("blitz-why").waitFor();
    if (i === 1) { await shot("blitz-answered"); await overflow("blitz"); }
    await page.getByTestId("blitz-why").getByRole("button").click();
  }
  await page.getByTestId("gym-interstitial").waitFor();
  const text = await page.getByTestId("gym-interstitial").innerText();
  if (!/7\/8/.test(text)) fail(`${name}: expected 7/8 blitz, got: ${text}`);
  await shot("core-card"); await overflow("core-card");
  await page.getByRole("button", { name: /Begin/ }).click();
  await page.locator(".cm-content").waitFor({ timeout: 60000 });
  await page.waitForTimeout(2500);
  if (name === "iphone") await page.getByRole("tab", { name: "Stage" }).click();
  await page.waitForTimeout(500);
  await shot("battle-stage");
  if (name === "iphone") await page.getByRole("tab", { name: "Code" }).click();
  // After a win the Debrief (editorial, reference diff) shows before the gym continues.
  const debrief = async (tag) => {
    await page.getByTestId("debrief").waitFor({ timeout: 15000 }).catch(() => fail(`${name}: no debrief after ${tag}`));
    if (tag === "core") {
      await page.getByText("Editorial (").click();
      await page.getByText("Your code vs the reference").click();
      if (!(await page.getByTestId("debrief-editorial").innerText()).includes("Key insight")) fail(`${name}: editorial missing Key insight`);
      if (!(await page.getByTestId("debrief-diff").innerText()).length) fail(`${name}: empty diff`);
      await shot("debrief"); await overflow("debrief");
    }
    await page.getByTestId("debrief").getByRole("button", { name: /^Continue/ }).click();
  };
  const solve = async (id, code, tag) => {
    if (name === "iphone") await page.getByRole("tab", { name: "Code" }).click();
    await page.locator(".cm-content").waitFor({ timeout: 60000 });
    await page.locator(".cm-content").click();
    await page.keyboard.press("Control+A");
    await page.keyboard.insertText(code);
    if (name === "iphone") await page.getByRole("tab", { name: "Code" }).click();
    await page.getByRole("button", { name: /^Submit/ }).click();
    return tag;
  };
  await solve("tide-span", sol("tide-span"), "core");
  await page.getByRole("button", { name: /Foe beaten/ }).waitFor({ timeout: 180000 });
  await shot("core-won"); await overflow("core-won");
  await page.getByRole("button", { name: /Foe beaten/ }).click();
  await debrief("core");
  await page.getByTestId("gym-interstitial").waitFor();
  await page.getByRole("button", { name: /Begin/ }).click();
  // signature: a library partition_point is rejected by the Counted probes rule before compiling
  await page.locator(".cm-content").waitFor({ timeout: 60000 });
  if (name === "iphone") await page.getByRole("tab", { name: "Problem" }).click();
  if (await page.getByText("```").count()) fail(`${name}: raw code fence in the First Flood statement`);
  await shot("sig-problem"); await overflow("sig-problem");
  if (name === "iphone") await page.getByRole("tab", { name: "Code" }).click();
  await page.getByTestId("probe-tally").waitFor({ timeout: 60000 }).catch(() => fail(`${name}: no probe tally on the interactive round`));
  await solve("first-flood", bad, "sig-bad");
  await page.getByText(/Counted probes: a library binary search/).first().waitFor({ state: "attached", timeout: 120000 }).catch(() => fail(`${name}: Counted probes did not reject partition_point`));
  await shot("sig-rejected"); await overflow("sig-rejected");
  // the closed-range loop spends one probe too many on a power of two: the judge stops it
  await solve("first-flood", closed, "sig-closed");
  await page.getByText(/probe budget exceeded/).first().waitFor({ state: "attached", timeout: 120000 }).catch(() => fail(`${name}: closed-range loop was not stopped by the probe budget`));
  await shot("sig-over-budget"); await overflow("sig-over-budget");
  await solve("first-flood", sol("first-flood"), "sig");
  await page.getByRole("button", { name: /Foe beaten/ }).waitFor({ timeout: 90000 }).catch(async () => { await shot("sig-stuck"); console.error(await page.locator("body").innerText()); throw new Error("signature not won"); });
  const tally = await page.getByTestId("probe-tally").innerText();
  if (!/31 of 31 probes on test \d+: exactly on budget/.test(tally)) fail(`${name}: unexpected probe tally: ${tally}`);
  await shot("sig-won"); await overflow("sig-won");
  await page.getByRole("button", { name: /Foe beaten/ }).click();
  await debrief("sig");
  await page.getByTestId("gym-end").waitFor();
  const end = await page.getByTestId("gym-end").innerText();
  if (!/Halving Badge earned/.test(end)) fail(`${name}: no badge: ${end}`);
  await shot("badge"); await overflow("badge");
  await page.reload();
  await page.getByText(/already hold the Halving Badge/).waitFor({ timeout: 15000 }).catch(() => fail(`${name}: badge not persisted`));
  if (errors.length) fail(`${name}: console errors: ${errors.join(" | ")}`);
  await ctx.close();
}
await browser.close();
process.exit(failed ? 1 : 0);
