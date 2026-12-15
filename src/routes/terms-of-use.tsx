import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, PageShell } from "@/components/site/PageShell";

const title = "Terms of Use | UIP Africa";
const description = "The terms that apply when you use the Urban Infrastructure Projects Africa website.";

export const Route = createFileRoute("/terms-of-use")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: LegalPage,
});

const sections: [string, string][] = [
  ["General information", "This website gives general information about Urban Infrastructure Projects Africa, its services and its projects. It is not engineering advice for a specific project. Please contact us to discuss your project with an engineer."],
  ["Content", "The text, photographs and logos on this website belong to Urban Infrastructure Projects Africa or are used with permission, and may not be reused without our consent."],
  ["Contact", "Urban Infrastructure Projects Africa, 39 Hillside Road, Hillside, Harare. Email info@uipafrica.com."],
];

function LegalPage() {
  return (
    <PageShell>
      <PageHero eyebrow="Urban Infrastructure Projects Africa" title="Terms of Use" copy={description} />
      <section className="shell py-14 md:py-20">
        <div className="max-w-3xl border-t-2 border-primary">
          {sections.map(([heading, text]) => (
            <div key={heading} className="border-b border-border py-7">
              <h2 className="text-2xl uppercase leading-tight">{heading}</h2>
              <p className="mt-3 text-lg leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-lg">
          Questions? <Link to="/contact" className="link-underline font-bold text-accent">Contact us</Link>.
        </p>
      </section>
    </PageShell>
  );
}
