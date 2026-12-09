import type { NextConfig } from "next";
import path from "node:path";

/**
 * Two build modes:
 *  - default (`npm run build`): a normal Next.js app for `next start`.
 *  - static (`npm run build:pages`): STATIC_EXPORT=1 writes plain files to out/
 *    for static hosts such as GitHub Pages. BASE_PATH sets the sub-path the
 *    site is served from (e.g. "/algo-clash").
 */
const staticExport = process.env.STATIC_EXPORT === "1";
const basePath = process.env.BASE_PATH ?? "";

const nextConfig: NextConfig = {
  turbopack: { root: path.resolve(".") },
  // Types are checked by `npm run typecheck` (tsc --noEmit), which CI and the Pages
  // workflow run before building. Next 16.5 would run the same tsc again as a child
  // process during `next build`; that program parses every problem's tests.json
  // (about 1 GB of JSON, ~2 GB of memory) on top of the bundler's own memory and
  // gets OOM-killed, so the duplicate pass is skipped here.
  typescript: { ignoreBuildErrors: true },
  outputFileTracingRoot: path.resolve("."),
  env: { NEXT_PUBLIC_BASE_PATH: basePath, NEXT_PUBLIC_PWA: staticExport ? "1" : "" },
  ...(staticExport
    ? {
        output: "export",
        basePath: basePath || undefined,
        // /play/ → play/index.html, which every static host serves
        trailingSlash: true,
        images: { unoptimized: true },
        // Next 16.5's export build of ~1 GB of tests.json modules went past a 13.6 GB
        // sandbox (16.4 peaked at 6.8 GB). Skipping the Turbopack build cache (CI never
        // restores it) and generating pages in one worker brings the peak to ~11 GB.
        experimental: { cpus: 1, turbopackFileSystemCacheForBuild: false },
      }
    : {}),
};

export default nextConfig;
