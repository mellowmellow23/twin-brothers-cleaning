import { Star } from "lucide-react";
import type { Testimonial } from "@/types";
import { formatDate } from "@/lib/utils/format";

export function ReviewCard({ testimonial }: { testimonial: Testimonial }) {
  // Anonymous Google reviews use "Google review" as the name. Say it once, not twice.
  const isAnonymousGoogle =
    testimonial.source === "google" && testimonial.authorName.trim().toLowerCase() === "google review";
  const details = [testimonial.authorRole, testimonial.organization].filter(Boolean).join(", ");
  const hasDetails = Boolean(details) || Boolean(testimonial.datePublished) || (testimonial.source === "google" && !isAnonymousGoogle);

  return (
    <figure className="flex h-full flex-col rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
      {testimonial.showRating ? (
        <div className="mb-4 flex" aria-label={`${testimonial.rating} out of 5 stars`}>
          {Array.from({ length: 5 }).map((_, index) => (
            <Star
              key={index}
              className="size-4"
              aria-hidden="true"
              fill={index < testimonial.rating ? "var(--color-accent)" : "none"}
              stroke={index < testimonial.rating ? "var(--color-accent-ink)" : "var(--color-border)"}
            />
          ))}
        </div>
      ) : null}
      <blockquote className="flex-1 text-base leading-relaxed text-[var(--color-body)]">
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>
      <figcaption className="mt-5 border-t border-[var(--color-border)] pt-4">
        <p className="text-sm font-semibold text-[var(--color-ink)]">
          {testimonial.authorName}
        </p>
        {hasDetails ? (
          <p className="text-xs text-[var(--color-muted)]">
            {details}
            {details && (testimonial.datePublished || (testimonial.source === "google" && !isAnonymousGoogle)) ? " · " : ""}
            {testimonial.datePublished ? (
              <time dateTime={testimonial.datePublished}>{formatDate(testimonial.datePublished)}</time>
            ) : testimonial.source === "google" && !isAnonymousGoogle ? (
              <span>Google review</span>
            ) : null}
          </p>
        ) : null}
      </figcaption>
    </figure>
  );
}