import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 md:flex-row md:items-center md:justify-between">
        <div><p>(c) 1999-2026 Jerry Pippin Productions. All rights reserved, unless otherwise credited.</p><p className="mt-1 text-sm opacity-75">Private preview, made in honor of Jerry Pippin. Design sample by Agent Flow.</p></div>
        <ul className="flex flex-wrap gap-4">
          <li><Link to="/advertise" className="inline-flex min-h-11 items-center underline underline-offset-4">Advertise with Us</Link></li>
          <li><Link to="/policies" className="inline-flex min-h-11 items-center underline underline-offset-4">Policies, Terms and Conditions</Link></li>
        </ul>
      </div>
    </footer>
  );
}
