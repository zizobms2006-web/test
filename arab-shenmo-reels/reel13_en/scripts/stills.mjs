// Usage: node scripts/stills.mjs <outdir> <comp> <frame> [<frame> ...]
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";
import fs from "node:fs";

const [outdir, comp, ...frames] = process.argv.slice(2);
fs.mkdirSync(outdir, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), publicDir: path.resolve("public") });
const composition = await selectComposition({ serveUrl, id: comp, chromiumOptions: { gl: "swangle" } });
for (const f of frames) {
  const output = path.join(outdir, `${comp}_${String(f).padStart(4, "0")}.png`);
  await renderStill({ serveUrl, composition, frame: Number(f), output, chromiumOptions: { gl: "swangle" }, timeoutInMilliseconds: 120000 });
  console.log("wrote", output);
}
