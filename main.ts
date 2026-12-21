import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Every Good Girl note and its weight in grams; the text below is built from this table.
const GROUPS = [
  { name: "Floral heart", items: [["jasmine sambac", 4], ["tuberose", 2]] },
  { name: "Coffee and cacao middle", items: [["coffee", 1], ["cacao", 2]] },
  { name: "Sweet base", items: [["tonka bean", 3], ["vanilla", 3], ["almond", 1]] },
] as const;
const ALCOHOL_G = 84;
const BATCH_G = 100;

const oilGrams = GROUPS.flatMap((g) => g.items.map(([, grams]) => grams)).reduce((a, b) => a + b, 0);
if (oilGrams + ALCOHOL_G !== BATCH_G) {
  throw new Error(`Batch is ${oilGrams + ALCOHOL_G} g, expected ${BATCH_G} g`);
}

const ingredientLines = GROUPS.map(
  (g) => `${g.name}: ${g.items.map(([n, grams]) => `${n} ${grams} g`).join(", ")}`,
);

const RECIPE = [
  "Good Girl, Inspired: Kitchen Perfume",
  `Makes ${BATCH_G} g (~120 mL) of 16% eau de parfum from the seven Good Girl notes only.`,
  "",
  "Need: 0.1 g scale, 150 mL dark glass bottle, funnel, perfume-grade fragrance oils (no food, carrier or essential oils; each skin-safe at its % here, 1 g = 1%), 95% perfumer's alcohol (not rubbing).",
  "",
  "Weigh:",
  ...ingredientLines,
  `Perfumer's alcohol: ${ALCOHOL_G} g`,
  "",
  "1. Ventilate, avoid flames (alcohol burns); wash neat oil off skin with soap.",
  "2. Zero bottle and funnel on the scale. Drip in oils in order, zeroing after each. Overshot? Start over.",
  "3. Add 84 g alcohol (zero first), cap, swirl gently 30 seconds.",
  "4. Cure (macerate) in a cool, dark cupboard 3 weeks (min 2), swirling weekly.",
  "5. After curing, patch test: dab one drop on inner forearm, wait 24-48 hours. If skin reddens or itches, wash off; don't use. Avoid eyes, broken skin; keep from kids, pets.",
].join("\n");

function validateRecipe(text: string): void {
  const charCount = [...text].length;
  if (text.trim().length === 0 || charCount > 1000) {
    throw new Error(`Recipe length out of bounds: ${charCount} chars`);
  }
  const lower = text.toLowerCase();
  for (const [note] of GROUPS.flatMap((g) => g.items)) {
    if (!lower.includes(note)) throw new Error(`Missing required note: ${note}`);
  }
}

validateRecipe(RECIPE);

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
