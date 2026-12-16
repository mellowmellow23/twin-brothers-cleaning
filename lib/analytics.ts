/**
 * Conversion tracking.
 *
 * Events are pushed to `window.dataLayer` and, if Google Analytics is loaded,
 * sent with `gtag`. If neither is present nothing happens, so the site works
 * the same with or without an analytics account.
 *
 * What the events mean:
 * - phone_click / whatsapp_click: someone tapped a call or WhatsApp link.
 *   This is an enquiry attempt, NOT a confirmed booking or a completed call.
 * - quote_submitted: the quotation form was submitted AND the server confirmed
 *   it delivered the enquiry. Still an enquiry, not a booking.
 */
export type ConversionEvent = "phone_click" | "whatsapp_click" | "quote_submitted";

type Params = Record<string, string | number | boolean | undefined>;

interface AnalyticsWindow extends Window {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
}

export function trackEvent(name: ConversionEvent, params: Params = {}): void {
  if (typeof window === "undefined") return;
  const w = window as AnalyticsWindow;
  w.dataLayer = w.dataLayer ?? [];
  w.dataLayer.push({ event: name, ...params });
  if (typeof w.gtag === "function") {
    w.gtag("event", name, params);
  }
}
