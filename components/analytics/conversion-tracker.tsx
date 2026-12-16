"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

/**
 * One click listener for the whole site: records taps on telephone and WhatsApp
 * links without touching each button. Renders nothing.
 */
export function ConversionTracker() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target as Element | null;
      const link = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link) return;

      const href = link.getAttribute("href") ?? "";
      const params = {
        page_path: window.location.pathname,
        link_text: (link.textContent ?? "").trim().slice(0, 60),
      };

      if (href.startsWith("tel:")) {
        trackEvent("phone_click", params);
      } else if (/^https?:\/\/(wa\.me|api\.whatsapp\.com|wa\.link)\//i.test(href)) {
        trackEvent("whatsapp_click", params);
      }
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
