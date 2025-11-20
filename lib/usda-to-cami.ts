/**
 * CAMI Sensory Layer - USDA to Culinary Ingredient Transformer
 * 
 * Convierte registros USDA nutricionales en ingredientes CAMI
 * con perfiles sensoriales, compatibilidades y reglas químicas
 */

// ===== TIPOS =====

export interface UsdaRecord {
  fdcId: number;
  description: string;
  foodCategory?: string;
  foodNutrients?: Array<{
    nutrient: { name: string; unitName: string };
    amount: number;
  }>;
  brandOwner?: string;
  ingredients?: string;
}

export interface CamiIngredient {
  id: string;
  name: string;
  fdcId?: number;
  category: string;
  subCategory?: string;
  
  // Perfil sensorial
  flavorProfile: {
    primary: string[];
    secondary: string[];
  };
  aroma: string[];
  intensity: number; // 1-5
  texture: string[];
  
  // Usos culinarios
  uses: string[]; // ["cocina", "cocteleria"]
  culinaryRegions: string[];
  commonTechniques: string[];
  
  // Compatibilidades
  bestCombinations: string[];
  badCombinations: string[];
  
  // Reglas de maridaje
  pairingRules: {
    acid?: string;
    fat?: string;
    salt?: string;
    sweet?: string;
    bitter?: string;
    umami?: string;
    aromatic?: string;
  };
  
  // Notas técnicas
  technicalNotes: string;
  
  // Nutricionales (opcional, para cálculos)
  nutrients?: {
    calories?: number;
    protein?: number;
    fat?: number;
    carbs?: number;
    sugar?: number;
    sodium?: number;
    alcohol?: number;
  };
}

// ===== PATRONES DE FILTRADO =====

const EXCLUDED_PATTERNS = [
  // Comidas preparadas
  /\b(meal|prepared|frozen|canned|packaged|ready-to-eat|fast food)\b/i,
  /\b(snack|cookie|cake|pie|pastry|dessert|candy)\b/i,
  /\b(sandwich|burger|pizza|taco|burrito)\b/i,
  
  // Productos procesados
  /\b(cereal|granola|bar|mix|blend|fortified)\b/i,
  /\b(infant|baby|formula|supplement)\b/i,
  
  // Marcas comerciales
  /\b(brand|trademark|®|™)\b/i,
  
  // Demasiado específicos
  /\b(cooked|fried|boiled|baked|grilled|roasted|steamed)\b/i,
  /\b(with|without|low|reduced|fat-free|sugar-free)\b/i,
];

// ===== CATEGORIZACIÓN =====

const CATEGORY_PATTERNS: Record<string, RegExp[]> = {
  'spirits': [
    /\b(vodka|gin|rum|whiskey|whisky|tequila|mezcal|brandy|cognac)\b/i,
    /\b(bourbon|scotch|rye)\b/i,
  ],
  'liqueurs': [
    /\b(liqueur|amaretto|bailey|kahlua|triple sec|cointreau)\b/i,
    /\b(vermouth|campari|aperol|fernet)\b/i,
  ],
  'citrus': [
    /\b(lemon|lime|orange|grapefruit|tangerine|mandarin)\b/i,
    /\b(citrus|bergamot|yuzu)\b/i,
  ],
  'herbs-fresh': [
    /\b(basil|cilantro|parsley|mint|rosemary|thyme|oregano|sage)\b/i,
    /\b(dill|tarragon|chive|marjoram)\b/i,
  ],
  'alliums': [
    /\b(garlic|onion|shallot|leek|scallion|chive)\b/i,
  ],
  'dairy': [
    /\b(milk|cream|cheese|butter|yogurt|sour cream)\b/i,
  ],
  'meats': [
    /\b(beef|pork|chicken|turkey|lamb|veal|duck)\b/i,
    /\b(steak|chop|breast|thigh|wing|leg)\b/i,
  ],
  'seafood': [
    /\b(fish|salmon|tuna|cod|shrimp|lobster|crab|oyster)\b/i,
    /\b(clam|mussel|scallop|squid|octopus)\b/i,
  ],
  'vegetables': [
    /\b(tomato|carrot|potato|celery|pepper|cucumber|lettuce)\b/i,
    /\b(spinach|kale|broccoli|cauliflower|zucchini|eggplant)\b/i,
  ],
  'fruits': [
    /\b(apple|pear|banana|berry|cherry|grape|peach|plum)\b/i,
    /\b(mango|pineapple|papaya|kiwi|melon|watermelon)\b/i,
  ],
  'spices': [
    /\b(pepper|salt|cumin|coriander|paprika|chili|cayenne)\b/i,
    /\b(cinnamon|nutmeg|clove|cardamom|ginger|turmeric)\b/i,
  ],
  'bitters': [
    /\b(bitters|angostura|peychaud|orange bitters)\b/i,
  ],
  'syrups': [
    /\b(syrup|simple syrup|grenadine|honey|agave)\b/i,
  ],
  'juices': [
    /\b(juice|nectar)\b/i,
  ],
  'mixers': [
    /\b(soda|tonic|cola|ginger ale|club soda|sparkling)\b/i,
  ],
};

