// Builds the three portrait slots from Jerry's real photos in images-src/portraits/.
// The originals are small, so they are enlarged cleanly (no AI upscaling of a real face).
// Replace the two source files with higher-resolution originals and re-run: npm run images:portraits
import sharp from "sharp";

const root = new URL("../", import.meta.url);
const src = (n) => new URL(`images-src/portraits/${n}`, root).pathname;
const out = (n) => new URL(`public/site/${n}`, root).pathname;

// IMG-HOME-01 and IMG-ABOUT-01 (800x1000, 4:5): head-and-shoulders portrait.
const p = sharp(src("jerry-portrait.png"));
const { width = 0, height = 0 } = await p.metadata();
const cropH = Math.min(height, Math.round(width * 1.25));
await sharp(src("jerry-portrait.png"))
  .extract({ left: 0, top: Math.max(0, Math.round((height - cropH) * 0.15)), width, height: cropH })
  .resize(800, 1000, { kernel: "lanczos3" })
  .sharpen({ sigma: 0.8 })
  .webp({ quality: 85 })
  .toFile(out("IMG-HOME-01.webp"));

// IMG-HIGH-00 (800x600, 4:3): the standing-with-sign photo is tall, so show it whole
// over a softened, darkened copy of itself instead of cropping off the sign.
const bg = await sharp(src("jerry-with-sign.png"))
  .resize(800, 600, { fit: "cover", position: "centre", kernel: "lanczos3" })
  .blur(28)
  .modulate({ brightness: 0.45 })
  .toBuffer();
const fg = await sharp(src("jerry-with-sign.png")).resize({ height: 600, kernel: "lanczos3" }).sharpen({ sigma: 0.8 }).toBuffer();
await sharp(bg).composite([{ input: fg, gravity: "centre" }]).webp({ quality: 85 }).toFile(out("IMG-HIGH-00.webp"));
console.log("portraits written: IMG-HOME-01.webp (800x1000), IMG-HIGH-00.webp (800x600)");
