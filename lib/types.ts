export type Mode = 'bartender' | 'chef';
export type Flavour = 'sweetness' | 'acidity' | 'bitterness' | 'umami' | 'saltiness' | 'body';

export interface Ingredient extends Record<Flavour, number> {
  id: string;
  name: string;
  unit: Unit;
  alcohol?: number;
  aromas: string[];
  matches?: string[];
}

export type Unit = 'ml' | 'g' | 'kg' | 'unidad' | 'hojas' | 'rama' | 'diente' | 'gotas';

export interface Technique {
  id: string;
  mode: Mode;
  name: string;
  duration: string;
  texture: string;
  aroma: string;
}

export interface RecipeItem { name: string; amount: number; unit: Unit; cost?: number }

export interface Recipe { name: string; mode: Mode; items: RecipeItem[]; techniques: string[] }
