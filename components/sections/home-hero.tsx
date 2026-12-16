import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@/lib/utils/icons";
import { contactChannels, googleBusinessProfile } from "@/lib/data/site";
import { whatsappHref } from "@/lib/utils/whatsapp";

export function HomeHero() {
  const phone = contactChannels.find((channel) => channel.type === "phone");

  return (
    <section className="sweep-backdrop relative overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)]">
      <div className="container-content grid gap-10 py-10 sm:py-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div>
          <Badge variant="primary" icon={<Icon name="MapPin" className="size-3.5" />}>
            Moses Mudavadi Road, Nakuru
          </Badge>
          <h1 className="mt-5 max-w-3xl text-4xl font-medium leading-[1.08] text-[var(--color-ink)] sm:text-5xl lg:text-6xl">
            Professional Cleaning. Reliable Property Care.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--color-muted)]">
            Cleaning, pest control and property housekeeping solutions for homes, businesses and
            hospitality properties in Nakuru.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button asChild size="lg" variant="primary">
              <Link href="/contact">
                <Icon name="FileText" className="size-4" />
                Request a Quotation
              </Link>
            </Button>
            {phone ? (
              <Button asChild size="lg" variant="outline">
                <a href={phone.href}>
                  <Icon name="PhoneCall" className="size-4" />
                  Call {phone.value}
                </a>
              </Button>
            ) : null}
            <Button asChild size="lg" variant="outline">
              <a
                href={whatsappHref("Hello Twin Brothers, I would like to ask about your services.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="MessageCircle" className="size-4" />
                WhatsApp us
              </a>
            </Button>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[var(--color-muted)]">
            <a
              href={googleBusinessProfile.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[var(--color-ink)]"
            >
              <Icon name="Star" className="size-4 text-[var(--color-primary)]" />
              {googleBusinessProfile.rating} on Google · {googleBusinessProfile.ratingCount} reviews
            </a>
            <Link
              href="#prices"
              className="font-semibold text-[var(--color-primary)] underline-offset-4 hover:underline"
            >
              See starting prices ↓
            </Link>
          </div>
        </div>

        <div className="relative hidden aspect-[4/5] overflow-hidden rounded-[var(--radius-lg)] shadow-[var(--shadow-card-hover)] lg:block">
          <Image
            src="/images/team/team-shopfront-1.jpeg"
            alt="The Twin Brothers Cleaning & Pest Control Services team outside their Nakuru shopfront"
            fill
            priority
            sizes="(min-width: 1024px) 35vw, 0px"
            className="object-cover"
          />
        </div>
      </div>
      <div className="sweep-divider" aria-hidden="true" />
    </section>
  );
}
