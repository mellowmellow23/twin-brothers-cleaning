import type { Metadata } from "next";
import Link from "next/link";

import { Hero } from "@/components/sections/hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { CTABanner } from "@/components/sections/cta-banner";
import { ServiceCard } from "@/components/cards/service-card";
import { JsonLd } from "@/components/seo/json-ld";
import { Icon } from "@/lib/utils/icons";

import { services } from "@/lib/data/services";
import { serviceCategories, servicesInCategory, categoryHref } from "@/lib/data/categories";
import { createMetadata } from "@/lib/metadata";
import { pageGraphSchema, webPageSchema } from "@/lib/schema";

export const metadata: Metadata = createMetadata({
  title: "Professional Cleaning Services in Nakuru",
  description:
    "Residential, commercial, post-construction, Airbnb housekeeping and pest control services in Nakuru. Starting prices shown.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={pageGraphSchema([
          webPageSchema({
            path: "/services",
            name: "Cleaning and Pest Control Services | Twin Brothers Cleaning Service",
            description:
              "Cleaning, pest control and property housekeeping for homes, businesses and hospitality properties in Nakuru.",
          }),
        ])}
      />

      <Hero
        eyebrow="Our services"
        title="Cleaning, pest control and property care for Nakuru."
        description="Four service categories for homes, businesses, new builds and hospitality properties. Starting prices are shown where available, and the final quotation is confirmed before any work begins."
        primaryLabel="Request a Quotation"
        primaryHref="/contact"
        secondaryLabel="Contact Us"
        secondaryHref="/contact"
      />

      <nav className="container-content pt-10" aria-label="Service categories">
        <ul className="flex flex-wrap gap-3">
          {serviceCategories.map((category) => (
            <li key={category.id}>
              <Link
                href={categoryHref(category.id)}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-sm font-medium text-[var(--color-ink)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              >
                <Icon name={category.icon} className="size-4 text-[var(--color-primary)]" />
                {category.shortName}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {serviceCategories.map((category) => (
        <section
          key={category.id}
          id={category.id}
          className="container-content scroll-mt-24 py-14"
          aria-labelledby={`${category.id}-heading`}
        >
          <SectionHeading
            eyebrow={category.shortName}
            title={category.name}
            description={category.description}
            id={`${category.id}-heading`}
          />
          {servicesInCategory(category, services).map((group) => (
            <div key={group.title ?? "services"} className="mt-8">
              {group.title ? (
                <h3 className="mb-4 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                  {group.title}
                </h3>
              ) : null}
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {group.services.map((service) => (
                  <ServiceCard key={service.slug} service={service} />
                ))}
              </div>
            </div>
          ))}
        </section>
      ))}

      <CTABanner
        title="Need a quotation?"
        description="Send us the details of the property and the service you need, and we'll confirm your quotation before any work begins."
      />
    </>
  );
}
