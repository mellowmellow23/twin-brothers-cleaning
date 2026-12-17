import type { NavGroup, NavLink, NavSection } from "@/types";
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

export const footerNav = {
  company: [
    { label: "About Us", href: "/about" },
    { label: "Gallery", href: "/gallery" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavLink[],
  services: servicesInCategoryOrder.map(({ label, href }): NavLink => ({ label, href })),
  locations: [{ label: "Nakuru", href: "/locations/nakuru" }] satisfies NavLink[],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
  ] satisfies NavLink[],
};
