import { INGREDIENTS } from './ingredients.ts';
import { findConflicts, type Severity } from './reactions.ts';
import { UNIT_WEIGHT } from './recipe.ts';
import { TECHNIQUES } from './techniques.ts';
import type { Flavour, Ingredient, Recipe } from './types.ts';

const FLAVOURS: Flavour[] = ['sweetness', 'acidity', 'bitterness', 'umami', 'saltiness', 'body'];
const PENALTY: Record<Severity, number> = { low: 0.3, medium: 1, high: 2, critical: 4 };

// Nutrition per 100 g, written by scripts/import-nutrition.ts
export type NutritionTable = Record<string, { kcal: number }>;

const clean = (text: string) => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
const round = (value: number) => Math.round(value * 10) / 10;

export function findIngredient(name: string): Ingredient | undefined {
  return INGREDIENTS.find((ingredient) => clean(ingredient.name) === clean(name));
}

export function analyze(recipe: Recipe, nutrition: NutritionTable = {}) {
  const items = recipe.items.map((item) => ({
    ...item,
    weight: item.amount * UNIT_WEIGHT[item.unit],
    data: findIngredient(item.name),
  }));
  const known = items.filter((item) => item.data);
  const total = known.reduce((sum, item) => sum + item.weight, 0);
  const average = (read: (data: Ingredient) => number) =>
    total ? known.reduce((sum, item) => sum + read(item.data!) * item.weight, 0) / total : 0;

  // 1. Flavour: average weighted by amount. It is doubled because a mix never reaches
  // the level of its strongest ingredient, but the palate does notice it.
  const flavour = Object.fromEntries(
    FLAVOURS.map((key) => [key, round(Math.min(10, average((data) => data[key]) * 2))])
  ) as Record<Flavour, number>;
  const alcohol = round(average((data) => data.alcohol ?? 0));

  // 2. Aromas, from strongest to weakest
  const aromaWeight = new Map<string, number>();
  for (const { data, weight } of known) {
    for (const aroma of data!.aromas) {
      aromaWeight.set(aroma, (aromaWeight.get(aroma) ?? 0) + weight * (data!.body + 1));
    }
  }
  const aromas = [...aromaWeight].sort((a, b) => b[1] - a[1]).slice(0, 4).map(([aroma]) => aroma);

  // 3. Conflicts between ingredients
  const conflicts = findConflicts(items.map(({ name, data }) => ({
    name,
    // "Crema de coco" is not dairy, so its id must not match the rules for cream
    names: data?.id === 'coconut_cream'
      ? ['coconut']
      : [name, ...(data ? [data.id.replaceAll('_', ' '), ...(data.matches ?? [])] : [])],
  })))
    // Two sweet ingredients are fine when the acid balances them, as in a margarita
    .filter(({ rule }) => rule.id !== 'sweet_sweet_cloying' || flavour.sweetness > 7);

  // 4. Balance and suggestions
  const suggestions: string[] = [];
  let imbalance = 0;
  const gap = flavour.sweetness - flavour.acidity;
  if (recipe.mode === 'bartender' && known.length > 1) {
    if (gap > 4) {
      imbalance += (gap - 4) * 0.5;
      suggestions.push('Queda muy dulce: sumá un ácido (lima, limón) o bajá el almíbar.');
    }
    if (gap < -4) {
      imbalance += (-gap - 4) * 0.5;
      suggestions.push('Queda muy ácido: sumá un poco de almíbar o miel.');
    }
    if (alcohol > 30) {
      imbalance += 1;
      suggestions.push('Es muy alcohólico: alargalo con soda, jugo o más hielo.');
    }
  }
  if (flavour.bitterness > 7) {
    imbalance += 1;
    suggestions.push('El amargor domina: bajá el ingrediente amargo o compensá con algo dulce.');
  }
  if (flavour.saltiness > 7) {
    imbalance += 1.5;
    suggestions.push('Queda salado: bajá la sal o sumá un ingrediente neutro.');
  }

  // 5. Score: starts at 9 and every problem takes points away
  const penalty = conflicts.reduce((sum, { rule }) => sum + PENALTY[rule.severity], 0);
  const score = known.length ? round(Math.max(0, 9 - penalty - imbalance)) : null;

  const costs = items.filter((item) => item.cost !== undefined);
  const cost = costs.reduce((sum, item) => sum + item.cost!, 0);
  const withKcal = known.filter((item) => nutrition[item.data!.id]);

  return {
    score,
    verdict: verdictFor(score),
    flavour,
    alcohol,
    aromas,
    conflicts: conflicts.map(({ rule, between }) => ({
      name: rule.name, severity: rule.severity, between, explanation: rule.explanation, solution: rule.solution,
    })),
    suggestions,
    techniques: TECHNIQUES.filter((technique) => recipe.techniques.includes(technique.id))
      .map(({ name, texture, aroma }) => ({ name, texture, aroma })),
    // The screen says which ingredients were left out instead of guessing
    unknown: items.filter((item) => !item.data).map((item) => item.name),
    cost: costs.length ? { total: cost, price: cost * 4, missing: items.length - costs.length } : null,
    calories: withKcal.length === items.length
      ? Math.round(withKcal.reduce((sum, item) => sum + (nutrition[item.data!.id].kcal * item.weight) / 100, 0))
      : null,
  };
}

function verdictFor(score: number | null): string {
  if (score === null) return 'Sin datos suficientes';
  if (score >= 8) return 'Muy buena combinación';
  if (score >= 6) return 'Funciona';
  if (score >= 4) return 'Necesita ajustes';
  return 'No lo recomendamos';
}

export type Analysis = ReturnType<typeof analyze>;
