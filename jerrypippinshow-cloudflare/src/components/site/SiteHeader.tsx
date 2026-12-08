import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, RadioTower, X } from "lucide-react";


const linkCls = "inline-flex min-h-11 items-center rounded-md px-3 font-medium text-foreground hover:bg-tint";

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <>
      <Link to="/shows" className={linkCls} onClick={onNavigate}>Shows</Link>
      <Link to="/highlights" className={linkCls} onClick={onNavigate}>Highlights</Link>
      <Link to="/about" className={linkCls} onClick={onNavigate}>About Jerry</Link>
      <Link to="/pippin-place" className={linkCls} onClick={onNavigate}>Pippin Place</Link>
      <Link to="/contact" className="inline-flex min-h-11 items-center justify-center rounded-md bg-gold px-5 font-semibold text-gold-foreground hover:brightness-95" onClick={onNavigate}>
        Contact
      </Link>
    </>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="border-b border-border bg-background">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link to="/" className="flex min-w-0 items-center gap-3 rounded-md">
          <RadioTower className="size-8 shrink-0 text-primary" aria-hidden />
          <span className="min-w-0">
            <span className="block font-heading text-xl font-extrabold leading-tight">The Jerry Pippin Show</span>
            <span className="block text-sm text-muted-foreground">Adventures in Internet Broadcasting</span>
          </span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          <NavLinks />
        </nav>
        <button
          type="button"
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-md border border-border lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Main mobile" className="flex flex-col gap-1 border-t border-border px-4 py-3 lg:hidden">
          <NavLinks onNavigate={() => setOpen(false)} />
        </nav>
      )}
    </header>
  );
}
