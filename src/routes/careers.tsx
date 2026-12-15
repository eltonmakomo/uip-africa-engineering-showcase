import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, PageShell } from "@/components/site/PageShell";
import { Reveal } from "@/components/site/Reveal";

const title = "Careers | UIP Africa";
const description =
  "Working at UIP Africa: mentorship, sponsored courses, a share ownership scheme and a supportive environment for engineers and technical staff.";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/careers" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/careers" }],
  }),
  component: CareersPage,
});

const development = ["Mentorship programmes", "Sponsored refresher courses", "Sponsored advancement courses", "Share ownership scheme"];
const tools = [
  "Latest software such as Bentley products, Autodesk products, Prokon and ArcGIS/QGIS",
  "Subscriptions to international journals and libraries",
  "Secure cloud systems for information storage, management and sharing",
  "Latest computers and support hardware",
];

function CareersPage() {
  return (
    <PageShell showCta={false}>
      <PageHero
        eyebrow="Careers"
        title="Build your career with us."
        copy="UIP Africa provides more than just a work space. We provide a supportive work environment which promotes high degrees of autonomy, creativity and flexibility."
      />
      <section className="shell py-16 md:py-24">
        <div className="grid gap-12 md:grid-cols-2">
          <CareerList title="Staff development and retention" items={development} />
          <CareerList title="Tools and resources" items={tools} />
        </div>
      </section>
      <section className="border-y-4 border-gold bg-primary py-14 text-primary-foreground md:py-20">
        <div className="shell grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <h2 className="display-lg text-balance">Interested in joining the team?</h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed">
              Send your CV and a short introduction to{" "}
              <a href="mailto:info@uipafrica.com" className="font-bold text-gold underline underline-offset-4">info@uipafrica.com</a>.
            </p>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-4 lg:justify-self-end">
            <Link to="/contact" className="inline-block bg-gold px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-gold-foreground transition-colors hover:bg-primary-foreground hover:text-primary">
              Contact us
            </Link>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}

function CareerList({ title, items }: { title: string; items: string[] }) {
  return (
    <Reveal>
      <h2 className="border-b-2 border-primary pb-3 text-2xl uppercase leading-tight">{title}</h2>
      <ul>
        {items.map((item) => (
          <li key={item} className="border-b border-border py-4 text-base leading-relaxed">{item}</li>
        ))}
      </ul>
    </Reveal>
  );
}
