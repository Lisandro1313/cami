import { Ingredient } from '@/types';

// ===== INTERFAZ EXTENDIDA PARA BASE DE DATOS PROFESIONAL =====

export interface IngredientDataPro {
  // Identificación básica
  id: string;
  name: string;
  category: string;
  aliases?: string[]; // nombres alternativos
  
  // Información nutricional (por 100g o 100ml)
  nutrition: {
    calories: number; // kcal
    protein: number; // g
    carbs: number; // g
    fat: number; // g
    fiber?: number; // g
    sugar?: number; // g
    sodium?: number; // mg
    vitamins?: {
      vitaminC?: number; // mg
      vitaminA?: number; // IU
      vitaminE?: number; // mg
      vitaminK?: number; // mcg
      vitaminB6?: number; // mg
      vitaminB12?: number; // mcg
      folate?: number; // mcg
    };
    minerals?: {
      calcium?: number; // mg
      iron?: number; // mg
      magnesium?: number; // mg
      potassium?: number; // mg
      zinc?: number; // mg
      phosphorus?: number; // mg
    };
  };

  // Perfil sensorial científico (0-10)
  sensory: {
    sweetness: number;
    acidity: number;
    bitterness: number;
    umami: number;
    saltiness: number;
    astringency?: number; // taninos, sequedad
    pungency?: number; // picante
    cooling?: number; // menta, mentol
  };

  // Propiedades químicas
  chemical: {
    pH?: number; // 0-14
    waterContent?: number; // %
    alcoholContent?: number; // % vol
    volatileCompounds?: string[]; // compuestos aromáticos
    dominantAcids?: string[]; // ácido cítrico, málico, etc
    enzymes?: string[]; // enzimas presentes
    antioxidants?: string[]; // licopeno, carotenos, etc
  };

  // Aromas y sabores dominantes
  aromas: {
    primary: string[]; // citrus, herbal, fruity, etc
    secondary: string[];
    intensity: number; // 0-10
    descriptors: string[]; // "floral", "terroso", "ahumado"
  };

  // Información de cocina
  culinary: {
    defaultUnit: string; // ml, g, unidad, etc
    cookingMethods: string[]; // grill, sauté, raw, etc
    optimalTemp?: {
      min: number; // °C
      max: number; // °C
    };
    shelfLife?: {
      fresh: number; // días
      refrigerated?: number; // días
      frozen?: number; // meses
    };
    preparationTips?: string[];
  };

  // Incompatibilidades y alergias
  warnings: {
    allergens: string[]; // lactose, gluten, nuts, shellfish, etc
    incompatibleWith: string[]; // ingredientes que NO mezclar
    chemicalReactions?: string[]; // "corta con ácidos", "oxida con hierro"
    healthWarnings?: string[]; // "alto en sodio", "evitar en embarazo"
  };

  // Maridajes y combinaciones
  pairings: {
    excellentWith: string[]; // ingredientes que combinan muy bien
    goodWith: string[];
    avoidWith: string[]; // mejor evitar mezclar
    classicCombinations: string[]; // "vodka + lima", "tomate + albahaca"
  };

  // Precio y disponibilidad (USD)
  economics: {
    avgPricePerKg?: number; // USD
    avgPricePerLiter?: number; // USD
    avgPricePerUnit?: number; // USD
    seasonality?: string[]; // meses de temporada
    availability: 'common' | 'seasonal' | 'rare' | 'exotic';
    origin?: string[]; // países de origen
  };

  // Textura y apariencia
  physical: {
    color: string;
    opacity: 'transparent' | 'translucent' | 'opaque';
    texture: string; // "cremoso", "crujiente", "jugoso"
    viscosity?: 'thin' | 'medium' | 'thick' | 'syrupy';
    mouthfeel: string;
  };

  // Datos científicos adicionales
  science: {
    botanicalName?: string;
    family?: string;
    bioactiveCompounds?: string[];
    glycemicIndex?: number;
    glycemicLoad?: number;
    caloriesPerServing?: number;
  };
}

// ===== BASE DE DATOS PROFESIONAL =====

