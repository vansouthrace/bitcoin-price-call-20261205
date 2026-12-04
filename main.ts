import { mkdirSync, writeFileSync } from "node:fs";

// Bitcoin Price Call — forecast for 21:00 WIB, 5 December 2026.
// One definite number, one case. Grounded in the verified market fact:
// BTC $52,271, down 11.9% in the last 24h (sharp selloff, 4 Dec 2026 ~10:50 WIB).
const FORECAST =
  "$53,400 at 21:00 WIB 5 Dec. After an 11.9% 24h flush to $52,271, sellers exhaust into the $52k round level; a relief bounce toward $54k resistance stalls short as dip-buyers take profit. Wrong if $52k breaks and the flush extends toward $50k.";

// The bounty caps the forecast at 280 characters: enforce it here so a
// bad edit fails loudly instead of shipping an invalid entry.
if (FORECAST.length < 1 || FORECAST.length > 280 || FORECAST.trim().length === 0) {
  throw new Error(`Forecast must be 1-280 chars, got ${FORECAST.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORECAST, "utf8");
console.log(`Wrote ${FORECAST.length} chars to /output/entry.txt`);
