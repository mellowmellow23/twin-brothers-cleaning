import { siteConfig, contactChannels, businessHours, googleBusinessProfile, socialLinks } from "@/lib/data/site";
import { services } from "@/lib/data/services";
import { serviceCategories, servicesInCategory } from "@/lib/data/categories";

/** Local number in international (E.164) format, e.g. "0723 358 456" -> "+254723358456". */
const phone = contactChannels
  .find((c) => c.type === "phone")
  ?.href.replace(/^tel:/, "");
const address = contactChannels.find((c) => c.type === "address")?.value;

/** Base Organization node — referenced via @id from other schema types. */
export function organizationSchema() {
  return {
    "@type": "Organization",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.legalName,
    alternateName: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/images/brand/logo-wordmark.png`,
    telephone: phone,
    sameAs: [
      ...socialLinks.map((link) => link.href),
      googleBusinessProfile.mapsUrl,
    ],
  };
}

/** "8:00 AM" -> "08:00", "5:00 PM" -> "17:00" (schema.org expects 24-hour times). */
function to24Hour(value: string | undefined): string {
  const match = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec((value ?? "").trim());
  if (!match) return value ?? "";
  let hours = Number(match[1]) % 12;
  if (match[3]!.toUpperCase() === "PM") hours += 12;
  return `${String(hours).padStart(2, "0")}:${match[2]}`;
}

const DAY_MAP: Record<string, string[]> = {
  "Monday – Friday": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  Saturday: ["Saturday"],
};

/**
 * LocalBusiness + ProfessionalService node for a Kenyan home-service business.
 * Combining both types is valid JSON-LD and maximizes eligibility for local
 * search and AI-answer surfaces that key off either vocabulary.
 */
export function localBusinessSchema() {
  const openingHours = businessHours
    .filter((entry) => DAY_MAP[entry.day])
    .map((entry) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: DAY_MAP[entry.day],
      opens: to24Hour(entry.hours.split(" – ")[0]),
      closes: to24Hour(entry.hours.split(" – ")[1]),
    }));

  return {
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": `${siteConfig.url}/#localbusiness`,
    name: siteConfig.name,
    image: `${siteConfig.url}/og/default.jpg`,
    url: siteConfig.url,
    telephone: phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: address,
      addressLocality: "Nakuru",
      addressCountry: "KE",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: googleBusinessProfile.latitude,
      longitude: googleBusinessProfile.longitude,
    },
    areaServed: {
      "@type": "City",
      name: "Nakuru",
    },
    openingHoursSpecification: openingHours,
    sameAs: [googleBusinessProfile.mapsUrl],
    parentOrganization: { "@id": `${siteConfig.url}/#organization` },
    serviceType: services.map((service) => service.name),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Cleaning and pest control services",
      itemListElement: serviceCategories.map((category) => ({
        "@type": "OfferCatalog",
        name: category.name,
        itemListElement: servicesInCategory(category, services)
          .flatMap((group) => group.services)
          .map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.name,
              description: service.description,
              url: `${siteConfig.url}${service.href}`,
            },
          })),
      })),
    },
  };
}