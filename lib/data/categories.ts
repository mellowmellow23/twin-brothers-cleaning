import type { ServiceCategory, ServiceCategoryId, ServiceSummary } from "@/types";

/**
 * The four main service categories used on the homepage, the navigation, the
 * services overview and the footer. Each category points at EXISTING service
 * pages: no category URLs were created, so no existing URL changed.
 * Category links use anchors on the services overview (/services#<id>).
 */
export const serviceCategories: ServiceCategory[] = [
  {
    id: "residential-upholstery",
    name: "Residential Cleaning & Upholstery Care",
    shortName: "Residential & Upholstery",
    description:
      "Home cleaning, plus sofa, carpet and mattress cleaning for houses and apartments.",
    icon: "Home",
    groups: [{ slugs: ["house-cleaning", "sofa-cleaning", "carpet-cleaning", "mattress-cleaning"] }],
  },
  {
    id: "commercial-facility",
    name: "Commercial & Facility Cleaning",
    shortName: "Commercial & Facility",
    description:
      "Office cleaning and janitorial services, restaurant cleaning, and commercial specialist cleaning, including dusting and window cleaning subject to safety assessment.",
    icon: "Building2",
    groups: [{ slugs: ["office-cleaning", "restaurant-cleaning", "commercial-specialist-cleaning"] }],
  },
  {
    id: "post-construction-handover",
    name: "Post-Construction & Property Handover Cleaning",
    shortName: "Post-Construction & Handover",
    description:
      "Cleaning after building or renovation: builders' dust removal, floor and surface cleaning, window and interior detailing, and preparation before occupation or handover.",
    icon: "HardHat",
    groups: [{ slugs: ["post-construction-cleaning"] }],
  },
  {
    id: "hospitality-pest",
    name: "Hospitality, Airbnb & Pest Control Services",
    shortName: "Hospitality, Airbnb & Pest Control",
    description:
      "Airbnb housekeeping and turnover cleaning, and, as a separate service, pest control and fumigation for homes and commercial premises.",
    icon: "Bug",
    groups: [
      { title: "Hospitality & Airbnb housekeeping", slugs: ["airbnb-management"] },
      { title: "Pest control & fumigation", slugs: ["pest-control"] },
    ],
  },
];

export function getCategory(id: ServiceCategoryId): ServiceCategory {
  const category = serviceCategories.find((item) => item.id === id);
  if (!category) throw new Error(`Unknown service category: ${id}`);
  return category;
}

export function servicesInCategory(
  category: ServiceCategory,
  allServices: ServiceSummary[]
): { title?: string; services: ServiceSummary[] }[] {
  return category.groups.map((group) => ({
    title: group.title,
    services: group.slugs
      .map((slug) => allServices.find((service) => service.slug === slug))
      .filter((service): service is ServiceSummary => Boolean(service)),
  }));
}

export function categoryHref(id: ServiceCategoryId): string {
  return `/services#${id}`;
}
