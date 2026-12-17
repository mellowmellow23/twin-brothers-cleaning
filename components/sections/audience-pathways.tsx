import Link from "next/link";
import { Icon } from "@/lib/utils/icons";
import { Button } from "@/components/ui/button";
import { categoryHref } from "@/lib/data/categories";
import { whatsappHref } from "@/lib/utils/whatsapp";
import type { ServiceCategoryId } from "@/types";

interface Pathway {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  categories: { id: ServiceCategoryId; label: string }[];
  whatsappMessage: string;
}

const pathways: Pathway[] = [
  {
    id: "residential-hospitality",
    eyebrow: "Residential & Hospitality",
    title: "Services for Homes & Hospitality Businesses",
    description: "Home and upholstery cleaning, Airbnb housekeeping and pest control. Pick a category to see the services.",
    categories: [
      { id: "residential-upholstery", label: "Residential cleaning & upholstery care" },
      { id: "hospitality-pest", label: "Airbnb housekeeping & pest control" },
    ],
    whatsappMessage: "Hello Twin Brothers, I would like a quotation for my home or property.",
  },
  {
    id: "commercial-property",
    eyebrow: "Commercial & Property",
    title: "Services for Commercial Properties & Developers",
    description: "Office and facility cleaning, and cleaning after building or renovation. Pick a category to see the services.",
    categories: [
      { id: "commercial-facility", label: "Commercial & facility cleaning" },
      { id: "post-construction-handover", label: "Post-construction & handover cleaning" },
    ],
    whatsappMessage: "Hello Twin Brothers, I would like a quotation for a commercial or construction property.",
  },
];

/** Two customer pathways, each pointing at the relevant service categories. */
export function AudiencePathways() {
  return (
    <section className="container-content" aria-label="Choose your pathway">
      <p className="mb-6 max-w-2xl text-sm text-[var(--color-muted)]">
        Not sure which category fits? Choose the pathway that matches your property. Each one points to the service categories above.
      </p>
      <div className="grid gap-6 lg:grid-cols-2">
        {pathways.map((pathway) => (
          <div
            key={pathway.id}
            className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-highlight)] p-6 sm:p-8"
          >
            <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-primary)]">
              {pathway.eyebrow}
            </p>
            <h2 className="mt-3 text-2xl font-medium leading-tight text-[var(--color-ink)]">{pathway.title}</h2>
            <p className="mt-2 text-[var(--color-muted)]">{pathway.description}</p>
            <ul className="mt-5 flex flex-col gap-2">
              {pathway.categories.map((category) => (
                <li key={category.id}>
                  <Link
                    href={categoryHref(category.id)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-primary)] underline-offset-4 hover:underline"
                  >
                    <Icon name="ArrowRight" className="size-4" />
                    {category.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/contact">Request a quotation</Link>
              </Button>
              <Button asChild variant="outline">
                <a href={whatsappHref(pathway.whatsappMessage)} target="_blank" rel="noopener noreferrer">
                  <Icon name="MessageCircle" className="size-4" />
                  WhatsApp us
                </a>
              </Button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
