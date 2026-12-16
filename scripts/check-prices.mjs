// Price consistency check. Run with: npm run check:prices
// lib/data/price-list.ts is the single source of truth. Every KES amount written
// anywhere else in the service content must appear there (or be a simple multiple
// of the per-seat price, e.g. a 3-seater). No file is modified by this script.
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const amountsIn = (text) =>
  [...text.matchAll(/KES\s*([\d,]+)/g)].map((m) => Number(m[1].replace(/,/g, "")));

const priceList = read("lib/data/price-list.ts");
const allowed = new Set(amountsIn(priceList));

const perSeat = amountsIn(priceList.slice(priceList.indexOf('"sofa-cleaning": {')))[0];
if (perSeat) for (let seats = 2; seats <= 6; seats += 1) allowed.add(perSeat * seats);

// "From" prices in services.ts use numeric fields, not "KES 1,000" strings.
const fromPrices = [...read("lib/data/services.ts").matchAll(/from:\s*(\d+)/g)].map((m) => Number(m[1]));

const files = [
  "lib/data/service-details.ts",
  "lib/data/content.ts",
  "lib/data/site.ts",
  "lib/data/blog.ts",
  "app/page.tsx",
  "app/about/page.tsx",
  "app/contact/page.tsx",
  "public/llms.txt",
];

let problems = 0;
for (const file of files) {
  for (const amount of amountsIn(read(file))) {
    if (!allowed.has(amount)) {
      problems += 1;
      console.error(`${file}: KES ${amount.toLocaleString("en-KE")} is not in lib/data/price-list.ts`);
    }
  }
}
for (const amount of fromPrices) {
  if (!allowed.has(amount)) {
    problems += 1;
    console.error(`lib/data/services.ts: from ${amount} is not in lib/data/price-list.ts`);
  }
}

if (problems > 0) {
  console.error(`\n${problems} price inconsistency(ies) found.`);
  process.exit(1);
}
console.log(`Prices consistent: ${allowed.size} approved amounts, no stray prices found.`);
