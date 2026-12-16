import { contactChannels } from "@/lib/data/site";

/** WhatsApp link for the business number, optionally with a prefilled message. */
export function whatsappHref(message?: string): string {
  const base = contactChannels.find((channel) => channel.type === "whatsapp")?.href ?? "";
  if (!message) return base;
  return `${base.split("?")[0]}?text=${encodeURIComponent(message)}`;
}
