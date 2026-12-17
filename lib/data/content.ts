import type { FeatureGridItem } from "@/components/sections/feature-grid";
import type { ProcessStep, Industry, FaqItem } from "@/types";
import { businessHours } from "./site";

/** One shared sentence so transport is explained the same way everywhere. */
export const transportNote =
  "For locations outside Nakuru town, tell us the exact location when you ask for a quotation. A transport charge may apply and is confirmed in your quotation.";

/** How the team is staffed. Used on the About page and in the FAQs. */
export const workforceStatement =
  "Twin Brothers has a regular workforce. For larger jobs and busy periods we bring in additional casual workers, so the number of people on a job is matched to its size.";

export const whyChooseUs: FeatureGridItem[] = [
  {
    icon: "Clock",
    title: "Clear starting prices",
    description:
      "Starting prices are published for each service, and the final quotation is confirmed with you before any work begins.",
  },
  {
    icon: "Users",
    title: "A regular team, with extra hands when needed",
    description:
      "We have a regular workforce and add casual workers for larger jobs and busy periods, so staffing fits the job.",
  },
  {
    icon: "CheckCircle2",
    title: "Agreed scope",
    description:
      "We agree what will be cleaned, and what will not, before work starts, so there are no surprises.",
  },
  {
    icon: "Sparkles",
    title: "Prepared and supervised",
    description:
      "Each job is planned with the equipment and products suited to the surface, and supervised while it is done.",
  },
  {
    icon: "ShieldCheck",
    title: "Quality check and handover",
    description:
      "We check the finished work and go through it with you at handover, and put right anything that was missed.",
  },
  {
    icon: "Leaf",
    title: "Cleaning and pest control together",
    description:
      "Cleaning and pest control from one Nakuru business, so one enquiry can cover both.",
  },
];

export const cleaningProcess: ProcessStep[] = [
  {
    step: 1,
    title: "Tell us what you need",
    description:
      "Call, WhatsApp or use the contact form with the service, the property size and the location.",
  },
  {
    step: 2,
    title: "Agree scope and quotation",
    description:
      "We confirm what is included and the price with you before any work is scheduled.",
  },
  {
    step: 3,
    title: "Preparation and cleaning",
    description:
      "The team is sized to the job and arrives with the equipment and products it needs, supervised while the work is done.",
  },
  {
    step: 4,
    title: "Quality check and handover",
    description:
      "We check the finished work and go through it with you, and put right anything that was missed.",
  },
];

export const industriesServed: Industry[] = [
  {
    name: "Homes & Apartments",
    description: "Routine and one-off cleaning for houses, flats, and gated communities.",
    icon: "Home",
  },
  {
    name: "Offices",
    description: "Scheduled cleaning that keeps workplaces client-ready every day.",
    icon: "Building2",
  },
  {
    name: "Hotels & Hospitality",
    description: "Housekeeping, furniture, carpet and floor cleaning for hospitality properties.",
    icon: "Building",
  },
  {
    name: "Construction & Renovation",
    description: "Post-construction cleanup ahead of handover or move-in.",
    icon: "HardHat",
  },
];

const hoursSentence = businessHours
  .map((entry) => (entry.hours.toLowerCase() === "closed" ? `closed on ${entry.day}` : `${entry.day} ${entry.hours}`))
  .join(", ");

export const homeFaqs: FaqItem[] = [
  {
    question: "Which areas of Nakuru do you serve?",
    answer: `Twin Brothers is based on Moses Mudavadi Road in Nakuru and serves homes and businesses in and around Nakuru town. ${transportNote}`,
  },
  {
    question: "Who will be doing the work?",
    answer: `${workforceStatement} We can't promise the same individuals on every visit, but each job follows an agreed scope and is checked before handover.`,
  },
  {
    question: "Do you bring your own equipment and cleaning products?",
    answer:
      "Yes. We bring the equipment and cleaning products for the job, so you don't need to supply anything.",
  },
  {
    question: "How do I get a price for my job?",
    answer:
      "Starting prices are shown on this site. Send us your property size, the service you need and any specific concerns by WhatsApp, phone or the contact form, and we'll confirm the final quotation before any work is scheduled.",
  },
  {
    question: "Do you offer pest control as well as cleaning?",
    answer:
      "Yes. Twin Brothers Cleaning & Pest Control Services offers fumigation and pest treatment for homes and commercial premises, alongside cleaning. Ask us about combining both.",
  },
  {
    question: "What are your operating hours?",
    answer: `Our hours are ${hoursSentence}.`,
  },
];
