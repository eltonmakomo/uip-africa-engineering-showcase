import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown, Minus, Plus } from "lucide-react";
import { services } from "@/lib/site-data";

const toSlug = (value: string) => value.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const nav = [
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Projects", to: "/projects" },
  { label: "Insights", to: "/insights" },
  { label: "Team", to: "/team" },
  { label: "Careers", to: "/careers" },
] as const;

const desktopLink =
  "nav-link relative py-7 text-base font-bold text-primary-foreground transition-colors hover:text-gold";
const mobileLink =
  "mobile-nav-link py-4 font-display text-2xl font-bold transition-all hover:text-primary focus-visible:text-primary";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [classesOpen, setClassesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Back at the top on wide screens the full menu returns, so drop the collapsed panel.
  useEffect(() => {
    if (!scrolled && window.matchMedia("(min-width: 1024px)").matches) {
      setOpen(false);
      setServicesOpen(false);
      setClassesOpen(false);
    }
  }, [scrolled]);

  const closeMenu = () => {
    setOpen(false);
    setServicesOpen(false);
    setClassesOpen(false);
  };

  // Scrolled with the menu closed: no band, only the menu button stays on screen.
  const bare = scrolled && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 text-primary-foreground transition-colors duration-300 ${
        bare
          ? "pointer-events-none border-b border-transparent"
          : `${open ? "" : "glass-header"} ${scrolled ? "border-b border-gold/50 shadow-sm" : "border-b border-gold/25"}`
      }`}
    >
      <div className={open ? "glass-header" : ""}>
      <div className="shell flex h-24 items-center justify-between gap-4">
        <Link to="/" className={`flex items-center ${bare ? "invisible" : ""}`} aria-label="UIP Africa Home">
          <img
            src="/uip-logo-white.png?v=2"
            alt="UIP Africa - Urban Infrastructure Projects Africa"
            className="h-14 sm:h-16 w-auto object-contain"
          />
        </Link>

        <nav aria-label="Main" className={`hidden items-center gap-5 xl:gap-7 ${scrolled ? "" : "lg:flex"}`}>
          {nav.map((n) =>
            n.to === "/services" ? (
              <div key={n.to} className="group relative">
                <Link to={n.to} activeProps={{ className: "is-active" }} className={`${desktopLink} inline-flex items-center gap-1`}>
                  {n.label}
                  <ChevronDown aria-hidden="true" className="h-4 w-4 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
                </Link>
                <div
                  className="invisible absolute left-0 top-full flex items-start border-t-4 border-gold bg-popover text-popover-foreground opacity-0 shadow-lg transition-opacity duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100"
                >
                  <ul aria-label="Services" className="max-h-[calc(100dvh-7rem)] w-80 overflow-y-auto py-2">
                    {services.map((s) => (
                      <li key={s.name}>
                        <div className={`grid grid-cols-[minmax(0,1fr)_auto] items-center ${s.flagship && classesOpen ? "bg-muted text-primary" : ""}`}>
                          <Link
                            to="/services/$slug"
                            params={{ slug: toSlug(s.name) }}
                            onClick={closeMenu}
                            className="block px-5 py-2.5 text-base font-semibold transition-colors hover:bg-muted hover:text-primary focus-visible:bg-muted focus-visible:text-primary"
                          >
                            {s.name}
                          </Link>
                          {s.flagship ? <ClassesToggle open={classesOpen} onToggle={() => setClassesOpen((v) => !v)} controls="desktop-asset-classes" className="mr-3" /> : null}
                        </div>
                      </li>
                    ))}
                  </ul>
                  {classesOpen ? (
                    <div className="max-h-[calc(100dvh-7rem)] w-72 overflow-y-auto border-l-4 border-gold bg-teal py-2 text-teal-foreground">
                      <p className="mx-5 border-b border-teal-foreground/30 py-2 text-sm font-bold uppercase tracking-wider">Asset classes</p>
                      <ul id="desktop-asset-classes" aria-label="Asset classes">
                        {services.filter((s) => s.flagship).flatMap((s) => s.offers.map((offer) => (
                          <li key={offer.title}>
                            <Link
                              to="/services/$slug"
                              params={{ slug: toSlug(s.name) }}
                              hash={toSlug(offer.title)}
                              onClick={closeMenu}
                              className="block px-5 py-2 text-base font-semibold transition-colors hover:bg-teal-foreground/10 focus-visible:bg-teal-foreground/10"
                            >
                              {offer.title}
                            </Link>
                          </li>
                        )))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              </div>
            ) : (
              <Link key={n.to} to={n.to} activeProps={{ className: "is-active" }} className={desktopLink}>
                {n.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className={`hidden items-center gap-2 bg-gold px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-gold-foreground transition-colors hover:bg-primary-foreground hover:text-primary sm:inline-flex ${bare ? "invisible" : ""}`}
          >
            Contact Us
          </Link>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => (open ? closeMenu() : setOpen(true))}
            className={`inline-flex h-11 w-11 items-center justify-center border border-gold/50 bg-primary text-primary-foreground ${scrolled ? "" : "lg:hidden"} ${bare ? "pointer-events-auto shadow-lg" : ""}`}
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
      </div>

      {open ? (
        <div className={`glass-menu max-h-[calc(100dvh-6rem)] overflow-y-auto border-t-2 border-gold text-popover-foreground shadow-lg ${scrolled ? "" : "lg:hidden"}`}>
          <nav aria-label="Mobile" className="shell flex flex-col py-4">
            {nav.map((n) =>
              n.to === "/services" ? (
                <div key={n.to} className="border-b border-border">
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                    <Link to={n.to} onClick={closeMenu} activeProps={{ className: "is-active" }} className={mobileLink}>
                      {n.label}
                    </Link>
                    <button
                      type="button"
                      aria-label={servicesOpen ? "Hide services" : "Show services"}
                      aria-expanded={servicesOpen}
                      aria-controls="mobile-services"
                      onClick={() => setServicesOpen((v) => !v)}
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-border text-primary transition-colors hover:bg-muted"
                    >
                      {servicesOpen ? <Minus aria-hidden="true" className="h-5 w-5" /> : <Plus aria-hidden="true" className="h-5 w-5" />}
                    </button>
                  </div>
                  {servicesOpen ? (
                    <ul id="mobile-services" className="mb-4 border-t-4 border-gold bg-popover py-2 text-popover-foreground">
                      {services.map((s) => (
                        <li key={s.name}>
                          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                            <Link
                              to="/services/$slug"
                              params={{ slug: toSlug(s.name) }}
                              onClick={closeMenu}
                              className="block px-4 py-3 text-lg font-semibold transition-colors hover:bg-muted hover:text-primary focus-visible:bg-muted focus-visible:text-primary"
                            >
                              {s.name}
                            </Link>
                            {s.flagship ? <ClassesToggle open={classesOpen} onToggle={() => setClassesOpen((v) => !v)} controls="mobile-asset-classes" className="mr-3" /> : null}
                          </div>
                          {s.flagship && classesOpen ? (
                            <ul id="mobile-asset-classes" aria-label="Asset classes" className="mx-4 mb-2 max-h-60 overflow-y-auto overscroll-contain border-l-4 border-gold bg-teal text-teal-foreground">
                              {s.offers.map((offer) => (
                                <li key={offer.title}>
                                  <Link
                                    to="/services/$slug"
                                    params={{ slug: toSlug(s.name) }}
                                    hash={toSlug(offer.title)}
                                    onClick={closeMenu}
                                    className="block px-4 py-2.5 text-base font-semibold transition-colors hover:bg-teal-foreground/10 focus-visible:bg-teal-foreground/10"
                                  >
                                    {offer.title}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          ) : null}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ) : (
                <Link
                  key={n.to}
                  to={n.to}
                  onClick={closeMenu}
                  activeProps={{ className: "is-active" }}
                  className={`${mobileLink} border-b border-border`}
                >
                  {n.label}
                </Link>
              ),
            )}
            <Link
              to="/contact"
              onClick={closeMenu}
              className="mt-5 bg-gold px-5 py-4 text-center text-xs font-bold uppercase tracking-[0.16em] text-gold-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              Contact Us
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

function ClassesToggle({ open, onToggle, controls, className = "" }: { open: boolean; onToggle: () => void; controls: string; className?: string }) {
  return (
    <button
      type="button"
      aria-label={open ? "Hide asset classes" : "Show asset classes"}
      aria-expanded={open}
      aria-controls={controls}
      onClick={onToggle}
      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center border border-border bg-popover text-primary transition-colors hover:bg-muted ${className}`}
    >
      {open ? <Minus aria-hidden="true" className="h-4 w-4" /> : <Plus aria-hidden="true" className="h-4 w-4" />}
    </button>
  );
}
