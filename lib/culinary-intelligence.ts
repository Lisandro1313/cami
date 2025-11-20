/**
 * CAMI Culinary Intelligence Engine
 * 
 * Convierte datos USDA nutricionales en ingredientes culinarios
 * con perfiles sensoriales, compatibilidades y conocimiento químico
 */

// ===== TIPOS =====

export interface SensoryProfile {
  primaryFlavor: string;
  secondaryFlavors: string[];
  aroma: string[];
  texture: string;
  intensity: number; // 1-5
  culinaryNotes: string[];
  uses: ('cooking' | 'cocktail' | 'both')[];
}

export interface Compatibility {
  ingredient: string;
  reason: string;
  chemicalBasis?: string;
}

export interface CulinaryReaction {
  trigger: string;
  effect: string;
  severity: 'low' | 'medium' | 'high';
  examples: string[];
}

export interface CulinaryIngredient {
  // Base USDA
  id: string;
  name: string;
  fdcId?: number;
  
  // Categorización culinaria
  culinaryCategory: string;
  regionalTags: string[];
  
  // Perfil sensorial
  sensory: SensoryProfile;
  
  // Compatibilidades
  bestCombinations: Compatibility[];
  badCombinations: Compatibility[];
  
  // Alias globales
  aliases: {
    english: string[];
    spanish: string[];
    regional: Record<string, string>;
  };
  
  // Descripciones
  descriptions: {
    flavor: string;
    aroma: string;
    contribution: string;
    whenToUse: string;
  };
  
  // Reacciones químicas
  reactions: CulinaryReaction[];
  
  // Nutrición (from USDA)
  nutrition?: any;
  warnings?: any;
}

// ===== FILTROS DE ALIMENTOS NO CULINARIOS =====

const EXCLUDED_PATTERNS = [
  // Comidas preparadas
  /\bcooked\b/i,
  /\bprepared\b/i,
  /\bready[- ]to[- ]eat\b/i,
  /\bmicrowaved?\b/i,
  /\bheated\b/i,
  /\bbaked\b/i,
  /\bfried\b/i,
  /\broasted\b/i,
  /\bgrilled\b/i,
  /\bboiled\b/i,
  /\bsteamed\b/i,
  /\bsauteed\b/i,
  /\bbraised\b/i,
  
  // Fast food y procesados
  /\bfast[- ]food\b/i,
  /\brestaurant\b/i,
  /\b(mcdonald|burger king|wendy|kfc)\b/i,
  /\bfrozen\b/i,
  /\bcanned\b/i,
  /\binstant\b/i,
  /\bpackaged\b/i,
  
  // Productos industriales
  /\bwith added\b/i,
  /\benriched\b/i,
  /\bfortified\b/i,
  /\bimitation\b/i,
  /\bsubstitute\b/i,
  /\bmix\b/i,
  /\bformula\b/i,
  
  // Platos compuestos (MUY IMPORTANTE)
  /\bsalad\b/i,
  /\bsoup\b/i,
  /\bstew\b/i,
  /\bcasserole\b/i,
  /\bpizza\b/i,
  /\bsandwich\b/i,
  /\bburger\b/i,
  /\btaco\b/i,
  /\bburrito\b/i,
  /\b(with|and|or)\s+(sauce|gravy|vegetables|potatoes|stuffing|rice)\b/i,
  /\bincluding\b/i,
  /\bexcluding\b/i,
  /\,.*and.*,/i, // Múltiples ingredientes separados por comas y "and"
  
  // Baby food y especiales
  /\bbaby[- ]food\b/i,
  /\binfant\b/i,
  /\btoddler\b/i,
  /\bmedical\b/i,
  /\bsupplement\b/i,
  
  // Bebidas preparadas
  /\bbeverage mix\b/i,
  /\bsmoothie\b/i,
  /\bshake\b/i,
  /\bcocktail\b/i,
];

const REDUNDANT_QUALIFIERS = [
  /\b,?\s*raw\s*$/i,
  /\b,?\s*fresh\s*$/i,
  /\b,?\s*whole\s*$/i,
  /\b,?\s*natural\s*$/i,
  /\b,?\s*organic\s*$/i,
  /\b,?\s*unpeeled\s*$/i,
  /\b,?\s*with skin\s*$/i,
];

export function isCulinaryIngredient(foodName: string): boolean {
  // Excluir alimentos procesados/preparados
  for (const pattern of EXCLUDED_PATTERNS) {
    if (pattern.test(foodName)) {
      return false;
    }
  }
  return true;
}

