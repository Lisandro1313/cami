/**
 * Script de Importación Masiva desde USDA FoodData Central
 * 
 * Descarga datos de USDA y los convierte al formato CAMI
 * usando el motor de transformación sensorial
 */

import fs from 'fs';
import path from 'path';
import { transformToCamiIngredient, UsdaRecord } from '../lib/usda-to-cami';

// ===== CONFIGURACIÓN =====
const USDA_API_KEY = process.env.USDA_API_KEY || 'CLAVE_ELIMINADA';
const USDA_BASE_URL = 'https://api.nal.usda.gov/fdc/v1';
const OUTPUT_DIR = path.join(process.cwd(), 'data');
const BATCH_SIZE = 50;
const MAX_INGREDIENTS = 2000;

// ===== INTERFACES =====

interface USDANutrient {
  nutrientId: number;
  nutrientName: string;
  value: number;
  unitName: string;
}

interface USDAFood {
  fdcId: number;
  description: string;
  dataType: string;
  foodCategory?: string;
  foodNutrients?: USDANutrient[];
  ingredients?: string;
}

interface USDASearchResult {
  foods: USDAFood[];
  totalHits: number;
  currentPage: number;
  totalPages: number;
}

// ===== MAPEO DE NUTRIENTES USDA =====
const NUTRIENT_MAP: Record<number, string> = {
  1008: 'calories',      // Energy (kcal)
  1003: 'protein',       // Protein
  1005: 'carbs',         // Carbohydrate
  1004: 'fat',           // Total lipid (fat)
  1079: 'fiber',         // Fiber, total dietary
  2000: 'sugar',         // Sugars, total
  1093: 'sodium',        // Sodium, Na
  1162: 'vitaminC',      // Vitamin C
  1106: 'vitaminA',      // Vitamin A, IU
  1109: 'vitaminE',      // Vitamin E
  1183: 'vitaminK',      // Vitamin K
  1175: 'vitaminB6',     // Vitamin B-6
  1178: 'vitaminB12',    // Vitamin B-12
  1177: 'folate',        // Folate, total
  1087: 'calcium',       // Calcium, Ca
  1089: 'iron',          // Iron, Fe
  1090: 'magnesium',     // Magnesium, Mg
  1092: 'potassium',     // Potassium, K
  1095: 'zinc',          // Zinc, Zn
  1091: 'phosphorus',    // Phosphorus, P
};

// ===== MAPEO DE CATEGORÍAS =====
const CATEGORY_MAP: Record<string, string> = {
  'Vegetables': 'vegetable',
  'Fruits': 'fresh',
  'Beverages': 'mixer',
  'Spices and Herbs': 'spice',
  'Dairy and Egg Products': 'other',
  'Alcoholic Beverages': 'spirit',
  'Fats and Oils': 'other',
  'Poultry Products': 'protein',
  'Beef Products': 'protein',
  'Pork Products': 'protein',
  'Finfish and Shellfish Products': 'protein',
  'Legumes': 'vegetable',
  'Nut and Seed Products': 'garnish',
  'Sweets': 'mixer',
  'Soups, Sauces, and Gravies': 'sauce',
};

// ===== FUNCIONES DE IMPORTACIÓN =====

async function fetchFoods(query: string, pageNumber: number = 1): Promise<USDASearchResult> {
  const url = `${USDA_BASE_URL}/foods/search?api_key=${USDA_API_KEY}&query=${encodeURIComponent(query)}&pageSize=${BATCH_SIZE}&pageNumber=${pageNumber}&dataType=Survey%20(FNDDS),Foundation,SR%20Legacy`;
  
  // Retry logic para rate limiting
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const response = await fetch(url);
      
      if (response.status === 429) {
        // Rate limited - esperar más tiempo
        const waitTime = (attempt + 1) * 10000; // 10s, 20s, 30s
        console.log(`   ⏳ Rate limited, esperando ${waitTime/1000}s...`);
        await new Promise(resolve => setTimeout(resolve, waitTime));
        continue;
      }
      
      if (!response.ok) {
        throw new Error(`USDA API error: ${response.status} ${response.statusText}`);
      }
      
      return await response.json();
    } catch (error) {
      if (attempt === 2) throw error;
      await new Promise(resolve => setTimeout(resolve, 5000));
    }
  }
  
  throw new Error('Max retries reached');
}

async function fetchFoodDetails(fdcId: number): Promise<USDAFood> {
  const url = `${USDA_BASE_URL}/food/${fdcId}?api_key=${USDA_API_KEY}`;
  
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(`USDA API error: ${response.status} ${response.statusText}`);
  }
  
  return await response.json();
}

