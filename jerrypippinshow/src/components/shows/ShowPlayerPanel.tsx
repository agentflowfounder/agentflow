import { useEffect, useState } from "react";
import { Download, Link2, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import type { Show } from "@/data/mock";
import { formatTime, PlayButton, useAudio } from "@/components/site/audio";

const SPEEDS = [0.75, 1, 1.25, 1.5];
const btn = "inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-navy-foreground/40 px-4 font-semibold text-navy-foreground hover:bg-navy-foreground/10";

export function ShowPlayerPanel({ show }: { show: Show }) {
  const { current, time, duration, seek, skip, rate, setRate, toggle } = useAudio();
  const active = current?.id === show.id;
  const total = active ? duration : (show.durationSec ?? 0);
  const elapsed = active ? time : 0;
  const [url, setUrl] = useState("");
  useEffect(() => setUrl(window.location.href), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Share link copied");
    } catch {
      toast.error("Couldn't copy the link");
    }
  };

  return (
    <section aria-label="Player" className="rounded-xl bg-navy p-5 text-navy-foreground md:p-6">
      <div className="flex items-center gap-4">
        <PlayButton show={show} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-3 text-sm">
            <span className="tabular-nums">{formatTime(elapsed)}</span>
            <input
              type="range"
              min={0}
              max={total || 0}
              step={1}
              value={Math.min(elapsed, total || 0)}
              disabled={!active}
              onChange={(e) => seek(Number(e.target.value))}
              aria-label="Show position"
              className="h-11 flex-1 accent-gold"
            />
            <span className="tabular-nums">{show.durationSec === null && !active ? "[TBD]" : formatTime(total)}</span>
          </div>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" className={btn} onClick={() => (active ? skip(-15) : toggle(show))} aria-label="Back 15 seconds">
          <RotateCcw className="size-5" aria-hidden /> Back 15 s
        </button>
        <label className="inline-flex min-h-11 items-center gap-2 font-semibold">
          Speed
          <select value={rate} onChange={(e) => setRate(Number(e.target.value))} className="min-h-11 rounded-md border border-input bg-card px-2 text-foreground">
            {SPEEDS.map((s) => <option key={s} value={s}>{s}x</option>)}
          </select>
        </label>
        <a href={show.audioUrl} download className={`${btn} border-gold bg-gold text-gold-foreground hover:bg-gold hover:brightness-95`}>
          <Download className="size-5" aria-hidden /> Download MP3
        </a>
        <button type="button" className={btn} onClick={() => void copy()}>
          <Link2 className="size-5" aria-hidden /> Copy share link
        </button>
      </div>
      <p className="mt-4 flex flex-wrap items-center gap-x-4">
        <span>Share:</span>
        <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center underline underline-offset-4">Facebook</a>
        <a href={`https://x.com/intent/post?url=${encodeURIComponent(url)}&text=${encodeURIComponent(show.title)}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center underline underline-offset-4">X</a>
      </p>
    </section>
  );
}