export function normalizeIngredientName(name: string): string {
  let normalized = name;
  
  // Remover calificadores redundantes
  for (const pattern of REDUNDANT_QUALIFIERS) {
    normalized = normalized.replace(pattern, '');
  }
  
  // Limpiar espacios extras
  normalized = normalized.trim().replace(/\s+/g, ' ');
  
  return normalized;
}

// ===== CATEGORIZACIÓN CULINARIA =====

const CULINARY_CATEGORIES: Record<string, RegExp[]> = {
  // Frescos
  'citrus': [/\b(lemon|lime|orange|grapefruit|tangerine|mandarin|citrus)\b/i],
  'berry': [/\b(strawberr|blueberr|raspberr|blackberr|cranberr|berr)\b/i],
  'stone-fruit': [/\b(peach|plum|cherry|apricot|nectarine)\b/i],
  'tropical': [/\b(mango|pineapple|papaya|passion fruit|dragon fruit|lychee|coconut)\b/i],
  'melon': [/\b(watermelon|cantaloupe|honeydew|melon)\b/i],
  'apple-family': [/\b(apple|pear|quince)\b/i],
  
  // Vegetales
  'leafy-green': [/\b(lettuce|spinach|kale|arugula|chard|collard|rocket)\b/i],
  'cruciferous': [/\b(broccoli|cauliflower|cabbage|brussels sprout|bok choy)\b/i],
  'root-vegetable': [/\b(carrot|beet|turnip|radish|parsnip|rutabaga)\b/i],
  'allium': [/\b(onion|garlic|shallot|leek|scallion|chive)\b/i],
  'nightshade': [/\b(tomato|potato|eggplant|pepper|bell pepper)\b/i],
  'squash': [/\b(zucchini|pumpkin|butternut|squash|cucumber)\b/i],
  
  // Aromáticos
  'herb-fresh': [/\b(basil|cilantro|parsley|mint|dill|oregano|thyme|rosemary|sage)\b/i],
  'spice-ground': [/\b(cumin|coriander|paprika|turmeric|cardamom|cinnamon|nutmeg|clove)\b/i],
  'spice-seed': [/\b(fennel seed|caraway|anise|mustard seed|sesame)\b/i],
  'hot-spice': [/\b(chili|cayenne|jalapeño|habanero|pepper|chile)\b/i],
  
  // Proteínas
  'red-meat': [/\b(beef|veal|lamb|mutton|venison|bison)\b/i],
  'poultry': [/\b(chicken|turkey|duck|goose|quail)\b/i],
  'pork': [/\b(pork|bacon|ham|sausage|prosciutto)\b/i],
  'fish-white': [/\b(cod|halibut|tilapia|sole|flounder|bass)\b/i],
  'fish-oily': [/\b(salmon|tuna|mackerel|sardine|anchovy)\b/i],
  'shellfish': [/\b(shrimp|crab|lobster|oyster|mussel|clam|scallop)\b/i],
  
  // Lácteos
  'dairy-milk': [/\b(milk|cream|half[- ]and[- ]half)\b/i],
  'dairy-cheese': [/\b(cheese|cheddar|mozzarella|parmesan|brie|feta|goat cheese)\b/i],
  'dairy-fermented': [/\b(yogurt|kefir|sour cream|crème fraîche)\b/i],
  'dairy-butter': [/\b(butter|ghee|clarified butter)\b/i],
  
  // Granos y legumbres
  'grain-rice': [/\b(rice|jasmine|basmati|arborio)\b/i],
  'grain-wheat': [/\b(wheat|bulgur|couscous|farro)\b/i],
  'grain-ancient': [/\b(quinoa|amaranth|millet|spelt)\b/i],
  'legume': [/\b(lentil|chickpea|bean|pea|soy)\b/i],
  
  // Frutos secos y semillas
  'nut-tree': [/\b(almond|walnut|pecan|hazelnut|macadamia|cashew|pistachio)\b/i],
  'nut-ground': [/\b(peanut)\b/i],
  'seed': [/\b(chia|flax|hemp|pumpkin seed|sunflower seed)\b/i],
  
  // Aceites y grasas
  'oil-neutral': [/\b(canola|vegetable oil|grapeseed)\b/i],
  'oil-flavor': [/\b(olive oil|sesame oil|coconut oil|avocado oil)\b/i],
  'fat-animal': [/\b(lard|tallow|duck fat|schmaltz)\b/i],
  
  // Licores base
  'spirit-clear': [/\b(vodka|gin|white rum|tequila|mezcal)\b/i],
  'spirit-dark': [/\b(whiskey|bourbon|rum|dark rum|cognac|brandy)\b/i],
  'liqueur': [/\b(triple sec|amaretto|baileys|kahlua|grand marnier)\b/i],
  'wine': [/\b(wine|champagne|prosecco|vermouth)\b/i],
  'beer': [/\b(beer|ale|lager|stout)\b/i],
  
  // Mixología
  'mixer-citrus': [/\b(lemon juice|lime juice|orange juice)\b/i],
  'mixer-sweet': [/\b(simple syrup|agave|honey|grenadine)\b/i],
  'mixer-bitter': [/\b(bitters|campari|aperol|fernet)\b/i],
  'mixer-soda': [/\b(soda|tonic|ginger ale|cola)\b/i],
  
  // Fermentos y conservas
  'fermented': [/\b(kimchi|sauerkraut|miso|tempeh|kombucha)\b/i],
  'pickled': [/\b(pickle|caper|olive|cornichon)\b/i],
  'preserved': [/\b(jam|jelly|marmalade|chutney)\b/i],
  
  // Salsas base
  'sauce-tomato': [/\b(tomato sauce|marinara|passata)\b/i],
  'sauce-asian': [/\b(soy sauce|fish sauce|oyster sauce|hoisin)\b/i],
  'sauce-hot': [/\b(hot sauce|sriracha|tabasco|harissa)\b/i],
  'condiment': [/\b(mustard|ketchup|mayonnaise|vinegar)\b/i],
  
  // Dulces
  'sugar': [/\b(sugar|brown sugar|powdered sugar|honey|maple syrup|molasses)\b/i],
  'chocolate': [/\b(chocolate|cocoa|cacao)\b/i],
  'vanilla': [/\b(vanilla|vanilla extract)\b/i],
};