function convertUSDAToCAMI(usdaFood: USDAFood): any {
  // Extraer nutrientes
  const nutrition: any = {
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
    vitamins: {},
    minerals: {},
  };

  if (usdaFood.foodNutrients) {
    usdaFood.foodNutrients.forEach((nutrient: USDANutrient) => {
      const mappedName = NUTRIENT_MAP[nutrient.nutrientId];
      if (mappedName) {
        // Vitaminas y minerales van en sub-objetos
        if (['vitaminC', 'vitaminA', 'vitaminE', 'vitaminK', 'vitaminB6', 'vitaminB12', 'folate'].includes(mappedName)) {
          nutrition.vitamins[mappedName] = nutrient.value;
        } else if (['calcium', 'iron', 'magnesium', 'potassium', 'zinc', 'phosphorus'].includes(mappedName)) {
          nutrition.minerals[mappedName] = nutrient.value;
        } else {
          nutrition[mappedName] = nutrient.value;
        }
      }
    });
  }

  // Determinar categoría
  const category = CATEGORY_MAP[usdaFood.foodCategory || ''] || 'other';

  // Generar ID único
  const id = usdaFood.description
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_|_$/g, '');

  // Estimar perfil sensorial básico (se puede mejorar con ML)
  const sensory = estimateSensoryProfile(usdaFood, nutrition);

  return {
    id,
    name: usdaFood.description,
    category,
    fdcId: usdaFood.fdcId,
    nutrition,
    sensory,
    aromas: {
      primary: [],
      secondary: [],
      intensity: 5,
      descriptors: [],
    },
    culinary: {
      defaultUnit: 'g',
      cookingMethods: [],
      shelfLife: {
        fresh: 7,
      },
    },
    warnings: {
      allergens: detectAllergens(usdaFood.description),
      incompatibleWith: [],
      chemicalReactions: [],
      healthWarnings: [],
    },
    economics: {
      availability: 'common',
      origin: [],
    },
    physical: {
      color: '',
      opacity: 'opaque',
      texture: '',
      mouthfeel: '',
    },
    source: 'USDA',
    lastUpdated: new Date().toISOString(),
  };
}

function estimateSensoryProfile(food: USDAFood, nutrition: any): any {
  const name = food.description.toLowerCase();
  
  // Estimaciones básicas basadas en nutrientes y nombre
  const sensory = {
    sweetness: 0,
    acidity: 0,
    bitterness: 0,
    umami: 0,
    saltiness: 0,
  };

  // Dulzor correlaciona con azúcares
  if (nutrition.sugar) {
    sensory.sweetness = Math.min(10, (nutrition.sugar / 10) * 10);
  }

  // Frutas tienden a ser dulces y ácidas
  if (name.includes('fruit') || name.includes('berry') || name.includes('citrus')) {
    sensory.sweetness = Math.max(sensory.sweetness, 5);
    sensory.acidity = 6;
  }

  // Cítricos muy ácidos
  if (name.includes('lemon') || name.includes('lime') || name.includes('citrus')) {
    sensory.acidity = 9;
  }

  // Vegetales verdes tienden a amargor
  if (name.includes('spinach') || name.includes('kale') || name.includes('arugula')) {
    sensory.bitterness = 6;
  }

  // Proteínas alto umami
  if (food.foodCategory?.includes('Meat') || food.foodCategory?.includes('Poultry') || 
      food.foodCategory?.includes('Fish') || name.includes('cheese')) {
    sensory.umami = 7;
  }

  // Tomate alto umami
  if (name.includes('tomato')) {
    sensory.umami = 7;
    sensory.acidity = 5;
  }

  // Sodio = salinidad
  if (nutrition.sodium && nutrition.sodium > 100) {
    sensory.saltiness = Math.min(10, (nutrition.sodium / 500) * 10);
  }

  return sensory;
}

function detectAllergens(description: string): string[] {
  const allergens: string[] = [];
  const lower = description.toLowerCase();

  const allergenKeywords: Record<string, string[]> = {
    'milk': ['milk', 'dairy', 'cheese', 'cream', 'butter', 'lactose'],
    'eggs': ['egg'],
    'fish': ['fish', 'salmon', 'tuna', 'cod'],
    'shellfish': ['shrimp', 'crab', 'lobster', 'shellfish'],
    'tree nuts': ['almond', 'walnut', 'cashew', 'pecan', 'pistachio', 'hazelnut'],
    'peanuts': ['peanut'],
    'wheat': ['wheat', 'flour'],
    'soy': ['soy', 'soybean'],
  };

  Object.entries(allergenKeywords).forEach(([allergen, keywords]) => {
    if (keywords.some(keyword => lower.includes(keyword))) {
      allergens.push(allergen);
    }
  });

  return allergens;
}

// ===== FUNCIÓN PRINCIPAL =====

