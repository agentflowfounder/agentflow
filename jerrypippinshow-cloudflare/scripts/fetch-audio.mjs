// Downloads Bill's narration into public/audio/sample.mp3 (keeps existing file on failure).
import { writeFile, mkdir } from "node:fs/promises";
const URL_ = "https://v3b.fal.media/files/b/0ab5a68c/M_suvsxznQcC6vqly8bnj_output.mp3";
try {
  const r = await fetch(URL_);
  if (!r.ok) throw new Error("HTTP " + r.status);
  const buf = Buffer.from(await r.arrayBuffer());
  await mkdir("public/audio", { recursive: true });
  await writeFile("public/audio/sample.mp3", buf);
  console.log("Bill's narration saved:", buf.length, "bytes");
} catch (e) {
  console.warn("Could not fetch audio, keeping existing file:", e.message);
}
