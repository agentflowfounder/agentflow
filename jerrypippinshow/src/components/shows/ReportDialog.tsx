import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const field = "mt-1 min-h-12 w-full rounded-md border border-input bg-background px-3";

// Later: POST { showSlug, name, email, message } to /api/report.
export function ReportDialog({ showTitle }: { showTitle: string }) {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  return (
    <Dialog open={open} onOpenChange={(o) => { setOpen(o); if (!o) setSent(false); }}>
      <DialogTrigger className="mt-3 inline-flex min-h-11 items-center rounded-md bg-navy px-5 font-semibold text-navy-foreground hover:brightness-110">
        Report this show
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{sent ? "Thank you" : "Report this show"}</DialogTitle>
          <DialogDescription>{sent ? "Jane will look into it right away." : showTitle}</DialogDescription>
        </DialogHeader>
        {sent ? (
          <button type="button" onClick={() => setOpen(false)} className="min-h-11 rounded-md bg-gold px-5 font-semibold text-gold-foreground">Close</button>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4">
            <div><label htmlFor="r-name" className="font-semibold">Name (optional)</label><input id="r-name" className={field} /></div>
            <div><label htmlFor="r-email" className="font-semibold">Email (optional)</label><input id="r-email" type="email" className={field} /></div>
            <div><label htmlFor="r-msg" className="font-semibold">What's wrong?</label><textarea id="r-msg" required rows={4} className={`${field} py-2`} /></div>
            <button type="submit" className="min-h-11 rounded-md bg-gold px-5 font-semibold text-gold-foreground">Send report</button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
