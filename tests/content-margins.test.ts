/**
 * How far every wrong/*tle*.cpp overshoots the time limit natively: `npm run content:margins [-- -t <problem id>]`.
 * Skipped in the normal suite, because it measures time and fast machines give smaller margins. The CI runner can be
 * more than three times as fast as a routine machine, so a slow solution needs at least MIN_MARGIN times the limit on one test.
 */
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { compileNative, findPackages, loadPackage, slowestTest } from "../lib/content/native";

const MIN_MARGIN = Number(process.env.MIN_MARGIN ?? 5);
const [shard, shards] = (process.env.CONTENT_SHARD ?? "1/1").split("/").map(Number);

describe.runIf(process.env.CONTENT_MARGINS === "1")("time limit margins", async () => {
  const pkgs = await Promise.all(findPackages(join(process.cwd(), "content", "problems")).map(loadPackage));
  for (const p of pkgs.filter((_, i) => i % shards === shard - 1)) {
    if (p.meta.spec.kind === "interactive") continue; // judged by the probe budget, not by time
    for (const w of p.wrong.filter((x) => /tle/i.test(x.name))) {
      it(`${p.id} ${w.name}`, () => {
        const limit = p.meta.timeLimitMs;
        const inputs = (p.tests ?? []).map((t) => t.input.split("\n"));
        const ref = slowestTest(compileNative(p.meta.spec, p.solution).bin, inputs, limit);
        const slow = slowestTest(compileNative(p.meta.spec, w.code).bin, inputs, limit * MIN_MARGIN);
        console.log(`margin ${p.id} ${w.name} limit=${limit} reference=${ref.wallMs} slow=${slow.wallMs}${slow.status === "TLE" ? "+" : ""} status=${slow.status} x${(slow.wallMs / limit).toFixed(1)}`);
        expect(slow.status).toBe("TLE");
      });
    }
  }
});
