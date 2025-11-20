// Utilidades helper para trabajar con CAMI

import { Ingredient, Recipe, AIAnalysis } from '@/types';

/**
 * Calcula el porcentaje de alcohol total en un cóctel
 */
export function calculateABV(ingredients: Ingredient[]): number {
  let totalVolume = 0;
  let alcoholVolume = 0;

  ingredients.forEach((ing) => {
    const volume = ing.unit === 'ml' ? ing.amount : 0;
    totalVolume += volume;

    if (ing.sensoryProfile?.alcoholStrength) {
      const abv = ing.sensoryProfile.alcoholStrength / 100;
      alcoholVolume += volume * abv;
    }
  });

  return totalVolume > 0 ? (alcoholVolume / totalVolume) * 100 : 0;
}

/**
 * Genera un nombre aleatorio para una receta
 */
export function generateRecipeName(type: 'cocktail' | 'food'): string {
  const cocktailAdjectives = [
    'Místico',
    'Tropical',
    'Vintage',
    'Cosmopolitan',
    'Sublime',
    'Radiante',
  ];
  const foodAdjectives = [
    'Gourmet',
    'Rústico',
    'Artesanal',
    'Premium',
    'Tradicional',
    'Innovador',
  ];

  const adjectives = type === 'cocktail' ? cocktailAdjectives : foodAdjectives;
  const random = adjectives[Math.floor(Math.random() * adjectives.length)];

  return `${random} ${type === 'cocktail' ? 'Elixir' : 'Platillo'}`;
}

/**
 * Formatea el costo en moneda
 */
export function formatCurrency(amount: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency,
  }).format(amount);
}

/**
 * Convierte unidades
 */
export function convertUnit(
  amount: number,
  from: string,
  to: string
): number {
  const conversions: Record<string, Record<string, number>> = {
    ml: { oz: 0.033814, l: 0.001 },
    oz: { ml: 29.5735, l: 0.0295735 },
    l: { ml: 1000, oz: 33.814 },
    g: { kg: 0.001, oz: 0.035274 },
    kg: { g: 1000, lb: 2.20462 },
  };

  if (from === to) return amount;
  if (conversions[from]?.[to]) {
    return amount * conversions[from][to];
  }
  return amount;
}

/**
 * Genera un color basado en los ingredientes
 */
export function predictColor(ingredients: Ingredient[]): string {
  // Lógica simple de predicción de color
  const hasRedFruit = ingredients.some((i) =>
    i.name.toLowerCase().includes('fru')
  );
  const hasCitrus = ingredients.some(
    (i) =>
      i.name.toLowerCase().includes('lim') ||
      i.name.toLowerCase().includes('naran')
  );
  const hasGreens = ingredients.some(
    (i) =>
      i.name.toLowerCase().includes('mint') ||
      i.name.toLowerCase().includes('albahaca')
  );

  if (hasRedFruit) return '#C41E3A'; // Ruby red
  if (hasCitrus) return '#FFD700'; // Golden
  if (hasGreens) return '#50C878'; // Emerald
  return '#D4AF37'; // Gold
}

/**
 * Valida una receta antes de analizar
 */
export function validateRecipe(recipe: Recipe): {
  valid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  if (!recipe.name || recipe.name.trim() === '') {
    errors.push('El nombre de la receta es requerido');
  }

  if (recipe.ingredients.length === 0) {
    errors.push('Debes agregar al menos un ingrediente');
  }

  if (recipe.techniques.length === 0) {
    errors.push('Debes seleccionar al menos una técnica');
  }

  // Validar cantidades
  recipe.ingredients.forEach((ing) => {
    if (ing.amount <= 0) {
      errors.push(`Cantidad inválida para ${ing.name}`);
    }
  });

  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Calcula score de complejidad (0-10)
 */
export function calculateComplexityScore(recipe: Recipe): number {
  let score = 0;

  // Más ingredientes = más complejo
  score += Math.min(recipe.ingredients.length * 0.5, 3);

  // Más técnicas = más complejo
  score += Math.min(recipe.techniques.length * 1, 3);

  // Ingredientes raros = más complejo
  const rareIngredients = recipe.ingredients.filter((i) =>
    ['liqueur', 'spice'].includes(i.category)
  ).length;
  score += Math.min(rareIngredients * 0.8, 2);

  // Técnicas avanzadas = más complejo
  const advancedTechniques = recipe.techniques.filter((t) =>
    ['sous-vide', 'smoke', 'blend'].includes(t.category)
  ).length;
  score += Math.min(advancedTechniques * 1.5, 2);

  return Math.min(score, 10);
}

/**
 * Exporta receta a formato JSON
 */
export function exportRecipe(recipe: Recipe, analysis?: AIAnalysis): string {
  return JSON.stringify(
    {
      recipe,
      analysis,
      exportedAt: new Date().toISOString(),
      appVersion: '1.0.0',
    },
    null,
    2
  );
}

/**
 * Genera descripción corta para compartir
 */
export function generateShareText(recipe: Recipe, analysis?: AIAnalysis): string {
  if (!analysis) {
    return `Checa mi receta "${recipe.name}" en CAMI - Taste Simulator 🍸`;
  }

  const score = (analysis.flavorProfile.balance * 10).toFixed(1);
  const aromas = analysis.aromas.primary.slice(0, 2).join(', ');

  return `"${recipe.name}" - Balance: ${score}/10 | Aromas: ${aromas} | Creado con CAMI 🔮`;
}

/**
 * Parsea receta desde texto natural
 */
export function parseRecipeFromText(text: string): Partial<Recipe> {
  // Esta es una función básica - se puede mejorar con NLP
  const lines = text.split('\n');
  const ingredients: Partial<Ingredient>[] = [];

  lines.forEach((line) => {
    const match = line.match(/(\d+)\s*(ml|g|kg|oz|unidad)\s+(.+)/i);
    if (match) {
      ingredients.push({
        amount: parseFloat(match[1]),
        unit: match[2].toLowerCase(),
        name: match[3].trim(),
      });
    }
  });

  return {
    ingredients: ingredients as Ingredient[],
  };
}
