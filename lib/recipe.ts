import { TECHNIQUES } from './techniques.ts';
import type { Recipe, RecipeItem, Unit } from './types.ts';

// Approximate weight of one unit, in grams or millilitres
export const UNIT_WEIGHT: Record<Unit, number> = {
  ml: 1, g: 1, kg: 1000, unidad: 120, hojas: 0.5, rama: 2, diente: 5, gotas: 0.05,
};
export const UNITS = Object.keys(UNIT_WEIGHT) as Unit[];
export const MAX_ITEMS = 30;

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const isNumber = (value: unknown, min: number, max: number): value is number =>
  typeof value === 'number' && Number.isFinite(value) && value >= min && value <= max;

// Checks data that comes from outside. Returns the clean recipe or the error to show.
export function parseRecipe(input: unknown): { recipe: Recipe } | { error: string } {
  if (!isObject(input)) return { error: 'La receta no es válida' };
  const { name, mode, items, techniques } = input;

  if (mode !== 'bartender' && mode !== 'chef') return { error: 'El modo no es válido' };
  if (typeof name !== 'string' || name.length > 80) return { error: 'El nombre no puede superar los 80 caracteres' };
  if (!Array.isArray(items) || items.length < 1) return { error: 'Agregá al menos un ingrediente' };
  if (items.length > MAX_ITEMS) return { error: `El máximo es ${MAX_ITEMS} ingredientes` };

  const cleanItems: RecipeItem[] = [];
  for (const item of items) {
    if (!isObject(item) || typeof item.name !== 'string' || !item.name.trim() || item.name.length > 60) {
      return { error: 'Hay un ingrediente sin nombre o con un nombre demasiado largo' };
    }
    const itemName = item.name.trim();
    if (!isNumber(item.amount, 0.01, 100_000)) return { error: `La cantidad de ${itemName} no es válida` };
    if (!UNITS.includes(item.unit as Unit)) return { error: `La unidad de ${itemName} no es válida` };
    if (item.cost !== undefined && !isNumber(item.cost, 0, 1_000_000_000)) {
      return { error: `El costo de ${itemName} no es válido` };
    }
    cleanItems.push({
      name: itemName,
      amount: item.amount,
      unit: item.unit as Unit,
      ...(item.cost !== undefined && { cost: item.cost }),
    });
  }

  const known = TECHNIQUES.filter((technique) => technique.mode === mode).map((technique) => technique.id);
  if (!Array.isArray(techniques) || techniques.length > known.length || !techniques.every((id) => known.includes(id))) {
    return { error: 'Hay una técnica que no corresponde' };
  }

  return { recipe: { name: name.trim(), mode, items: cleanItems, techniques } };
}
