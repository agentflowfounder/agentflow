import { Link } from "@tanstack/react-router";
import type { Show } from "@/data/mock";
import { SpecImage } from "@/components/site/SpecImage";
import { PlayButton } from "@/components/site/audio";
import { collectionImageId, collectionName, formatAirDate, formatDuration } from "@/lib/show-format";

export function ShowCard({ show }: { show: Show }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card">
      <div className="aspect-[3/2] overflow-hidden border-b border-border">
        <SpecImage id={collectionImageId(show.collection)} className="rounded-none border-0" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm font-bold uppercase tracking-wide text-link">{collectionName(show.collection)}</p>
        <h3 className="mt-1 text-xl">{show.title}</h3>
        <p className="mt-2 text-muted-foreground">
          {formatAirDate(show.airDate)} · {formatDuration(show.durationSec)}
        </p>
        <div className="mt-auto flex items-center gap-4 pt-4">
          <PlayButton show={show} size="sm" />
          <Link to="/shows/$slug" params={{ slug: show.slug }} className="inline-flex min-h-11 items-center font-semibold text-link underline underline-offset-4">
            Details<span className="sr-only">: {show.title}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
