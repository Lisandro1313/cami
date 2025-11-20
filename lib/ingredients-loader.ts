/**
 * Sistema de carga de ingredientes desde archivo JSON
 * 
 * Este módulo maneja la carga y búsqueda de 100,000+ ingredientes
 * importados desde USDA y otras fuentes
 */

import fs from 'fs';
import path from 'path';

// ===== CONFIGURACIÓN =====
const DATA_DIR = path.join(process.cwd(), 'data');
const INGREDIENTS_FILE = path.join(DATA_DIR, 'ingredients-cami-curated.json');
const INDEX_FILE = path.join(DATA_DIR, 'ingredients-index.json');

// ===== CACHÉ EN MEMORIA =====
let ingredientsCache: any[] | null = null;
let indexCache: Record<string, number> | null = null;

// ===== FUNCIONES DE CARGA =====

export function loadIngredients(): any[] {
  if (ingredientsCache) {
    return ingredientsCache;
  }

  if (!fs.existsSync(INGREDIENTS_FILE)) {
    console.warn('⚠️ Archivo de ingredientes no encontrado. Ejecuta: npm run import-ingredients');
    return [];
  }

  try {
    const data = fs.readFileSync(INGREDIENTS_FILE, 'utf-8');
    ingredientsCache = JSON.parse(data);
    console.log(`✅ Cargados ${ingredientsCache!.length} ingredientes en memoria`);
    return ingredientsCache!;
  } catch (err) {
    console.error('❌ Error cargando ingredientes:', err);
    return [];
  }
}

export function loadIndex(): Record<string, number> {
  if (indexCache) {
    return indexCache;
  }

  if (!fs.existsSync(INDEX_FILE)) {
    console.warn('⚠️ Índice no encontrado');
    return {};
  }

  try {
    const data = fs.readFileSync(INDEX_FILE, 'utf-8');
    indexCache = JSON.parse(data);
    return indexCache!;
  } catch (err) {
    console.error('❌ Error cargando índice:', err);
    return {};
  }
}

// ===== BÚSQUEDA =====

export function searchIngredients(query: string, limit: number = 15): any[] {
  const ingredients = loadIngredients();
  const lowerQuery = query.toLowerCase();

  return ingredients
    .filter((ing: any) => 
      ing.name.toLowerCase().includes(lowerQuery) ||
      ing.id.toLowerCase().includes(lowerQuery)
    )
    .slice(0, limit);
}

export function getIngredientById(id: string): any | null {
  const ingredients = loadIngredients();
  return ingredients.find((ing: any) => ing.id === id) || null;
}

export function getIngredientsByCategory(category: string): any[] {
  const ingredients = loadIngredients();
  return ingredients.filter((ing: any) => ing.category === category);
}

export function getIngredientsByAllergen(allergen: string): any[] {
  const ingredients = loadIngredients();
  return ingredients.filter((ing: any) => 
    ing.warnings.allergens.includes(allergen)
  );
}

// ===== ESTADÍSTICAS =====

export function getStats(): any {
  const ingredients = loadIngredients();
  
  const stats = {
    total: ingredients.length,
    byCategory: {} as Record<string, number>,
    withAllergens: 0,
    allergenCounts: {} as Record<string, number>,
  };

  ingredients.forEach((ing: any) => {
    // Por categoría
    stats.byCategory[ing.category] = (stats.byCategory[ing.category] || 0) + 1;
    
    // Con alérgenos
    if (ing.warnings.allergens.length > 0) {
      stats.withAllergens++;
      
      ing.warnings.allergens.forEach((allergen: string) => {
        stats.allergenCounts[allergen] = (stats.allergenCounts[allergen] || 0) + 1;
      });
    }
  });

  return stats;
}

// ===== FILTROS AVANZADOS =====

export function filterIngredients(filters: {
  category?: string;
  maxCalories?: number;
  minProtein?: number;
  allergenFree?: string[];
  searchTerm?: string;
}): any[] {
  const ingredients = loadIngredients();

  return ingredients.filter((ing: any) => {
    // Categoría
    if (filters.category && ing.category !== filters.category) {
      return false;
    }

    // Calorías máximas
    if (filters.maxCalories && ing.nutrition.calories > filters.maxCalories) {
      return false;
    }

    // Proteína mínima
    if (filters.minProtein && ing.nutrition.protein < filters.minProtein) {
      return false;
    }

    // Sin alérgenos específicos
    if (filters.allergenFree && filters.allergenFree.length > 0) {
      const hasAllergen = filters.allergenFree.some(allergen => 
        ing.warnings.allergens.includes(allergen)
      );
      if (hasAllergen) return false;
    }

    // Término de búsqueda
    if (filters.searchTerm) {
      const lower = filters.searchTerm.toLowerCase();
      if (!ing.name.toLowerCase().includes(lower) && 
          !ing.id.toLowerCase().includes(lower)) {
        return false;
      }
    }

    return true;
  });
}

// ===== EXPORTAR PARA API =====

export default {
  loadIngredients,
  searchIngredients,
  getIngredientById,
  getIngredientsByCategory,
  getIngredientsByAllergen,
  getStats,
  filterIngredients,
};