export function categorizeCulinary(name: string): string {
  const lower = name.toLowerCase();
  
  for (const [category, patterns] of Object.entries(CULINARY_CATEGORIES)) {
    for (const pattern of patterns) {
      if (pattern.test(lower)) {
        return category;
      }
    }
  }
  
  return 'other';
}

// ===== TAGS REGIONALES =====

const REGIONAL_TAGS: Record<string, RegExp[]> = {
  'asian': [/\b(soy|miso|ginger|wasabi|sake|mirin|fish sauce|lemongrass|galangal|star anise)\b/i],
  'mediterranean': [/\b(olive oil|tomato|basil|oregano|feta|lemon|garlic|anchovy)\b/i],
  'latin': [/\b(cilantro|lime|jalapeño|cumin|chili|corn|avocado|tomatillo|plantain)\b/i],
  'middle-eastern': [/\b(tahini|sumac|za'atar|pomegranate|date|pistachio|cardamom|rose water)\b/i],
  'indian': [/\b(turmeric|curry|garam masala|ghee|cumin|coriander|cardamom|fenugreek)\b/i],
  'european': [/\b(butter|cream|wine|cheese|mustard|thyme|rosemary|sage)\b/i],
  'caribbean': [/\b(rum|coconut|allspice|scotch bonnet|jerk|plantain)\b/i],
  'african': [/\b(berbere|harissa|couscous|peanut|okra|yam)\b/i],
};

export function getRegionalTags(name: string): string[] {
  const tags: string[] = [];
  const lower = name.toLowerCase();
  
  for (const [tag, patterns] of Object.entries(REGIONAL_TAGS)) {
    for (const pattern of patterns) {
      if (pattern.test(lower)) {
        tags.push(tag);
        break;
      }
    }
  }
  
  return tags.length > 0 ? tags : ['global'];
}

// ===== GENERACIÓN DE PERFIL SENSORIAL =====

interface SensoryRule {
  primaryFlavor: string;
  secondaryFlavors: string[];
  aroma: string[];
  texture: string;
  intensity: number;
  culinaryNotes: string[];
  uses: ('cooking' | 'cocktail' | 'both')[];
}

const SENSORY_PROFILES: Record<string, SensoryRule> = {
  // Cítricos
  'citrus': {
    primaryFlavor: 'acidic',
    secondaryFlavors: ['bright', 'fresh', 'zesty'],
    aroma: ['citrus', 'fresh', 'aromatic'],
    texture: 'juicy',
    intensity: 4,
    culinaryNotes: ['brightens dishes', 'cuts through fat', 'adds acidity'],
    uses: ['both'],
  },
  
  // Hierbas frescas
  'herb-fresh': {
    primaryFlavor: 'herbal',
    secondaryFlavors: ['fresh', 'green', 'aromatic'],
    aroma: ['herbaceous', 'fresh', 'grassy'],
    texture: 'leafy',
    intensity: 3,
    culinaryNotes: ['adds freshness', 'aromatic garnish', 'finishing touch'],
    uses: ['cooking'],
  },
  
  // Especias calientes
  'hot-spice': {
    primaryFlavor: 'spicy',
    secondaryFlavors: ['hot', 'pungent'],
    aroma: ['sharp', 'pungent'],
    texture: 'varies',
    intensity: 5,
    culinaryNotes: ['adds heat', 'stimulates palate', 'use sparingly'],
    uses: ['cooking'],
  },
  
  // Alliums
  'allium': {
    primaryFlavor: 'pungent',
    secondaryFlavors: ['savory', 'sharp'],
    aroma: ['pungent', 'sulfurous', 'aromatic'],
    texture: 'crunchy-to-soft',
    intensity: 4,
    culinaryNotes: ['builds flavor base', 'sweetens when cooked', 'aromatic foundation'],
    uses: ['cooking'],
  },
  
  // Carnes rojas
  'red-meat': {
    primaryFlavor: 'umami',
    secondaryFlavors: ['savory', 'rich', 'meaty'],
    aroma: ['savory', 'roasted', 'meaty'],
    texture: 'tender-to-firm',
    intensity: 5,
    culinaryNotes: ['rich protein source', 'develops flavor when seared', 'pairs with bold flavors'],
    uses: ['cooking'],
  },
  
  // Pescados grasos
  'fish-oily': {
    primaryFlavor: 'umami',
    secondaryFlavors: ['rich', 'oceanic', 'fatty'],
    aroma: ['oceanic', 'mild-to-strong'],
    texture: 'flaky',
    intensity: 4,
    culinaryNotes: ['high in omega-3', 'pairs with acidity', 'rich mouthfeel'],
    uses: ['cooking'],
  },
  
  // Licores claros
  'spirit-clear': {
    primaryFlavor: 'neutral',
    secondaryFlavors: ['clean', 'alcoholic'],
    aroma: ['neutral', 'alcoholic'],
    texture: 'liquid',
    intensity: 4,
    culinaryNotes: ['versatile base', 'carries other flavors', 'clean finish'],
    uses: ['cocktail'],
  },
  
  // Licores oscuros
  'spirit-dark': {
    primaryFlavor: 'complex',
    secondaryFlavors: ['woody', 'caramel', 'smoky'],
    aroma: ['oak', 'vanilla', 'caramel'],
    texture: 'liquid',
    intensity: 5,
    culinaryNotes: ['complex depth', 'aged character', 'strong presence'],
    uses: ['cocktail'],
  },
  
  // Mixers amargos
  'mixer-bitter': {
    primaryFlavor: 'bitter',
    secondaryFlavors: ['herbal', 'complex'],
    aroma: ['botanical', 'herbal'],
    texture: 'liquid',
    intensity: 5,
    culinaryNotes: ['balances sweetness', 'adds complexity', 'digestive properties'],
    uses: ['cocktail'],
  },
};

export function generateSensoryProfile(category: string, name: string): SensoryProfile {
  // Buscar perfil base por categoría
  const baseProfile = SENSORY_PROFILES[category] || {
    primaryFlavor: 'neutral',
    secondaryFlavors: ['subtle'],
    aroma: ['mild'],
    texture: 'varies',
    intensity: 3,
    culinaryNotes: ['versatile ingredient'],
    uses: ['cooking'],
  };
  
  // Ajustes específicos por nombre
  const profile = { ...baseProfile };
  const lower = name.toLowerCase();
  
  // Intensidad por nombre
  if (lower.includes('strong') || lower.includes('aged') || lower.includes('wild')) {
    profile.intensity = Math.min(5, profile.intensity + 1);
  }
  if (lower.includes('mild') || lower.includes('young') || lower.includes('delicate')) {
    profile.intensity = Math.max(1, profile.intensity - 1);
  }
  
  return profile as SensoryProfile;
}

// ===== COMPATIBILIDADES CULINARIAS =====

const UNIVERSAL_PAIRINGS: Record<string, string[]> = {
  // Cítricos
  'lemon': ['garlic', 'olive oil', 'fish', 'chicken', 'butter', 'herbs', 'honey', 'ginger', 'mint', 'basil'],
  'lime': ['cilantro', 'chili', 'coconut', 'rum', 'tequila', 'fish', 'mint', 'ginger', 'soy sauce', 'garlic'],
  'orange': ['chocolate', 'vanilla', 'cinnamon', 'ginger', 'duck', 'cranberry', 'beet', 'fennel', 'olive oil', 'thyme'],
  
  // Hierbas
  'basil': ['tomato', 'mozzarella', 'garlic', 'lemon', 'olive oil', 'strawberry', 'peach', 'pine nut', 'parmesan', 'balsamic'],
  'cilantro': ['lime', 'cumin', 'chili', 'garlic', 'coconut', 'tomato', 'avocado', 'corn', 'onion', 'ginger'],
  'mint': ['lemon', 'lime', 'lamb', 'pea', 'chocolate', 'strawberry', 'watermelon', 'cucumber', 'yogurt', 'rum'],
  'rosemary': ['lamb', 'potato', 'garlic', 'lemon', 'olive oil', 'tomato', 'white bean', 'honey', 'orange', 'pork'],
  
  // Especias
  'cumin': ['coriander', 'chili', 'garlic', 'lamb', 'lentil', 'tomato', 'onion', 'lime', 'yogurt', 'chickpea'],
  'cinnamon': ['apple', 'chocolate', 'coffee', 'orange', 'vanilla', 'cardamom', 'nutmeg', 'honey', 'almond', 'pear'],
  
  // Alliums
  'garlic': ['lemon', 'olive oil', 'tomato', 'basil', 'parsley', 'butter', 'rosemary', 'thyme', 'ginger', 'soy sauce'],
  'onion': ['garlic', 'tomato', 'beef', 'carrot', 'celery', 'thyme', 'bay leaf', 'wine', 'butter', 'mushroom'],
  
  // Proteínas
  'chicken': ['lemon', 'garlic', 'rosemary', 'thyme', 'mushroom', 'white wine', 'butter', 'tarragon', 'mustard', 'cream'],
  'salmon': ['lemon', 'dill', 'capers', 'butter', 'soy sauce', 'ginger', 'honey', 'mustard', 'white wine', 'asparagus'],
  'beef': ['red wine', 'mushroom', 'onion', 'garlic', 'thyme', 'rosemary', 'mustard', 'horseradish', 'pepper', 'butter'],
  
  // Lácteos
  'cheese': ['wine', 'honey', 'fig', 'grape', 'apple', 'pear', 'walnut', 'cracker', 'jam', 'olive'],
  'cream': ['vanilla', 'chocolate', 'coffee', 'berries', 'caramel', 'whiskey', 'maple', 'pumpkin', 'mushroom', 'butter'],
  
  // Licores
  'vodka': ['lemon', 'lime', 'cranberry', 'orange', 'grapefruit', 'tomato', 'ginger', 'cucumber', 'mint', 'basil'],
  'gin': ['lemon', 'lime', 'cucumber', 'tonic', 'juniper', 'rosemary', 'grapefruit', 'elderflower', 'basil', 'mint'],
  'rum': ['lime', 'mint', 'coconut', 'pineapple', 'ginger', 'cinnamon', 'vanilla', 'cola', 'coffee', 'chocolate'],
  'whiskey': ['lemon', 'orange', 'cherry', 'bitters', 'ginger', 'apple', 'honey', 'maple', 'peach', 'cola'],
  'tequila': ['lime', 'orange', 'grapefruit', 'jalapeño', 'cucumber', 'mint', 'agave', 'salt', 'cilantro', 'mango'],
};

const UNIVERSAL_CONFLICTS: Record<string, { with: string[], reason: string }[]> = {
  // Ácidos con lácteos
  'lemon': [
    { with: ['milk', 'cream', 'yogurt'], reason: 'Acidity curdles dairy proteins (casein coagulation)' },
    { with: ['gelatin'], reason: 'Citric acid breaks down gelatin structure' },
  ],
  'lime': [
    { with: ['milk', 'cream', 'yogurt'], reason: 'Acidity causes protein coagulation' },
  ],
  'vinegar': [
    { with: ['milk', 'cream'], reason: 'Acetic acid curdles dairy' },
  ],
  
  // Especias turbo vs delicados
  'garlic': [
    { with: ['vanilla', 'chocolate', 'strawberry'], reason: 'Pungent allicin overpowers delicate sweet flavors' },
    { with: ['fish-delicate'], reason: 'Too strong for mild fish like sole or flounder' },
  ],
  'chili': [
    { with: ['vanilla', 'delicate herbs'], reason: 'Capsaicin numbs palate, masks subtle flavors' },
  ],
  
  // Amargos extremos
  'fernet': [
    { with: ['chocolate', 'vanilla', 'cream'], reason: 'Extreme bitterness clashes with creamy sweetness' },
    { with: ['orange juice'], reason: 'Bitter + sour creates unpleasant astringency' },
  ],
  'campari': [
    { with: ['milk', 'cream'], reason: 'Bitter compounds + fat create soapy mouthfeel' },
  ],
  
  // Pescado con lácteos
  'fish': [
    { with: ['milk', 'yogurt'], reason: 'Traditional pairing issue - heavy dairy overwhelms delicate fish' },
    { with: ['cheese'], reason: 'Strong cheese overpowers fish flavor (except specific pairings)' },
  ],
  
  // Alcohol con altas grasas
  'high-proof-spirit': [
    { with: ['heavy cream'], reason: 'Alcohol + fat can cause separation and texture issues' },
  ],
};

export function generateCompatibilities(name: string, category: string): {
  best: Compatibility[];
  bad: Compatibility[];
} {
  const best: Compatibility[] = [];
  const bad: Compatibility[] = [];
  
  const lower = name.toLowerCase();
  
  // Buscar en pairings universales
  for (const [key, pairings] of Object.entries(UNIVERSAL_PAIRINGS)) {
    if (lower.includes(key)) {
      pairings.forEach(pair => {
        best.push({
          ingredient: pair,
          reason: `Classic pairing - complementary flavors and aromas`,
          chemicalBasis: 'Flavor compound synergy',
        });
      });
      break;
    }
  }
  
  // Buscar en conflictos universales
  for (const [key, conflicts] of Object.entries(UNIVERSAL_CONFLICTS)) {
    if (lower.includes(key) || category.includes(key)) {
      conflicts.forEach(conflict => {
        conflict.with.forEach(ingredient => {
          bad.push({
            ingredient,
            reason: conflict.reason,
            chemicalBasis: conflict.reason,
          });
        });
      });
    }
  }
  
  // Si no hay suficientes, generar por categoría
  if (best.length < 5) {
    const categoryPairings = generateCategoryPairings(category);
    best.push(...categoryPairings);
  }
  
  if (bad.length < 3) {
    const categoryConflicts = generateCategoryConflicts(category);
    bad.push(...categoryConflicts);
  }
  
  return {
    best: best.slice(0, 20),
    bad: bad.slice(0, 15),
  };
}

function generateCategoryPairings(category: string): Compatibility[] {
  const pairings: Record<string, string[]> = {
    'citrus': ['herbs', 'seafood', 'poultry', 'olive oil', 'garlic'],
    'herb-fresh': ['citrus', 'garlic', 'olive oil', 'tomato', 'cheese'],
    'allium': ['tomato', 'herbs', 'butter', 'wine', 'stock'],
    'red-meat': ['red wine', 'mushroom', 'onion', 'rosemary', 'garlic'],
    'spirit-clear': ['citrus', 'soda', 'tonic', 'herbs', 'cucumber'],
    'spirit-dark': ['citrus', 'bitters', 'sugar', 'spices', 'fruit'],
  };
  
  const ingredients = pairings[category] || ['salt', 'pepper', 'olive oil', 'butter', 'garlic'];
  
  return ingredients.map(ing => ({
    ingredient: ing,
    reason: 'Category-based pairing',
    chemicalBasis: 'Flavor harmony',
  }));
}

function generateCategoryConflicts(category: string): Compatibility[] {
  const conflicts: Record<string, Array<{ with: string, reason: string }>> = {
    'citrus': [
      { with: 'dairy', reason: 'Acidity curdles milk proteins' },
      { with: 'gelatin', reason: 'Citric acid breaks gelatin bonds' },
    ],
    'fish-oily': [
      { with: 'heavy-dairy', reason: 'Fat on fat creates heaviness' },
      { with: 'strong-cheese', reason: 'Overpowers delicate fish' },
    ],
    'mixer-bitter': [
      { with: 'cream', reason: 'Bitter + fat = soapy texture' },
      { with: 'milk', reason: 'Tannins clash with dairy' },
    ],
  };
  
  const categoryConflicts = conflicts[category] || [];
  
  return categoryConflicts.map(c => ({
    ingredient: c.with,
    reason: c.reason,
    chemicalBasis: c.reason,
  }));
}

// ===== ALIAS GLOBALES =====

const GLOBAL_ALIASES: Record<string, { spanish: string[], regional: Record<string, string> }> = {
  'cilantro': {
    spanish: ['cilantro', 'culantro'],
    regional: { UK: 'coriander', Spain: 'cilantro', Mexico: 'cilantro', India: 'dhania' },
  },
  'coriander': {
    spanish: ['cilantro', 'coriandro'],
    regional: { US: 'cilantro', Mexico: 'cilantro', India: 'dhania', China: 'yan sui' },
  },
  'eggplant': {
    spanish: ['berenjena'],
    regional: { UK: 'aubergine', France: 'aubergine', Italy: 'melanzana', India: 'brinjal' },
  },
  'zucchini': {
    spanish: ['calabacín', 'zapallito'],
    regional: { UK: 'courgette', France: 'courgette', Italy: 'zucchina', Mexico: 'calabacita' },
  },
  'arugula': {
    spanish: ['rúcula', 'oruga'],
    regional: { UK: 'rocket', Italy: 'rucola', France: 'roquette' },
  },
};

export function generateAliases(name: string): {
  english: string[];
  spanish: string[];
  regional: Record<string, string>;
} {
  const lower = name.toLowerCase();
  
  // Buscar en aliases conocidos
  for (const [key, aliases] of Object.entries(GLOBAL_ALIASES)) {
    if (lower.includes(key)) {
      return {
        english: [name, key],
        ...aliases,
      };
    }
  }
  
  // Aliases por defecto
  return {
    english: [name],
    spanish: [name], // TODO: traducir automáticamente
    regional: {},
  };
}

// ===== DESCRIPCIONES CULINARIAS =====

export function generateDescriptions(
  name: string,
  category: string,
  sensory: SensoryProfile
): {
  flavor: string;
  aroma: string;
  contribution: string;
  whenToUse: string;
} {
  const templates = {
    citrus: {
      flavor: `Bright and ${sensory.primaryFlavor}, with ${sensory.secondaryFlavors.join(', ')} notes`,
      aroma: `Fresh citrus with ${sensory.aroma.join(', ')} overtones`,
      contribution: 'Adds acidity, brightness, and cuts through rich flavors',
      whenToUse: 'Use to brighten dishes, balance fat, or finish plates',
    },
    'herb-fresh': {
      flavor: `${sensory.primaryFlavor.charAt(0).toUpperCase() + sensory.primaryFlavor.slice(1)} and ${sensory.secondaryFlavors.join(', ')}`,
      aroma: `Aromatic ${sensory.aroma.join(', ')} bouquet`,
      contribution: 'Provides freshness, aroma, and visual appeal',
      whenToUse: 'Best added at the end of cooking or as a fresh garnish',
    },
    allium: {
      flavor: `Pungent when raw, sweet and ${sensory.secondaryFlavors.join(', ')} when cooked`,
      aroma: `Strong ${sensory.aroma.join(', ')} character`,
      contribution: 'Forms aromatic base, adds depth and savory foundation',
      whenToUse: 'Start dishes with it, or use raw for sharp punch',
    },
    'red-meat': {
      flavor: `Rich, ${sensory.primaryFlavor}, with ${sensory.secondaryFlavors.join(', ')} depth`,
      aroma: `Savory ${sensory.aroma.join(', ')} notes`,
      contribution: 'Provides protein, richness, and satisfying mouthfeel',
      whenToUse: 'Pairs with bold flavors; sear for caramelization',
    },
    'spirit-clear': {
      flavor: `${sensory.primaryFlavor.charAt(0).toUpperCase() + sensory.primaryFlavor.slice(1)} base with ${sensory.secondaryFlavors.join(', ')} character`,
      aroma: `Clean, ${sensory.aroma.join(', ')} profile`,
      contribution: 'Versatile spirit base that carries other flavors',
      whenToUse: 'Use as cocktail foundation or to add proof without flavor interference',
    },
    'spirit-dark': {
      flavor: `Complex ${sensory.primaryFlavor} profile with ${sensory.secondaryFlavors.join(', ')} notes`,
      aroma: `Aged ${sensory.aroma.join(', ')} bouquet`,
      contribution: 'Adds depth, warmth, and sophisticated complexity',
      whenToUse: 'Feature in spirit-forward cocktails or slow sippers',
    },
  };
  
  const template = templates[category as keyof typeof templates] || {
    flavor: `${sensory.primaryFlavor} with ${sensory.secondaryFlavors.join(', ')} notes`,
    aroma: `${sensory.aroma.join(', ')} character`,
    contribution: `Adds ${sensory.primaryFlavor} element to dishes`,
    whenToUse: 'Use according to recipe requirements',
  };
  
  return template;
}

// ===== REACCIONES QUÍMICAS =====

export function generateReactions(category: string, name: string): CulinaryReaction[] {
  const reactions: CulinaryReaction[] = [];
  const lower = name.toLowerCase();
  
  // Ácidos
  if (category === 'citrus' || lower.includes('vinegar') || lower.includes('wine')) {
    reactions.push({
      trigger: 'acidic-dairy',
      effect: 'Proteins coagulate, dairy curdles',
      severity: 'high',
      examples: ['lemon + milk = curdling', 'wine + cream = separation'],
    });
    
    reactions.push({
      trigger: 'acid-metal',
      effect: 'Metallic taste, possible discoloration',
      severity: 'medium',
      examples: ['tomato in aluminum pan = metallic taste'],
    });
  }
  
  // Alcohol
  if (category.includes('spirit') || category.includes('wine')) {
    reactions.push({
      trigger: 'alcohol-heat',
      effect: 'Evaporates, concentrates flavor or burns off',
      severity: 'low',
      examples: ['flambé = alcohol ignites', 'slow simmer = alcohol cooks off'],
    });
    
    reactions.push({
      trigger: 'alcohol-fat',
      effect: 'Can extract fat-soluble flavors',
      severity: 'low',
      examples: ['vodka extracts vanilla = better extraction'],
    });
  }
  
  // Alliums
  if (category === 'allium') {
    reactions.push({
      trigger: 'allium-heat',
      effect: 'Pungent sulfur compounds break down, sweetness develops',
      severity: 'low',
      examples: ['raw garlic = sharp', 'roasted garlic = sweet'],
    });
  }
  
  // Especias amargas
  if (category.includes('bitter')) {
    reactions.push({
      trigger: 'bitter-fat',
      effect: 'Tannins + fat = soapy or chalky mouthfeel',
      severity: 'high',
      examples: ['fernet + cream = soapy texture'],
    });
  }
  
  return reactions;
}

// ===== FUNCIÓN MAESTRA =====

export function transformToCulinaryIngredient(usdaFood: any): CulinaryIngredient | null {
  const name = usdaFood.description || usdaFood.name;
  
  // Filtrar no culinarios
  if (!isCulinaryIngredient(name)) {
    return null;
  }
  
  // Normalizar nombre
  const normalizedName = normalizeIngredientName(name);
  
  // Categorización culinaria
  const culinaryCategory = categorizeCulinary(normalizedName);
  
  // Tags regionales
  const regionalTags = getRegionalTags(normalizedName);
  
  // Perfil sensorial
  const sensory = generateSensoryProfile(culinaryCategory, normalizedName);
  
  // Compatibilidades
  const { best, bad } = generateCompatibilities(normalizedName, culinaryCategory);
  
  // Aliases
  const aliases = generateAliases(normalizedName);
  
  // Descripciones
  const descriptions = generateDescriptions(normalizedName, culinaryCategory, sensory);
  
  // Reacciones
  const reactions = generateReactions(culinaryCategory, normalizedName);
  
  // ID único
  const id = normalizedName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_|_$/g, '');
  
  return {
    id,
    name: normalizedName,
    fdcId: usdaFood.fdcId,
    culinaryCategory,
    regionalTags,
    sensory,
    bestCombinations: best,
    badCombinations: bad,
    aliases,
    descriptions,
    reactions,
    nutrition: usdaFood.nutrition,
    warnings: usdaFood.warnings,
  };
}

export default {
  isCulinaryIngredient,
  normalizeIngredientName,
  categorizeCulinary,
  getRegionalTags,
  generateSensoryProfile,
  generateCompatibilities,
  generateAliases,
  generateDescriptions,
  generateReactions,
  transformToCulinaryIngredient,
};
