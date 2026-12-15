import { projects, services } from "./site-data";

export const toSlug = (value: string) =>
  value.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/** Town and province for each project, taken from the project's own published text. */
const places: Record<string, { place: string; province: string }> = {
  "westprop-pomona-city-flats": { place: "Harare", province: "Harare" },
  "dacomb-drive-cluster-housing-development": { place: "Harare", province: "Harare" },
  "ziminya-dam-water-security-irrigation-project": { place: "Nkayi", province: "Matabeleland North" },
  "northgate-estate-integrated-housing-development": { place: "Harare", province: "Harare" },
  "totalenergies-kadoma-service-station-quick-service-restaurant-project": { place: "Kadoma", province: "Mashonaland West" },
  "greenhill-estate-bloemfontein": { place: "Bloemfontein", province: "Free State (South Africa)" },
  "zvirenje-road-construction-35km-sandawana-mine": { place: "Sandawana", province: "Midlands" },
  "sherwood-road": { place: "Kwekwe", province: "Midlands" },
  "dema-power-station": { place: "Dema", province: "Mashonaland East" },
  "chisipite-wedding-venue": { place: "Harare", province: "Harare" },
  "2000mt-lpg-depot-ruwa": { place: "Ruwa", province: "Mashonaland East" },
  "baobab-and-empumalanga-phase-iv-housing-stands-for-hwange-expansion-project": { place: "Hwange", province: "Matabeleland North" },
  "belvedere-service-station": { place: "Harare", province: "Harare" },
  "environment-africa": { place: "Harare", province: "Harare" },
  "gce-limited": { place: "Chegutu", province: "Mashonaland West" },
  "mbare-musika-temporary-traders-market-redevelopment": { place: "Harare", province: "Harare" },
  "petrotrade-chivi-service-station": { place: "Chivi", province: "Masvingo" },
  "plumtree-water-wastewater-infrastructure-technical-assessment-and-designs": { place: "Plumtree", province: "Matabeleland South" },
  "project-management": { place: "Harare", province: "Harare" },
  "puma-aviation-bulawayo-depot": { place: "Bulawayo", province: "Bulawayo" },
  "undp-offices-refurbishment": { place: "Harare", province: "Harare" },
};

/** Which services a sector label on the old website corresponds to. */
const sectorServices: [match: string, service: string][] = [
  ["Transportation", "Transportation Engineering"],
  ["Structural", "Structural Engineering"],
  ["Residential", "Structural Engineering"],
  ["Water", "Water & Sanitation Engineering"],
  ["Project Management", "Project Management"],
  ["Asset Management", "Infrastructure Asset Management"],
];

export type TaggedProject = (typeof projects)[number] & {
  serviceTags: string[];
  sectors: string[];
  place?: string;
  province?: string;
};

export const taggedProjects: TaggedProject[] = projects.map((project) => {
  const fromSector = sectorServices.filter(([match]) => project.sector.includes(match)).map(([, service]) => service);
  const fromService = services.filter((s) => s.projects.includes(project.slug)).map((s) => s.name);
  const names = new Set([...fromSector, ...fromService]);
  const where = places[project.slug];
  return {
    ...project,
    // Keep the tags in the same order as the services menu.
    serviceTags: services.map((s) => s.name).filter((name) => names.has(name)),
    sectors: project.sector.split(",").map((s) => s.trim()).filter(Boolean),
    ...(where ? where : {}),
  };
});

const unique = (values: string[]) => [...new Set(values)];

export const projectFilters = {
  service: services.map((s) => s.name).filter((name) => taggedProjects.some((p) => p.serviceTags.includes(name))),
  sector: unique(taggedProjects.flatMap((p) => p.sectors)).sort(),
  province: unique(taggedProjects.flatMap((p) => (p.province ? [p.province] : []))).sort(),
};

export type ProjectFilter = { service?: string; sector?: string; province?: string };

export function filterProjects(list: TaggedProject[], filter: ProjectFilter) {
  return list.filter(
    (p) =>
      (!filter.service || p.serviceTags.some((name) => toSlug(name) === filter.service)) &&
      (!filter.sector || p.sectors.some((name) => toSlug(name) === filter.sector)) &&
      (!filter.province || (p.province ? toSlug(p.province) === filter.province : false)),
  );
}
