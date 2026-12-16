import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageHero, PageShell } from "@/components/site/PageShell";
import { Reveal } from "@/components/site/Reveal";

const title = "Sustainability | Engineering progress, preserving nature | UIP Africa";
const description =
  "At UIP Africa, sustainability is embedded in our engineering practices, from planning and design to construction, operation and rehabilitation.";

const principles = [
  ["Environmental preservation", "Protect natural landscapes, ecosystems and biodiversity"],
  ["Water resource protection", "Responsible drainage, water management and pollution prevention"],
  ["Resource efficiency", "Efficient use of materials and natural resources"],
  ["Climate resilience", "Infrastructure designed with changing environmental conditions in mind"],
  ["Infrastructure longevity", "Durable designs that reduce premature replacement"],
  ["Responsible construction", "Consideration of environmental impacts during project delivery"],
  ["Community well-being", "Infrastructure that supports safer and more resilient communities"],
] as const;

const stages = [
  ["Planning and feasibility", "Environmental and social considerations from the start, input to environmental impact assessments (ESIA), site layouts that work with natural slopes, watercourses and vegetation"],
  ["Design", "Sustainable drainage, efficient structural design that uses less material, green building principles, BIM to reduce errors and waste, designs that allow for heavier rains and hotter conditions"],
  ["Construction", "Erosion and sediment control, protection of water sources, waste and dust management, use of local materials and labour where practical, health and safety on every site"],
  ["Operation and rehabilitation", "Asset management and planned maintenance that extend asset life, and rehabilitation in place of demolition and rebuilding where possible"],
] as const;

export const Route = createFileRoute("/sustainability")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SustainabilityPage,
});

function SustainabilityPage() {
  return (
    <PageShell showCta={false}>
      <PageHero
        eyebrow="Sustainability"
        title="Engineering progress. Preserving nature."
        copy="At UIP Africa, sustainability is embedded in our engineering practices. We believe infrastructure development should improve the quality of human life while preserving the natural environment upon which communities depend."
      />

      <section aria-labelledby="approach-heading" className="shell py-16 md:py-24">
        <div className="grid gap-8 border-t border-border pt-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">Our approach</p>
            <h2 id="approach-heading" className="mt-4 text-3xl uppercase leading-tight md:text-4xl">Across the infrastructure lifecycle</h2>
          </Reveal>
          <Reveal delay={80} className="space-y-6 text-xl leading-relaxed lg:col-span-8">
            <p>Our approach considers the environmental implications of engineering decisions throughout the infrastructure lifecycle, from initial planning and design to construction, operation and rehabilitation.</p>
            <p>Through responsible engineering practices, we seek to minimise environmental disturbance, conserve natural resources, improve infrastructure resilience and promote efficient use of construction materials.</p>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="principles-heading" className="border-y-4 border-green bg-teal py-16 text-teal-foreground md:py-24">
        <div className="shell">
          <Reveal>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-foreground">Principles</p>
            <h2 id="principles-heading" className="mt-4 text-3xl uppercase leading-tight md:text-5xl">Our sustainability principles</h2>
          </Reveal>
          <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map(([principle, application], i) => (
              <Reveal key={principle} delay={(i % 3) * 70} className="border-t border-gold/60 pt-5">
                <dt className="font-display text-2xl font-bold leading-tight text-teal-foreground">{principle}</dt>
                <dd className="mt-3 text-lg leading-relaxed">{application}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="lifecycle-heading" className="shell py-16 md:py-24">
        <Reveal>
          <p className="eyebrow">In practice</p>
          <h2 id="lifecycle-heading" className="mt-4 max-w-3xl text-3xl uppercase leading-tight md:text-5xl">How we apply it across the project lifecycle</h2>
        </Reveal>
        <ol className="mt-10 border-t-2 border-primary">
          {stages.map(([stage, work], i) => (
            <Reveal as="li" key={stage} delay={i * 60} className="grid gap-3 border-b border-border py-7 md:grid-cols-12 md:gap-8">
              <h3 className="flex items-baseline gap-4 text-2xl uppercase leading-tight md:col-span-4">
                <span className="index-num text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                {stage}
              </h3>
              <p className="text-lg leading-relaxed md:col-span-8">{work}</p>
            </Reveal>
          ))}
        </ol>
        <Reveal className="mt-12 border-l-4 border-gold bg-secondary p-7 md:p-9">
          <h2 className="text-2xl uppercase leading-tight">Our people and practice</h2>
          <p className="mt-4 max-w-4xl text-lg leading-relaxed">We invest in mentorship and training so our engineers stay current with sustainable engineering methods, and we use modern design and GIS software to plan with greater accuracy.</p>
        </Reveal>
      </section>

      <section aria-label="Our commitment" className="border-y-4 border-gold bg-ink py-16 text-ink-foreground md:py-24">
        <div className="shell">
          <Reveal>
            <p className="max-w-5xl font-display text-3xl font-bold leading-[1.1] md:text-5xl">
              Sustainability is not a separate activity from engineering. It is a responsibility that should inform every engineering decision we make.
            </p>
            <Link to="/contact" className="mt-10 inline-flex items-center gap-3 bg-gold px-7 py-4 text-sm font-bold uppercase tracking-[0.14em] text-gold-foreground transition-colors hover:bg-primary-foreground hover:text-primary">
              Talk to an engineer
              <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0" />
            </Link>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
