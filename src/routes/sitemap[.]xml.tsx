import { createFileRoute } from "@tanstack/react-router";
import { insights, projects, services } from "@/lib/site-data";
import { toSlug } from "@/lib/project-tags";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const origin = new URL(request.url).origin;
        const paths = [
          "/", "/about", "/services", "/projects", "/sustainability", "/insights", "/team", "/careers", "/contact",
          ...services.map((s) => `/services/${toSlug(s.name)}`),
          ...projects.map((p) => `/projects/${p.slug}`),
          ...insights.map((i) => `/insights/${toSlug(i.title)}`),
        ];
        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${origin}${p}</loc></url>`).join("\n")}
</urlset>`;
        return new Response(xml, { headers: { "Content-Type": "application/xml" } });
      },
    },
  },
});
