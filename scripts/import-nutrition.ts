// Looks up the calories of each ingredient in USDA FoodData Central and saves them in
// data/nutrition.json. Check the "food" field afterwards: it is the first match USDA returned.
import { writeFile } from 'node:fs/promises';
import { INGREDIENTS } from '../lib/ingredients.ts';
import { lookUp, type Nutrition } from '../lib/usda.ts';

const key = process.env.USDA_API_KEY;
if (!key) {
  console.error('USDA_API_KEY is missing. Copy .env.local.example to .env.local and add your key.');
  process.exit(1);
}

const table: Record<string, Nutrition> = {};
for (const { id } of INGREDIENTS) {
  const nutrition = await lookUp(id.replaceAll('_', ' '), key);
  if (nutrition) table[id] = nutrition;
  console.log(`${id}: ${nutrition ? `${nutrition.kcal} kcal (${nutrition.food})` : 'not found'}`);
}
await writeFile(new URL('../data/nutrition.json', import.meta.url), `${JSON.stringify(table, null, 2)}\n`);
