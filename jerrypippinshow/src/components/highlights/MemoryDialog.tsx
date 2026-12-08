import { useState } from "react";
import { z } from "zod";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const schema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(100, "Name is too long."),
  city: z.string().trim().max(100, "City is too long."),
  memory: z.string().trim().min(10, "Please write at least a sentence or two.").max(3000, "Please keep it under 3,000 characters."),
  email: z.union([z.literal(""), z.string().trim().email("That email address doesn't look right.")]),
});
type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

const field = "mt-1 min-h-12 w-full rounded-md border border-input bg-background px-3";

export function MemoryDialog() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const result = schema.safeParse({
      name: String(fd.get("name") ?? ""),
      city: String(fd.get("city") ?? ""),
      memory: String(fd.get("memory") ?? ""),
      email: String(fd.get("email") ?? "").trim(),
    });
    if (!result.success) {
      const next: Errors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof Errors;
        next[key] ??= issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    // TODO: POST result.data to /api/memories. Submissions must wait for Jane's approval before they are published.
    setSent(true);
  };

  const err = (k: keyof Errors) =>
    errors[k] ? <p id={`m-${k}-err`} className="mt-1 text-sm font-semibold text-destructive">{errors[k]}</p> : null;

  return (
    <Dialog open={open} onOpenChange={(o) => { setOpen(o); if (!o) { setSent(false); setErrors({}); } }}>
      <DialogTrigger className="inline-flex min-h-11 items-center rounded-md bg-gold px-6 font-semibold text-gold-foreground hover:brightness-95">
        Share a memory
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{sent ? "Thank you" : "Share a memory of Jerry"}</DialogTitle>
          <DialogDescription>
            {sent ? "Jane will read your memory and add it to the page once it's approved." : "Jane reads every memory before it appears on the site."}
          </DialogDescription>
        </DialogHeader>
        {sent ? (
          <button type="button" onClick={() => setOpen(false)} className="min-h-11 rounded-md bg-gold px-5 font-semibold text-gold-foreground">Close</button>
        ) : (
          <form onSubmit={submit} noValidate className="space-y-4">
            <div>
              <label htmlFor="m-name" className="font-semibold">Your name</label>
              <input id="m-name" name="name" className={field} aria-invalid={!!errors.name} aria-describedby={errors.name ? "m-name-err" : undefined} />
              {err("name")}
            </div>
            <div>
              <label htmlFor="m-city" className="font-semibold">City (optional)</label>
              <input id="m-city" name="city" className={field} />
              {err("city")}
            </div>
            <div>
              <label htmlFor="m-memory" className="font-semibold">Your memory</label>
              <textarea id="m-memory" name="memory" rows={5} className={`${field} py-2`} aria-invalid={!!errors.memory} aria-describedby={errors.memory ? "m-memory-err" : undefined} />
              {err("memory")}
            </div>
            <div>
              <label htmlFor="m-email" className="font-semibold">Email (optional, so Jane can reply)</label>
              <input id="m-email" name="email" type="email" className={field} aria-invalid={!!errors.email} aria-describedby={errors.email ? "m-email-err" : undefined} />
              {err("email")}
            </div>
            <button type="submit" className="min-h-11 rounded-md bg-gold px-5 font-semibold text-gold-foreground">Send memory</button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
