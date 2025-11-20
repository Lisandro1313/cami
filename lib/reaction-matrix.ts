/**
 * CAMI Chemical Reactions Matrix
 * 
 * Reglas químicas y culinarias para detectar conflictos y sinergias
 */

export interface ReactionRule {
  id: string;
  name: string;
  type: 'chemical' | 'flavor-clash' | 'texture' | 'visual' | 'aroma-clash' | 'cultural';
  severity: 'low' | 'medium' | 'high' | 'critical';
  trigger: {
    ingredientA: string[]; // patterns o nombres
    ingredientB: string[]; // patterns o nombres
  };
  effect: string;
  explanation: string;
  solution?: string;
  examples: string[];
}

export const REACTION_RULES: ReactionRule[] = [
  // ===== QUÍMICAS CRÍTICAS =====
  {
    id: 'acid_dairy_curdle',
    name: 'Coagulación Ácido-Lácteo',
    type: 'chemical',
    severity: 'critical',
    trigger: {
      ingredientA: ['milk', 'cream', 'yogurt', 'dairy', 'leche'],
      ingredientB: ['lemon', 'lime', 'vinegar', 'citrus', 'wine', 'limón'],
    },
    effect: 'Coagulación y separación de proteínas lácteas',
    explanation: 'El ácido desnaturaliza las proteínas de la leche (caseína), causando separación visible y textura grumosa.',
    solution: 'Usar alternativas no lácteas, o acidificar gradualmente con temperatura controlada.',
    examples: ['Milk + Lemon Juice', 'Cream + Wine', 'Yogurt + Vinegar'],
  },
  
  {
    id: 'alcohol_protein_denaturation',
    name: 'Desnaturalización Alcohol-Proteína',
    type: 'chemical',
    severity: 'high',
    trigger: {
      ingredientA: ['vodka', 'gin', 'rum', 'whiskey', 'tequila', 'alcohol'],
      ingredientB: ['egg white', 'milk', 'cream', 'protein', 'huevo'],
    },
    effect: 'Coagulación de proteínas por alcohol',
    explanation: 'Alcoholes fuertes (>30%) pueden desnaturalizar proteínas, especialmente en huevos y lácteos.',
    solution: 'Diluir el alcohol, o usar técnicas de emulsificación rápida (shake violento).',
    examples: ['Vodka + Milk (White Russian funciona por técnica)', 'Tequila + Egg White'],
  },
  
  {
    id: 'tannin_protein_binding',
    name: 'Unión Tanino-Proteína',
    type: 'chemical',
    severity: 'medium',
    trigger: {
      ingredientA: ['red wine', 'tea', 'tannin', 'vino tinto'],
      ingredientB: ['fish', 'seafood', 'pescado'],
    },
    effect: 'Sabor metálico y astringencia desagradable',
    explanation: 'Los taninos se unen a proteínas del pescado, generando retrogusto metálico.',
    solution: 'Usar vinos blancos o bebidas sin taninos.',
    examples: ['Red Wine + Salmon', 'Black Tea + Oysters'],
  },
  
  {
    id: 'oxidation_discoloration',
    name: 'Oxidación Enzimática',
    type: 'chemical',
    severity: 'low',
    trigger: {
      ingredientA: ['apple', 'pear', 'avocado', 'banana', 'manzana', 'palta'],
      ingredientB: ['air', 'oxygen'],
    },
    effect: 'Pardeamiento enzimático (color marrón)',
    explanation: 'La enzima polifenol oxidasa reacciona con oxígeno, oscureciendo el ingrediente.',
    solution: 'Usar ácido cítrico (limón), o sumergir en agua fría.',
    examples: ['Apple slices', 'Guacamole', 'Banana'],
  },
  
  // ===== CHOQUES DE SABOR =====
  {
    id: 'bitter_overload',
    name: 'Exceso de Amargos',
    type: 'flavor-clash',
    severity: 'high',
    trigger: {
      ingredientA: ['campari', 'fernet', 'bitters', 'aperol'],
      ingredientB: ['campari', 'fernet', 'bitters', 'aperol', 'coffee', 'dark chocolate'],
    },
    effect: 'Amargor abrumador e inbebible',
    explanation: 'La acumulación de compuestos amargos (quinina, cafeína, alcaloides) supera el umbral de palatabilidad.',
    solution: 'Balancear con dulzor (azúcar, miel) o acidez (cítricos).',
    examples: ['Campari + Fernet', 'Fernet + Coffee + Dark Chocolate'],
  },
  
  {
    id: 'sweet_sweet_cloying',
    name: 'Dulzor Empalagoso',
    type: 'flavor-clash',
    severity: 'medium',
    trigger: {
      ingredientA: ['syrup', 'honey', 'sugar', 'sweet liqueur', 'azúcar', 'miel'],
      ingredientB: ['syrup', 'honey', 'sugar', 'sweet liqueur', 'condensed milk'],
    },
    effect: 'Dulzor empalagoso sin contraste',
    explanation: 'La falta de acidez o amargor convierte la bebida en jarabe denso.',
    solution: 'Agregar acidez (limón, lima) o amargos.',
    examples: ['Honey + Simple Syrup + Grenadine', 'Condensed Milk + Sugar'],
  },
  
  {
    id: 'garlic_chocolate',
    name: 'Ajo + Chocolate',
    type: 'flavor-clash',
    severity: 'critical',
    trigger: {
      ingredientA: ['garlic', 'onion', 'shallot', 'ajo', 'cebolla'],
      ingredientB: ['chocolate', 'vanilla', 'sweet dessert'],
    },
    effect: 'Choque sensorial insoportable',
    explanation: 'Los compuestos sulfurosos del ajo (alicina) son incompatibles con dulces.',
    solution: 'No hay solución. Evitar completamente.',
    examples: ['Garlic Ice Cream (novelty, no real)', 'Onion Chocolate'],
  },
  
  {
    id: 'mint_citrus_confusion',
    name: 'Menta + Cítricos Excesivos',
    type: 'flavor-clash',
    severity: 'low',
    trigger: {
      ingredientA: ['mint', 'peppermint', 'menta'],
      ingredientB: ['lemon', 'lime', 'grapefruit', 'limón'],
    },
    effect: 'Confusión aromática, falta de foco',
    explanation: 'Menta (mentol) y cítricos compiten en notas frescas, generando caos.',
    solution: 'Usar uno como protagonista y el otro como acento sutil.',
    examples: ['Mojito with excessive lemon', 'Mint + Grapefruit overload'],
  },
  
  // ===== TEXTURA =====
  {
    id: 'carbonation_dairy',
    name: 'Carbonatación + Lácteos',
    type: 'texture',
    severity: 'medium',
    trigger: {
      ingredientA: ['soda', 'sparkling water', 'champagne', 'prosecco', 'soda'],
      ingredientB: ['milk', 'cream', 'yogurt', 'leche'],
    },
    effect: 'Espuma excesiva y textura desagradable',
    explanation: 'El CO₂ interactúa con grasas lácteas, generando espuma inestable.',
    solution: 'Usar lácteos ligeros o evitar carbonatación.',
    examples: ['Milk + Soda', 'Cream + Champagne'],
  },
  
  {
    id: 'gelatin_acid',
    name: 'Gelatina + Ácidos',
    type: 'texture',
    severity: 'high',
    trigger: {
      ingredientA: ['gelatin', 'jello', 'gelatina'],
      ingredientB: ['pineapple', 'papaya', 'kiwi', 'ananá'],
    },
    effect: 'Gelatina no cuaja (bromelina y papaína degradan colágeno)',
    explanation: 'Enzimas proteolíticas de frutas tropicales destruyen proteínas de gelatina.',
    solution: 'Usar frutas cocidas (enzimas inactivadas) o gelatina vegetal.',
    examples: ['Pineapple Jello', 'Kiwi Gelatin'],
  },
  
  {
    id: 'oil_water_separation',
    name: 'Aceite + Agua (Sin Emulsionante)',
    type: 'texture',
    severity: 'medium',
    trigger: {
      ingredientA: ['oil', 'fat', 'butter', 'aceite'],
      ingredientB: ['water', 'juice', 'broth', 'agua'],
    },
    effect: 'Separación de fases, textura aceitosa',
    explanation: 'Aceite y agua son inmiscibles sin emulsionantes (lecitina, yema).',
    solution: 'Agregar emulsionante (mostaza, yema de huevo) y batir.',
    examples: ['Oil + Vinegar (vinaigrette needs emulsification)', 'Butter + Water'],
  },
  
  // ===== VISUAL =====
  {
    id: 'green_red_brown',
    name: 'Verde + Rojo = Marrón',
    type: 'visual',
    severity: 'low',
    trigger: {
      ingredientA: ['green vegetable', 'spinach', 'kale', 'verde'],
      ingredientB: ['red wine', 'tomato sauce', 'beetroot', 'vino tinto'],
    },
    effect: 'Color marrón fangoso poco apetecible',
    explanation: 'Clorofila (verde) + antocianinas (rojo) = tonos marrones.',
    solution: 'Separar colores en capas o usar ingredientes de color complementario.',
    examples: ['Spinach + Red Wine Sauce', 'Kale + Beetroot Smoothie'],
  },
  
  {
    id: 'black_white_gray',
    name: 'Negro + Blanco = Gris Sucio',
    type: 'visual',
    severity: 'low',
    trigger: {
      ingredientA: ['squid ink', 'black sesame', 'charcoal', 'tinta de calamar'],
      ingredientB: ['milk', 'cream', 'white sauce', 'leche'],
    },
    effect: 'Color gris cemento',
    explanation: 'Mezcla de pigmentos negros y blancos genera gris opaco.',
    solution: 'Mantener colores separados visualmente.',
    examples: ['Squid Ink Pasta with Cream', 'Charcoal Smoothie with Milk'],
  },
  
  // ===== AROMA =====
  {
    id: 'fish_vanilla',
    name: 'Pescado + Vainilla',
    type: 'aroma-clash',
    severity: 'high',
    trigger: {
      ingredientA: ['fish', 'seafood', 'anchovy', 'pescado'],
      ingredientB: ['vanilla', 'sweet cream', 'vainilla'],
    },
    effect: 'Contraste aromático nauseabundo',
    explanation: 'Compuestos volátiles marinos (TMA) chocan con vanilina dulce.',
    solution: 'Evitar completamente esta combinación.',
    examples: ['Fish with Vanilla Sauce', 'Anchovy + Vanilla Ice Cream'],
  },
  
  {
    id: 'durian_anything',
    name: 'Durian + Cualquier Cosa',
    type: 'aroma-clash',
    severity: 'critical',
    trigger: {
      ingredientA: ['durian'],
      ingredientB: ['*'],
    },
    effect: 'Aroma sulfuroso dominante',
    explanation: 'Compuestos de azufre del durian enmascaran todo.',
    solution: 'Usar durian solo, o no usarlo.',
    examples: ['Durian + Chocolate', 'Durian + Coffee'],
  },
  
  // ===== CULTURALES =====
  {
    id: 'wasabi_marinara',
    name: 'Wasabi + Salsa Marinara',
    type: 'cultural',
    severity: 'medium',
    trigger: {
      ingredientA: ['wasabi', 'soy sauce', 'miso'],
      ingredientB: ['marinara', 'tomato sauce', 'parmesan', 'salsa de tomate'],
    },
    effect: 'Choque de perfiles regionales (japonés vs italiano)',
    explanation: 'Umami de soja vs acidez de tomate italiano genera confusión cultural.',
    solution: 'Mantener coherencia regional en el plato.',
    examples: ['Sushi with Marinara', 'Miso Pasta'],
  },
  
  // ===== ESPECÍFICAS DE COCKTAIL =====
  {
    id: 'vodka_fernet_milk',
    name: 'Vodka + Fernet + Lácteo',
    type: 'chemical',
    severity: 'critical',
    trigger: {
      ingredientA: ['vodka', 'rum', 'gin'],
      ingredientB: ['fernet', 'campari'],
    },
    effect: 'Amargor alcohólico brutal',
    explanation: 'Alcohol alto + amargo extremo sin balance = inbebible.',
    solution: 'Agregar dulzor fuerte (jarabe, licor dulce) y acidez (cítricos).',
    examples: ['Vodka + Fernet (sin balance)', 'Gin + Campari + Fernet'],
  },
  
  {
    id: 'orange_milk_curdle',
    name: 'Jugo de Naranja + Leche',
    type: 'chemical',
    severity: 'critical',
    trigger: {
      ingredientA: ['orange juice', 'grapefruit juice', 'jugo de naranja'],
      ingredientB: ['milk', 'cream', 'leche'],
    },
    effect: 'Coagulación instantánea',
    explanation: 'Ácido cítrico coagula proteínas lácteas en segundos.',
    solution: 'Evitar. Si es necesario, usar leche condensada dulce (más estable).',
    examples: ['Orange Julius (requiere técnica especial)', 'OJ + Milk'],
  },
  
  {
    id: 'tequila_cream',
    name: 'Tequila + Crema',
    type: 'texture',
    severity: 'medium',
    trigger: {
      ingredientA: ['tequila', 'mezcal'],
      ingredientB: ['cream', 'milk', 'crema'],
    },
    effect: 'Textura extraña, posible separación',
    explanation: 'Tequila (40% alcohol) puede separar grasas lácteas.',
    solution: 'Usar licores de tequila más suaves (ej. tequila cream liqueur comercial).',
    examples: ['Tequila + Heavy Cream'],
  },
  
  // ===== MÁS REGLAS =====
  {
    id: 'excess_salt',
    name: 'Exceso de Sal',
    type: 'flavor-clash',
    severity: 'high',
    trigger: {
      ingredientA: ['soy sauce', 'salt', 'anchovy', 'sal'],
      ingredientB: ['soy sauce', 'salt', 'capers', 'olives'],
    },
    effect: 'Salinidad excesiva',
    explanation: 'Acumulación de sodio supera umbral de palatabilidad (>2000mg).',
    solution: 'Reducir ingredientes salados, agregar acidez o dulzor.',
    examples: ['Soy Sauce + Anchovies + Olives'],
  },
  
  {
    id: 'raw_egg_alcohol',
    name: 'Huevo Crudo + Alcohol Fuerte',
    type: 'chemical',
    severity: 'medium',
    trigger: {
      ingredientA: ['egg white', 'egg yolk', 'huevo'],
      ingredientB: ['vodka', 'rum', 'whiskey'],
    },
    effect: 'Posible coagulación parcial',
    explanation: 'Alcohol >40% puede empezar a coagular proteínas de huevo.',
    solution: 'Shake vigorosamente con hielo para emulsificar rápido.',
    examples: ['Whiskey Sour with Egg White (funciona con técnica)', 'Pisco Sour'],
  },
  
  {
    id: 'hot_ice_cream',
    name: 'Caliente + Helado',
    type: 'texture',
    severity: 'low',
    trigger: {
      ingredientA: ['hot coffee', 'hot chocolate', 'caliente'],
      ingredientB: ['ice cream', 'gelato', 'helado'],
    },
    effect: 'Derretimiento instantáneo',
    explanation: 'Choque térmico derrite el helado antes de consumir.',
    solution: 'Servir en capas o consumir rápido (affogato).',
    examples: ['Affogato (espresso + gelato, intencional)', 'Hot Fudge + Ice Cream'],
  },
];

