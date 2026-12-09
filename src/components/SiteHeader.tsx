import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";

const nav = [
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Media kit", to: "/media-kit" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[oklch(0.16_0.035_265/0.96)] text-white backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 md:px-8">
        <Link to="/" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--gold)]/70 font-display text-lg text-[var(--gold)]">
            M
          </span>
          <span className="font-display text-lg tracking-tight md:text-xl">Major Petersam</span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm md:flex">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-white/70 transition-colors hover:text-[var(--gold)]"
              activeProps={{ className: "text-[var(--gold)]" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          to="/contact"
          className="hidden items-center gap-2 rounded-full bg-[var(--gold)] px-5 py-3 text-sm font-semibold text-[var(--gold-foreground)] transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-gold)] md:inline-flex"
        >
          Start a conversation <ArrowUpRight className="h-4 w-4" />
        </Link>
        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="border-t border-white/10 bg-[oklch(0.16_0.035_265)] px-5 py-5 md:hidden">
          <nav className="flex flex-col gap-4">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="py-1 text-sm text-white/80"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-[var(--gold)] px-5 py-3 text-center text-sm font-semibold text-[var(--gold-foreground)]"
            >
              Start a conversation
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
