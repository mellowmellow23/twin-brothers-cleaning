import type { FeatureGridItem } from "@/components/sections/feature-grid";
import type { ProcessStep, Industry, FaqItem } from "@/types";
import { businessHours } from "./site";

export const whyChooseUs: FeatureGridItem[] = [
  {
    icon: "Clock",
    title: "Clear starting prices",
    description:
      "Starting prices are published for every service, and the final quotation is confirmed with you before any work begins.",
  },
  {
    icon: "Building",
    title: "Homes, businesses and hospitality",
    description:
      "Residential cleaning, office and post-construction cleaning, Airbnb housekeeping and pest control from one Nakuru business.",
  },
  {
    icon: "Sparkles",
    title: "Professional equipment",
    description:
      "Extraction machines and rotary floor scrubbers for jobs a mop and bucket can't handle.",
  },
  {
    icon: "ShieldCheck",
    title: "Products matched to the surface",
    description:
      "Upholstery, carpet, tile and stone are each treated with a product suited to the material.",
  },
  {
    icon: "MessageCircle",
    title: "Direct contact",
    description:
      "Call or WhatsApp the business directly to discuss the job, send photos and agree a quotation.",
  },
  {
    icon: "Leaf",
    title: "Cleaning and pest control together",
    description:
      "Twin Brothers is a cleaning and pest control business, so one enquiry can cover both.",
  },
];

export const cleaningProcess: ProcessStep[] = [
  {
    step: 1,
    title: "Get in touch",
    description:
      "Call, WhatsApp, or fill in the contact form with your property size and the service you need.",
  },
  {
    step: 2,
    title: "Get a quote",
    description: "We confirm scope and price with you before any work is scheduled.",
  },
  {
    step: 3,
    title: "We clean",
    description:
      "Our team arrives with the equipment and products for the job.",
  },
  {
    step: 4,
    title: "Check and handover",
    description: "We go through the finished work with you where possible, and put right anything that was missed.",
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
    answer:
      "Twin Brothers is based on Moses Mudavadi Road in Nakuru and serves homes and businesses in and around Nakuru town. For locations outside Nakuru town, tell us the exact location when you ask for a quotation: a transport charge may apply and is included in the quotation.",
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
