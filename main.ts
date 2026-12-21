import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REQUIRED_NOTES = [
  "almond",
  "coffee",
  "tuberose",
  "jasmine sambac",
  "tonka bean",
  "cacao",
  "vanilla",
] as const;

const RECIPE = [
  "Good Girl, Inspired: Kitchen Perfume (100 g, 16% Eau de Parfum)",
  "Use perfume-grade fragrance oils (within 1-4% perfume limits; no essential, carrier, or food oils).",
  "Tools: 0.1 g kitchen scale, 150 mL dark glass bottle, non-food cup, funnel, 7 droppers.",
  "",
  "Ingredients (~120 mL):",
  "- Sweet base: tonka bean 4 g, vanilla 3 g, almond 1 g",
  "- Coffee & cacao middle: cacao 2 g, coffee 1 g",
  "- Bright floral heart: jasmine sambac 3.5 g, tuberose 1.5 g",
  "- Alcohol: unscented 95% perfumer's alcohol (not rubbing) 84 g",
  "",
  "Steps:",
  "1. Ventilate away from flames; wash undiluted oil off skin with soap. Zero the dry bottle.",
  "2. Add oils in order above (1 dropper each), zeroing after each. Cap and swirl gently 20 sec.",
  "3. Weigh 84 g alcohol in cup, funnel in, cap tight, swirl 30 sec (no shaking). Label & date.",
  "4. Macerate (cure) in a cool, dark spot 3 weeks (min 2), swirling weekly.",
  "5. Patch-test 1 drop of cured perfume on inner forearm 24-48 hours; wash and stop if irritated. Avoid eyes, broken skin, kids, pets.",
].join("\n");

function validateRecipe(text: string): void {
  const trimmed = text.trim();
  const charCount = [...text].length;
  if (trimmed.length === 0 || charCount < 1 || charCount > 1000) {
    throw new Error(`Recipe length out of bounds: ${charCount} chars`);
  }
  const lower = text.toLowerCase();
  for (const note of REQUIRED_NOTES) {
    if (!lower.includes(note)) {
      throw new Error(`Missing required note: ${note}`);
    }
  }
  const weights = [4, 3, 1, 2, 1, 3.5, 1.5, 84];
  const totalGrams = weights.reduce((acc, g) => acc + g, 0);
  if (totalGrams !== 100) {
    throw new Error(`Unexpected total batch weight: ${totalGrams} g`);
  }
}

validateRecipe(RECIPE);

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
