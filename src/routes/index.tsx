import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import {
  About,
  CallToAction,
  Hero,
  Impact,
  Insights,
  Projects,
  Services,
  SiteFooter,
  Statement,
  Sustainability,
} from "@/components/site/Sections";

const title = "UIP Africa | Engineering Consultancy in Zimbabwe & Africa";
const description =
  "Urban Infrastructure Projects Africa: civil, structural and road engineers, and construction and building advisors, serving Zimbabwe and Africa. Boundless Engineering.";

export const Route = createFileRoute("/")({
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
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <Statement />
        <Projects />
        <Sustainability />
        <Insights />
        <Impact />
        <CallToAction />
      </main>
      <SiteFooter />
    </div>
  );
}

