import { useEffect, useState } from "react";
import { createFileRoute, Link, notFound, useLocation } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import { PageHero, PageShell } from "@/components/site/PageShell";
import { Reveal } from "@/components/site/Reveal";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { clientGroups, projects, services, type Service } from "@/lib/site-data";

const toSlug = (value: string) => value.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = services.find((item) => toSlug(item.name) === params.slug);
    if (!service) throw notFound();
    return service;
  },
  head: ({ loaderData, params }) => {
    const pageTitle = `${loaderData?.name ?? "Engineering service"} | UIP Africa`;
    const pageDescription = loaderData?.copy ?? "Engineering consultancy services from UIP Africa.";
    return {
      meta: [
        { title: pageTitle },
        { name: "description", content: pageDescription },
        { property: "og:title", content: pageTitle },
        { property: "og:description", content: pageDescription },
        { property: "og:type", content: "website" },
        { property: "og:url", content: `/services/${params.slug}` },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: `/services/${params.slug}` }],
    };
  },
  component: ServiceDetail,
});

function ServiceDetail() {
  const service = Route.useLoaderData();
  const serviceIndex = services.findIndex((item) => item.name === service.name);
  const serviceNumber = String(serviceIndex + 1).padStart(2, "0");
  const serviceTotal = String(services.length).padStart(2, "0");
  const relatedProjects = service.projects
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is (typeof projects)[number] => Boolean(p));

  return (
    <PageShell showCta={false}>
      <PageHero eyebrow={`${service.flagship ? "Flagship service" : "Service"} ${serviceNumber}/${serviceTotal}`} title={service.name} copy={service.copy} />

      <div className="shell">
        <figure className="photo-rounded overflow-hidden bg-muted">
          <img
            src={service.image}
            alt={`${service.name} delivered by UIP Africa engineers`}
            fetchPriority="high"
            className="aspect-[16/9] w-full object-cover md:aspect-[16/7]"
          />
        </figure>
      </div>

      <section aria-labelledby="overview-heading" className="shell py-16 md:py-24">
        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">Overview</p>
            <h2 id="overview-heading" className="mt-4 text-3xl uppercase leading-tight md:text-4xl">What it is and why it matters</h2>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-8">
            <p className="max-w-3xl text-xl leading-relaxed md:text-2xl">{service.overview}</p>
            {service.why ? (
              <p className="mt-6 max-w-3xl border-l-4 border-gold pl-5 font-display text-xl font-bold leading-snug text-primary md:text-2xl">{service.why}</p>
            ) : null}
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-3 bg-primary px-6 py-4 text-xs font-bold uppercase tracking-[0.16em] text-primary-foreground transition-colors hover:bg-ink"
            >
              Talk to an engineer about this service
              <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="offer-heading" className="border-t border-border bg-secondary/60 py-16 md:py-24">
        <div className="shell grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">What we offer</p>
            <h2 id="offer-heading" className="mt-4 text-3xl uppercase leading-tight md:text-4xl">{service.offersHeading ?? `Our ${service.name.toLowerCase()} services`}</h2>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-muted-foreground">Select an item to read what it covers.</p>
          </Reveal>
          <div className="lg:col-span-8">
            <OfferList key={service.name} offers={service.offers} />
          </div>
        </div>
      </section>

      <section aria-labelledby="deliver-heading" className="border-y-4 border-gold bg-primary py-16 text-primary-foreground md:py-24">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold">How we deliver</p>
            <h2 id="deliver-heading" className="mt-4 text-3xl uppercase leading-tight md:text-4xl">Our approach, tools and experience</h2>
            <div className="mt-8 space-y-5 text-lg leading-relaxed">
              {service.delivery.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-5">
            <div className="border border-gold/50 bg-ink p-7 text-ink-foreground md:p-8">
              <h3 className="text-xl uppercase text-gold">What sets us apart</h3>
              <ul className="mt-5 space-y-4">
                {service.strengths.map((item) => (
                  <li key={item} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-base leading-relaxed">
                    <Check aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-gold" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="serve-heading" className="shell py-16 md:py-24">
        <Reveal>
          <p className="eyebrow">Who we serve</p>
          <h2 id="serve-heading" className="mt-4 max-w-3xl text-3xl uppercase leading-tight md:text-4xl">Clients and projects this service is for</h2>
        </Reveal>
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          <DetailList title="Our clients" items={service.audience ?? clientGroups} />
          {service.receives ? (
            <DetailList title="What clients receive" items={service.receives} />
          ) : (
            <DetailList title="Project types" items={service.serves} />
          )}
          <DetailList title={service.receives ? "The benefits" : "What clients gain"} items={service.benefits} />
        </div>
      </section>

      {relatedProjects.length > 0 ? (
        <section aria-labelledby="projects-heading" className="border-t border-border bg-secondary/60 py-16 md:py-24">
          <div className="shell">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="eyebrow">Related projects</p>
                <h2 id="projects-heading" className="mt-4 text-3xl uppercase leading-tight md:text-4xl">From our portfolio</h2>
              </div>
              <Link to="/projects" search={{ service: toSlug(service.name) }} className="link-underline text-sm font-bold uppercase tracking-[0.16em] text-accent">All projects for this service →</Link>
            </div>
            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProjects.map((project) => (
                <li key={project.slug} className="bg-card">
                  <Link to="/projects/$slug" params={{ slug: project.slug }} className="group flex h-full flex-col">
                    <div className="media-zoom card-photo">
                      <img src={project.image} alt={project.name} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <p className="text-sm font-bold uppercase tracking-[0.14em] text-accent">{project.sector}</p>
                      <h3 className="mt-3 text-xl uppercase leading-tight">{project.name}</h3>
                      <span className="mt-auto flex items-center justify-between border-t border-border pt-4 text-xs font-bold uppercase tracking-[0.16em] text-accent">
                        <span className="mt-0">View project</span>
                        <ArrowUpRight aria-hidden="true" className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section aria-labelledby="talk-heading" className="border-y-4 border-gold bg-ink py-14 text-ink-foreground md:py-20">
        <div className="shell grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold">{service.name}</p>
            <h2 id="talk-heading" className="display-lg mt-4 text-balance">Partner with us to engineer without limits.</h2>
          </div>
          <div className="lg:col-span-5 lg:justify-self-end">
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 bg-gold px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-gold-foreground transition-colors hover:bg-primary-foreground hover:text-primary"
            >
              Talk to an engineer about this service
              <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0" />
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function OfferList({ offers }: { offers: Service["offers"] }) {
  const hash = useLocation({ select: (location) => location.hash });
  const [open, setOpen] = useState<string[]>(() => {
    const first = offers[0];
    return first ? [toSlug(first.title)] : [];
  });

  // A menu link such as /services/infrastructure-asset-management#bridges opens that section.
  useEffect(() => {
    if (!hash || !offers.some((offer) => toSlug(offer.title) === hash)) return;
    setOpen((current) => (current.includes(hash) ? current : [...current, hash]));
    document.getElementById(hash)?.scrollIntoView({ block: "start" });
  }, [hash, offers]);

  return (
    <Accordion type="multiple" value={open} onValueChange={setOpen} className="border-t-2 border-primary">
      {offers.map((offer, i) => (
        <AccordionItem key={offer.title} id={toSlug(offer.title)} value={toSlug(offer.title)} className="scroll-mt-28 border-border">
          <AccordionTrigger className="gap-4 py-6 text-left hover:no-underline [&>svg]:h-6 [&>svg]:w-6 [&>svg]:text-accent">
            <span className="flex items-baseline gap-4">
              <span className="index-num text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-display text-xl font-bold uppercase leading-tight md:text-2xl">{offer.title}</span>
            </span>
          </AccordionTrigger>
          <AccordionContent className="pb-6 pl-9 pr-8 text-base leading-relaxed text-foreground md:text-lg">
            {offer.text ? <p>{offer.text}</p> : null}
            {offer.items ? (
              <ul className={`grid gap-x-8 gap-y-2 sm:grid-cols-2 ${offer.text ? "mt-5" : ""}`}>
                {offer.items.map((item) => (
                  <li key={item} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
                    <Check aria-hidden="true" className="mt-1.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : null}
            {offer.summary ? (
              <p className="mt-5 border-l-4 border-gold pl-4 text-base font-semibold">
                <span className="block text-sm font-bold uppercase tracking-[0.14em] text-accent">At a glance</span>
                {offer.summary}
              </p>
            ) : null}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

function DetailList({ title, items }: { title: string; items: string[] }) {
  return (
    <Reveal>
      <h3 className="border-b-2 border-primary pb-3 text-xl uppercase leading-tight">{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item} className="border-b border-border py-4 text-base leading-relaxed text-foreground">{item}</li>
        ))}
      </ul>
    </Reveal>
  );
}
