import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";

const nav = [
  { label: "About", to: "/about" },
  
  { label: "Disciplines", to: "/disciplines" },
  { label: "Services", to: "/services" },
  { label: "Projects", to: "/projects" },
  { label: "People", to: "/people" },
  { label: "Insights", to: "/insights" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 glass-header text-primary-foreground transition-all duration-300 ${
        scrolled ? "border-b border-gold/50 shadow-sm" : "border-b border-gold/25"
      }`}
    >
      <div className="shell flex h-24 items-center justify-between gap-4">
        <Link to="/" className="flex items-center" aria-label="UIP Africa Home">
          <img
            src="/uip-logo-white.png?v=2"
            alt="UIP Africa - Urban Infrastructure Projects Africa"
            className="h-14 sm:h-16 w-auto object-contain"
          />
        </Link>

        <nav className="hidden items-center gap-5 xl:gap-7 lg:flex">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeProps={{ className: "is-active" }}
              className="nav-link relative py-7 text-base font-bold text-primary-foreground transition-colors hover:text-gold"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="hidden items-center gap-2 bg-gold px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-gold-foreground transition-colors hover:bg-primary-foreground hover:text-primary sm:inline-flex"
          >
            Contact Us
          </Link>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center border border-gold/50 bg-primary text-primary-foreground lg:hidden"
          >
            <span className="relative block h-3 w-5">
              <span
                className={`absolute left-0 block h-px w-5 bg-current transition-transform duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 block h-px w-5 bg-current transition-transform duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`}
              />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-gold/30 glass-header shadow-lg lg:hidden">
          <nav className="shell flex flex-col py-4">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                activeProps={{ className: "is-active" }}
                className="mobile-nav-link border-b border-primary-foreground/15 py-4 font-display text-2xl font-bold transition-all hover:text-gold"
              >
                {n.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-5 bg-gold px-5 py-4 text-center text-xs font-bold uppercase tracking-[0.16em] text-gold-foreground transition-colors hover:bg-primary-foreground hover:text-primary"
            >
              Contact Us
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
