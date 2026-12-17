"use client";

import Link from "next/link";
import * as NavigationMenu from "@radix-ui/react-navigation-menu";
import { ChevronDown } from "lucide-react";
import type { NavGroup, NavSection } from "@/types";
import { Icon } from "@/lib/utils/icons";
import { getServiceBySlug } from "@/lib/data/services";

function ServiceSection({ section }: { section: NavSection }) {
  return (
    <div>
      <NavigationMenu.Link asChild>
        <Link
          href={section.href}
          className="block rounded-[var(--radius-sm)] px-2.5 pb-1 pt-2 font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-primary)] hover:underline"
        >
          {section.label}
        </Link>
      </NavigationMenu.Link>
      <ul>
        {section.items.map((item) => {
          const service = getServiceBySlug(item.href.replace("/services/", ""));
          return (
            <li key={item.href}>
              <NavigationMenu.Link asChild>
                <Link
                  href={item.href}
                  className="flex items-start gap-3 rounded-[var(--radius-sm)] p-2.5 hover:bg-[var(--color-surface-sunken)]"
                >
                  <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
                    <Icon name={service?.icon ?? "Sparkles"} className="size-4" />
                  </span>
                  <span>
                    <span className="block text-sm font-medium text-[var(--color-ink)]">{item.label}</span>
                    {item.description ? (
                      <span className="mt-0.5 block text-xs text-[var(--color-muted)]">{item.description}</span>
                    ) : null}
                  </span>
                </Link>
              </NavigationMenu.Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function DesktopNav({ items }: { items: NavGroup[] }) {
  return (
    <NavigationMenu.Root className="hidden lg:block" delayDuration={100}>
      <NavigationMenu.List className="flex items-center gap-1">
        {items.map((group) =>
          group.sections && group.sections.length > 0 ? (
            <NavigationMenu.Item key={group.label}>
              <NavigationMenu.Trigger asChild>
                <Link
                  href={group.href ?? "/services"}
                  className="group flex items-center gap-1 rounded-[var(--radius-sm)] px-3.5 py-2 text-sm font-medium text-[var(--color-ink)] hover:bg-[var(--color-surface-sunken)] data-[state=open]:bg-[var(--color-surface-sunken)]"
                >
                  {group.label}
                  <ChevronDown
                    className="size-4 text-[var(--color-muted)] transition-transform duration-200 group-data-[state=open]:rotate-180"
                    aria-hidden="true"
                  />
                </Link>
              </NavigationMenu.Trigger>
              <NavigationMenu.Content className="absolute left-0 top-full w-full data-[motion=from-start]:animate-in data-[motion=from-start]:fade-in">
                <div className="w-[720px] rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-3 shadow-[var(--shadow-card-hover)]">
                  <div className="grid grid-cols-2 gap-x-3 gap-y-2">
                    {group.sections.map((section) => (
                      <ServiceSection key={section.href} section={section} />
                    ))}
                  </div>
                  <NavigationMenu.Link asChild>
                    <Link
                      href="/services"
                      className="mt-2 block rounded-[var(--radius-sm)] px-3 py-2.5 text-center text-sm font-semibold text-[var(--color-primary)] hover:bg-[var(--color-primary-soft)]"
                    >
                      View all services
                    </Link>
                  </NavigationMenu.Link>
                </div>
              </NavigationMenu.Content>
            </NavigationMenu.Item>
          ) : (
            <NavigationMenu.Item key={group.label}>
              <NavigationMenu.Link asChild>
                <Link
                  href={group.href ?? "#"}
                  className="block rounded-[var(--radius-sm)] px-3.5 py-2 text-sm font-medium text-[var(--color-ink)] hover:bg-[var(--color-surface-sunken)]"
                >
                  {group.label}
                </Link>
              </NavigationMenu.Link>
            </NavigationMenu.Item>
          )
        )}
        <NavigationMenu.Indicator className="top-full z-10 flex h-2 items-end justify-center overflow-hidden data-[state=visible]:animate-in data-[state=hidden]:animate-out">
          <div className="relative top-[60%] size-2.5 rotate-45 rounded-tl-sm bg-[var(--color-surface)]" />
        </NavigationMenu.Indicator>
      </NavigationMenu.List>

      <div className="absolute left-0 top-full flex justify-center">
        <NavigationMenu.Viewport className="relative mt-2 origin-top-center overflow-hidden rounded-[var(--radius-md)] transition-[width,height] duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out" />
      </div>
    </NavigationMenu.Root>
  );
}
