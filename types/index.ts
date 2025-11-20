// ===== TIPOS DE INGREDIENTES Y RECETAS =====

export interface Ingredient {
  id: string;
  name: string;
  amount: number;
  unit: string;
  category: IngredientCategory;
  sensoryProfile?: SensoryProfile;
  cost?: number; // costo por unidad
}

export type IngredientCategory = 
  | 'spirit' // licores base
  | 'liqueur' // licores dulces
  | 'mixer' // mezcladores
  | 'fresh' // ingredientes frescos
  | 'garnish' // decoración
  | 'protein' // proteínas
  | 'vegetable' // vegetales
  | 'spice' // especias
  | 'sauce' // salsas
  | 'other';

export interface SensoryProfile {
  // Sabor (0-10)
  sweetness: number;
  acidity: number;
  bitterness: number;
  umami: number;
  saltiness: number;
  
  // Aromas dominantes
  aromas: AromaNote[];
  
  // Características adicionales
  alcoholStrength?: number; // 0-100
  bodyIntensity?: number; // 0-10
  spiciness?: number; // 0-10
}

export type AromaNote = 
  | 'citrus'
  | 'herbal'
  | 'floral'
  | 'fruity'
  | 'woody'
  | 'spicy'
  | 'sweet'
  | 'earthy'
  | 'roasted'
  | 'caramel'
  | 'vanilla'
  | 'nutty'
  | 'fresh'
  | 'tropical';

// ===== TÉCNICAS DE PREPARACIÓN =====

export interface Technique {
  id: string;
  name: string;
  category: TechniqueCategory;
  impactOnTexture: string;
  impactOnAroma: string;
  duration?: string;
  temperature?: number;
}

export type TechniqueCategory =
  | 'shake' // coctelería
  | 'stir'
  | 'muddle'
  | 'blend'
  | 'build'
  // cocina
  | 'braise'
  | 'roast'
  | 'grill'
  | 'sauté'
  | 'simmer'
  | 'sous-vide'
  | 'smoke';

// ===== RECETA =====

export interface Recipe {
  id: string;
  name: string;
  type: 'cocktail' | 'food';
  ingredients: Ingredient[];
  techniques: Technique[];
  glassware?: string; // para cocteles
  garnish?: string;
  cookingMethod?: string; // para comida
  servingStyle?: string;
  createdAt: Date;
}

// ===== ANÁLISIS DE IA =====

export type Verdict = 'excellent' | 'good' | 'improvable' | 'bad' | 'disaster';

export type ConflictType = 
  | 'chemical' // reacción química (leche+limón)
  | 'flavor-clash' // sabores que chocan (ajo+chocolate)
  | 'excessive' // exceso de un sabor (muy amargo, muy ácido)
  | 'texture' // texturas incompatibles
  | 'visual' // presentación desagradable
  | 'aroma-clash'; // aromas que chocan

export interface Conflict {
  type: ConflictType;
  severity: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  affectedIngredients: string[];
  suggestion?: string;
}

export interface AIAnalysis {
  // 0. VEREDICTO GENERAL (NUEVO)
  verdict: {
    score: number; // 0-10
    rating: Verdict;
    summary: string; // "Funciona bien", "Desastre sensorial", etc.
    isViable: boolean;
  };

  // 0.5. CONFLICTOS DETECTADOS (NUEVO)
  conflicts: Conflict[];

  // 1. Perfil de Sabor Final
  flavorProfile: {
    sweetness: number; // 0-10
    acidity: number;
    bitterness: number;
    freshness: number;
    alcoholStrength: number;
    balance: number; // qué tan balanceado está
    persistence: number; // cuánto dura en boca
    aromaContrast: number; // contraste de aromas
  };

  flavorNotes: {
    high: string[]; // notas altas (primeras en percibirse)
    mid: string[]; // notas medias
    low: string[]; // notas bajas (las que quedan)
  };

  // 2. Aromas Probables
  aromas: {
    primary: AromaNote[];
    secondary: AromaNote[];
    intensity: number; // 0-10
  };

  // 3. Textura y Cuerpo
  texture: {
    bodyLevel: 'light' | 'medium' | 'full' | 'creamy' | 'velvety';
    mouthfeel: string; // descripción
    smoothness: number; // 0-10
    creaminess?: number;
    juiciness?: number;
    expected: string; // "jugoso", "sedoso", "espeso"
  };

  // 4. Apariencia Final
  appearance: {
    color: string;
    opacity: 'transparent' | 'translucent' | 'opaque';
    presentation: string;
    garnishSuggestion: string;
    plating?: string; // para comida
  };

  // 5. Recomendación Profesional
  recommendation: {
    summary: string;
    complexity: 'easy' | 'medium' | 'advanced' | 'expert';
    servingSuggestion: string;
    idealTemperature?: string;
    perfectFor: string[]; // ocasiones
  };

  // 6. Sugerencias de Mejora
  improvements: Suggestion[];

  // 7. Variantes
  variants: Variant[];

  // 7.5. VERSIÓN ARREGLADA (si la receta tiene conflictos graves)
  fixedVersion?: {
    name: string;
    description: string;
    changes: string[];
    expectedScore: number;
    whyItWorks: string;
  };

  // 8. Costos y Rentabilidad
  economics?: {
    totalCost: number;
    suggestedPrice: number;
    profitMargin: number;
    costBreakdown: { ingredient: string; cost: number }[];
  };
}

export interface Suggestion {
  type: 'ingredient' | 'technique' | 'proportion' | 'garnish';
  description: string;
  impact: string; // qué cambia
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface Variant {
  name: string;
  description: string;
  changes: string[];
  tasteProfile: TasteRadarData; // para comparar visualmente
}

// ===== RADAR CHART (TASTE SIMULATOR) =====

export interface TasteRadarData {
  sweetness: number; // 0-10 (Dulzor)
  acidity: number; // Acidez
  bitterness: number; // Amargor
  freshness: number; // Frescura
  alcohol: number; // Alcohol
  body: number; // Cuerpo
  persistence: number; // Persistencia
  contrast: number; // Contraste
  complexity: number; // Complejidad
  presentation: number; // Presentación Visual
}

// ===== STORE STATE (Zustand) =====

export interface AppState {
  // Receta actual
  currentRecipe: Recipe | null;
  setCurrentRecipe: (recipe: Recipe | null) => void;
  
  // Análisis actual
  currentAnalysis: AIAnalysis | null;
  setCurrentAnalysis: (analysis: AIAnalysis | null) => void;
  
  // Ingredientes agregados
  ingredients: Ingredient[];
  addIngredient: (ingredient: Ingredient) => void;
  removeIngredient: (id: string) => void;
  updateIngredient: (id: string, ingredient: Partial<Ingredient>) => void;
  clearIngredients: () => void;
  
  // Técnicas seleccionadas
  techniques: Technique[];
  addTechnique: (technique: Technique) => void;
  removeTechnique: (id: string) => void;
  
  // Modo (bartender/chef)
  mode: 'bartender' | 'chef';
  setMode: (mode: 'bartender' | 'chef') => void;
  
  // Loading states
  isAnalyzing: boolean;
  setIsAnalyzing: (loading: boolean) => void;
}

// ===== API RESPONSES =====

export interface AnalyzeRequest {
  recipe: Recipe;
  includeVariants?: boolean;
  includeEconomics?: boolean;
}

export interface AnalyzeResponse {
  success: boolean;
  analysis: AIAnalysis;
  error?: string;
}
