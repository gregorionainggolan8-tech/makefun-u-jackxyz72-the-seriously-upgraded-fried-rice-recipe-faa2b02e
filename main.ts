// SPDX-License-Identifier: MIT
// makefun-u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e
// Writes one complete fried rice recipe (<=1000 chars) to <output>/entry.txt.
// Deterministic: fixed string, no network, no model calls, no secrets.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `SMOKY CHILLI-CRISP BUTTER FRIED RICE, for 2: 400 g day-old rice.

SAUCE (mix): 1 tbsp soy, 1 tbsp kecap manis, 1 tsp fish sauce, 1/2 tsp white pepper.
PROTEIN: 150 g chicken thigh, 1 cm dice, in 1 tsp soy, 1 tsp cornflour.
VEG & EGG: 80 g peas + carrots, 3 spring onions, 2 eggs.
AROMATICS: 4 garlic cloves, sliced; 1 tbsp chilli crisp; 1 tbsp butter.

1. Wok HIGH 1 min till smoking; fry chicken 3 min in 1 tbsp oil; remove.
2. Melt butter HIGH; fry garlic 30 sec till golden; push aside.
3. Scramble eggs 20 sec into ribbons.
4. Add rice; press flat, rest 1 min to crisp, toss twice.
5. Sauce around the rim, not on the rice, so it smokes; toss 1 min.
6. Return chicken, veg; toss 1 min HIGH. Off heat, add spring onions, chilli crisp.

VARIATIONS: (1) Prawns: 150 g, 2 min in step 1. (2) Breakfast: top with a soy-cured yolk (1 tbsp soy, 30 min).

TIPS: (1) Cold day-old rice only; warm rice clumps. (2) Sauce on the rim for wok hei; grains stay dry. (3) Don't crowd the wok; cook in two batches.`;

// Gate validation: 1–1000 characters, not only whitespace.
// Count code points (not UTF-16 units) so the gate matches the scorer.
const chars = [...RECIPE];
if (chars.length < 1 || chars.length > 1000) {
  throw new Error(`recipe must be 1-1000 characters, got ${chars.length}`);
}
if (RECIPE.trim().length === 0) {
  throw new Error("recipe must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file is exactly the recipe.
const target = join(outDir, "entry.txt");
writeFileSync(target, RECIPE, "utf8");
// Read-back check: what landed on disk must be exactly the recipe.
if (readFileSync(target, "utf8") !== RECIPE) {
  throw new Error("read-back mismatch: entry.txt differs from RECIPE");
}
