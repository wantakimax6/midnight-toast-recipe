// Midnight Honey-Cheddar Toast — entry for the make.fun bounty
// "The Midnight Toast Recipe Contest"
// (u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
//
// The program writes one short toast recipe to /output/entry.txt:
// one slice of bread, at most four ordinary pantry ingredients, and
// steps a first-time cook can follow in minutes. The gate requires
// UTF-8 text of 1 to 600 characters, so the program checks its own
// output against that cap before it writes anything.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const RECIPE = [
  "Midnight Honey-Cheddar Toast",
  "",
  "1 slice white bread",
  "1 tbsp soft butter",
  "1 slice sharp cheddar",
  "1 tsp honey",
  "A pinch of cracked black pepper",
  "",
  "1. Butter the bread right to the edges.",
  "2. Lay the cheddar on top and set it in a hot pan, butter-side down, lid on, for 2 minutes, until the cheese is molten and the underside is crisp and golden.",
  "3. Slide onto a plate, drizzle the honey over the molten cheese, and finish with the pepper.",
  "4. Eat at once, while the cheese still stretches.",
  "",
  "Sweet, salty, and just a little fiery: the honey melts into the cheddar and the pepper wakes it all up.",
].join("\n");

const MIN_CHARS = 1;
const MAX_CHARS = 600;

async function main(): Promise<void> {
  // The gate counts characters, not bytes, and refuses whitespace-only
  // text, so validate exactly those two conditions here.
  if (RECIPE.length < MIN_CHARS || RECIPE.length > MAX_CHARS) {
    throw new Error(
      `Recipe is ${RECIPE.length} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate.`,
    );
  }
  if (RECIPE.trim().length === 0) {
    throw new Error("Recipe must not be only white space.");
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
  const outputPath = join(outputDir, "entry.txt");

  await mkdir(outputDir, { recursive: true });
  await writeFile(outputPath, RECIPE, "utf8");
  console.log(`Wrote ${RECIPE.length} characters to ${outputPath}`);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