export const ingredientsProDatabase: Record<string, IngredientDataPro> = {
  
  // ===== AJO (GARLIC) =====
  garlic: {
    id: 'garlic',
    name: 'Ajo',
    category: 'spice',
    aliases: ['garlic', 'ajo fresco', 'allium'],
    
    nutrition: {
      calories: 149,
      protein: 6.4,
      carbs: 33,
      fat: 0.5,
      fiber: 2.1,
      sugar: 1,
      sodium: 17,
      vitamins: {
        vitaminC: 31.2,
        vitaminB6: 1.2,
      },
      minerals: {
        calcium: 181,
        iron: 1.7,
        magnesium: 25,
        potassium: 401,
        zinc: 1.2,
        phosphorus: 153,
      },
    },

    sensory: {
      sweetness: 1,
      acidity: 1,
      bitterness: 2,
      umami: 4,
      saltiness: 0,
      astringency: 3,
      pungency: 9, // muy picante cuando crudo
    },

    chemical: {
      pH: 5.8,
      waterContent: 59,
      volatileCompounds: ['alicina', 'dialil disulfuro', 'dialil trisulfuro'],
      dominantAcids: ['ácido málico'],
      enzymes: ['alinasa'],
      antioxidants: ['alicina', 'selenio'],
    },

    aromas: {
      primary: ['spicy', 'pungent', 'sulfurous'],
      secondary: ['earthy', 'sweet (when roasted)'],
      intensity: 9,
      descriptors: ['penetrante', 'sulfuroso', 'picante', 'terroso cuando cocido', 'dulce cuando asado'],
    },

    culinary: {
      defaultUnit: 'diente',
      cookingMethods: ['raw', 'roasted', 'sautéed', 'confit', 'grilled'],
      optimalTemp: {
        min: 120,
        max: 180, // se quema fácilmente
      },
      shelfLife: {
        fresh: 60, // 2 meses en lugar fresco
        refrigerated: 90,
      },
      preparationTips: [
        'Picar y dejar reposar 10 min activa alicina',
        'Cocinar a fuego bajo evita amargor',
        'Asado se vuelve dulce y cremoso',
        'Nunca quemar (se vuelve muy amargo)',
      ],
    },

    warnings: {
      allergens: [],
      incompatibleWith: ['chocolate', 'leche fresca', 'dulces delicados'],
      chemicalReactions: [
        'Reacciona con cobre/hierro (tonos verdes)',
        'Muy aromático - domina sabores sutiles',
      ],
      healthWarnings: [
        'Anticoagulante natural - cuidado con medicamentos',
        'Puede causar mal aliento persistente',
        'Irritante gástrico en exceso',
      ],
    },

    pairings: {
      excellentWith: ['aceite de oliva', 'limón', 'perejil', 'tomate', 'carne', 'pescado', 'mantequilla'],
      goodWith: ['vino blanco', 'vinagre', 'cebolla', 'jengibre', 'chile'],
      avoidWith: ['chocolate', 'vainilla', 'frutas dulces', 'leche'],
      classicCombinations: [
        'ajo + aceite de oliva + perejil (chimichurri)',
        'ajo + mantequilla (ajo mantequilla)',
        'ajo + limón + hierbas',
      ],
    },

    economics: {
      avgPricePerKg: 8.0,
      avgPricePerUnit: 0.15, // por diente
      seasonality: ['todo el año'],
      availability: 'common',
      origin: ['China', 'India', 'España', 'Argentina'],
    },

    physical: {
      color: 'blanco cremoso con piel rosada/blanca',
      opacity: 'opaque',
      texture: 'firme, jugoso cuando fresco',
      mouthfeel: 'picante, astringente crudo / suave y cremoso asado',
    },

    science: {
      botanicalName: 'Allium sativum',
      family: 'Amaryllidaceae',
      bioactiveCompounds: ['alicina', 'ajoeno', 'compuestos organosulfurados'],
      glycemicIndex: 30, // bajo
    },
  },

  // ===== TOMATE (TOMATO) =====
  tomato: {
    id: 'tomato',
    name: 'Tomate',
    category: 'vegetable',
    aliases: ['tomato', 'jitomate'],
    
    nutrition: {
      calories: 18,
      protein: 0.9,
      carbs: 3.9,
      fat: 0.2,
      fiber: 1.2,
      sugar: 2.6,
      sodium: 5,
      vitamins: {
        vitaminC: 13.7,
        vitaminA: 833, // IU
        vitaminK: 7.9,
        vitaminE: 0.54,
        folate: 15,
      },
      minerals: {
        potassium: 237,
        calcium: 10,
        magnesium: 11,
        phosphorus: 24,
        iron: 0.27,
      },
    },

    sensory: {
      sweetness: 4,
      acidity: 6,
      bitterness: 0,
      umami: 7, // alto en glutamato natural
      saltiness: 0,
      astringency: 1,
    },

    chemical: {
      pH: 4.3, // ácido
      waterContent: 95,
      volatileCompounds: ['hexanal', 'cis-3-hexenal', 'geraniol'],
      dominantAcids: ['ácido cítrico', 'ácido málico'],
      antioxidants: ['licopeno', 'betacaroteno', 'vitamina C'],
    },

    aromas: {
      primary: ['fruity', 'earthy', 'green'],
      secondary: ['sweet', 'herbal'],
      intensity: 6,
      descriptors: ['fresco', 'vegetal', 'dulce-ácido', 'herbáceo'],
    },

    culinary: {
      defaultUnit: 'unidad',
      cookingMethods: ['raw', 'roasted', 'grilled', 'sautéed', 'stewed', 'confit'],
      optimalTemp: {
        min: 60,
        max: 200,
      },
      shelfLife: {
        fresh: 7,
        refrigerated: 14,
      },
      preparationTips: [
        'No refrigerar para mejor sabor',
        'Cocinar aumenta licopeno biodisponible',
        'Sal extrae agua y concentra sabor',
        'Asar intensifica dulzor',
      ],
    },

    warnings: {
      allergens: ['nightshade (solanáceas)'],
      incompatibleWith: [], // muy versátil
      chemicalReactions: [
        'Ácido - corta lácteos',
        'Mancha superficies porosas',
      ],
      healthWarnings: [
        'Puede causar acidez estomacal',
        'Alcaloides en tomates verdes (tomatina)',
      ],
    },

    pairings: {
      excellentWith: ['albahaca', 'mozzarella', 'aceite de oliva', 'ajo', 'cebolla', 'orégano'],
      goodWith: ['aguacate', 'pepino', 'queso', 'huevo', 'pasta'],
      avoidWith: ['leche directa (se corta)', 'gelatina'],
      classicCombinations: [
        'tomate + mozzarella + albahaca (caprese)',
        'tomate + cebolla + cilantro (pico de gallo)',
        'tomate + ajo + aceite de oliva (salsa pomodoro)',
      ],
    },

    economics: {
      avgPricePerKg: 3.5,
      avgPricePerUnit: 0.5,
      seasonality: ['verano', 'otoño'],
      availability: 'common',
      origin: ['México', 'Italia', 'España', 'China', 'Turquía'],
    },

    physical: {
      color: 'rojo brillante (maduro)',
      opacity: 'translucent',
      texture: 'jugoso, carnoso',
      mouthfeel: 'refrescante, jugoso, ligeramente ácido',
    },

    science: {
      botanicalName: 'Solanum lycopersicum',
      family: 'Solanaceae',
      bioactiveCompounds: ['licopeno', 'naringenina', 'ácido clorogénico'],
      glycemicIndex: 15, // muy bajo
      glycemicLoad: 1,
    },
  },

  // ===== VODKA =====
  vodka: {
    id: 'vodka',
    name: 'Vodka',
    category: 'spirit',
    aliases: ['vodka', 'wodka'],
    
    nutrition: {
      calories: 231, // por 100ml
      protein: 0,
      carbs: 0,
      fat: 0,
      fiber: 0,
      sugar: 0,
      sodium: 0,
    },

    sensory: {
      sweetness: 0,
      acidity: 0,
      bitterness: 0,
      umami: 0,
      saltiness: 0,
      pungency: 7, // quemazón alcohólica
    },

    chemical: {
      pH: 6.8, // casi neutro
      waterContent: 60,
      alcoholContent: 40, // típico
      volatileCompounds: ['etanol', 'trazas de esteres'],
    },

    aromas: {
      primary: ['neutral', 'alcohol'],
      secondary: ['grain (si es de granos)', 'potato (si es de papa)'],
      intensity: 3,
      descriptors: ['neutro', 'limpio', 'alcoholico', 'suave'],
    },

    culinary: {
      defaultUnit: 'ml',
      cookingMethods: ['mixed', 'chilled', 'flamed'],
      optimalTemp: {
        min: -18, // freezer
        max: 4, // refrigerado
      },
      shelfLife: {
        fresh: 3650, // años si está sellado
      },
      preparationTips: [
        'Servir muy frío',
        'No congela por alto alcohol',
        'Base neutral para cócteles',
        'Calidad mejora con destilaciones múltiples',
      ],
    },

    warnings: {
      allergens: ['puede contener gluten si es de trigo/centeno'],
      incompatibleWith: ['leche (puede cortarse)', 'jugos muy ácidos sin balance'],
      chemicalReactions: [
        'Desnaturaliza proteínas',
        'Disuelve grasas',
        'Flamable',
      ],
      healthWarnings: [
        'Alcohol - consumo responsable',
        'No mezclar con medicamentos',
        'Deshidrata',
        '~97 kcal por shot (44ml)',
      ],
    },

    pairings: {
      excellentWith: ['jugo de lima', 'jugo de limón', 'soda', 'tónica', 'jugos de frutas'],
      goodWith: ['licores', 'vermut', 'bitter'],
      avoidWith: ['leche pura', 'bebidas muy dulces sin ácido'],
      classicCombinations: [
        'vodka + lima + azúcar (caipiroska)',
        'vodka + jugo de tomate (bloody mary)',
        'vodka + tónica + lima (vodka tonic)',
      ],
    },

    economics: {
      avgPricePerLiter: 15.0, // vodka estándar
      availability: 'common',
      origin: ['Rusia', 'Polonia', 'Suecia', 'USA'],
    },

    physical: {
      color: 'transparente',
      opacity: 'transparent',
      texture: 'líquido, viscosidad baja',
      viscosity: 'thin',
      mouthfeel: 'quemazón alcohólica, limpio',
    },

    science: {
      bioactiveCompounds: ['etanol'],
      caloriesPerServing: 97, // por shot 44ml
    },
  },

  // ===== LIMÓN (LEMON) =====
  lemon: {
    id: 'lemon',
    name: 'Limón',
    category: 'fresh',
    aliases: ['lemon', 'citrus lemon'],
    
    nutrition: {
      calories: 29,
      protein: 1.1,
      carbs: 9.3,
      fat: 0.3,
      fiber: 2.8,
      sugar: 2.5,
      sodium: 2,
      vitamins: {
        vitaminC: 53, // muy alto
        vitaminB6: 0.08,
        folate: 11,
      },
      minerals: {
        potassium: 138,
        calcium: 26,
        magnesium: 8,
        iron: 0.6,
      },
    },

    sensory: {
      sweetness: 1,
      acidity: 9, // muy ácido
      bitterness: 3, // en cáscara
      umami: 0,
      saltiness: 0,
      astringency: 4,
    },

    chemical: {
      pH: 2.3, // muy ácido
      waterContent: 89,
      volatileCompounds: ['limoneno', 'citral', 'alfa-pineno', 'beta-pineno'],
      dominantAcids: ['ácido cítrico (5-6%)', 'ácido ascórbico'],
    },

    aromas: {
      primary: ['citrus', 'fresh', 'zesty'],
      secondary: ['floral', 'herbaceous'],
      intensity: 8,
      descriptors: ['cítrico', 'fresco', 'ácido', 'penetrante', 'limpio'],
    },

    culinary: {
      defaultUnit: 'unidad',
      cookingMethods: ['juice', 'zest', 'sliced', 'candied', 'preserved'],
      shelfLife: {
        fresh: 21, // 3 semanas temperatura ambiente
        refrigerated: 42, // 6 semanas
      },
      preparationTips: [
        'Rodar antes de exprimir = más jugo',
        'Microondas 10 seg = más fácil exprimir',
        'Cáscara = aceites esenciales intensos',
        'Parte blanca (pith) = amarga',
        'Jugo = 30-40ml por limón promedio',
      ],
    },

    warnings: {
      allergens: ['citrus allergy (raro)'],
      incompatibleWith: ['leche (la corta)', 'gelatina (inhibe cuaje)'],
      chemicalReactions: [
        'Ácido fuerte - corta lácteos',
        'Desnaturaliza proteínas',
        'Oxida manzanas/aguacate (pero también previene)',
        'Blanquea superficies',
      ],
      healthWarnings: [
        'Erosiona esmalte dental',
        'Fotosensibilizante en piel',
        'Irritante gástrico en exceso',
      ],
    },

    pairings: {
      excellentWith: ['pescado', 'mariscos', 'pollo', 'té', 'agua', 'menta', 'jengibre'],
      goodWith: ['ajo', 'hierbas', 'aceite de oliva', 'aguacate', 'fresas'],
      avoidWith: ['leche', 'nata', 'gelatina cruda'],
      classicCombinations: [
        'limón + menta + azúcar (mojito base)',
        'limón + ajo + aceite (aderezo)',
        'limón + jengibre + miel (té medicinal)',
      ],
    },

    economics: {
      avgPricePerKg: 2.5,
      avgPricePerUnit: 0.30,
      seasonality: ['invierno', 'primavera'],
      availability: 'common',
      origin: ['Argentina', 'España', 'México', 'Italia', 'India'],
    },

    physical: {
      color: 'amarillo brillante',
      opacity: 'translucent',
      texture: 'jugoso, pulpa fibrosa',
      mouthfeel: 'ácido intenso, astringente, refrescante',
    },

    science: {
      botanicalName: 'Citrus limon',
      family: 'Rutaceae',
      bioactiveCompounds: ['ácido cítrico', 'limoneno', 'hesperidina', 'eriocitrina'],
      glycemicIndex: 20,
    },
  },

};

