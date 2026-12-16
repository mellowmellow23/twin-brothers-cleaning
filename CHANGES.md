# Twin Brothers: Phase 2 changes (delivery report)

Built and tested on a copy of the project reconstructed from your zip. **Nothing was deployed and nothing in `C:\dev\twin-brothers-cleaning` was touched.**

## How to apply
1. In `C:\dev\twin-brothers-cleaning`, make sure Git is clean, then create a branch: `git switch -c phase2-professionalisation`.
2. Copy the files in this zip over the project, keeping the folder paths (every file is at its project-relative path). All 48 are listed below.
3. Run `npm run check:prices`, `npm run lint`, `npm run build`, then `git diff` and review before committing.
4. Set the environment variables in `.env.example` (see "Before it goes live").

`phase2-modified-files.patch` is the same change as a Git patch for the 40 modified files, made against the files in your zip. If your repo's copy of a file differs from the zip's, copy the files instead of applying the patch.

## Summary of changes
- **Homepage:** approved hero ("Professional Cleaning. Reliable Property Care.") and supporting text; two pathways (Residential & Hospitality, Commercial & Property) with starting prices; real team photo in the hero; testimonials with a link to Google; request-a-quotation, call and WhatsApp actions; corrected service-area and hours text. Existing visual identity kept.
- **Prices:** `lib/data/price-list.ts` (the homepage prices) is now the single source. Every price in service pages, FAQs, "From" prices and structured data was aligned to it. `npm run check:prices` fails if any other file contains a price not in that list. All rendered pages were checked against it.
- **Airbnb:** now "Airbnb Housekeeping & Turnover Cleaning". The management offer, the 15% fee, linen/laundry pricing and management keywords are removed. URL kept as `/services/airbnb-management` (no redirect needed).
- **Post-construction (Option A):** existing URL strengthened, no new competing URL. Approved title and meta description applied. New sections: what construction leaves behind, who it's for (contractors, developers, architects, renovation companies, owners, managers), process, FAQs, coverage and transport note. No prices or performance guarantees invented.
- **New page:** `/services/commercial-specialist-cleaning` (commercial dusting, high-level dusting, window cleaning). States plainly that work at height is subject to safety and capability assessment, and lists facade, rope-access and high-rise work as not offered. Quoted after assessment, no price.
- **Pest control:** removed "approved", "eco-friendly", "free follow-up", "fast response" and safety assurances. Added a note that fumigation is subject to applicable regulatory and personnel requirements.
- **Claims removed or softened:** same crew, uniformed 100%, rotating subcontractors, vetted, insured, since 2018, satisfaction guarantee, Karcher, inspection-ready, "Verified Google review", invented star ratings, "same-day price".
- **Service area:** Naivasha, Molo, Njoro and Lanet claims removed. A transport-charge-may-apply note added on service pages, the homepage and the FAQ.
- **Hours:** the FAQ now reads from `siteConfig` so it cannot disagree with the contact page.

## Functionality
- **Contact form now reports success only after the enquiry is delivered** (email through Resend). Without credentials it shows an error with call and WhatsApp links instead of pretending. Added honeypot, length limits, type checks and a basic rate limit. Customer details are no longer logged. New fields: home/business, area. `/contact?service=...` preselects the service.
- **Tracking:** `phone_click`, `whatsapp_click` (all tel and WhatsApp links, site-wide) and `quote_submitted` (only after confirmed delivery). These are enquiry events, not bookings. Optional Google Analytics 4 loads only if `NEXT_PUBLIC_GA_MEASUREMENT_ID` is set.
- WhatsApp links on the hero, contact page, service pages and banners now prefill the service. One WhatsApp number source.
- Navigation grouped into the two pathways. Gallery images lazy-load. Missing `<h1>` added on contact, gallery, locations, privacy and blog.
- Pre-existing problem fixed: `npm run lint` crashed (old ESLint config). It now runs. The `react/no-unescaped-entities` rule is switched off because apostrophes in JSX text are valid.

## SEO
- Preserved: all existing URLs, canonicals, robots rules, existing location pages, home title.
- Changed: home meta description; service pages use `seoTitle`/`seoDescription` where defined; sitemap `lastModified` is now a fixed content date instead of "now" (update `CONTENT_LAST_UPDATED` in `app/sitemap.ts` when content changes); sitemap includes the new page automatically.
- Structured data: removed self-published `aggregateRating` (business and service pages) and `priceRange`; opening hours now 24-hour; telephone in +254 format; services and offers generated from the real service list; offers use a minimum price, not a fixed price; Search Console token no longer has the DNS prefix; `llms.txt` updated.
- Added `public/og/default.jpg` (branded card made from your logo). **If you already have a real one at that path, keep yours.**
- Security headers added; `X-Powered-By` removed.

