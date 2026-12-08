// Downloads the quick-test images listed in image_manifest.json into public/site/.
// Run on a machine that can reach fal.media:  node scripts/fetch-images.mjs
// Then convert to WebP and resize to finalSize (see manifest) before publishing.
import { readFile, writeFile, mkdir } from "node:fs/promises";
const manifest = JSON.parse(await readFile(new URL("../image_manifest.json", import.meta.url)));
await mkdir(new URL("../public/site/", import.meta.url), { recursive: true });
for (const img of manifest) {
  const res = await fetch(img.testUrl);
  if (!res.ok) { console.error("FAILED", img.id, res.status); continue; }
  await writeFile(new URL(`../public/site/${img.id}.jpg`, import.meta.url), Buffer.from(await res.arrayBuffer()));
  console.log("saved", img.id);
}
