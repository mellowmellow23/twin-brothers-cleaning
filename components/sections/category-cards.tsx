import Link from "next/link";
import { Icon } from "@/lib/utils/icons";
import { services } from "@/lib/data/services";
import { serviceCategories, servicesInCategory, categoryHref } from "@/lib/data/categories";
import { SectionHeading } from "./section-heading";

/** The four main service categories. Each lists its real service pages. */
export function CategoryCards() {
  return (
    <section className="container-content" aria-labelledby="categories-heading">
      <SectionHeading
        id="categories-heading"
        eyebrow="What we do"
        title="Four ways we can help"
        description="Choose the category that fits your property. Each service has its own page with what is included, starting prices and how to get a quotation."
      />
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {serviceCategories.map((category) => (
          <article
            key={category.id}
            className="flex flex-col rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-7"
          >
            <div className="flex items-start gap-4">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
                <Icon name={category.icon} className="size-6" />
              </span>
              <div>
                <h3 className="text-xl font-medium leading-snug text-[var(--color-ink)]">
                  <Link href={categoryHref(category.id)} className="hover:text-[var(--color-primary)]">
                    {category.name}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">{category.description}</p>
              </div>
            </div>

            <div className="mt-5 flex-1 space-y-4 border-t border-[var(--color-border)] pt-4">
              {servicesInCategory(category, services).map((group) => (
                <div key={group.title ?? "services"}>
                  {group.title ? (
                    <p className="mb-1.5 font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-muted)]">
                      {group.title}
                    </p>
                  ) : null}
                  <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-sm">
                    {group.services.map((service) => (
                      <li key={service.slug}>
                        <Link
                          href={service.href}
                          className="font-medium text-[var(--color-primary)] underline-offset-4 hover:underline"
                        >
                          {service.shortName}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <Link
              href={categoryHref(category.id)}
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-ink)] hover:text-[var(--color-primary)]"
            >
              View this category
              <Icon name="ArrowRight" className="size-4" />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
