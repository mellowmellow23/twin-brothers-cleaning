import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { SectionHeading } from "@/components/sections/section-heading";
import { FeatureGrid } from "@/components/sections/feature-grid";
import { MetricCard } from "@/components/cards/metric-card";
import { ReviewCard } from "@/components/cards/review-card";
import { CTABanner } from "@/components/sections/cta-banner";
import { Badge } from "@/components/ui/badge";
import { JsonLd } from "@/components/seo/json-ld";
import { whyChooseUs, industriesServed } from "@/lib/data/content";
import { testimonials } from "@/lib/data/testimonials";
import { services } from "@/lib/data/services";
import { workforceStatement } from "@/lib/data/content";
import { createMetadata } from "@/lib/metadata";
import { pageGraphSchema, webPageSchema, breadcrumbSchema } from "@/lib/schema";
import type { Metric } from "@/types";

export const metadata: Metadata = createMetadata({
  title: "About Us",
  description:
    "Nakuru-based cleaning, pest control and property housekeeping for homes, commercial properties and hospitality properties.",
  path: "/about",
});

const breadcrumbItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
];

const metrics: Metric[] = [
  { label: "Services offered", value: String(services.length), icon: "Sparkles" },
  { label: "Operating days", value: "6", suffix: "/wk", icon: "Clock" },
  { label: "Property types served", value: "3", icon: "Building" },
  { label: "Based in", value: "Nakuru", icon: "MapPin" },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-16">
      <JsonLd
        data={pageGraphSchema([
          webPageSchema({
            path: "/about",
            name: "About Twin Brothers Cleaning Service",
            description:
              "The story, values, and team behind Twin Brothers Cleaning Service in Nakuru, Kenya.",
          }),
          breadcrumbSchema(breadcrumbItems),
        ])}
      />

      <div className="container-content">
        <Breadcrumbs items={breadcrumbItems} />
      </div>

      {/* Intro */}
      <section className="container-content grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <Badge variant="primary">Moses Mudavadi Road, Nakuru</Badge>
          <h1 className="mt-5 text-4xl font-medium leading-[1.08] text-[var(--color-ink)] sm:text-5xl">
            Cleaning and pest control for Nakuru homes, businesses and hospitality properties.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--color-muted)]">
            Twin Brothers Cleaning &amp; Pest Control Services is a Nakuru-based business serving
            homes, commercial properties and hospitality properties. We publish starting
            prices, confirm the final quotation before any work begins, and keep one number to
            call or WhatsApp.
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--color-muted)]">
            We work across house, office and post-construction cleaning, carpet, sofa and
            mattress cleaning, Airbnb housekeeping and commercial specialist cleaning — and
            offer pest control alongside it, so one call can cover more than one problem.
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--color-muted)]">
            {workforceStatement} We agree the scope with you first, prepare and supervise the
            job, check the finished work and go through it with you at handover.
          </p>
        </div>
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-lg)] shadow-[var(--shadow-card-hover)] lg:aspect-square">
          <Image
            src="/images/team/team-shopfront-1.jpeg"
            alt="The Twin Brothers Cleaning & Pest Control Services team outside their Nakuru shopfront"
            fill
            priority
            sizes="(min-width: 1024px) 40vw, 90vw"
            className="object-cover"
          />
        </div>
      </section>

      {/* Metrics */}
      <section className="container-content">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {metrics.map((metric) => (
            <MetricCard key={metric.label} metric={metric} />
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="container-content">
        <SectionHeading eyebrow="Why Twin Brothers" title="How we work" />
        <div className="mt-10">
          <FeatureGrid items={whyChooseUs} columns={3} />
        </div>
      </section>

      {/* Team photo strip */}
      <section className="container-content">
        <SectionHeading eyebrow="The team" title="Twin Brothers at work in Nakuru" />
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-md)]">
            <Image
              src="/images/team/team-shopfront-1.jpeg"
              alt="The Twin Brothers Cleaning & Pest Control Services team outside their Nakuru shopfront"
              fill
              sizes="(min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-md)]">
            <Image
              src="/images/team/team-shopfront-2.jpeg"
              alt="Twin Brothers field team in high-visibility vests outside the Nakuru office"
              fill
              sizes="(min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Industries served */}
      <section className="container-content">
        <SectionHeading eyebrow="Who we work with" title="Industries we serve" />
        <div className="mt-10">
          <FeatureGrid
            items={industriesServed.map((industry) => ({
              icon: industry.icon,
              title: industry.name,
              description: industry.description,
            }))}
            columns={4}
          />
        </div>
      </section>

      {/* Testimonials */}
      <section className="container-content">
        <SectionHeading eyebrow="Client feedback" title="What clients say" />
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {testimonials.slice(0, 4).map((testimonial) => (
            <ReviewCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </section>

      <section className="container-content">
        <CTABanner
          title="Ready to work with us?"
          description="Call, WhatsApp, or send us your details and we'll confirm your quotation before any work begins."
        />
      </section>
    </div>
  );
}