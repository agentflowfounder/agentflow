import { createFileRoute } from "@tanstack/react-router";

// Streams audio and images from the R2 bucket (binding MEDIA) with HTTP Range support,
// so the audio player can seek. Example: /media/audio/larry-dicken.mp3 -> R2 key audio/larry-dicken.mp3
const ALLOWED_PREFIXES = ["audio/", "images/", "site/"];

function parseKey(splat: string | undefined): string | null {
  const key = decodeURIComponent(splat ?? "");
  if (!key || key.includes("..") || key.startsWith("/") || key.includes("\\")) return null;
  return ALLOWED_PREFIXES.some((p) => key.startsWith(p)) ? key : null;
}

export const Route = createFileRoute("/media/$")({
  server: {
    handlers: {
      GET: async ({ request, params }) => {
        const key = parseKey(params["_splat"]);
        if (!key) return new Response("Not found", { status: 404 });

        let bucket: R2Bucket | undefined;
        try {
          const { env } = await import("cloudflare:workers");
          bucket = (env as unknown as { MEDIA?: R2Bucket }).MEDIA;
        } catch {
          bucket = undefined;
        }
        if (!bucket) return new Response("Media storage is not connected", { status: 503 });

        const object = await bucket.get(key, { range: request.headers, onlyIf: request.headers });
        if (!object) return new Response("Not found", { status: 404 });

        const headers = new Headers();
        object.writeHttpMetadata(headers);
        headers.set("etag", object.httpEtag);
        headers.set("accept-ranges", "bytes");
        headers.set("cache-control", "public, max-age=86400");
        if (!headers.has("content-type")) {
          headers.set("content-type", key.endsWith(".mp3") ? "audio/mpeg" : "application/octet-stream");
        }

        if (!("body" in object)) return new Response(null, { status: 304, headers }); // conditional request matched

        let status = 200;
        const range = object.range;
        if (range && request.headers.has("range")) {
          const size = object.size;
          const start = "suffix" in range && range.suffix !== undefined ? Math.max(size - range.suffix, 0) : (range as { offset?: number }).offset ?? 0;
          const length = "suffix" in range && range.suffix !== undefined ? size - start : (range as { length?: number }).length ?? size - start;
          headers.set("content-range", `bytes ${start}-${start + length - 1}/${size}`);
          headers.set("content-length", String(length));
          status = 206;
        } else {
          headers.set("content-length", String(object.size));
        }
        return new Response(object.body, { status, headers });
      },
    },
  },
});
