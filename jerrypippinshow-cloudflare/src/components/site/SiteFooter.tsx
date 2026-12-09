import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-tint">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-12 md:flex-row md:items-center md:justify-between">
        <div className="text-sm text-muted-foreground">
          <p className="font-heading text-lg font-semibold text-foreground">The Jerry Pippin Show</p>
          <p className="mt-1">(c) 1999-2026 Jerry Pippin Productions. All rights reserved, unless otherwise credited.</p>
          <p className="mt-1 opacity-75">Private preview, made in honor of Jerry Pippin. Design sample by Agent Flow.</p>
        </div>
        <ul className="flex flex-wrap gap-5 text-sm">
          <li><Link to="/advertise" className="inline-flex min-h-10 items-center text-foreground/80 hover:text-gold">Advertise with Us</Link></li>
          <li><Link to="/policies" className="inline-flex min-h-10 items-center text-foreground/80 hover:text-gold">Policies, Terms and Conditions</Link></li>
        </ul>
      </div>
    </footer>
  );
}