## Tests performed (on a test copy; fonts stubbed because the sandbox can't reach Google Fonts)
| Check | Result |
|---|---|
| TypeScript, ESLint | 0 errors (2 warnings that existed before) |
| Production build | Passes, 28 pages |
| 25 routes + `/og/default.jpg`, `/llms.txt`, unknown URL | All 200; unknown URL 404 |
| Crawl of all internal links (23 pages) | 0 broken; sitemap URLs all reachable |
| One `<h1>`, title, description, canonical, JSON-LD parses | All 19 content pages pass |
| Rendered prices vs `price-list.ts` | All amounts match |
| Removed-claim scan of rendered pages | Clean |
| Contact API: validation, honeypot, undelivered case | Correct (400 / 200 / 503) |
| Contact API success path | Passes with a **mocked** email provider; **not tested with real Resend** |
| Call/WhatsApp click tracking | Passes in a simulated browser |
| Telephone / WhatsApp links | `tel:+254723358456`, `wa.me/254718208407`, prefilled messages present |

**Not tested:** real browsers, phones and responsive layouts (no browser available here), Lighthouse, Google's Rich Results Test, real email delivery, deployed redirects. Please check these on a preview deployment.

## Remaining issues and decisions
1. **Photos:** the project has only 5 photos and none of completed post-construction, fumigation, office or Airbnb jobs. The "real completed project photographs" section is not built. Send real photos (with permission) and they can be added.
2. **Owner confirmations still open:** insurance, guarantee terms, start year (all removed until documented); fumigation registrations and personnel requirements; whether any work at height is actually done, with what training, equipment and approval; transport fee policy; who you really are legally (the logo says "Twin Brothers Services Ltd", Google says "Cleaning Services", the site says "Cleaning Service"); verified Facebook and Instagram handles; whether testimonial wording may be edited (the file says they were lightly tidied).
3. **Prices not on the homepage were dropped, not invented:** shop KES 4,000, office per sq m, pest KES 8,000-15,000 range, linen KES 600, 1.5x deep-clean. Pest commercial KES 25/sq m has no stated minimum charge, so a small commercial job could price below a home. Please confirm.
4. **Metadata:** home title left unchanged to protect rankings; consider aligning it with the new positioning after a month of search data.
5. `/locations/[slug]` is rendered on demand and `/locations` is thin (one location). Review later.
6. Blog posts were only spot-checked for claims.

## Before it goes live (deployment recommendations)
1. Set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` (sender domain verified in Resend) in Vercel, then submit a test enquiry and confirm it arrives. **Without these the form shows an error by design.**
2. Optionally set `NEXT_PUBLIC_GA_MEASUREMENT_ID`. The privacy page mentions analytics only when it is set. Ask a qualified adviser whether Kenya data-protection requirements apply to your use.
3. Deploy to a preview URL first. Check the homepage and a service page on a real phone, the contact form, and that the Search Console tag still verifies.
4. Review `git diff` before committing. Do not deploy automatically.

## Files
**New (8):** `.env.example`, `components/analytics/conversion-tracker.tsx`, `components/analytics/google-analytics.tsx`, `components/sections/audience-pathways.tsx`, `lib/analytics.ts`, `lib/utils/whatsapp.ts`, `public/og/default.jpg`, `scripts/check-prices.mjs`

**Modified (40):** `app/about/page.tsx`, `app/api/contact/route.ts`, `app/blog/[slug]/page.tsx`, `app/blog/page.tsx`, `app/contact/page.tsx`, `app/gallery/page.tsx`, `app/layout.tsx`, `app/locations/[slug]/page.tsx`, `app/locations/page.tsx`, `app/page.tsx`, `app/privacy/page.tsx`, `app/services/[slug]/page.tsx`, `app/services/page.tsx`, `app/sitemap.ts`, `components/cards/review-card.tsx`, `components/forms/contact-form.tsx`, `components/navigation/desktop-nav.tsx`, `components/sections/cta-banner.tsx`, `components/sections/gallery-grid.tsx`, `components/sections/home-hero.tsx`, `components/sections/services-pricing.tsx`, `eslint.config.mjs`, `lib/data/blog.ts`, `lib/data/content.ts`, `lib/data/gallery.ts`, `lib/data/navigation.ts`, `lib/data/price-list.ts`, `lib/data/service-details.ts`, `lib/data/services.ts`, `lib/data/site.ts`, `lib/data/testimonials.ts`, `lib/metadata/index.ts`, `lib/schema/organization.ts`, `lib/schema/service.ts`, `lib/utils/format.ts`, `lib/utils/icons.tsx`, `next.config.ts`, `package.json`, `public/llms.txt`, `types/index.ts`

Pages affected: all of them (shared navigation, CTAs, schema), with content changes on home, about, services, all 9 service pages plus the new one, contact, privacy, gallery, locations, blog.
