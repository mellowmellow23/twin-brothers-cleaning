import type { Metadata } from "next";
import Link from "next/link";
import { HomeHero } from "@/components/sections/home-hero";
import { ServicesPricing } from "@/components/sections/services-pricing";
import { SectionHeading } from "@/components/sections/section-heading";
import { FeatureGrid } from "@/components/sections/feature-grid";
import { AudiencePathways } from "@/components/sections/audience-pathways";
import { CategoryCards } from "@/components/sections/category-cards";
import { ReviewCard } from "@/components/cards/review-card";
import { Timeline } from "@/components/sections/timeline";
import { GalleryGrid } from "@/components/sections/gallery-grid";
import { FAQAccordion } from "@/components/sections/faq-accordion";
import { CTABanner } from "@/components/sections/cta-banner";
import { JsonLd } from "@/components/seo/json-ld";
import { whyChooseUs, cleaningProcess, homeFaqs, transportNote, workforceStatement } from "@/lib/data/content";
import { galleryImages } from "@/lib/data/gallery";
import { testimonials } from "@/lib/data/testimonials";
import { googleBusinessProfile } from "@/lib/data/site";
import { locations } from "@/lib/data/locations";
import { createMetadata } from "@/lib/metadata";
import { pageGraphSchema, webPageSchema, faqSchema, breadcrumbSchema } from "@/lib/schema";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = createMetadata({
  title: "Cleaning & Pest Control Services in Nakuru | Twin Brothers",
  description:
    "Residential, commercial, post-construction and Airbnb cleaning services in Nakuru, alongside pest control and fumigation. Request a quotation from Twin Brothers.",
  path: "/",
  keywords: [
    "cleaning service Nakuru",
    "house cleaning Nakuru",
    "fumigation Nakuru",
    "pest control Nakuru",
    "office cleaning Kenya",
    "carpet cleaning Nakuru",
    "sofa cleaning Nakuru",
    "mattress cleaning Nakuru",
    "airbnb cleaning Nakuru",
    "restaurant cleaning Nakuru",
    "post construction cleaning Nakuru",
    "deep cleaning Nakuru",
    "professional cleaners Nakuru",
    "commercial cleaning Nakuru",
    "airbnb housekeeping Nakuru",
  ],
});

const serviceAreaLinks: { label: string; href: string }[] = [
  { label: "house cleaning", href: "/services/house-cleaning" },
  { label: "fumigation", href: "/services/pest-control" },
  { label: "office cleaning", href: "/services/office-cleaning" },
  { label: "carpet cleaning", href: "/services/carpet-cleaning" },
  { label: "sofa cleaning", href: "/services/sofa-cleaning" },
  { label: "mattress cleaning", href: "/services/mattress-cleaning" },
  { label: "Airbnb housekeeping", href: "/services/airbnb-management" },
  { label: "restaurant cleaning", href: "/services/restaurant-cleaning" },
  { label: "post-construction cleaning", href: "/services/post-construction-cleaning" },
  { label: "commercial dusting and window cleaning", href: "/services/commercial-specialist-cleaning" },
];

export default function HomePage() {
  return (
    <div className="flex flex-col gap-16 sm:gap-24">
      <JsonLd
        data={pageGraphSchema([
          webPageSchema({
            path: "/",
            name: "Twin Brothers Cleaning & Pest Control Services",
            description:
              "Cleaning, pest control and property housekeeping for homes, businesses and hospitality properties in Nakuru, Kenya.",
          }),
          breadcrumbSchema([{ label: "Home", href: "/" }]),
          faqSchema(homeFaqs),
        ])}
      />

      <HomeHero />

      <CategoryCards />

      <AudiencePathways />

      <ServicesPricing />

      {/* Why Choose Us */}
      <section className="container-content">
        <SectionHeading eyebrow="Why Twin Brothers" title="How we work" />
        <div className="mt-10">
          <FeatureGrid items={whyChooseUs} columns={3} />
        </div>
      </section>

      {/* Cleaning Process */}
      <section className="container-content">
        <SectionHeading eyebrow="How it works" title="From enquiry to handover, in four steps" />
        <div className="mt-10">
          <Timeline steps={cleaningProcess} />
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="container-content">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow="Recent projects" title="Photographs from Twin Brothers jobs in Nakuru" />
          <Button asChild variant="outline" aria-label="View full cleaning work gallery">
            <Link href="/gallery">View full gallery</Link>
          </Button>
        </div>
        <div className="mt-10">
          <GalleryGrid images={galleryImages} />
        </div>
      </section>

      {/* Testimonials */}
      <section className="container-content">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow="Client feedback" title="What clients say" />
          <Button asChild variant="outline">
            <a href={googleBusinessProfile.mapsUrl} target="_blank" rel="noopener noreferrer">
              Read reviews on Google
            </a>
          </Button>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.slice(0, 3).map((testimonial) => (
            <ReviewCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </section>

      {/* Areas served and transport */}
      <section className="container-content" aria-labelledby="areas-heading">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <div>
            <SectionHeading
              id="areas-heading"
              eyebrow="Areas served"
              title="Based in Nakuru, serving Nakuru"
              description="Twin Brothers is based on Moses Mudavadi Road and serves Nakuru town and the surrounding neighbourhoods."
            />
            <p className="mt-4 text-sm leading-relaxed text-[var(--color-muted)]">{transportNote}</p>
            <p className="mt-4 text-sm leading-relaxed text-[var(--color-muted)]">{workforceStatement}</p>
            <Button asChild variant="outline" className="mt-6">
              <Link href="/locations/nakuru">Cleaning services in Nakuru</Link>
            </Button>
          </div>
          <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
            <p className="text-sm font-semibold text-[var(--color-ink)]">Neighbourhoods we serve include</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {(locations[0]?.areasServed ?? []).map((area) => (
                <li
                  key={area}
                  className="rounded-full border border-[var(--color-border)] px-3 py-1 text-sm text-[var(--color-body)]"
                >
                  {area}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm leading-relaxed text-[var(--color-muted)]">
              Looking for{" "}
              {serviceAreaLinks.map((item, index) => (
                <span key={item.href}>
                  <Link href={item.href} className="text-[var(--color-primary)] underline underline-offset-4">
                    {item.label}
                  </Link>
                  {index < serviceAreaLinks.length - 2 ? ", " : index === serviceAreaLinks.length - 2 ? ", or " : ""}
                </span>
              ))}
              ? Each has its own page with what is included and how to get a quotation.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-content">
        <SectionHeading eyebrow="Questions" title="Frequently asked questions" />
        <div className="mx-auto mt-8 max-w-3xl">
          <FAQAccordion items={homeFaqs} />
        </div>
      </section>

      {/* Final CTA */}
      <section className="container-content">
        <CTABanner
          title="Ready to request a quotation?"
          description="Call, WhatsApp, or send us your details and we'll confirm your quotation before any work begins."
        />
      </section>
    </div>
  );
}