// ===== FUNCIONES DE UTILIDAD =====

export function findReactionsForPair(ingredientA: string, ingredientB: string): ReactionRule[] {
  const lowerA = ingredientA.toLowerCase();
  const lowerB = ingredientB.toLowerCase();
  const reactions: ReactionRule[] = [];
  
  for (const rule of REACTION_RULES) {
    const matchA = rule.trigger.ingredientA.some(pattern => 
      pattern === '*' || lowerA.includes(pattern.toLowerCase())
    );
    const matchB = rule.trigger.ingredientB.some(pattern => 
      pattern === '*' || lowerB.includes(pattern.toLowerCase())
    );
    
    if (matchA && matchB) {
      reactions.push(rule);
    }
  }
  
  return reactions;
}

export function analyzeRecipeConflicts(ingredients: string[]): ReactionRule[] {
  const conflicts: ReactionRule[] = [];
  
  for (let i = 0; i < ingredients.length; i++) {
    for (let j = i + 1; j < ingredients.length; j++) {
      const reactions = findReactionsForPair(ingredients[i], ingredients[j]);
      conflicts.push(...reactions);
    }
  }
  
  // Deduplicate by ID
  const uniqueConflicts = conflicts.filter((rule, index, self) => 
    index === self.findIndex(r => r.id === rule.id)
  );
  
  return uniqueConflicts;
}

export function getReactionById(id: string): ReactionRule | undefined {
  return REACTION_RULES.find(rule => rule.id === id);
}

export function getReactionsByType(type: ReactionRule['type']): ReactionRule[] {
  return REACTION_RULES.filter(rule => rule.type === type);
}

export function getReactionsBySeverity(severity: ReactionRule['severity']): ReactionRule[] {
  return REACTION_RULES.filter(rule => rule.severity === severity);
}
