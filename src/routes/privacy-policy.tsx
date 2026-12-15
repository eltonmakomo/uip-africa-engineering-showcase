import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, PageShell } from "@/components/site/PageShell";

const title = "Privacy Policy | UIP Africa";
const description = "How Urban Infrastructure Projects Africa handles the information you share through this website.";

export const Route = createFileRoute("/privacy-policy")({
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
  ["Contact form", "When you complete the contact form, your email app opens with your enquiry so that you can send it to info@uipafrica.com. The website itself does not keep a copy of what you type."],
  ["How we use your details", "We use the name, email address, phone or WhatsApp number and project details you send us to reply to your enquiry."],
  ["Your requests", "To ask what information we hold about you, or to have it corrected or removed, email info@uipafrica.com."],
];

function LegalPage() {
  return (
    <PageShell>
      <PageHero eyebrow="Urban Infrastructure Projects Africa" title="Privacy Policy" copy={description} />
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
