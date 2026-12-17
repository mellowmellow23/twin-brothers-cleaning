import type { NavGroup, NavLink, NavSection, ServiceCategoryId } from "@/types";
import { services } from "./services";
import { serviceCategories, servicesInCategory, categoryHref } from "./categories";

/** Services grouped under the four main categories, in category order. */
const serviceSections: NavSection[] = serviceCategories.map((category) => ({
  label: category.name,
  href: categoryHref(category.id),
  items: servicesInCategory(category, services)
    .flatMap((group) => group.services)
    .map((service): NavLink => ({ label: service.shortName, href: service.href, description: service.tagline })),
}));

const servicesInCategoryOrder = serviceSections.flatMap((section) => section.items);

export const primaryNav: NavGroup[] = [
  {
    label: "Services",
    href: "/services",
    // Flat list kept for simple consumers; grouped menus use `sections`.
    items: servicesInCategoryOrder,
    sections: serviceSections,
  },
  { label: "About", href: "/about" },
  { label: "Locations", href: "/locations" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

/**
 * Footer service groups: the four main categories, with the labels used in the
 * footer. Every link points at an EXISTING service page; "Renovation Cleaning"
 * and "Fumigation" are footer labels for the post-construction and pest-control
 * pages respectively (no new pages or URLs). The slug is checked against the
 * services data, so a typo fails the build instead of creating a dead link.
 */
const footerServiceLabels: Record<ServiceCategoryId, { label: string; slug: string }[]> = {
  "residential-upholstery": [
    { label: "House Cleaning", slug: "house-cleaning" },
    { label: "Sofa Cleaning", slug: "sofa-cleaning" },
    { label: "Carpet Cleaning", slug: "carpet-cleaning" },
    { label: "Mattress Cleaning", slug: "mattress-cleaning" },
  ],
  "commercial-facility": [
    { label: "Office Cleaning", slug: "office-cleaning" },
    { label: "Restaurant Cleaning", slug: "restaurant-cleaning" },
    { label: "Commercial Specialist Cleaning", slug: "commercial-specialist-cleaning" },
  ],
  "post-construction-handover": [
    { label: "Post-Construction Cleaning", slug: "post-construction-cleaning" },
    { label: "Renovation Cleaning", slug: "post-construction-cleaning" },
  ],
  "hospitality-pest": [
    { label: "Airbnb Housekeeping", slug: "airbnb-management" },
    { label: "Pest Control", slug: "pest-control" },
    { label: "Fumigation", slug: "pest-control" },
  ],
};

const footerServiceGroups = serviceCategories.map((category) => ({
  title: category.name,
  href: categoryHref(category.id),
  links: footerServiceLabels[category.id].map(({ label, slug }): NavLink => {
    const service = services.find((item) => item.slug === slug);
    if (!service) throw new Error(`Footer links to an unknown service: ${slug}`);
    return { label, href: service.href };
  }),
}));

export const footerNav = {
  company: [
    { label: "About Us", href: "/about" },
    { label: "Gallery", href: "/gallery" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavLink[],
  serviceGroups: footerServiceGroups,
  locations: [{ label: "Nakuru", href: "/locations/nakuru" }] satisfies NavLink[],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
  ] satisfies NavLink[],
};
