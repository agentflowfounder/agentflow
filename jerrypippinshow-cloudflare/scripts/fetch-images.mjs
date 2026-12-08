// Downloads the 26 quick-test images listed in image_manifest.json into images-src/.
// Run on a computer that can reach fal.media:   npm run images:fetch   (or: node scripts/fetch-images.mjs)
// Then run:                                      npm run images:optimize
import { readFile, writeFile, mkdir } from "node:fs/promises";

const manifest = JSON.parse(await readFile(new URL("../image_manifest.json", import.meta.url), "utf8"));
await mkdir(new URL("../images-src/", import.meta.url), { recursive: true });

let failed = 0;
for (const img of manifest) {
  const res = await fetch(img.testUrl);
  if (!res.ok) {
    console.error("FAILED", img.id, res.status);
    failed++;
    continue;
  }
  await writeFile(new URL(`../images-src/${img.id}.jpg`, import.meta.url), Buffer.from(await res.arrayBuffer()));
  console.log("saved", img.id);
}
console.log(failed ? `${failed} image(s) failed - send me the FAILED lines.` : `All ${manifest.length} images saved to images-src/.`);
process.exitCode = failed ? 1 : 0;
