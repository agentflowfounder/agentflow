import { useMemo, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

function highlight(text: string, term: string) {
  if (!term) return text;
  const esc = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return text.split(new RegExp(`(${esc})`, "gi")).map((part, i) =>
    part.toLowerCase() === term.toLowerCase() ? <mark key={i} className="rounded bg-gold px-0.5 text-gold-foreground">{part}</mark> : part,
  );
}

export function Transcript({ text }: { text?: string }) {
  const [term, setTerm] = useState("");
  const count = useMemo(() => {
    if (!text || !term) return 0;
    return text.toLowerCase().split(term.toLowerCase()).length - 1;
  }, [text, term]);

  return (
    <Collapsible className="rounded-xl border border-border bg-card">
      <CollapsibleTrigger className="group flex min-h-14 w-full items-center justify-between px-5 text-left font-heading text-2xl font-extrabold">
        Transcript
        <ChevronDown className="size-6 transition-transform group-data-[state=open]:rotate-180" aria-hidden />
      </CollapsibleTrigger>
      <CollapsibleContent className="border-t border-border p-5">
        {text ? (
          <>
            <label htmlFor="transcript-find" className="text-sm font-semibold">Find in transcript</label>
            <input id="transcript-find" type="search" value={term} onChange={(e) => setTerm(e.target.value)} className="mt-1 min-h-12 w-full rounded-md border border-input bg-background px-3" />
            {term && <p className="mt-2 text-sm text-muted-foreground" aria-live="polite">{count} match{count === 1 ? "" : "es"}</p>}
            <div className="mt-4 whitespace-pre-line">{highlight(text, term)}</div>
          </>
        ) : (
          <div className="rounded-lg border-2 border-dashed border-muted-foreground/50 p-6 text-center text-muted-foreground">
            Transcript will be generated automatically
          </div>
        )}
      </CollapsibleContent>
    </Collapsible>
  );
}
