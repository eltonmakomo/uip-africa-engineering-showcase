import { createFileRoute } from "@tanstack/react-router";
import { PageHero, PageShell } from "@/components/site/PageShell";
import { About, Why, Clients } from "@/components/site/Sections";

const title = "About UIP Africa | Harare civil & structural engineering practice";
const description =
  "Urban Infrastructure Projects Africa provides high-quality, innovative, cost-effective and sustainable civil and structural engineering solutions from Harare.";

const boundlessPrinciples = [
  {
    title: "Time",
    copy: "We design for today's needs and tomorrow's realities, for current and future generations.",
  },
  {
    title: "Discipline",
    copy: "Our transport, structural, water, stormwater, survey, project management, asset-management and advisory teams work together as one.",
  },
  {
    title: "The drawing",
    copy: "With our implementation background, we stay with a project from inception to completion.",
  },
  {
    title: "Place",
    copy: "We bring the same standard to every community we serve, across Zimbabwe and Africa.",
  },
  {
    title: "Convention",
    copy: "We challenge conventional thinking to find better, more sustainable solutions.",
  },
];

export const Route = createFileRoute("/about")({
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
  component: AboutPage,
});

function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="About Us"
        title="Innovative solutions for a growing continent."
        copy="Urban Infrastructure Projects Africa is an Engineering Consultancy & Advisory practice based in Harare, serving communities across Zimbabwe and Africa."
      />
      <section aria-labelledby="boundless-heading" className="bg-primary py-16 text-primary-foreground md:py-24">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold">Our motto</p>
            <h2 id="boundless-heading" className="display-lg mt-5 text-balance">Boundless Engineering.</h2>
            <p className="mt-7 max-w-xl border-l-2 border-gold pl-5 text-lg leading-relaxed text-primary-foreground/90">
              At UIP Africa our motto is Boundless Engineering. It is our conviction that the power of robust engineering should and can be used to benefit current and future generations.
            </p>
          </div>
          <dl className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:col-span-7">
            {boundlessPrinciples.map((principle) => (
              <div key={principle.title} className="border-t border-gold/50 pt-5">
                <dt className="font-display text-2xl font-bold text-gold">{principle.title}</dt>
                <dd className="mt-3 text-sm leading-relaxed text-primary-foreground/80 md:text-base">{principle.copy}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="bg-background py-12 md:py-16">
        <div className="shell grid gap-8 border-t border-border pt-10 lg:grid-cols-12">
          <p className="eyebrow lg:col-span-4">Overview</p>
          <div className="space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg lg:col-span-8">
            <p>{"Urban Infrastructure Projects Africa’s core purpose and mission is to provide a full range of high quality innovative, appropriate, cost effective and sustainable engineering solutions that satisfy the needs of its clients and the communities it serves. The company’s management and staff strive to use their expertise to make a meaningful contribution and improve the quality of life for the people of the African continent."}</p>
            <p>{"Our passion to see a better environment spurs us to design and approach every project with the future in mind. The result of this thrust is that every development we embark on is done so with sustainability and respect for the environment in mind."}</p>
            <p>{"Firmly founded on a project implementation background with top Local and International Contracting firms, we are intimate of the Infrastructure Development landscape. This footing allows us to add value to any project regardless of size at all project life cycle stages, it also allows us to anticipate and mitigate challenges."}</p>
          </div>
        </div>
      </section>
      <About />
      <section className="border-y border-border bg-background py-16 md:py-24">
        <div className="shell">
          <div className="grid border-l border-t border-border lg:grid-cols-3">
          <article className="bg-card p-8 md:p-10 border-b border-r border-border">
            <p className="eyebrow">Our vision</p>
            <h2 className="mt-6 text-3xl leading-tight">To be Africa’s leading Infrastructure development consultancy of choice.</h2>
          </article>
          <article className="bg-card p-8 md:p-10 border-b border-r border-border">
            <p className="eyebrow">Our mission</p>
            <p className="mt-6 text-lg leading-relaxed">To provide unique and sustainable solutions for our clients at all stages of a project life cycle, whilst opening opportunities through creative thinking and optimum delivery of services.</p>
          </article>
          <article className="bg-card p-8 md:p-10 border-b border-r border-border">
            <p className="eyebrow">Scope</p>
            <p className="mt-6 text-lg leading-relaxed">Located at 39 Hillside Road Harare, Urban Infrastructure Projects Africa (UIPA), is an engineering consultancy , providing civil/structural engineering design and CAD drafting services in Zimbabwe.</p>
          </article>
          </div>
        </div>
      </section>
      <Why />
      <Clients />
    </PageShell>
  );
}
