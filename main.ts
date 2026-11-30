import { mkdirSync, writeFileSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Donut Duel: 1 kg High-Protein Donuts (about 24 donuts)

Ingredients: 1 kg high-protein (bread) flour, 11 g instant yeast, 140 g sugar, 3 eggs, 560 ml warm milk, 90 g soft butter, 16 g salt.

Mix flour, yeast and sugar. Add eggs and milk; knead 10-12 min until smooth and elastic. Knead in butter and salt; rest 10 min. Bulk proof 60-90 min until doubled. Roll to 1.5 cm, cut rings, proof 30-40 min until puffy. Fry in oil at 170-175 C, 60-90 s per side, until golden; drain on a rack. Cool 5 min before glazing so the glaze sets instead of melting off.

Toppings: (1) Vanilla glaze: 150 g icing sugar + 3 tbsp milk + 1 tsp vanilla. (2) Cinnamon sugar: 100 g sugar + 2 tsp cinnamon, toss warm donuts.

Tips: (1) Keep oil at 170-175 C - too cool and donuts soak up grease. (2) Proof fully until doubled; under-proofed donuts stay dense. (3) Knead until the dough passes the windowpane test and eat within a day, or freeze, for lasting softness.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
for (const entry of readdirSync(outDir)) {
  rmSync(join(outDir, entry), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`Wrote entry.txt (${RECIPE.length} characters)`);