// ===== HEURÍSTICAS SENSORIALES =====

function estimateFlavorFromNutrients(nutrients: CamiIngredient['nutrients'] = {}): string[] {
  const profile: string[] = [];
  const { sugar = 0, fat = 0, sodium = 0, protein = 0, alcohol = 0 } = nutrients;
  
  if (sugar > 10) profile.push('sweet');
  if (sodium > 300) profile.push('salty');
  if (protein > 15) profile.push('umami');
  if (fat > 10) profile.push('fatty', 'creamy');
  if (alcohol > 20) profile.push('alcoholic', 'warming');
  
  return profile;
}

function estimateIntensity(name: string, nutrients: CamiIngredient['nutrients'] = {}): number {
  const lower = name.toLowerCase();
  
  // Muy intensos (5)
  if (/extract|essence|concentrate|pure|strong/.test(lower)) return 5;
  if (/garlic|onion|fernet|campari|vinegar|hot sauce/.test(lower)) return 5;
  
  // Intensos (4)
  if ((nutrients.sodium || 0) > 500) return 4;
  if (/pepper|chili|ginger|mustard|horseradish/.test(lower)) return 4;
  if (/whiskey|rum|gin|tequila/.test(lower)) return 4;
  
  // Moderados (3)
  if ((nutrients.sugar || 0) > 15) return 3;
  if (/lemon|lime|orange|tomato|basil/.test(lower)) return 3;
  
  // Suaves (2)
  if (/milk|cream|butter|apple|pear/.test(lower)) return 2;
  
  // Neutros (1)
  if (/water|ice|neutral/.test(lower)) return 1;
  
  return 2; // default moderado-bajo
}

function estimateAroma(name: string): string[] {
  const lower = name.toLowerCase();
  const aromas: string[] = [];
  
  if (/lemon|lime|orange|citrus|grapefruit/.test(lower)) aromas.push('citrus', 'fresh');
  if (/mint|basil|cilantro|parsley|herb/.test(lower)) aromas.push('herbal', 'green');
  if (/garlic|onion|shallot/.test(lower)) aromas.push('pungent', 'savory');
  if (/pepper|chili|spice/.test(lower)) aromas.push('spicy', 'warming');
  if (/vanilla|chocolate|coffee/.test(lower)) aromas.push('sweet', 'rich');
  if (/rose|lavender|floral/.test(lower)) aromas.push('floral');
  if (/smoke|char|grill/.test(lower)) aromas.push('smoky');
  if (/ocean|sea|fish/.test(lower)) aromas.push('marine');
  if (/fruit|berry|tropical/.test(lower)) aromas.push('fruity');
  if (/alcohol|spirit|liquor/.test(lower)) aromas.push('alcoholic');
  
  return aromas.length > 0 ? aromas : ['neutral'];
}

