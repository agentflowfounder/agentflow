import { createServerFn } from "@tanstack/react-start";

export interface LikeState { count: number; liked: boolean }

export const fetchLikes = createServerFn({ method: "GET" })
  .inputValidator((d: { slug: string; visitor: string | null }) => d)
  .handler(async ({ data }) => {
    const { readLikes } = await import("@/server/likes.server");
    return readLikes(data.slug, data.visitor);
  });

export const sendLike = createServerFn({ method: "POST" })
  .inputValidator((d: { slug: string; visitor: string }) => d)
  .handler(async ({ data }) => {
    const { toggleLike } = await import("@/server/likes.server");
    return toggleLike(data.slug, data.visitor);
  });

export function visitorId(): string {
  try {
    let id = localStorage.getItem("visitor");
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem("visitor", id);
    }
    return id;
  } catch {
    return "anon-" + Math.random().toString(36).slice(2, 12);
  }
}
