import type { Metadata } from "next";

import { Hero } from "@/components/sections/hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { CTABanner } from "@/components/sections/cta-banner";
import { ServiceCard } from "@/components/cards/service-card";
import { JsonLd } from "@/components/seo/json-ld";

import { services } from "@/lib/data/services";
import { createMetadata } from "@/lib/metadata";
import { pageGraphSchema, webPageSchema } from "@/lib/schema";

export const metadata: Metadata = createMetadata({
  title: "Professional Cleaning Services in Nakuru",
  description:
    "Professional residential and commercial cleaning services in Nakuru including house cleaning, office cleaning, sofa cleaning, carpet cleaning, mattress cleaning, post-construction cleaning and pest control.",
  path: "/services",
});

const residential = services.filter((service) => service.audience === "residential");
const commercial = services.filter((service) => service.audience === "commercial");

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
        description="Services for homes and hospitality properties, and for businesses and commercial properties. Starting prices are shown where available, and the final quotation is confirmed before any work begins."
        primaryLabel="Request a Quotation"
        primaryHref="/contact"
        secondaryLabel="Contact Us"
        secondaryHref="/contact"
      />

      <section className="container-content py-16" aria-labelledby="residential-heading">
        <SectionHeading
          eyebrow="Residential & Hospitality"
          title="Homes, Airbnbs and hospitality properties"
          description="Home cleaning, upholstery and carpet cleaning, pest control and Airbnb housekeeping."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {residential.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </section>

      <section className="container-content py-16">
        <SectionHeading
          eyebrow="Commercial & Property"
          title="Businesses, developments and commercial properties"
          description="Post-construction, office and specialist cleaning, and commercial kitchens."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {commercial.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </section>

      <CTABanner
        title="Need a quotation?"
        description="Send us the details of the property and the service you need, and we'll confirm your quotation before any work begins."
      />
    </>
  );
}