function estimateTexture(name: string, category: string): string[] {
  const lower = name.toLowerCase();
  const textures: string[] = [];
  
  if (/oil|butter|cream|fat/.test(lower)) textures.push('creamy', 'smooth', 'rich');
  if (/juice|water|liquid|broth/.test(lower)) textures.push('watery', 'fluid');
  if (/powder|flour|sugar/.test(lower)) textures.push('fine', 'dry');
  if (/meat|protein/.test(lower)) textures.push('fibrous', 'dense');
  if (/vegetable|fruit/.test(lower)) textures.push('fibrous', 'juicy');
  if (/crisp|crunch/.test(lower)) textures.push('crunchy');
  if (/soft|tender/.test(lower)) textures.push('soft');
  if (category === 'spirits' || category === 'liqueurs') textures.push('liquid', 'smooth');
  
  return textures.length > 0 ? textures : ['neutral'];
}

function estimateCulinaryRegions(name: string): string[] {
  const lower = name.toLowerCase();
  const regions: string[] = [];
  
  if (/soy|sake|miso|wasabi|ginger/.test(lower)) regions.push('Asian', 'Japanese');
  if (/cilantro|lime|chili|jalapeño|tequila/.test(lower)) regions.push('Latin American', 'Mexican');
  if (/olive|tomato|basil|oregano|garlic/.test(lower)) regions.push('Mediterranean', 'Italian');
  if (/curry|turmeric|cardamom|cumin/.test(lower)) regions.push('Indian', 'Middle Eastern');
  if (/whiskey|potato|beef/.test(lower)) regions.push('European', 'American');
  
  return regions;
}

function estimateTechniques(category: string): string[] {
  const techniques: string[] = [];
  
  switch(category) {
    case 'spirits':
    case 'liqueurs':
      techniques.push('shake', 'stir', 'build', 'muddle');
      break;
    case 'citrus':
    case 'juices':
      techniques.push('squeeze', 'muddle', 'zest');
      break;
    case 'herbs-fresh':
      techniques.push('muddle', 'infuse', 'garnish');
      break;
    case 'meats':
      techniques.push('sear', 'grill', 'braise', 'roast');
      break;
    case 'vegetables':
      techniques.push('sauté', 'roast', 'steam', 'grill');
      break;
    case 'dairy':
      techniques.push('blend', 'whip', 'melt', 'emulsify');
      break;
    default:
      techniques.push('mix', 'combine');
  }
  
  return techniques;
}

function estimateBestCombinations(name: string, category: string): string[] {
  const lower = name.toLowerCase();
  const best: string[] = [];
  
  // Reglas por categoría
  if (category === 'citrus') {
    best.push('vodka', 'gin', 'tequila', 'rum', 'sugar', 'mint');
  }
  if (category === 'spirits') {
    best.push('citrus', 'sugar', 'bitters', 'mint', 'tonic', 'soda');
  }
  if (category === 'herbs-fresh') {
    best.push('citrus', 'sugar', 'rum', 'gin', 'olive oil');
  }
  if (category === 'dairy') {
    best.push('chocolate', 'coffee', 'vanilla', 'sugar');
  }
  if (category === 'meats') {
    best.push('garlic', 'onion', 'herbs', 'olive oil', 'salt');
  }
  
  // Reglas específicas
  if (/vodka/.test(lower)) best.push('orange juice', 'cranberry', 'lime', 'coffee liqueur');
  if (/gin/.test(lower)) best.push('tonic', 'lemon', 'cucumber', 'basil');
  if (/rum/.test(lower)) best.push('lime', 'mint', 'cola', 'pineapple', 'coconut');
  if (/tequila/.test(lower)) best.push('lime', 'orange', 'agave', 'jalapeño');
  if (/campari/.test(lower)) best.push('orange juice', 'prosecco', 'gin', 'sweet vermouth');
  if (/fernet/.test(lower)) best.push('cola', 'coffee', 'mint');
  
  return [...new Set(best)]; // deduplicate
}

