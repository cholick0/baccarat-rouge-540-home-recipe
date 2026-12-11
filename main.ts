// Baccarat Rouge 540: Write the Home Recipe
// Writes an original inspired-by home recipe to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Gate (RULES.txt): /output/entry.txt is UTF-8 text of 1 to 1000
// characters, not only white space.
const MIN_CHARS = 1;
const MAX_CHARS = 1000;

const ENTRY_LINES: string[] = [
  "Baccarat Rouge 540 at home — original inspired-by blend from the public notes only, not the commercial formula. Materials: perfumery suppliers; plus perfumer's alcohol, 10 ml amber spray.",
  "",
  "Concentrate (10 ml): Ambroxan 2.5, amberwood accord 2.0, Hedione 1.9, cedarwood 1.0, saffron 10% in DPG 0.8, fir balsam 0.6, ethyl maltol 10% 0.6, jasmine 0.5, oakmoss 0.1 ml. Amberwood–ambroxan spine; saffron on top, fir + cedar dry base, ethyl maltol = sugar-cane sweetness.",
  "",
  "Order: dissolve Ambroxan + ethyl maltol in 2 ml alcohol (warm); add base (cedar, fir, oakmoss), heart (amberwood, Hedione), top last (jasmine, saffron).",
  "",
  "Dilute 2 ml concentrate + 8 ml alcohol = 10 ml at 20% (wearable extrait). Macerate concentrate 2 weeks dark, shake daily in week one; rest spray 2 more weeks. Settled when saffron softens and amber turns smooth.",
  "",
  "Patch-test first (oakmoss is strong — keep dose low), then 2–3 sprays on pulse points; it projects hard, stop there. Store upright, cool, dark; use within a year."
];

const ENTRY = ENTRY_LINES.join("\n");

// The recipe's concentrate proportions, in millilitres. They must add up
// to the 10 ml batch the entry promises, and the dilution in the entry
// (2 ml concentrate + 8 ml alcohol) must land at 20%.
const CONCENTRATE_ML: Record<string, number> = {
  ambroxan: 2.5,
  amberwood: 2.0,
  hedione: 1.9,
  cedarwood: 1.0,
  saffron10: 0.8,
  firBalsam: 0.6,
  ethylMaltol10: 0.6,
  jasmine: 0.5,
  oakmoss: 0.1,
};

function checkProportions(): void {
  const total = Object.values(CONCENTRATE_ML).reduce((a, b) => a + b, 0);
  if (Math.abs(total - 10) > 1e-9) {
    throw new Error(`concentrate proportions sum to ${total} ml, not 10 ml`);
  }
  const strength = 2 / (2 + 8);
  if (Math.abs(strength - 0.2) > 1e-9) {
    throw new Error(`dilution strength is ${strength}, not 20%`);
  }
}

checkProportions();

function validateEntry(text: string): void {
  const chars = [...text].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`entry is ${chars} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  // The entry must stay an original inspired-by blend: it names the
  // public-notes basis and disclaims the commercial formula.
  if (!text.includes("public notes only") || !text.includes("not the commercial formula")) {
    throw new Error("entry lost its original inspired-by framing");
  }
}

validateEntry(ENTRY);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read back and verify byte-for-byte that what landed matches the entry.
const written = readFileSync("/output/entry.txt");
if (!Buffer.from(ENTRY, "utf8").equals(written)) {
  throw new Error("read-back mismatch: /output/entry.txt does not match the entry");
}

console.log(`Wrote ${[...ENTRY].length} characters to /output/entry.txt (verified byte-for-byte)`);
console.log(ENTRY);
