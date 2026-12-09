import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";

const linkCls = "inline-flex min-h-10 items-center rounded-full px-4 text-[15px] font-medium text-foreground/80 transition-colors hover:bg-foreground/10 hover:text-foreground";

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <>
      <Link to="/shows" className={linkCls} onClick={onNavigate}>Shows</Link>
      <Link to="/highlights" className={linkCls} onClick={onNavigate}>Highlights</Link>
      <Link to="/about" className={linkCls} onClick={onNavigate}>About</Link>
      <Link to="/pippin-place" className={linkCls} onClick={onNavigate}>Pippin Place</Link>
      <Link to="/contact" className="btn-pill btn-solid ml-2 !min-h-10 !px-5" onClick={onNavigate}>Contact</Link>
    </>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <Link to="/" className="flex items-center gap-3 rounded-md">
          <span className="eq" aria-hidden><i /><i /><i /><i /></span>
          <span className="font-heading text-lg font-semibold tracking-tight">The Jerry Pippin Show</span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          <NavLinks />
        </nav>
        <button
          type="button"
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-border lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Main mobile" className="flex flex-col gap-1 border-t border-border px-5 py-3 lg:hidden">
          <NavLinks onNavigate={() => setOpen(false)} />
        </nav>
      )}
    </header>
  );
}