function estimateBadCombinations(name: string, category: string): string[] {
  const lower = name.toLowerCase();
  const bad: string[] = [];
  
  // Reglas químicas críticas
  if (category === 'dairy' || /milk|cream|yogurt/.test(lower)) {
    bad.push('lemon juice', 'lime juice', 'vinegar', 'wine', 'citrus acids');
  }
  if (/campari|fernet|bitters/.test(lower)) {
    bad.push('other bitters (excess)', 'strong vinegar', 'sour milk');
  }
  if (/garlic|onion/.test(lower)) {
    bad.push('chocolate', 'vanilla', 'sweet desserts');
  }
  if (/fish|seafood/.test(lower)) {
    bad.push('dairy (heavy)', 'red meat', 'strong cheese');
  }
  
  return [...new Set(bad)];
}

// ===== FUNCIÓN PRINCIPAL =====

export function isCulinaryIngredient(name: string): boolean {
  return !EXCLUDED_PATTERNS.some(pattern => pattern.test(name));
}

export function normalizeIngredientName(name: string): string {
  return name
    .replace(/\b(raw|fresh|whole|pure|organic|natural)\b/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function categorizeCulinary(name: string): string {
  for (const [category, patterns] of Object.entries(CATEGORY_PATTERNS)) {
    if (patterns.some(pattern => pattern.test(name))) {
      return category;
    }
  }
  return 'misc';
}

export function extractNutrients(usdaRecord: UsdaRecord): CamiIngredient['nutrients'] {
  const nutrients: CamiIngredient['nutrients'] = {};
  
  if (!usdaRecord.foodNutrients) return nutrients;
  
  for (const nutrient of usdaRecord.foodNutrients) {
    const name = nutrient.nutrient.name.toLowerCase();
    const amount = nutrient.amount;
    
    if (name.includes('energy') || name.includes('calorie')) nutrients.calories = amount;
    if (name.includes('protein')) nutrients.protein = amount;
    if (name.includes('total lipid') || name.includes('fat')) nutrients.fat = amount;
    if (name.includes('carbohydrate')) nutrients.carbs = amount;
    if (name.includes('sugars')) nutrients.sugar = amount;
    if (name.includes('sodium')) nutrients.sodium = amount;
    if (name.includes('alcohol')) nutrients.alcohol = amount;
  }
  
  return nutrients;
}

export function transformToCamiIngredient(usdaRecord: UsdaRecord): CamiIngredient | null {
  const name = usdaRecord.description;
  
  // Filtrar productos no culinarios
  if (!isCulinaryIngredient(name)) {
    return null;
  }
  
  // Normalizar nombre
  const normalizedName = normalizeIngredientName(name);
  
  // Categorizar
  const category = categorizeCulinary(normalizedName);
  
  // Extraer nutrientes
  const nutrients = extractNutrients(usdaRecord);
  
  // Generar perfil sensorial
  const flavorProfile = {
    primary: estimateFlavorFromNutrients(nutrients),
    secondary: [],
  };
  
  const aroma = estimateAroma(normalizedName);
  const intensity = estimateIntensity(normalizedName, nutrients);
  const texture = estimateTexture(normalizedName, category);
  
  // Usos culinarios
  const uses: string[] = ['cocina'];
  if (['spirits', 'liqueurs', 'bitters', 'syrups', 'mixers', 'juices'].includes(category)) {
    uses.push('cocteleria');
  }
  
  const culinaryRegions = estimateCulinaryRegions(normalizedName);
  const commonTechniques = estimateTechniques(category);
  
  // Compatibilidades
  const bestCombinations = estimateBestCombinations(normalizedName, category);
  const badCombinations = estimateBadCombinations(normalizedName, category);
  
  // Reglas de maridaje (placeholder para expansión futura)
  const pairingRules: CamiIngredient['pairingRules'] = {};
  
  // Notas técnicas
  const technicalNotes = `${category} ingredient. Intensity: ${intensity}/5. Primary flavors: ${flavorProfile.primary.join(', ') || 'neutral'}.`;
  
  return {
    id: `cami_${usdaRecord.fdcId}`,
    name: normalizedName,
    fdcId: usdaRecord.fdcId,
    category,
    flavorProfile,
    aroma,
    intensity,
    texture,
    uses,
    culinaryRegions,
    commonTechniques,
    bestCombinations,
    badCombinations,
    pairingRules,
    technicalNotes,
    nutrients,
  };
}
