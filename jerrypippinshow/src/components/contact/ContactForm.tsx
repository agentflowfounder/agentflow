import { useState, type FormEvent } from "react";
import { useHydrated } from "@tanstack/react-router";
import { Check, ChevronsUpDown } from "lucide-react";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { contactTopics, validateContact, type ContactTopic } from "@/lib/contact";

type Errors = Partial<Record<"name" | "email" | "topic" | "show" | "message" | "website", string>>;
const field = "mt-2 min-h-11 w-full rounded-md border border-input bg-background px-3 text-foreground";
export function ContactForm({ initialTopic, shows }: { initialTopic: ContactTopic | ""; shows: { id: string; title: string }[] }) {
  const hydrated = useHydrated();
  const [topic, setTopic] = useState<ContactTopic | "">(initialTopic);
  const [show, setShow] = useState("");
  const [open, setOpen] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [complete, setComplete] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const result = validateContact({ name: data.get("name"), email: data.get("email"), topic, show: topic === "broken-link" ? show : "", message: data.get("message"), website: data.get("website") }, shows.map((item) => item.id));
    if (!result.success) {
      const next: Errors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof Errors;
        next[key] ??= issue.message;
      }
      setErrors(next);
      const key = result.error.issues[0]?.path[0];
      if (typeof key === "string") form.querySelector<HTMLElement>(`[id="contact-${key}"]`)?.focus();
      return;
    }
    setErrors({});
    // TODO: POST result.data to /api/contact, validating again in the Worker.
    // This preview intentionally sends no request and stores no personal information.
    setComplete(true);
  };
  const error = (key: keyof Errors) => errors[key] ? <p id={`contact-${key}-error`} className="mt-2 text-sm font-semibold text-destructive">{errors[key]}</p> : null;
  const accessibility = (key: keyof Errors) => ({ "aria-invalid": !!errors[key], "aria-describedby": errors[key] ? `contact-${key}-error` : undefined });
  if (complete) return <div role="status" className="rounded-lg border border-border bg-tint p-6"><h2 className="text-2xl">Thank you. Jane will reply soon.</h2><p className="mt-3">Preview only: your message has not been sent or saved. To reach Jane now, email <a href="mailto:jerry@jerrypippin.com" className="font-semibold text-link underline underline-offset-4">jerry@jerrypippin.com</a>.</p><button type="button" onClick={() => setComplete(false)} className="mt-4 min-h-11 rounded-md border border-border bg-background px-5 font-semibold">Write another message</button></div>;
  return <form onSubmit={submit} noValidate className="space-y-5">
    <p className="rounded-lg border border-border bg-tint p-4 text-muted-foreground">This form is a preview and does not send or save messages yet. Please use the email link to contact Jane.</p>
    <div><label htmlFor="contact-name" className="block font-semibold">Name</label><input id="contact-name" name="name" autoComplete="name" maxLength={100} required className={field} {...accessibility("name")} />{error("name")}</div>
    <div><label htmlFor="contact-email" className="block font-semibold">Email</label><input id="contact-email" name="email" type="email" autoComplete="email" maxLength={255} required className={field} {...accessibility("email")} />{error("email")}</div>
    <div><label htmlFor="contact-topic" className="block font-semibold">Topic</label><select id="contact-topic" value={topic} required className={field} {...accessibility("topic")} onChange={(event) => { setTopic(event.target.value as ContactTopic | ""); setShow(""); setOpen(false); }}><option value="">Choose a topic</option>{contactTopics.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}</select>{error("topic")}</div>
    {topic === "broken-link" && <div><label id="contact-show-label" htmlFor="contact-show" className="block font-semibold">Which show?</label><p className="mt-1 text-sm text-muted-foreground">Optional — search the archive if you know the title.</p><Popover open={open} onOpenChange={setOpen}><PopoverTrigger asChild><button id="contact-show" type="button" role="combobox" aria-labelledby="contact-show-label" aria-expanded={open} {...accessibility("show")} className={`${field} flex items-center justify-between gap-3 py-2 text-left`}><span className="min-w-0">{shows.find((item) => item.id === show)?.title ?? "Choose a show"}</span><ChevronsUpDown className="size-5 shrink-0" aria-hidden /></button></PopoverTrigger><PopoverContent align="start" className="w-[var(--radix-popover-trigger-width)] p-0"><Command><CommandInput aria-label="Search shows" placeholder="Search show titles" className="min-h-11 text-base" /><CommandList><CommandEmpty>No shows found.</CommandEmpty><CommandGroup><CommandItem value="No specific show" className="min-h-11 text-base" onSelect={() => { setShow(""); setOpen(false); }}>No specific show</CommandItem>{shows.map((item) => <CommandItem key={item.id} value={item.title} className="min-h-11 text-base" onSelect={() => { setShow(item.id); setOpen(false); }}>{item.title}{show === item.id && <Check className="ml-auto shrink-0" aria-hidden />}</CommandItem>)}</CommandGroup></CommandList></Command></PopoverContent></Popover>{error("show")}</div>}
    <div><label htmlFor="contact-message" className="block font-semibold">Message</label><textarea id="contact-message" name="message" rows={6} required maxLength={3000} className={`${field} py-3`} {...accessibility("message")} />{error("message")}<p className="mt-1 text-sm text-muted-foreground">Up to 3,000 characters.</p></div>
    <div hidden aria-hidden="true"><label htmlFor="contact-website">Leave this field empty</label><input id="contact-website" name="website" tabIndex={-1} autoComplete="off" /></div>{error("website")}
    {hydrated ? <button type="submit" className="min-h-11 rounded-md bg-gold px-6 font-semibold text-gold-foreground hover:brightness-95">Preview message</button> : <p className="text-muted-foreground">Loading form…</p>}
  </form>;
}
