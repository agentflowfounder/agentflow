import { useEffect, useState } from "react";
import { fetchLikes, sendLike, visitorId, type LikeState } from "@/lib/likes";

export function LikeButton({ slug }: { slug: string }) {
  const [state, setState] = useState<LikeState | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let alive = true;
    fetchLikes({ data: { slug, visitor: visitorId() } })
      .then((s) => alive && setState(s))
      .catch(() => alive && setState({ count: 0, liked: false }));
    return () => { alive = false; };
  }, [slug]);

  async function toggle() {
    if (busy || !state) return;
    setBusy(true);
    const before = state;
    setState({ count: before.count + (before.liked ? -1 : 1), liked: !before.liked });
    try {
      setState(await sendLike({ data: { slug, visitor: visitorId() } }));
    } catch {
      setState(before);
    } finally {
      setBusy(false);
    }
  }

  const liked = state?.liked ?? false;
  const count = state?.count ?? 0;
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={liked}
      disabled={!state}
      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-5 text-base font-semibold hover:bg-tint disabled:opacity-60"
    >
      <span aria-hidden>{liked ? "♥" : "♡"}</span>
      <span>{liked ? "You honored this show" : "Honor this show"}</span>
      <span className="text-muted-foreground" aria-label={`${count} ${count === 1 ? "like" : "likes"}`}>{count}</span>
    </button>
  );
}