async function importUSDAData() {
  console.log('🚀 Iniciando importación masiva desde USDA...\n');

  // Crear directorio de salida
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  const allIngredients: any[] = [];
  let totalImported = 0;

  // Categorías a importar
  const categories = [
    'vegetables',
    'fruits',
    'meat',
    'fish',
    'dairy',
    'grains',
    'herbs',
    'spices',
    'beverages',
    'nuts',
    'legumes',
    'oils',
    'sauces',
  ];

  for (const category of categories) {
    console.log(`\n📂 Importando categoría: ${category}`);
    
    try {
      let pageNumber = 1;
      let hasMore = true;

      while (hasMore && totalImported < MAX_INGREDIENTS) {
        console.log(`   Página ${pageNumber}...`);
        
        const result = await fetchFoods(category, pageNumber);
        
        if (!result.foods || result.foods.length === 0) {
          hasMore = false;
          break;
        }

        for (const food of result.foods) {
          try {
            // Transformar directamente a CAMI ingredient
            const camiIngredient = transformToCamiIngredient({
              fdcId: food.fdcId,
              description: food.description,
              foodCategory: food.foodCategory,
              foodNutrients: food.foodNutrients?.map(n => ({
                nutrient: { name: n.nutrientName, unitName: n.unitName },
                amount: n.value,
              })),
            });
            
            // Solo agregar si pasó el filtro
            if (camiIngredient) {
              allIngredients.push(camiIngredient);
              totalImported++;

              if (totalImported % 100 === 0) {
                console.log(`   ✅ ${totalImported} ingredientes importados...`);
              }

              if (totalImported >= MAX_INGREDIENTS) {
                hasMore = false;
                break;
              }
            }
          } catch (err) {
            console.error(`   ⚠️ Error procesando ${food.description}:`, err);
          }
        }

        pageNumber++;
        hasMore = pageNumber <= result.totalPages;

        // Rate limiting - evitar saturar la API (aumentado a 2 segundos)
        await new Promise(resolve => setTimeout(resolve, 2000));
      }
    } catch (err) {
      console.error(`❌ Error en categoría ${category}:`, err);
      // Esperar más tiempo antes de la siguiente categoría
      await new Promise(resolve => setTimeout(resolve, 5000));
    }
  }

  // Guardar resultados
  console.log(`\n💾 Guardando ${allIngredients.length} ingredientes...`);

  // Guardar como JSON
  const jsonPath = path.join(OUTPUT_DIR, 'ingredients-usda.json');
  fs.writeFileSync(jsonPath, JSON.stringify(allIngredients, null, 2));

  // Guardar índice por ID
  const indexPath = path.join(OUTPUT_DIR, 'ingredients-index.json');
  const index = allIngredients.reduce((acc, ing) => {
    acc[ing.id] = ing.fdcId;
    return acc;
  }, {});
  fs.writeFileSync(indexPath, JSON.stringify(index, null, 2));

  console.log(`\n✨ Importación completada!`);
  console.log(`📊 Total ingredientes: ${allIngredients.length}`);
  console.log(`📁 Archivo: ${jsonPath}`);
  console.log(`📇 Índice: ${indexPath}`);
  
  // Estadísticas
  const stats = {
    total: allIngredients.length,
    byCulinaryCategory: {} as Record<string, number>,
    byRegion: {} as Record<string, number>,
    withCompatibilities: allIngredients.filter((i: any) => i.bestCombinations?.length > 0).length,
    withConflicts: allIngredients.filter((i: any) => i.badCombinations?.length > 0).length,
    withReactions: allIngredients.filter((i: any) => i.reactions?.length > 0).length,
  };

  allIngredients.forEach((ing: any) => {
    // Por categoría culinaria
    if (ing.culinaryCategory) {
      stats.byCulinaryCategory[ing.culinaryCategory] = 
        (stats.byCulinaryCategory[ing.culinaryCategory] || 0) + 1;
    }
    
    // Por región
    if (ing.regionalTags) {
      ing.regionalTags.forEach((tag: string) => {
        stats.byRegion[tag] = (stats.byRegion[tag] || 0) + 1;
      });
    }
  });

  console.log(`\n📈 Estadísticas Culinarias:`);
  console.log(`   Total ingredientes: ${stats.total}`);
  console.log(`   Categorías culinarias:`, stats.byCulinaryCategory);
  console.log(`   Tags regionales:`, stats.byRegion);
  console.log(`   Con compatibilidades: ${stats.withCompatibilities}`);
  console.log(`   Con conflictos detectados: ${stats.withConflicts}`);
  console.log(`   Con reacciones químicas: ${stats.withReactions}`);
}

// ===== EJECUTAR =====

if (require.main === module) {
  importUSDAData()
    .then(() => {
      console.log('\n✅ Script completado exitosamente');
      process.exit(0);
    })
    .catch((err) => {
      console.error('\n❌ Error fatal:', err);
      process.exit(1);
    });
}

export { importUSDAData, convertUSDAToCAMI };
