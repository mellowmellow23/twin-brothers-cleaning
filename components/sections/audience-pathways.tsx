import Link from "next/link";
import { Icon } from "@/lib/utils/icons";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/data/services";
import { formatPriceRange } from "@/lib/utils/format";

interface Pathway {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  primary: string[];
  also: { label: string; href: string }[];
}

const pathways: Pathway[] = [
  {
    id: "residential-hospitality",
    eyebrow: "Residential & Hospitality",
    title: "For homes and hospitality properties",
    description: "Cleaning, pest control and housekeeping for houses, apartments and Airbnb units.",
    primary: ["house-cleaning", "pest-control", "airbnb-management"],
    also: [
      { label: "Carpet cleaning", href: "/services/carpet-cleaning" },
      { label: "Sofa cleaning", href: "/services/sofa-cleaning" },
      { label: "Mattress cleaning", href: "/services/mattress-cleaning" },
    ],
  },
  {
    id: "commercial-property",
    eyebrow: "Commercial & Property",
    title: "For businesses and property projects",
    description: "Cleaning for new builds and renovations, offices and commercial premises.",
    primary: ["post-construction-cleaning", "office-cleaning", "commercial-specialist-cleaning"],
    also: [
      { label: "Restaurant & kitchen cleaning", href: "/services/restaurant-cleaning" },
      { label: "Commercial pest control", href: "/services/pest-control" },
    ],
  },
];

export function AudiencePathways() {
  return (
    <section className="container-content" aria-label="Choose your service">
      <div className="grid gap-6 lg:grid-cols-2">
        {pathways.map((pathway) => (
          <div
            key={pathway.id}
            className="flex flex-col rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8"
          >
            <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-primary)]">
              {pathway.eyebrow}
            </p>
            <h2 className="mt-3 text-2xl font-medium leading-tight text-[var(--color-ink)] sm:text-3xl">
              {pathway.title}
            </h2>
            <p className="mt-2 text-[var(--color-muted)]">{pathway.description}</p>

            <ul className="mt-6 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
              {pathway.primary.map((slug) => {
                const service = services.find((item) => item.slug === slug);
                if (!service) return null;
                return (
                  <li key={slug}>
                    <Link
                      href={service.href}
                      className="group flex items-start gap-4 py-4 hover:bg-[var(--color-highlight)]"
                    >
                      <Icon name={service.icon} className="mt-1 size-5 shrink-0 text-[var(--color-primary)]" />
                      <span className="flex-1">
                        <span className="block font-semibold text-[var(--color-ink)] group-hover:text-[var(--color-primary)]">
                          {service.shortName}
                        </span>
                        <span className="block text-sm text-[var(--color-muted)]">{service.tagline}</span>
                        {service.startingPrice ? (
                          <span className="mt-1 block font-[family-name:var(--font-mono)] text-xs text-[var(--color-muted)]">
                            {formatPriceRange(service.startingPrice)}
                          </span>
                        ) : (
                          <span className="mt-1 block font-[family-name:var(--font-mono)] text-xs text-[var(--color-muted)]">
                            Quoted after assessment
                          </span>
                        )}
                      </span>
                      <Icon name="ArrowRight" className="mt-1 size-4 shrink-0 text-[var(--color-muted)]" />
                    </Link>
                  </li>
                );
              })}
            </ul>

            <p className="mt-5 text-sm text-[var(--color-muted)]">
              Also:{" "}
              {pathway.also.map((item, index) => (
                <span key={item.label}>
                  <Link href={item.href} className="font-medium text-[var(--color-primary)] underline-offset-4 hover:underline">
                    {item.label}
                  </Link>
                  {index < pathway.also.length - 1 ? ", " : ""}
                </span>
              ))}
            </p>

            <div className="mt-6">
              <Button asChild variant="outline">
                <Link href="/contact">Request a quotation</Link>
              </Button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
