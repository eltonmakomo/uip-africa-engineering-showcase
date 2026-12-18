import heroVideo from "@/assets/uip-quality.mp4.asset.json";
import purposeImg from "@/assets/purpose-planning.jpg";
import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Building2,
  ClipboardCheck,
  CloudRain,
  Compass,
  Droplets,
  Layers3,
  MapPinned,
  Route as RouteIcon,
} from "lucide-react";
import { Reveal } from "./Reveal";
import { ContactForm } from "./ContactForm";
import { filterProjects, projectFilters, taggedProjects, type ProjectFilter, type TaggedProject } from "@/lib/project-tags";
import {
  appointments,
  clients,
  differentiators,
  disciplines,
  insights,
  markets,
  projects,
  services,
} from "@/lib/site-data";
import aboutEngineers from "@/assets/about-engineers.jpg";
import housingEstateAerialTall from "@/assets/housing-estate-aerial-tall.jpg.asset.json";

const toSlug = (value: string) =>
  value.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

function SectionHead({
  eyebrow,
  title,
  copy,
  action,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
  action?: { label: string; href: string };
}) {
  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
      <Reveal className="lg:col-span-7">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="display-lg mt-5 max-w-3xl text-balance">{title}</h2>
      </Reveal>
      {copy || action ? (
        <Reveal delay={80} className="lg:col-span-5">
          {copy ? (
            <p className="max-w-md text-base leading-relaxed text-muted-foreground">{copy}</p>
          ) : null}
          {action ? (
            <Link
              to={action.href}
              className="link-underline mt-6 inline-block font-sans font-bold text-xs uppercase tracking-[0.2em] text-accent"
            >
              {action.label} →
            </Link>
          ) : null}
        </Reveal>
      ) : null}
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-ink text-ink-foreground">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
        aria-hidden="true"
      >
        <source src={heroVideo.url} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-hero-overlay" />

      <div className="shell relative flex min-h-[100svh] flex-col justify-end pb-10 pt-32 md:pb-14">
        <div>
          <p className="font-sans text-sm font-semibold uppercase tracking-[0.28em] text-gold">
            Engineering Consultancy ·
          </p>
          <h1 className="mt-6 max-w-[22ch] text-balance font-display text-[2.1rem] font-bold uppercase leading-[0.98] tracking-[-0.025em] sm:text-5xl lg:text-[4rem]">
            Boundless Engineering
          </h1>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="max-w-xl text-base leading-relaxed text-ink-foreground md:text-lg">
              Engineering built for the needs of today and the realities of tomorrow.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-6 lg:justify-end">
            <Link to="/projects" className="bg-gold px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-gold-foreground transition-colors hover:bg-primary-foreground hover:text-primary">
              View our projects
            </Link>
            <Link to="/contact" className="border border-gold bg-transparent px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-ink-foreground transition-colors hover:bg-gold hover:text-gold-foreground">
              Talk to an engineer
            </Link>
          </div>
        </div>

        <dl className="mt-12 grid grid-cols-2 border-t border-ink-border md:grid-cols-4">
          {impactNumbers.map(([value, label]) => (
            <div key={label} className="flex flex-col-reverse justify-end border-ink-border py-5 pr-4 md:border-r md:last:border-r-0 md:[&:not(:first-child)]:pl-6">
              <dt className="mt-1 text-sm font-semibold leading-snug text-ink-muted">{label}</dt>
              <dd className="font-display text-3xl font-bold leading-none text-gold md:text-4xl">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export const impactNumbers = [
  ["120+", "Projects delivered"],
  ["USD 28M+", "Featured project value"],
  ["60+", "Years combined experience"],
  ["8", "Specialist services"],
] as const;

export function Impact() {
  return (
    <section aria-labelledby="impact-heading" className="border-y border-border bg-card py-16 md:py-24">
      <div className="shell">
        <Reveal>
          <p className="eyebrow">Impact</p>
          <h2 id="impact-heading" className="display-lg mt-5">Impact numbers</h2>
        </Reveal>
        <dl className="mt-10 grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-4 md:mt-12">
          {impactNumbers.map(([value, label], i) => (
            <Reveal key={label} delay={i * 70} className="flex flex-col-reverse justify-end border-t-4 border-gold bg-ink p-7 text-ink-foreground md:p-8">
              <dt className="mt-4 text-lg font-semibold leading-snug">{label}</dt>
              <dd className="font-display text-4xl font-bold leading-none text-gold md:text-5xl">{value}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="bg-secondary/60">
      <div className="grid lg:grid-cols-2">
        <Reveal className="media-zoom relative min-h-[22rem] lg:min-h-[40rem]">
          <img
            src={aboutEngineers}
            alt="Civil engineers in hard hats reviewing blueprints on a construction site"
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
          />
          <p className="absolute bottom-0 left-0 bg-accent px-5 py-3 font-sans text-sm font-semibold uppercase tracking-[0.2em] text-accent-foreground">
            Hillside, Harare · Zimbabwe
          </p>
        </Reveal>
        <Reveal delay={100} className="flex flex-col justify-center px-5 py-16 md:px-12 lg:px-16 xl:px-24">
          <p className="eyebrow">Who we are</p>
          <h2 className="display-lg mt-5 max-w-xl text-balance">Engineering infrastructure that shapes communities.</h2>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground">
            Urban Infrastructure Projects Africa is a Harare-based civil and structural engineering
            consultancy with a legacy of delivery across property, public infrastructure, mining and energy.
          </p>
          <p className="mt-5 max-w-xl border-l-2 border-accent pl-5 font-display text-xl leading-snug">
            We engineer assets that perform through seasonal rainfall, demanding traffic loads, and the
            materials market that actually exists on the ground.
          </p>
          <div className="mt-9 flex flex-wrap gap-6">
            <Link to="/about" className="link-underline font-sans text-xs uppercase tracking-[0.2em] text-accent">Our story →</Link>
            <Link to="/team" className="link-underline font-sans text-xs uppercase tracking-[0.2em] text-accent">Meet the team →</Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Statement() {
  return (
    <section aria-label="Our engineering commitment" className="bg-primary py-16 text-primary-foreground md:py-24">
      <div className="shell">
        <Reveal>
          <h2 className="max-w-5xl text-balance font-display text-4xl font-bold uppercase leading-[1.02] md:text-6xl lg:text-7xl">
            Built for the needs of today. Engineered for the realities of tomorrow.
          </h2>
        </Reveal>
      </div>
    </section>
  );
}

export function Sustainability() {
  const secRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const sec = secRef.current, img = imgRef.current;
      if (!sec || !img) return;
      const r = sec.getBoundingClientRect();
      const progress = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
      img.style.transform = `translate3d(0, ${(-progress * 120).toFixed(1)}px, 0) scale(1.2)`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);
  return (
    <section id="sustainability" ref={secRef} className="relative overflow-hidden bg-ink text-ink-foreground">
      <img ref={imgRef} src={purposeImg} alt="Engineers planning a sustainable energy project over drawings" className="absolute inset-0 h-full w-full object-cover object-[70%_center] scale-[1.2] will-change-transform" loading="lazy" />
      <div className="shell relative py-20 md:py-28">
        <Reveal>
          <div className="max-w-xl border-t-4 border-gold bg-ink/90 p-8 shadow-2xl backdrop-blur-sm md:p-10">
            <p className="font-sans text-sm font-semibold uppercase tracking-[0.22em] text-ink-accent">Sustainability</p>
            <h2 className="mt-5 font-display text-3xl font-bold uppercase leading-[1.05] md:text-5xl">
              Engineering progress. Preserving nature.
            </h2>
            <p className="mt-6 text-lg leading-relaxed">
              At UIP Africa, sustainability is embedded in our engineering practices. We believe infrastructure development should improve the quality of human life while preserving the natural environment upon which communities depend.
            </p>
            <Link to="/sustainability" className="mt-8 inline-flex items-center gap-3 border-b border-gold pb-2 text-sm font-bold uppercase tracking-[0.14em] text-gold">
              Our sustainability approach <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Why() {
  return (
    <section className="shell py-16 md:py-24">
      <SectionHead
        eyebrow="Why partner with us"
        title="Designed for today. Built for African conditions."
        copy="Firmly founded on a project implementation background with top local and international contracting firms, we anticipate the challenges between design intent and a completed asset."
        action={{ label: "Talk to an engineer", href: "/contact" }}
      />
      <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 md:mt-12">
        <Reveal as="li" className="why-card photo-rounded relative min-h-80 overflow-hidden border-t-4 border-gold bg-ink sm:col-span-2 lg:row-span-2">
          <img
            src={housingEstateAerialTall.url}
            alt="Aerial view of a housing estate surrounded by plantations and forested hills"
            width={1375}
            height={1920}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </Reveal>
        {differentiators.map((d, i) => (
          <Reveal
            as="li"
            key={d.title}
            delay={i * 70}
            className="why-card flex flex-col border-t-4 border-green bg-teal p-7 text-teal-foreground"
          >
            <h3 className="mt-auto pt-10 text-xl">{d.title}</h3>
            <p className="mt-3 text-sm leading-relaxed">{d.copy}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

export function Disciplines({ showHead = true }: { showHead?: boolean } = {}) {
  return (
    <section id="disciplines" className="py-16 md:py-24">
      <div className="shell">
        {showHead && (
          <SectionHead
            eyebrow="What we specialise in"
            title="Four engineering disciplines."
            copy="The technical fields our engineers are trained and registered in. Every project draws on one or more of them."
            action={{ label: "Explore disciplines", href: "/disciplines" }}
          />
        )}
        <ul className={`grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-4 ${showHead ? "mt-10 md:mt-12" : ""}`}>
          {disciplines.map((d, i) => {
            const count = projects.filter((p) => d.match.some((m) => p.sector.includes(m))).length;
            return (
              <Reveal as="li" key={d.id} delay={i * 70} className="group border-b border-r border-border bg-accent text-accent-foreground transition-colors duration-350 hover:bg-card hover:text-card-foreground">
                <article className="flex h-full flex-col">
                  <div className="media-zoom card-photo">
                    <img src={d.image} alt={`${d.name} engineering`} className="aspect-4/3 w-full object-cover" loading="lazy" />
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="text-2xl">{d.name}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-accent-foreground transition-colors group-hover:text-muted-foreground">{d.lead}</p>
                    <p className="mt-6 border-t border-accent-foreground/30 pt-4 text-xs uppercase tracking-[0.14em] text-accent-foreground transition-colors group-hover:border-border group-hover:text-muted-foreground">
                      {count} projects · {d.services.length} services
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function DisciplineDetails() {
  return (
    <div className="pb-8">
      {disciplines.map((d, i) => {
        const related = services.filter((s) => d.services.includes(toSlug(s.name)));
        const work = projects.filter((p) => d.match.some((m) => p.sector.includes(m))).slice(0, 3);
        return (
          <section key={d.id} id={d.id} className="border-t border-border py-16 md:py-20">
            <div className="shell grid gap-10 lg:grid-cols-12">
              <Reveal className="lg:col-span-5">
                <p className="eyebrow">{String(i + 1).padStart(2, "0")} · Discipline</p>
                <h2 className="display-lg mt-4">{d.name}</h2>
                <p className="mt-6 text-lg leading-relaxed">{d.lead}</p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{d.copy}</p>
                <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                  {d.points.map((p) => (
                    <li key={p} className="flex gap-3 border-t border-border pt-3 text-sm"><span className="mt-2 h-1 w-1 shrink-0 bg-accent" />{p}</li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={100} className="lg:col-span-7">
                <img src={d.image} alt={`${d.name} project`} className="photo-rounded aspect-16/9 w-full object-cover" loading="lazy" />
                <div className="mt-px grid gap-px border border-border bg-border sm:grid-cols-2">
                  <div className="bg-card p-6">
                    <p className="eyebrow">Related services</p>
                    <ul className="mt-4 space-y-2">
                      {related.map((s) => (
                        <li key={s.name}><Link to="/services/$slug" params={{ slug: toSlug(s.name) }} className="link-underline text-sm font-bold">{s.name} →</Link></li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-card p-6">
                    <p className="eyebrow">Selected projects</p>
                    <ul className="mt-4 space-y-2">
                      {work.map((p) => (
                        <li key={p.slug}><Link to="/projects/$slug" params={{ slug: p.slug }} className="link-underline text-sm">{p.name}</Link></li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>
        );
      })}
    </div>
  );
}

export function Markets() {
  return (
    <section id="markets" className="shell py-16 md:py-24">
      <SectionHead
        eyebrow="Markets"
        title="Client industries"
        copy="Each backed by work we have actually delivered, not a list of markets we hope to break into."
      />
      <ul className="mt-10 grid gap-3 md:mt-12 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[17rem]">
        {markets.map((m, i) => {
          const hovers = ["bg-accent/90", "bg-primary/80", "bg-ink/90", "bg-primary/70"];
          const span = i === 0 ? "sm:col-span-2 lg:row-span-2" : i >= 5 ? "lg:col-span-2" : "";
          return (
            <Reveal as="li" key={m.name} delay={(i % 4) * 70} className={`group media-zoom relative min-h-72 overflow-hidden bg-ink text-ink-foreground lg:min-h-0 ${span}`}>
              <img src={m.image} alt={m.name} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/35 to-transparent" />
              <div className={`absolute inset-0 ${hovers[i % hovers.length]} opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />
              <div className="relative flex h-full flex-col justify-end p-6 md:p-7">
                <h3 className={i === 0 ? "text-2xl md:text-3xl" : "text-xl"}>{m.name}</h3>
                <p className={`mt-3 text-sm leading-relaxed text-ink-foreground ${i === 0 ? "max-w-md" : "max-h-0 overflow-hidden opacity-0 transition-all duration-500 group-hover:max-h-40 group-hover:opacity-100"}`}>{m.copy}</p>
              </div>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}

export function Clients() {
  const marquee = [...clients, ...clients];
  return (
    <section className="overflow-hidden border-y border-border bg-secondary/60 py-16 md:py-20">
      <div className="shell grid gap-8 lg:grid-cols-12 lg:items-start">
        <Reveal className="lg:col-span-7">
          <p className="eyebrow">Trusted by</p>
          <h2 className="mt-4 font-display text-3xl md:text-4xl">Clients who build at scale</h2>
        </Reveal>
        <Reveal className="lg:col-span-5 lg:pt-10">
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Property developers, municipalities, mining houses and energy operators, we engineer the
            infrastructure they depend on.
          </p>
        </Reveal>
      </div>
      <div className="marquee mt-12">
        <ul className="marquee-track">
          {marquee.map((c, i) => (
            <li key={`${c.name}-${i}`} className="shrink-0">
              <a
                href={c.href}
                target="_blank"
                rel="noreferrer"
                aria-hidden={i >= clients.length}
                tabIndex={i >= clients.length ? -1 : undefined}
                className="flex h-20 w-56 items-center justify-center px-8 opacity-70 transition-opacity hover:opacity-100"
              >
                <img
                  src={c.logo}
                  alt={`${c.name} logo`}
                  className="max-h-12 w-auto object-contain"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}


const serviceIcons = {
  "transportation-engineering": RouteIcon,
  "structural-engineering": Building2,
  "water-and-sanitation-engineering": Droplets,
  "project-management": ClipboardCheck,
  "stormwater-management-and-design": CloudRain,
  "survey-and-geomatics": MapPinned,
  "infrastructure-asset-management": Layers3,
  "engineering-consultancy-and-advisory": Compass,
};

export function Services({ showHead = true, spacious = false }: { showHead?: boolean; spacious?: boolean } = {}) {
  return (
    <section id="services" className={showHead ? "py-16 md:py-24" : "pb-16 pt-8 md:pb-24 md:pt-10"}>
      {showHead && (
        <div className="shell">
          <SectionHead
            eyebrow="What we do"
            title="Services"
            copy="Delivering engineering consultancy, design and advisory services across Zimbabwe and Africa, from inception to completion."
            action={{ label: "Explore all services", href: "/services" }}
          />
        </div>
      )}
      <ul
        aria-label="Engineering services"
        className={`shell grid auto-rows-fr gap-4 sm:grid-cols-2 ${spacious ? "md:gap-6" : "xl:grid-cols-4"} ${showHead ? "mt-10 md:mt-12" : ""}`}
      >
        {services.map((s, i) => {
          const Icon = serviceIcons[toSlug(s.name) as keyof typeof serviceIcons] ?? Compass;
          return (
            <Reveal as="li" key={s.name} delay={(i % 4) * 60}>
              <Link
                to="/services/$slug"
                params={{ slug: toSlug(s.name) }}
                aria-label={`${s.name} — read more`}
                className={`group flex h-full flex-col rounded-2xl border border-border border-t-4 border-t-gold bg-card p-7 text-card-foreground transition-[border-color,box-shadow,background-color] duration-300 hover:border-primary/40 hover:border-t-gold hover:bg-secondary/35 hover:shadow-[var(--shadow-editorial)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${spacious ? "min-h-[19rem] md:p-9" : "min-h-[20rem] md:p-8"}`}
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal text-teal-foreground">
                  <Icon aria-hidden="true" className="h-6 w-6" strokeWidth={1.8} />
                </span>
                <h3 className={`mt-7 max-w-[22ch] text-primary uppercase leading-[1.08] ${spacious ? "text-2xl md:text-3xl" : "text-2xl md:text-3xl xl:text-2xl"}`}>
                  {s.name}
                </h3>
                <p className={`mb-7 mt-4 max-w-xl leading-relaxed text-foreground ${spacious ? "text-base" : "text-sm"}`}>{s.copy}</p>
                <span className="mt-auto flex items-center justify-between gap-4 border-t border-border pt-5 text-sm font-bold uppercase tracking-[0.14em] text-primary">
                  Read more
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold text-gold-foreground">
                    <ArrowUpRight aria-hidden="true" className="h-5 w-5 transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
                  </span>
                </span>
              </Link>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}

const SELECTED = [
  "northgate-estate-integrated-housing-development",
  "ziminya-dam-water-security-irrigation-project",
  "mbare-musika-temporary-traders-market-redevelopment",
  "dacomb-drive-cluster-housing-development",
  "westprop-pomona-city-flats",
  "totalenergies-kadoma-service-station-quick-service-restaurant-project",
];

function ProjectCard({ p, delay = 0 }: { p: TaggedProject; delay?: number }) {
  const where = [p.place, p.province && p.province !== p.place ? p.province : undefined].filter(Boolean).join(", ");
  return (
    <Reveal as="li" delay={delay} className="bg-card">
      <Link to="/projects/$slug" params={{ slug: p.slug }} className="group flex h-full flex-col">
        <div className="media-zoom card-photo">
          <img src={p.image} alt={p.name} className="aspect-4/3 w-full object-cover" loading="lazy" />
        </div>
        <div className="flex flex-1 flex-col border-x border-b border-border border-t-4 border-t-green bg-card p-6 text-card-foreground md:p-7">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-teal">{p.sector}</p>
          <h3 className="mt-3 text-xl leading-snug text-primary md:text-2xl">{p.name}</h3>
          {where ? <p className="mt-3 text-base font-semibold">{where}</p> : null}
          {p.serviceTags.length ? (
            <ul aria-label="Services" className="mt-4 flex flex-wrap gap-2 pb-6">
              {p.serviceTags.map((tag) => (
                <li key={tag} className="border border-green/60 bg-secondary px-2.5 py-1 text-sm font-semibold leading-tight">{tag}</li>
              ))}
            </ul>
          ) : <span className="pb-6" />}
          <span className="mt-auto flex items-center justify-between border-t border-border pt-4 text-sm font-bold uppercase tracking-[0.14em] text-teal">
            View project
            <ArrowUpRight aria-hidden="true" className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </Reveal>
  );
}

export function Projects({ limit }: { limit?: number } = {}) {
  const selected = SELECTED.map((slug) => taggedProjects.find((p) => p.slug === slug)).filter((p): p is TaggedProject => Boolean(p));
  const list = limit ? selected.slice(0, limit) : selected;
  return (
    <section id="projects" className="py-16 md:py-24">
      <div className="shell">
        <SectionHead
          eyebrow="Our work"
          title="Projects"
          copy="Engineering assets that serve communities today and endure for generations."
        />
        <ul className="mt-10 grid auto-rows-fr gap-4 sm:grid-cols-2 md:mt-12 lg:grid-cols-3">
          {list.map((p, i) => <ProjectCard key={p.slug} p={p} delay={(i % 3) * 80} />)}
        </ul>
        <Reveal className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t-4 border-gold bg-ink p-7 text-ink-foreground md:mt-16 md:p-10">
          <h3 className="font-display text-3xl font-bold uppercase leading-none md:text-5xl">Want to see more?</h3>
          <Link to="/projects" className="inline-flex items-center gap-3 bg-gold px-7 py-4 text-sm font-bold uppercase tracking-[0.14em] text-gold-foreground transition-colors hover:bg-primary-foreground hover:text-primary">
            View all projects
            <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

const filterLabels: [key: keyof ProjectFilter, label: string, all: string][] = [
  ["service", "Service", "All services"],
  ["sector", "Sector", "All sectors"],
  ["province", "Province", "All provinces"],
];

export function ProjectIndex({ filter, onChange }: { filter: ProjectFilter; onChange: (next: ProjectFilter) => void }) {
  const list = filterProjects(taggedProjects, filter);
  const active = Boolean(filter.service || filter.sector || filter.province);
  const set = (key: keyof ProjectFilter, value: string) => {
    const next: ProjectFilter = { ...filter };
    if (value) next[key] = value;
    else delete next[key];
    onChange(next);
  };
  return (
    <section className="py-10 md:py-14">
      <div className="shell">
        <div role="group" aria-label="Filter projects" className="grid gap-4 border-t-4 border-gold bg-secondary p-5 sm:grid-cols-3 md:p-7">
          {filterLabels.map(([key, label, all]) => (
            <div key={key} className="grid min-w-0 gap-2">
              <label htmlFor={`filter-${key}`} className="text-sm font-bold uppercase tracking-[0.14em]">{label}</label>
              <select
                id={`filter-${key}`}
                value={filter[key] ?? ""}
                onChange={(e) => set(key, e.target.value)}
                className="select-arrow h-12 w-full min-w-0 border border-foreground/40 bg-card pl-3 text-base font-semibold"
              >
                <option value="">{all}</option>
                {projectFilters[key].map((name) => <option key={name} value={toSlug(name)}>{name}</option>)}
              </select>
            </div>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <p role="status" className="text-base font-semibold">{list.length} {list.length === 1 ? "project" : "projects"}</p>
          {active ? (
            <button type="button" onClick={() => onChange({})} className="link-underline text-sm font-bold uppercase tracking-[0.14em] text-accent">
              Clear filters
            </button>
          ) : null}
        </div>
        {list.length ? (
          <ul className="mt-6 grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p, i) => <ProjectCard key={p.slug} p={p} delay={(i % 3) * 60} />)}
          </ul>
        ) : (
          <p className="mt-6 border border-border bg-card p-8 text-lg">No projects match these filters. Clear a filter to see more.</p>
        )}
      </div>
    </section>
  );
}

export function Insights({ showHead = true }: { showHead?: boolean } = {}) {
  return (
    <section id="insights" className="bg-background py-16 md:py-24">
      <div className="shell">
        {showHead && (
          <Reveal className="flex items-end justify-between gap-8 border-b border-border pb-7">
            <h2 className="font-display text-5xl font-normal leading-none md:text-7xl">Thinking forward.</h2>
            <a
              href="/insights"
              className="group hidden min-w-28 items-center justify-between border-b border-foreground pb-3 text-sm font-bold sm:flex"
            >
              All insights
              <ArrowUpRight aria-hidden="true" className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
            </a>
          </Reveal>
        )}

        <ul className="mt-11 grid gap-12 md:grid-cols-3 md:gap-6">
          {insights.map((n, i) => (
            <Reveal as="li" key={n.title} delay={i * 80}>
              <article className="group flex h-full flex-col">
                <Link to="/insights/$slug" params={{ slug: toSlug(n.title) }} className="media-zoom card-photo block bg-muted">
                  <img
                    src={n.image}
                    alt={n.title}
                    className="aspect-3/2 w-full object-cover"
                    loading="lazy"
                  />
                </Link>
                <p className="mt-5 text-xs text-muted-foreground">{n.tag}</p>
                <h3 className="mt-4 min-h-20 text-2xl font-normal leading-[1.12] lg:text-[1.7rem]">
                  {n.title}
                </h3>
                <div className="mt-7 flex items-center gap-3 border-t border-border pt-5">
                  <img
                    src={n.portrait}
                    alt={n.author}
                    className="h-11 w-11 rounded-full object-cover object-top"
                    loading="lazy"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold leading-tight">{n.author}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{n.role}</p>
                  </div>
                </div>
                <Link
                  to="/insights/$slug"
                  params={{ slug: toSlug(n.title) }}
                  className="mt-7 flex w-28 items-center justify-between border-b border-transparent pb-2 text-sm font-bold transition-colors hover:border-foreground"
                >
                  Read insight
                  <ArrowUpRight aria-hidden="true" className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                </Link>
              </article>
            </Reveal>
          ))}
        </ul>

        <a
          href="/insights"
          className="mt-12 flex items-center justify-between border-b border-foreground pb-3 text-sm font-bold sm:hidden"
        >
          All insights
          <ArrowUpRight aria-hidden="true" className="h-5 w-5" />
        </a>
      </div>
    </section>
  );
}

export function Appointments() {
  return (
    <section className="border-t border-border bg-secondary/60 py-16 md:py-24">
      <div className="shell">
        <SectionHead
          eyebrow="Find what you need"
          title="Consultancy engineering, civil structural engineering, advisory & drafting"
          copy="Searching for an engineering consultancy, civil and structural engineers, construction advisors or CAD drafters in Harare? These are the four ways clients most often appoint UIP Africa."
        />
        <ul className="mt-14 grid border-l border-t border-border md:grid-cols-2 xl:grid-cols-4">
          {appointments.map((a, i) => (
            <Reveal as="li" key={a.name} delay={i * 70} className="border-b border-r border-border bg-card p-8">
              <h3 className="text-xl leading-snug">{a.name}</h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{a.copy}</p>
              <Link
                to="/contact"
                className="link-underline mt-6 inline-block font-sans font-bold text-sm uppercase tracking-[0.2em] text-accent"
              >
                Learn more →
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function CallToAction() {
  return (
    <section className="bg-primary py-14 text-primary-foreground md:py-20">
      <div className="shell grid gap-8 lg:grid-cols-12 lg:items-end">
        <Reveal className="lg:col-span-8">
          <h2 className="display-lg text-balance">Partner with us to engineer without limits.</h2>
        </Reveal>
        <Reveal delay={100} className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
          <Link to="/contact" className="bg-gold px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-gold-foreground transition-colors hover:bg-primary-foreground hover:text-primary">
            Contact us
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export function ContactBlock() {
  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="shell grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow">Contact</p>
          <h2 className="display-lg mt-5 text-balance">Tell us what you’re building.</h2>
          <dl className="mt-8 space-y-5 text-sm">
            <div><dt className="eyebrow-muted">Office</dt><dd className="mt-1 text-base">39 Hillside Road, Hillside, Harare, Zimbabwe</dd></div>
            <div><dt className="eyebrow-muted">Phone</dt><dd className="mt-1 text-base"><a href="tel:+263242709222" className="link-underline">+263 (0) 242 709 222</a></dd></div>
            <div><dt className="eyebrow-muted">Email</dt><dd className="mt-1 text-base"><a href="mailto:info@uipafrica.com" className="link-underline">info@uipafrica.com</a></dd></div>
          </dl>
        </Reveal>
        <Reveal delay={100} className="lg:col-span-7">
          <ContactForm compact />
        </Reveal>
      </div>
    </section>
  );
}

export function SiteFooter() {
  const pageLinks = [
    ["About", "/about"], ["Services", "/services"], ["Projects", "/projects"], ["Insights", "/insights"],
    ["Team", "/team"], ["Careers", "/careers"], ["Contact", "/contact"],
  ] as const;
  const heading = "font-sans text-sm font-bold uppercase tracking-[0.2em] text-ink-accent";

  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="shell border-t border-ink-border py-12 md:py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Link to="/" aria-label="UIP Africa Home" className="inline-block">
              <img src="/uip-logo-white.png?v=2" alt="UIP Africa" className="h-24 w-auto object-contain md:h-28" />
            </Link>
            <p className="mt-7 max-w-xs text-base leading-relaxed text-ink-muted">Engineering Consultancy &amp; Advisory.</p>
          </div>
          <nav aria-label="Footer navigation" className="grid gap-10 sm:grid-cols-2 lg:col-span-5">
            <div>
              <p className={heading}>Pages</p>
              <ul className="mt-4 space-y-2">{pageLinks.map(([label, to]) => <li key={to}><Link to={to} className="footer-link">{label}</Link></li>)}</ul>
            </div>
            <div>
              <p className={heading}>Services</p>
              <ul className="mt-4 space-y-2">{services.map((sv) => <li key={sv.name}><Link to="/services/$slug" params={{ slug: toSlug(sv.name) }} className="footer-link">{sv.name}</Link></li>)}</ul>
            </div>
          </nav>
          <div className="min-w-0 lg:col-span-4">
            <p className={heading}>Head office</p>
            <address className="mt-4 space-y-2 break-words text-base not-italic leading-relaxed text-ink-muted">
              <p>39 Hillside Road, Hillside, Harare</p>
              <a href="tel:+263242709222" className="footer-link block">+263 242 709 222</a>
              <a href="tel:+2638677009615" className="footer-link block">+263 867 700 9615</a>
              <a href="mailto:info@uipafrica.com" className="footer-link block">info@uipafrica.com</a>
            </address>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-ink-border pt-8 text-base text-ink-muted md:mt-16">
          <Link to="/privacy-policy" className="footer-link">Privacy Policy</Link>
          <Link to="/terms-of-use" className="footer-link">Terms of Use</Link>
          <p>© 2026 Urban Infrastructure Projects Africa</p>
          <p className="font-display text-lg font-bold uppercase tracking-[0.06em] text-gold md:ml-auto">Boundless Engineering.</p>
        </div>
      </div>
    </footer>
  );
}
