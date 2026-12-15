import type { ReactNode } from "react";
import { SiteHeader } from "./SiteHeader";
import { CallToAction, SiteFooter } from "./Sections";
import { Reveal } from "./Reveal";
import { TypewriterHeading } from "./TypewriterHeading";

export function PageHero({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy: string;
}) {
  return (
    <section id="top" className="bg-background pt-28 md:pt-32">
      <div className="shell grid gap-8 pb-6 md:pb-8 lg:grid-cols-12 lg:items-end">
        <Reveal className="lg:col-span-6">
          <p className="eyebrow">{eyebrow}</p>
          <TypewriterHeading
            text={title}
            className="mt-5 w-full whitespace-pre-line text-balance font-display text-4xl font-bold uppercase leading-[0.92] [overflow-wrap:normal] [word-break:normal] md:text-6xl lg:text-7xl"
          />
        </Reveal>
        <Reveal delay={100} className="lg:col-span-6">
          <p className="max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">
            {copy}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function PageShell({ children, showCta = true }: { children: ReactNode; showCta?: boolean }) {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main id="main">
        {children}
        {showCta ? <CallToAction /> : null}
      </main>
      <SiteFooter />
    </div>
  );
}