// ===== FUNCIONES DE BÚSQUEDA =====

export function searchIngredientPro(query: string): IngredientDataPro[] {
  const lowerQuery = query.toLowerCase();
  return Object.values(ingredientsProDatabase)
    .filter(ing => 
      ing.name.toLowerCase().includes(lowerQuery) ||
      ing.id.toLowerCase().includes(lowerQuery) ||
      ing.aliases?.some(alias => alias.toLowerCase().includes(lowerQuery))
    )
    .slice(0, 15);
}

export function getIngredientPro(id: string): IngredientDataPro | undefined {
  return ingredientsProDatabase[id];
}

export function checkIncompatibility(ing1Id: string, ing2Id: string): string | null {
  const ing1 = ingredientsProDatabase[ing1Id];
  const ing2 = ingredientsProDatabase[ing2Id];
  
  if (!ing1 || !ing2) return null;
  
  // Verificar incompatibilidades directas
  if (ing1.warnings.incompatibleWith.includes(ing2.name) || 
      ing1.warnings.incompatibleWith.includes(ing2Id)) {
    return `⚠️ ${ing1.name} es incompatible con ${ing2.name}`;
  }
  
  if (ing2.warnings.incompatibleWith.includes(ing1.name) || 
      ing2.warnings.incompatibleWith.includes(ing1Id)) {
    return `⚠️ ${ing2.name} es incompatible con ${ing1.name}`;
  }
  
  return null;
}

export function getAllAllergens(ingredientIds: string[]): string[] {
  const allergens = new Set<string>();
  
  ingredientIds.forEach(id => {
    const ing = ingredientsProDatabase[id];
    if (ing) {
      ing.warnings.allergens.forEach(a => allergens.add(a));
    }
  });
  
  return Array.from(allergens);
}

export function calculateNutrition(ingredientId: string, amount: number, unit: string): any {
  const ing = ingredientsProDatabase[ingredientId];
  if (!ing) return null;
  
  // Convertir a 100g/100ml base
  let factor = amount / 100;
  
  if (unit === 'diente' && ingredientId === 'garlic') {
    factor = (amount * 4) / 100; // 1 diente ≈ 4g
  } else if (unit === 'unidad') {
    // Aproximaciones comunes
    if (ingredientId === 'lemon') factor = (amount * 60) / 100; // 1 limón ≈ 60g
    if (ingredientId === 'tomato') factor = (amount * 120) / 100; // 1 tomate ≈ 120g
  }
  
  return {
    calories: ing.nutrition.calories * factor,
    protein: ing.nutrition.protein * factor,
    carbs: ing.nutrition.carbs * factor,
    fat: ing.nutrition.fat * factor,
  };
}
