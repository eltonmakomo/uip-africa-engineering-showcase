import { createFileRoute } from "@tanstack/react-router";
import { PageHero, PageShell } from "@/components/site/PageShell";
import { ProjectIndex } from "@/components/site/Sections";
import type { ProjectFilter } from "@/lib/project-tags";

const title = "Engineering projects in Zimbabwe and South Africa | UIP Africa";
const description =
  "UIP Africa's project portfolio: roads, structures, water, housing and public infrastructure across Zimbabwe and South Africa. Filter by service, sector and province.";

export const Route = createFileRoute("/projects/")({
  validateSearch: (search: Record<string, unknown>): ProjectFilter => {
    const filter: ProjectFilter = {};
    for (const key of ["service", "sector", "province"] as const) {
      const value = search[key];
      if (typeof value === "string" && value) filter[key] = value;
    }
    return filter;
  },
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
  component: ProjectsPage,
});

function ProjectsPage() {
  const filter = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <PageShell>
      <PageHero
        eyebrow="Our work"
        title="Projects"
        copy="Engineering assets that serve communities today and endure for generations. Filter by service, sector or province."
      />
      <ProjectIndex filter={filter} onChange={(next) => navigate({ to: ".", search: next, replace: true, resetScroll: false })} />
    </PageShell>
  );
}
