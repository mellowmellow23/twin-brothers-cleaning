import type { ServiceDetail } from "@/types";
import { services } from "./services";
import { cleaningProcess, transportNote } from "./content";

interface DetailExtras {
  heroImage: string;
  openingHook: string;
  pricingNote: string;
  benefits: ServiceDetail["benefits"];
  included: string[];
  notIncluded?: string[];
  faqs: ServiceDetail["faqs"];
  relatedServiceSlugs: string[];
  process?: ServiceDetail["process"];
  heroAlt?: string;
  seoTitle?: string;
  seoDescription?: string;
  problems?: ServiceDetail["problems"];
  audiences?: ServiceDetail["audiences"];
  safetyNote?: string;
  coverageNote?: string;
}

const detailExtras: Record<string, DetailExtras> = {
  "house-cleaning": {
    heroImage: "/images/team/team-shopfront-2.jpeg",
    heroAlt:
      "The Twin Brothers Cleaning team outside their Nakuru office",
    openingHook:
      "Dust builds up faster than you'd like to admit, the bathroom never quite looks 'done', and finding a full day to deep clean the whole house rarely happens. A team working through a fixed checklist can finish in a few hours what takes a busy household a full weekend.",
    pricingNote:
      "Starting prices for a full general clean, by home size: KES 6,000 for a 1-bedroom, KES 9,000 for a 2-bedroom, KES 15,000 for a 3-bedroom and KES 20,000 for a 4-bedroom. Larger homes are quoted on request. We confirm the final quotation with you before any work begins, based on the size and condition of the home.",
    audiences: [
      "Homeowners and tenants",
      "Busy households wanting regular cleaning",
      "Landlords preparing a home for new tenants",
      "Apartment and estate residents in Nakuru",
    ],
    benefits: [
      {
        icon: "Sparkles",
        title: "Room-by-room checklist",
        description:
          "Kitchens, bathrooms, bedrooms and living areas are each cleaned against a fixed checklist, not a rushed once-over.",
      },
      {
        icon: "CheckCircle2",
        title: "The same standard every visit",
        description:
          "Every visit follows the same checklist, so the standard stays consistent from one clean to the next.",
      },
      {
        icon: "Clock",
        title: "One-off or recurring",
        description:
          "Book a single deep clean, or ask about a weekly, bi-weekly or monthly schedule and we'll agree it with you.",
      },
      {
        icon: "ShieldCheck",
        title: "Safe on every surface",
        description:
          "Wood, tile, granite, and painted walls are each treated with the right product, not one all-purpose spray.",
      },
    ],
    included: [
      "Dusting of all surfaces, skirting boards, and light fixtures",
      "Kitchen: counters, stovetop, sink, cabinet fronts, and appliance exteriors",
      "Bathrooms: toilets, showers, tubs, mirrors, and tile descaling",
      "Floors vacuumed and mopped throughout",
      "Bed making and linen changes (on request)",
      "Interior window sills and glass spot-cleaning",
    ],
    notIncluded: [
      "Exterior window cleaning above ground level",
      "Wall painting touch-ups or repairs",
    ],
    faqs: [
      {
        question: "How long does a standard house cleaning take?",
        answer:
          "Most 2–3 bedroom homes take a few hours, depending on size, condition and whether it's a first-time deep clean. We'll give you an estimate when we quote.",
      },
      {
        question: "Do I need to be home during the clean?",
        answer:
          "No — many clients arrange access and leave a contact number, and we confirm by call or message once the job is complete.",
      },
      {
        question: "Can you match a weekly or bi-weekly schedule?",
        answer:
          "Yes. Tell us your preferred day and frequency and we'll agree a schedule. We can't guarantee the same individual on every visit, but the same checklist is followed each time.",
      },
      {
        question: "Do you offer house cleaning across Nakuru Town?",
        answer:
          "Yes — house cleaning is available across Nakuru Town and the surrounding neighbourhoods we serve. Check our locations page if you're unsure your area is covered.",
      },
      {
        question: "What's the difference between a standard clean and a deep clean?",
        answer:
          "A standard clean covers the checklist above on a home that's already reasonably maintained. A deep clean adds extra time for buildup in grout, inside appliances, skirting boards, and areas that don't get touched weekly — usually the right choice for a first visit.",
      },
    ],
    relatedServiceSlugs: ["office-cleaning", "carpet-cleaning", "pest-control"],
  },

  "office-cleaning": {
    heroImage: "/images/team/team-shopfront-1.jpeg",
    heroAlt:
      "The Twin Brothers Cleaning team outside their Nakuru shopfront",
    openingHook:
      "A reception area that looks tired, a washroom that gets complaints, or a cleaning routine nobody checks — none of it looks good in front of clients or staff. A fixed schedule and a fixed checklist address all three.",
    pricingNote:
      "Office cleaning and janitorial services for a small office start from KES 6,000 per visit. Larger offices and recurring daily, weekly or monthly cleaning are quoted once we know the floor area, how often you need us and the scope — by phone or after a short site visit. We confirm the final quotation with you before any work starts.",
    audiences: [
      "Offices and professional firms",
      "Shops and retail spaces",
      "Business owners and facility managers",
      "Property managers",
    ],
    benefits: [
      {
        icon: "Building2",
        title: "Scheduled around your hours",
        description:
          "Early-morning, evening, or after-hours slots so cleaning never interrupts your working day.",
      },
      {
        icon: "ShieldCheck",
        title: "Consistent, client-ready standard",
        description:
          "Reception areas, boardrooms, and washrooms are held to the same checklist every visit — no surprises before a client walkthrough.",
      },
      {
        icon: "Users",
        title: "Agreed scope and checklist",
        description:
          "We agree what is cleaned, and how often, before we start, so you know what to expect on every visit.",
      },
      {
        icon: "Timer",
        title: "Flexible contract terms",
        description:
          "Daily, weekly, or monthly contracts for offices, banks, and retail spaces — scale up or down as your team changes.",
      },
    ],
    included: [
      "Janitorial services: regular washroom, floor and common-area cleaning on an agreed schedule",
      "Workstations, desks, and communal surfaces wiped down",
      "Washrooms cleaned, restocked, and descaled",
      "Floors vacuumed, mopped, or buffed depending on surface",
      "Kitchen/pantry area cleaning and dishwashing",
      "Rubbish collection and bin liner replacement",
      "Glass partitions and entrance doors spot-cleaned",
    ],
    notIncluded: ["IT equipment servicing", "Specialist waste disposal (medical, hazardous)"],
    faqs: [
      {
        question: "Can you clean outside normal business hours?",
        answer:
          "Yes — early morning and after-hours slots are available so cleaning doesn't disrupt staff or clients.",
      },
      {
        question: "Do you offer ongoing contracts, not just one-off visits?",
        answer:
          "Yes, daily, weekly, and monthly contracts are all available and priced based on floor area and scope.",
      },
      {
        question: "Is a supervisor assigned to larger contracts?",
        answer:
          "For larger contracts we agree a single point of contact with you and coordinate the team on site.",
      },
      {
        question: "Do you cover offices outside Nakuru Town centre?",
        answer:
          "Yes — we take on office cleaning across Nakuru Town and the surrounding area. Sites further out are subject to a coverage check, and a transport charge may apply.",
      },
      {
        question: "What recurring cleaning schedules are available?",
        answer:
          "Daily, weekly or monthly visits, agreed by area and scope — for example reception and washrooms daily, with floors and kitchens weekly. Recurring cleaning keeps the standard steady and is quoted once we know the premises.",
      },
      {
        question: "Can you start with a trial period before signing a full contract?",
        answer:
          "Yes — ask us about starting with a single clean so you can judge our standard before agreeing a recurring schedule.",
      },
    ],
    relatedServiceSlugs: ["carpet-cleaning", "post-construction-cleaning", "house-cleaning"],
  },

  "carpet-cleaning": {
    heroImage: "/images/gallery/chair-upholstery-cleaning.jpeg",
    heroAlt:
      "Twin Brothers technician shampooing dining chair upholstery with an extraction machine",
    openingHook:
      "Old coffee stains, a musty smell after the rains, or carpets that just look flat and grey no matter how often they're vacuumed — regular vacuuming only ever lifts surface dust. The dirt and odor sitting deep in the fibres needs actual extraction.",
    pricingNote:
      "Carpet cleaning is priced by carpet size, in feet: KES 800 for a 3x5, KES 1,000 for a 4x6, KES 1,500 for a 5x6, KES 2,000 for a 5x8, KES 2,500 for a 6x8, KES 2,700 for a 6x9, KES 3,500 for a 7x10, KES 4,000 for an 8x10, KES 5,500 for a 9x12, KES 7,000 for a 10x14, KES 9,000 for a 12x15. Wall-to-wall and larger carpets are priced at about KES 50 per sq. ft once we know the dimensions. These are starting prices; we confirm the final quotation once we know the carpet size and condition.",
    audiences: [
      "Homeowners and tenants",
      "Offices and commercial spaces",
      "Guest houses, hotels and Airbnb hosts",
      "Landlords preparing a property",
    ],
    benefits: [
      {
        icon: "Droplets",
        title: "Hot water extraction",
        description:
          "Professional extraction machines lift embedded dirt and shampoo residue that vacuuming alone leaves behind.",
      },
      {
        icon: "Wind",
        title: "Fast drying times",
        description:
          "Controlled water volume and extraction pressure mean most carpets are walkable within a few hours, not days.",
      },
      {
        icon: "Leaf",
        title: "Odor and allergen removal",
        description:
          "Treatment helps reduce dust, pet odour and trapped allergens, not just visible stains.",
      },
      {
        icon: "ShieldCheck",
        title: "Fabric-matched shampoo",
        description:
          "Wool, synthetic, and blended carpets are matched to a shampoo formulated for that fibre type.",
      },
    ],
    included: [
      "Pre-inspection and stain identification",
      "Dry vacuuming to lift loose debris",
      "Hot water extraction or shampoo treatment (fibre-dependent)",
      "Spot treatment for common stains (coffee, ink, grease)",
      "Deodorizing treatment",
      "Grooming pass to restore pile direction",
    ],
    notIncluded: ["Permanent stain or dye damage removal", "Carpet repair or re-stretching"],
    faqs: [
      {
        question: "How long before the carpet is dry and usable?",
        answer:
          "Typically 3–6 hours depending on carpet thickness, ventilation, and humidity. We can advise faster-drying options if timing is tight.",
      },
      {
        question: "How is carpet cleaning priced?",
        answer:
          "Carpet cleaning is priced by carpet size. A 4x6 is KES 1,000, a 5x6 is KES 1,500 and a 9x12 is KES 5,500. Wall-to-wall and very large carpets are priced at about KES 50 per sq. ft.",
      },
      {
        question: "Can you remove old, set-in stains?",
        answer:
          "Most stains lift significantly with hot water extraction and spot treatment, though very old or dye-based stains may only partially fade.",
      },
      {
        question: "Do you offer carpet cleaning throughout Nakuru?",
        answer:
          "Yes — carpet cleaning is available for homes and offices across Nakuru town and the surrounding area.",
      },
      {
        question: "Will the carpet shrink or get damaged from the water?",
        answer:
          "Professional extraction controls water volume and suction, which reduces the risk of over-wetting. We check the fibre type first so the method and product suit the carpet.",
      },
    ],
    relatedServiceSlugs: ["sofa-cleaning", "mattress-cleaning", "house-cleaning"],
  },

  "sofa-cleaning": {
    heroImage: "/images/gallery/sofa-cleaning-outdoor.jpeg",
    heroAlt:
      "Twin Brothers team steam-cleaning a full set of sofas and dining chairs on site in Nakuru",
    openingHook:
      "Your sofa can end up looking years older than it is — flattened cushions, a faint smell that never quite airs out, stains from spills or pets that regular vacuuming can't touch. A proper extraction clean brings both the look and the smell back to new.",
    pricingNote:
      "Sofa and upholstery cleaning is KES 650 per seat, so a 3-seater sofa is KES 1,950. Armchairs, dining chairs and other items are quoted once you send us the details. We confirm the final quotation before any work begins.",
    audiences: [
      "Homeowners and tenants",
      "Offices and reception areas",
      "Restaurants, hotels and lounges",
      "Airbnb hosts and landlords",
    ],
    benefits: [
      {
        icon: "Sofa",
        title: "Fabric and leather both covered",
        description:
          "Shampooing for fabric upholstery, conditioning treatments for leather — matched to what's on the piece, not a generic pass.",
      },
      {
        icon: "Droplets",
        title: "Low-moisture methods available",
        description:
          "For delicate or moisture-sensitive fabrics we adjust technique to avoid over-wetting and watermarking.",
      },
      {
        icon: "Leaf",
        title: "Removes odor, not just stains",
        description:
          "Deodorizing treatment lifts smoke, pet, and food odors trapped in cushions and seams.",
      },
      {
        icon: "ShieldCheck",
        title: "On-site, no furniture removed",
        description:
          "Cleaning happens in place at your home or office — nothing needs to leave the property.",
      },
    ],
    included: [
      "Fabric or leather identification and pre-test",
      "Vacuuming of crevices, seams, and cushions",
      "Shampoo extraction or leather conditioning treatment",
      "Spot treatment for stains",
      "Deodorizing",
      "Drying time guidance before use",
    ],
    notIncluded: [
      "Furniture repair, re-upholstery or re-dyeing",
      "Removal of permanent stains, burns or fabric damage (we tell you what to expect when we assess the item)",
    ],
    faqs: [
      {
        question: "Is my sofa priced per seat or as a whole set?",
        answer:
          "Sofas are priced per seat at KES 650, so a 3-seater is KES 1,950. Armchairs, dining chairs and other items are quoted once you send us the details.",
      },
      {
        question: "Can you clean leather sofas as well as fabric?",
        answer:
          "Yes — leather is conditioned rather than shampooed, using products that won't dry out or crack the material.",
      },
      {
        question: "How soon can we sit on the furniture again?",
        answer:
          "Most fabric upholstery is dry within 4–8 hours; we'll confirm timing on-site based on the fabric and method used.",
      },
      {
        question: "Do you cover sofa cleaning across Nakuru?",
        answer:
          "Yes — sofa and upholstery cleaning is available for homes, offices and Airbnb properties across Nakuru town and the surrounding area.",
      },
      {
        question: "Can you clean car seats and office chairs too?",
        answer:
          "Yes — the same extraction and conditioning methods used on sofas apply to car interiors, office seating, and event/hotel furniture, quoted per item just like home upholstery.",
      },
    ],
    relatedServiceSlugs: ["carpet-cleaning", "mattress-cleaning", "house-cleaning"],
  },

  "post-construction-cleaning": {
    heroImage: "/images/gallery/patio-floor-scrubbing.jpeg",
    heroAlt:
      "Twin Brothers technician using a rotary floor scrubber on an outdoor paved patio",
    seoTitle: "Post-Construction Cleaning in Nakuru | Twin Brothers",
    seoDescription:
      "Professional post-construction cleaning in Nakuru. We help prepare newly built and renovated properties for occupation with detailed cleaning services. Request a quotation.",
    openingHook:
      "New builds and renovations leave behind more than an empty shell: builders' dust in every corner, paint spatter on tile, a grout haze that won't mop away and packaging everywhere. We help prepare newly built and renovated properties for occupation or handover, with detailed cleaning from the first debris sweep to the final check.",
    pricingNote:
      "Post-construction cleaning starts from KES 8,000 for a small unit or apartment. Larger houses and commercial sites are quoted after a walkthrough or a review of photos, because the price depends on the size of the property and how much dust and debris there is. We confirm the final quotation with you before any work is scheduled.",
    problems: [
      {
        title: "Fine cement and plaster dust",
        description:
          "It settles on every surface, inside fittings and in air vents, and spreads again when it is disturbed.",
      },
      {
        title: "Paint, cement and grout splashes",
        description:
          "Splashes on tile, glass and fixtures, and grout haze on floors, need the right method, not just a mop.",
      },
      {
        title: "Packaging, offcuts and loose debris",
        description:
          "Debris has to be cleared before detailed cleaning can start, or it is walked back across cleaned floors.",
      },
      {
        title: "Dust in hidden places",
        description:
          "Window tracks, skirting, light fittings and cabinet interiors are the spots a quick wipe-down misses.",
      },
    ],
    audiences: [
      "Building contractors",
      "Property developers",
      "Architects",
      "Renovation companies",
      "Property owners",
      "Property managers",
    ],
    benefits: [
      {
        icon: "HardHat",
        title: "Builders' dust removal",
        description:
          "Debris, packaging and offcuts are cleared first, then fine cement and plaster dust is removed from surfaces, vents and fittings.",
      },
      {
        icon: "Wind",
        title: "Floor and surface cleaning",
        description:
          "Tile, stone, concrete and other surfaces cleaned, with rotary scrubbing for cement residue and grout haze.",
      },
      {
        icon: "Sparkles",
        title: "Window and interior detailing",
        description:
          "Interior glass, window tracks, frames, skirting, light fittings and cabinet interiors, not just floors and open surfaces.",
      },
      {
        icon: "Timer",
        title: "Ready for occupation or handover",
        description:
          "Planned around your handover or move-in date, finished with a final check. Ask about weekend or short-notice availability.",
      },
    ],
    included: [
      "Debris, packaging and offcut removal",
      "Builders' dust removal from surfaces, vents and fittings",
      "Floor and surface cleaning, including rotary scrubbing of tile, stone and concrete floors",
      "Window and interior detailing: interior glass, window tracks, frames, skirting and light fittings",
      "Cabinet, wardrobe and drawer interior wipe-down",
      "Preparation for occupation or handover, with a final check",
    ],
    notIncluded: [
      "Hazardous waste disposal or removal of bulk construction waste",
      "Building, repair, snagging or paint touch-up work",
      "Window cleaning at height, unless it has been assessed and approved for safety first",
    ],
    safetyNote:
      "Work at height is not carried out as a routine add-on. If your site needs it, we assess access, equipment and safety arrangements first, and we will tell you if it is not something we can do.",
    coverageNote: `Based on Moses Mudavadi Road, we serve Nakuru town and the surrounding neighbourhoods. ${transportNote}`,
    process: [
      {
        step: 1,
        title: "Send the details",
        description:
          "Tell us the site location, the size of the property, what stage the work is at and your handover date. Photos help.",
      },
      {
        step: 2,
        title: "Walkthrough or photo review",
        description:
          "We assess the amount of dust and debris, either on site or from your photos, and confirm the scope.",
      },
      {
        step: 3,
        title: "Quotation",
        description:
          "We confirm the final quotation, including any transport charge, before the work is scheduled.",
      },
      {
        step: 4,
        title: "Clean, check and handover",
        description:
          "Debris is cleared first, then dust removal and detail cleaning. We go through the finished work with you or your site manager.",
      },
    ],
    faqs: [
      {
        question: "When should post-construction cleaning happen?",
        answer:
          "Ideally after all trades have finished (painting, electrical, flooring) and before furniture or move-in, so cleaned surfaces aren't dirtied again.",
      },
      {
        question: "Can you handle heavy dust and debris, not just surface cleaning?",
        answer:
          "Yes — the service starts with debris and dust removal, with detail cleaning following once the space is clear.",
      },
      {
        question: "Do you clean after renovations as well as new builds?",
        answer:
          "Yes. Renovation cleaning after painting, tiling, joinery or other works is covered, as well as new builds.",
      },
      {
        question: "Do you work with contractors, developers and site managers?",
        answer:
          "Yes. Tell us your handover date and we'll coordinate timing with you or your site manager as part of the quotation.",
      },
      {
        question: "Do you clean sites outside Nakuru town?",
        answer:
          "Tell us the exact location when you request a quotation. Sites outside Nakuru town may attract a transport charge, which is confirmed in the quotation.",
      },
      {
        question: "How long does a job take and how many people are needed?",
        answer:
          "It depends on the size of the property and the amount of dust and debris. We confirm the timing and team size in your quotation.",
      },
      {
        question: "Do you clean windows after construction?",
        answer:
          "Interior glass and window tracks are included. Window cleaning at height is only done after we have assessed access, equipment and safety arrangements for the site.",
      },
    ],
    relatedServiceSlugs: ["office-cleaning", "commercial-specialist-cleaning", "pest-control"],
  },

  "mattress-cleaning": {
    heroImage: "/images/gallery/chair-upholstery-cleaning.jpeg",
    heroAlt:
      "Twin Brothers technician shampooing upholstery with an extraction machine",
    openingHook:
      "A mattress absorbs years of sweat, dust, and skin cells that no bedsheet can fully block — and it's exactly the kind of buildup that triggers allergies or just makes a room smell 'off' without anyone knowing why. Deep vacuuming and steam sanitization deals with what's actually inside it.",
    pricingNote:
      "Mattress cleaning is KES 1,500 per mattress. For several mattresses, or unusually large or heavily soiled ones, we confirm one clear quotation before work begins.",
    audiences: [
      "Households",
      "Airbnb hosts and short-stay properties",
      "Hostels and guest houses",
      "Landlords preparing a property",
    ],
    benefits: [
      {
        icon: "BedDouble",
        title: "Deep vacuum extraction",
        description:
          "Industrial vacuuming pulls dust, skin cells, and mite debris from deep within the mattress surface.",
      },
      {
        icon: "Droplets",
        title: "Steam sanitization",
        description:
          "High-temperature steam helps sanitise the mattress surface without saturating the core.",
      },
      {
        icon: "Leaf",
        title: "Stain and odor treatment",
        description:
          "Targeted treatment for sweat, spills, and odor, safe for the range of mattress fabrics we encounter.",
      },
      {
        icon: "ShieldCheck",
        title: "Healthier sleep environment",
        description:
          "Removing built-up dust and debris helps keep the sleeping area cleaner.",
      },
    ],
    included: [
      "Deep vacuuming of the full mattress surface and seams",
      "Steam sanitization treatment",
      "Stain spot-treatment",
      "Deodorizing",
      "Drying time guidance before re-making the bed",
    ],
    notIncluded: [
      "Mattress repair or replacement",
      "Removal of permanent stains or damage (we tell you what to expect when we assess the mattress)",
    ],
    faqs: [
      {
        question: "How often should mattresses be professionally cleaned?",
        answer:
          "Most households benefit from a mattress clean every 6–12 months, or sooner after illness, spills, or if allergy symptoms flare at night.",
      },
      {
        question: "Is the mattress safe to sleep on the same night?",
        answer:
          "We recommend allowing several hours of drying time and good ventilation before making the bed back up.",
      },
      {
        question: "Do you charge per mattress or per bedroom?",
        answer:
          "Mattress cleaning is KES 1,500 per mattress. For several mattresses, or unusually large or heavily soiled ones, we confirm the quotation before work begins.",
      },
      {
        question: "Is mattress cleaning available across Nakuru?",
        answer:
          "Yes — mattress cleaning is available for homes, hostels and short-stay properties across Nakuru town and the surrounding area.",
      },
      {
        question: "Can this help with dust mite allergies?",
        answer:
          "Deep vacuuming and steam treatment help reduce the dust and dust mites in a mattress. It is a cleaning service, not a medical treatment — if you have asthma or severe allergies, follow your doctor's advice.",
      },
    ],
    relatedServiceSlugs: ["sofa-cleaning", "carpet-cleaning", "house-cleaning"],
  },

  "pest-control": {
    heroImage: "/images/team/team-shopfront-2.jpeg",
    heroAlt: "The Twin Brothers Cleaning & Pest Control Services team outside their Nakuru office",
    openingHook:
      "One bed bug bite or a cockroach sighting at night is usually enough to tell you it is more than a one-off. Bed bugs and cockroaches breed quickly, so acting early usually makes treatment simpler. We treat homes, Airbnb units and commercial premises.",
    pricingNote:
      "Fumigation for homes is priced by size: KES 4,500 for a 1-bedroom, KES 6,000 for a 2-bedroom and KES 7,500 for a 3-bedroom. Commercial and general spaces are KES 25 per sq. m. Termites, snakes and heavy infestations start from KES 8,000. These are starting prices; we confirm the final quotation after hearing the details or inspecting the property.",
    audiences: [
      "Homeowners and tenants",
      "Airbnb hosts and landlords",
      "Restaurants and food businesses",
      "Offices and commercial property managers",
    ],
    benefits: [
      {
        icon: "Bug",
        title: "Common household and commercial pests",
        description:
          "Bed bugs, cockroaches, termites, ants and rodents, treated with a method suited to each pest.",
      },
      {
        icon: "Building",
        title: "Homes and commercial premises",
        description:
          "Residential treatment, and fumigation for offices, restaurants and other commercial spaces.",
      },
      {
        icon: "ShieldCheck",
        title: "Clear preparation advice",
        description:
          "We explain how to prepare the property and how long to stay out of treated areas.",
      },
      {
        icon: "SprayCan",
        title: "Cleaning and pest control together",
        description:
          "Combine fumigation with a deep clean, for example before guests arrive or after a build.",
      },
    ],
    included: [
      "Discussion or inspection to identify the pest and where it is getting in",
      "Fumigation or targeted treatment of the affected areas",
      "Advice on preparation (clearing surfaces, covering or storing food) before treatment",
      "Guidance on when it is safe to re-enter and use the treated areas",
      "Advice on whether a follow-up visit is needed, which is common with bed bugs",
      "Basic prevention advice to reduce re-infestation",
    ],
    notIncluded: [
      "Structural pest damage repair (e.g. termite-damaged timber)",
      "Wildlife or large animal removal",
    ],
    safetyNote:
      "Fumigation is carried out subject to the regulatory and personnel requirements that apply to the treatment and the premises. We confirm the method, the precautions and the re-entry time with you before work begins.",
    faqs: [
      {
        question: "Do you offer fumigation and pest control in Nakuru town?",
        answer:
          "Yes — pest control and fumigation are available in Nakuru town and the surrounding area for both homes and businesses. For locations further out, tell us where the property is; a transport charge may apply.",
      },
      {
        question: "Is fumigation safe for children and pets?",
        answer:
          "Treated areas must be kept clear of children, pets and food until it is safe to return. We confirm the method used and how long to stay out of the treated rooms, and you should follow that guidance.",
      },
      {
        question: "How many visits does bed bug treatment take?",
        answer:
          "Bed bug infestations often need more than one treatment. We advise whether a follow-up visit is needed and confirm what it costs when we quote.",
      },
      {
        question: "Do I need to move out during treatment?",
        answer:
          "It depends on the pest and the treatment. We tell you before we start whether you need to leave the property and for how long.",
      },
      {
        question: "Do you treat commercial premises?",
        answer:
          "Yes — offices, restaurants and other commercial spaces, subject to the requirements that apply to the premises. Tell us about the property when you request a quotation.",
      },
      {
        question: "How do I book?",
        answer:
          "Call or WhatsApp us, describe the pest and the property, and we'll agree a date. Tell us if it is urgent.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Get in touch",
        description:
          "Call, WhatsApp or fill in the contact form describing the pest problem and the space involved.",
      },
      {
        step: 2,
        title: "Inspection and quotation",
        description:
          "We identify the pest and entry points on site or from your description, then confirm scope and price before treatment.",
      },
      {
        step: 3,
        title: "Treatment",
        description:
          "Our team fumigates or treats the affected areas using the method suited to that pest.",
      },
      {
        step: 4,
        title: "Re-entry and follow-up advice",
        description:
          "We tell you when it is safe to return and whether a repeat visit is needed, as is common with bed bugs.",
      },
    ],
    relatedServiceSlugs: ["house-cleaning", "office-cleaning", "airbnb-management"],
  },

  "airbnb-management": {
    heroImage: "/images/team/team-shopfront-2.jpeg",
    heroAlt: "The Twin Brothers Cleaning & Pest Control Services team outside their Nakuru office",
    openingHook:
      "Between a 10am check-out and a 2pm check-in, a unit has to go from lived-in to guest-ready, and one missed hair or a creased bed can cost you a review. A turnover clean done to a fixed checklist takes that job off your plate. We provide housekeeping and turnover cleaning, not property management.",
    pricingNote:
      "Turnover cleaning is priced per booking by unit size: KES 2,500 for a studio or bedsitter, KES 3,500 for a 1-bedroom, KES 4,500 for a 2-bedroom and KES 6,000 for a 3-bedroom. Larger units are quoted on request. These are starting prices; we confirm the final quotation once we know the unit size and condition.",
    audiences: [
      "Airbnb hosts",
      "Serviced apartment and short-stay owners",
      "Property owners who need turnover housekeeping between guests",
    ],
    benefits: [
      {
        icon: "Timer",
        title: "Turnovers around your bookings",
        description:
          "Tell us your check-out and check-in times and we schedule the clean to fit the gap between guests.",
      },
      {
        icon: "Sparkles",
        title: "Guest-ready finish",
        description:
          "Beds made with your linen, bathrooms sanitised and floors finished to the same checklist each time.",
      },
      {
        icon: "MessageCircle",
        title: "Told when it's ready",
        description:
          "We let you know when the unit is guest-ready and tell you about anything damaged or missing that we notice.",
      },
      {
        icon: "Bug",
        title: "Pest control when needed",
        description:
          "If a unit has bed bugs, cockroaches or other pests, we can also arrange fumigation.",
      },
    ],
    included: [
      "Full clean of kitchen, bathrooms, bedrooms and living areas",
      "Bedroom and bathroom preparation for arriving guests",
      "Bed making with the linen you provide",
      "Bathroom sanitising and restocking of guest toiletries (supplied by you)",
      "Rubbish removal, floors vacuumed and mopped",
      "Report of anything damaged or missing that we notice",
    ],
    notIncluded: [
      "Listing management, bookings, pricing or guest communication",
      "Check-in or key handover services",
      "Major repairs and maintenance (we report issues to you)",
      "Guest consumables such as toiletries and coffee, unless agreed",
    ],
    faqs: [
      {
        question: "How much does Airbnb turnover cleaning cost?",
        answer:
          "It depends on unit size: KES 2,500 for a studio or bedsitter, KES 3,500 for a 1-bedroom, KES 4,500 for a 2-bedroom and KES 6,000 for a 3-bedroom. We confirm the final quotation once we know the unit.",
      },
      {
        question: "Do you manage my Airbnb listing or guests?",
        answer:
          "No. We provide housekeeping and turnover cleaning only. We don't manage listings, bookings, pricing or guest communication.",
      },
      {
        question: "Can you clean between same-day bookings?",
        answer:
          "Yes. Tell us the check-out and check-in times and we'll schedule the clean to fit the window. Larger units may need a longer gap, which we'll confirm up front.",
      },
      {
        question: "Which areas do you cover?",
        answer:
          "We serve Nakuru town and the surrounding neighbourhoods. For units further out, tell us the location; a transport charge may apply.",
      },
    ],
    relatedServiceSlugs: ["house-cleaning", "mattress-cleaning", "pest-control"],
  },

  "restaurant-cleaning": {
    heroImage: "/images/team/team-shopfront-1.jpeg",
    heroAlt:
      "The Twin Brothers Cleaning team outside their Nakuru shopfront",
    openingHook:
      "A greasy cooker, grime behind the fridges and a dirty back-of-house put customers off and can attract pests. Twin Brothers deep-cleans kitchens and dining areas on a schedule that works around your service, and can pair it with fumigation.",
    pricingNote:
      "Kitchen deep cleans are KES 10,000 for a small kitchen and KES 15,000 for a restaurant kitchen. Hotel and large kitchens are quoted after a site visit. Monthly contracts (scheduled cleaning plus a weekly deep clean) are quoted to suit your premises, so contact us for a price. Shops and other premises are quoted once we know the size and scope. We confirm the final quotation before any work begins.",
    audiences: [
      "Restaurant and cafe owners",
      "Hotel and lodge kitchens",
      "Food business managers",
      "Shops and other commercial premises",
    ],
    benefits: [
      {
        icon: "Clock",
        title: "Cleaning around your service",
        description:
          "Night, early-morning or closed-day slots so we never get in the way of customers or your kitchen team.",
      },
      {
        icon: "ShieldCheck",
        title: "Food-premises hygiene",
        description:
          "Degreasing and sanitising of worktops, sinks and floors using products suited to food preparation areas.",
      },
      {
        icon: "Bug",
        title: "Pest control bundle",
        description:
          "Pair cleaning with fumigation to help keep cockroaches and rodents out of food premises.",
      },
      {
        icon: "Users",
        title: "Contract or one-off",
        description:
          "Book a single deep clean before an inspection or opening, or set up a weekly or monthly schedule.",
      },
    ],
    included: [
      "Degreasing of cookers, grills, fryers and extractor hood exteriors",
      "Cleaning behind and under movable equipment",
      "Sanitising of worktops, sinks and food-prep surfaces",
      "Fridge and cold room wipe-down",
      "Floor scrubbing and drain cleaning",
      "Dining area, tables, chairs and washrooms",
      "Rubbish area cleaned and tidied",
    ],
    notIncluded: [
      "Duct and exhaust system cleaning (a specialist service, ask us)",
      "Equipment repairs",
    ],
    faqs: [
      {
        question: "Can you clean after closing time?",
        answer:
          "Yes. We can schedule night, early-morning or closed-day cleans so your kitchen is ready when you open.",
      },
      {
        question: "How much does restaurant cleaning cost?",
        answer:
          "A deep clean is KES 10,000 for a small kitchen and KES 15,000 for a restaurant kitchen. Hotel and large kitchens are quoted after a site visit.",
      },
      {
        question: "Do you offer monthly contracts?",
        answer:
          "Yes. Monthly contracts cover scheduled cleaning with a weekly deep clean. Contact us for a quote based on your size and how often you need us.",
      },
      {
        question: "Do you clean shops, hotels and offices too?",
        answer:
          "Yes. Shops, hotels and offices are quoted once we know the size and scope of the premises, after a phone call or site visit.",
      },
      {
        question: "Can you combine cleaning with pest control?",
        answer:
          "Yes. Many food businesses book a deep clean and a fumigation visit together. Ask us for a bundled quote.",
      },
    ],
    relatedServiceSlugs: ["office-cleaning", "pest-control", "post-construction-cleaning"],
  },

  "commercial-specialist-cleaning": {
    heroImage: "/images/team/team-shopfront-1.jpeg",
    heroAlt: "The Twin Brothers Cleaning & Pest Control Services team outside their Nakuru shopfront",
    seoTitle: "Commercial Dusting & Window Cleaning Nakuru | Twin Brothers",
    seoDescription:
      "Commercial dusting, high-level dusting and window cleaning for Nakuru commercial premises, subject to safety assessment. Request a quotation.",
    openingHook:
      "Dust settles on ceiling fittings, shelving tops, ledges and window frames long before it shows on the floor. Commercial dusting, high-level dusting and window cleaning keep offices, shops and other commercial premises looking cared for. Any work at height is only done after a safety and capability assessment.",
    pricingNote:
      "Specialist work is quoted after we understand the premises, the access and height involved, and the scope. We don't publish a standard price because every site is different. Send us the details or photos and we'll confirm a quotation before any work is scheduled.",
    audiences: [
      "Offices",
      "Shops and retail units",
      "Hotels and hospitality properties",
      "Property managers",
      "Contractors and developers preparing a handover",
    ],
    benefits: [
      {
        icon: "Wind",
        title: "Commercial dusting",
        description:
          "Shelving, ledges, fittings and fixtures dusted as a defined task, on its own or alongside office cleaning.",
      },
      {
        icon: "Building2",
        title: "High-level dusting",
        description:
          "Upper surfaces and fittings above normal reach, where they can be reached safely. Assessed before we quote.",
      },
      {
        icon: "Sparkles",
        title: "Commercial window cleaning",
        description:
          "Window glass and frames for commercial premises, where they can be reached safely.",
      },
      {
        icon: "ShieldCheck",
        title: "Assessed before any quotation",
        description:
          "We check access, equipment and safety arrangements first, and tell you if a job is not something we can do.",
      },
    ],
    included: [
      "Dusting of shelving, ledges, fittings and fixtures",
      "High-level dusting of upper surfaces and fittings where safe access is possible",
      "Window glass and frame cleaning where safe access is possible",
      "Site assessment and quotation before any work is scheduled",
    ],
    notIncluded: [
      "Work at height at any site where safe access, suitable equipment and approval cannot be confirmed",
      "Facade, rope-access or high-rise window cleaning",
      "Industrial or hazardous-material cleaning",
    ],
    safetyNote:
      "Work at height is not offered as an unrestricted service. Every job is assessed first for access, equipment, safety arrangements and operational approval. If a site does not meet that standard, we will decline the work or tell you it is not something we can do.",
    coverageNote: `Based on Moses Mudavadi Road, we serve Nakuru town and the surrounding neighbourhoods. ${transportNote}`,
    faqs: [
      {
        question: "Do you clean windows at height?",
        answer:
          "Only after assessment. We check access, equipment and safety arrangements first, and we decline or advise against jobs that cannot be done safely.",
      },
      {
        question: "Can I book dusting without window cleaning?",
        answer:
          "Yes. Commercial dusting, high-level dusting and window cleaning can be quoted separately or together.",
      },
      {
        question: "How do I get a price?",
        answer:
          "Send us the location, what needs cleaning and, if you can, photos showing the heights and access. We confirm a quotation before any work is scheduled.",
      },
      {
        question: "Can this be part of regular office cleaning?",
        answer:
          "Dusting can be added to a recurring office cleaning schedule. Ask us when you request a quotation.",
      },
    ],
    relatedServiceSlugs: ["office-cleaning", "post-construction-cleaning", "restaurant-cleaning"],
  },
};

export const serviceDetails: Record<string, ServiceDetail> = Object.fromEntries(
  services.map((service) => {
    const extras = detailExtras[service.slug]!;
    const detail: ServiceDetail = {
      ...service,
      heroImage: extras.heroImage,
      openingHook: extras.openingHook,
      pricingNote: extras.pricingNote,
      benefits: extras.benefits,
      included: extras.included,
      notIncluded: extras.notIncluded,
      process: extras.process ?? cleaningProcess,
      faqs: extras.faqs,
      relatedServiceSlugs: extras.relatedServiceSlugs,
      heroAlt: extras.heroAlt,
      seoTitle: extras.seoTitle,
      seoDescription: extras.seoDescription,
      problems: extras.problems,
      audiences: extras.audiences,
      safetyNote: extras.safetyNote,
      coverageNote: extras.coverageNote,
    };
    return [service.slug, detail];
  })
);

export function getServiceDetail(slug: string): ServiceDetail | undefined {
  return serviceDetails[slug];
}
