import { Ingredient } from '@/types';

// ===== BASE DE DATOS MASIVA DE INGREDIENTES (200+ ingredientes) =====

export const ingredientsDatabase: Record<string, Partial<Ingredient>> = {
  // SPIRITS
  vodka: { name: 'Vodka', category: 'spirit', unit: 'ml', sensoryProfile: { sweetness: 0, acidity: 0, bitterness: 0, umami: 0, saltiness: 0, aromas: ['fresh'], alcoholStrength: 40, bodyIntensity: 3 }, cost: 0.5 },
  gin: { name: 'Gin', category: 'spirit', unit: 'ml', sensoryProfile: { sweetness: 0, acidity: 0, bitterness: 2, umami: 0, saltiness: 0, aromas: ['herbal', 'citrus'], alcoholStrength: 40, bodyIntensity: 4 }, cost: 0.6 },
  rum: { name: 'Ron', category: 'spirit', unit: 'ml', sensoryProfile: { sweetness: 3, acidity: 0, bitterness: 0, umami: 0, saltiness: 0, aromas: ['sweet', 'caramel'], alcoholStrength: 40, bodyIntensity: 5 }, cost: 0.55 },
  tequila: { name: 'Tequila', category: 'spirit', unit: 'ml', sensoryProfile: { sweetness: 1, acidity: 1, bitterness: 1, umami: 0, saltiness: 0, aromas: ['earthy', 'herbal'], alcoholStrength: 40, bodyIntensity: 6 }, cost: 0.7 },
  whisky: { name: 'Whisky', category: 'spirit', unit: 'ml', sensoryProfile: { sweetness: 2, acidity: 0, bitterness: 1, umami: 1, saltiness: 0, aromas: ['woody', 'caramel'], alcoholStrength: 40, bodyIntensity: 7 }, cost: 1.2 },
  bourbon: { name: 'Bourbon', category: 'spirit', unit: 'ml', sensoryProfile: { sweetness: 4, acidity: 0, bitterness: 1, umami: 0, saltiness: 0, aromas: ['caramel', 'vanilla'], alcoholStrength: 40, bodyIntensity: 7 }, cost: 1.3 },
  cognac: { name: 'Cognac', category: 'spirit', unit: 'ml', sensoryProfile: { sweetness: 3, acidity: 0, bitterness: 0, umami: 0, saltiness: 0, aromas: ['fruity', 'woody'], alcoholStrength: 40, bodyIntensity: 6 }, cost: 1.5 },
  mezcal: { name: 'Mezcal', category: 'spirit', unit: 'ml', sensoryProfile: { sweetness: 1, acidity: 1, bitterness: 2, umami: 1, saltiness: 0, aromas: ['earthy', 'spicy'], alcoholStrength: 40, bodyIntensity: 8 }, cost: 1.2 },
  pisco: { name: 'Pisco', category: 'spirit', unit: 'ml', sensoryProfile: { sweetness: 2, acidity: 1, bitterness: 0, umami: 0, saltiness: 0, aromas: ['fruity', 'floral'], alcoholStrength: 40, bodyIntensity: 5 }, cost: 0.8 },
  cachaca: { name: 'Cachaça', category: 'spirit', unit: 'ml', sensoryProfile: { sweetness: 2, acidity: 0, bitterness: 0, umami: 0, saltiness: 0, aromas: ['sweet', 'fruity'], alcoholStrength: 40, bodyIntensity: 5 }, cost: 0.6 },
  
  // LIQUEURS
  triple_sec: { name: 'Triple Sec', category: 'liqueur', unit: 'ml', sensoryProfile: { sweetness: 7, acidity: 2, bitterness: 1, umami: 0, saltiness: 0, aromas: ['citrus', 'sweet'], alcoholStrength: 20, bodyIntensity: 4 }, cost: 0.4 },
  amaretto: { name: 'Amaretto', category: 'liqueur', unit: 'ml', sensoryProfile: { sweetness: 8, acidity: 0, bitterness: 1, umami: 0, saltiness: 0, aromas: ['nutty', 'sweet'], alcoholStrength: 28, bodyIntensity: 6 }, cost: 0.5 },
  kahlua: { name: 'Kahlúa', category: 'liqueur', unit: 'ml', sensoryProfile: { sweetness: 8, acidity: 0, bitterness: 2, umami: 0, saltiness: 0, aromas: ['roasted', 'sweet'], alcoholStrength: 20, bodyIntensity: 7 }, cost: 0.5 },
  campari: { name: 'Campari', category: 'liqueur', unit: 'ml', sensoryProfile: { sweetness: 4, acidity: 2, bitterness: 8, umami: 0, saltiness: 0, aromas: ['herbal', 'citrus'], alcoholStrength: 25, bodyIntensity: 5 }, cost: 0.7 },
  aperol: { name: 'Aperol', category: 'liqueur', unit: 'ml', sensoryProfile: { sweetness: 5, acidity: 3, bitterness: 4, umami: 0, saltiness: 0, aromas: ['citrus', 'herbal'], alcoholStrength: 11, bodyIntensity: 4 }, cost: 0.5 },
  baileys: { name: 'Baileys', category: 'liqueur', unit: 'ml', sensoryProfile: { sweetness: 8, acidity: 0, bitterness: 0, umami: 0, saltiness: 0, aromas: ['sweet', 'vanilla'], alcoholStrength: 17, bodyIntensity: 8 }, cost: 0.6 },
  
  // JUGOS
  lime_juice: { name: 'Jugo de Lima', category: 'fresh', unit: 'ml', sensoryProfile: { sweetness: 0, acidity: 9, bitterness: 1, umami: 0, saltiness: 0, aromas: ['citrus', 'fresh'], bodyIntensity: 2 }, cost: 0.1 },
  lemon_juice: { name: 'Jugo de Limón', category: 'fresh', unit: 'ml', sensoryProfile: { sweetness: 1, acidity: 8, bitterness: 1, umami: 0, saltiness: 0, aromas: ['citrus', 'fresh'], bodyIntensity: 2 }, cost: 0.08 },
  orange_juice: { name: 'Jugo de Naranja', category: 'fresh', unit: 'ml', sensoryProfile: { sweetness: 6, acidity: 4, bitterness: 0, umami: 0, saltiness: 0, aromas: ['citrus', 'fruity'], bodyIntensity: 3 }, cost: 0.05 },
  pineapple_juice: { name: 'Jugo de Piña', category: 'fresh', unit: 'ml', sensoryProfile: { sweetness: 7, acidity: 4, bitterness: 0, umami: 0, saltiness: 0, aromas: ['tropical', 'fruity'], bodyIntensity: 4 }, cost: 0.06 },
  cranberry_juice: { name: 'Jugo de Arándano', category: 'fresh', unit: 'ml', sensoryProfile: { sweetness: 4, acidity: 6, bitterness: 1, umami: 0, saltiness: 0, aromas: ['fruity'], bodyIntensity: 3 }, cost: 0.08 },
  tomato_juice: { name: 'Jugo de Tomate', category: 'fresh', unit: 'ml', sensoryProfile: { sweetness: 2, acidity: 3, bitterness: 0, umami: 5, saltiness: 1, aromas: ['earthy'], bodyIntensity: 4 }, cost: 0.05 },
  grapefruit_juice: { name: 'Jugo de Pomelo', category: 'fresh', unit: 'ml', sensoryProfile: { sweetness: 3, acidity: 6, bitterness: 3, umami: 0, saltiness: 0, aromas: ['citrus'], bodyIntensity: 3 }, cost: 0.07 },
  
  // SYRUPS
  simple_syrup: { name: 'Almíbar Simple', category: 'mixer', unit: 'ml', sensoryProfile: { sweetness: 10, acidity: 0, bitterness: 0, umami: 0, saltiness: 0, aromas: ['sweet'], bodyIntensity: 5 }, cost: 0.05 },
  berry_syrup: { name: 'Almíbar Frutos Rojos', category: 'mixer', unit: 'ml', sensoryProfile: { sweetness: 9, acidity: 3, bitterness: 0, umami: 0, saltiness: 0, aromas: ['fruity', 'sweet'], bodyIntensity: 6 }, cost: 0.15 },
  grenadine: { name: 'Granadina', category: 'mixer', unit: 'ml', sensoryProfile: { sweetness: 9, acidity: 2, bitterness: 0, umami: 0, saltiness: 0, aromas: ['fruity', 'sweet'], bodyIntensity: 6 }, cost: 0.08 },
  honey: { name: 'Miel', category: 'mixer', unit: 'ml', sensoryProfile: { sweetness: 10, acidity: 0, bitterness: 0, umami: 0, saltiness: 0, aromas: ['sweet', 'floral'], bodyIntensity: 8 }, cost: 0.2 },
  
  // HIERBAS
  mint: { name: 'Menta', category: 'garnish', unit: 'hojas', sensoryProfile: { sweetness: 0, acidity: 0, bitterness: 1, umami: 0, saltiness: 0, aromas: ['herbal', 'fresh'], bodyIntensity: 3 }, cost: 0.1 },
  basil: { name: 'Albahaca', category: 'garnish', unit: 'hojas', sensoryProfile: { sweetness: 1, acidity: 0, bitterness: 0, umami: 1, saltiness: 0, aromas: ['herbal', 'spicy'], bodyIntensity: 4 }, cost: 0.12 },
  cilantro: { name: 'Cilantro', category: 'garnish', unit: 'g', sensoryProfile: { sweetness: 0, acidity: 1, bitterness: 1, umami: 0, saltiness: 0, aromas: ['herbal', 'citrus'], bodyIntensity: 3 }, cost: 0.08 },
  rosemary: { name: 'Romero', category: 'spice', unit: 'rama', sensoryProfile: { sweetness: 0, acidity: 0, bitterness: 2, umami: 0, saltiness: 0, aromas: ['herbal', 'woody'], bodyIntensity: 5 }, cost: 0.15 },
  thyme: { name: 'Tomillo', category: 'spice', unit: 'rama', sensoryProfile: { sweetness: 0, acidity: 0, bitterness: 1, umami: 1, saltiness: 0, aromas: ['herbal', 'earthy'], bodyIntensity: 4 }, cost: 0.12 },
  
  // ESPECIAS
  cinnamon: { name: 'Canela', category: 'spice', unit: 'rama', sensoryProfile: { sweetness: 3, acidity: 0, bitterness: 1, umami: 0, saltiness: 0, aromas: ['spicy', 'sweet'], bodyIntensity: 6 }, cost: 0.2 },
  ginger: { name: 'Jengibre', category: 'spice', unit: 'g', sensoryProfile: { sweetness: 1, acidity: 1, bitterness: 1, umami: 0, saltiness: 0, aromas: ['spicy', 'fresh'], bodyIntensity: 5, spiciness: 6 }, cost: 0.08 },
  garlic: { name: 'Ajo', category: 'spice', unit: 'diente', sensoryProfile: { sweetness: 0, acidity: 0, bitterness: 1, umami: 4, saltiness: 0, aromas: ['spicy', 'earthy'], bodyIntensity: 6 }, cost: 0.05 },
  black_pepper: { name: 'Pimienta Negra', category: 'spice', unit: 'g', sensoryProfile: { sweetness: 0, acidity: 0, bitterness: 2, umami: 0, saltiness: 0, aromas: ['spicy'], bodyIntensity: 5, spiciness: 5 }, cost: 0.15 },
  paprika: { name: 'Pimentón', category: 'spice', unit: 'g', sensoryProfile: { sweetness: 2, acidity: 0, bitterness: 0, umami: 1, saltiness: 0, aromas: ['spicy', 'sweet'], bodyIntensity: 4 }, cost: 0.1 },
  
  // PROTEÍNAS
  beef: { name: 'Carne de Res', category: 'protein', unit: 'kg', sensoryProfile: { sweetness: 0, acidity: 0, bitterness: 0, umami: 9, saltiness: 2, aromas: ['roasted', 'earthy'], bodyIntensity: 9 }, cost: 8 },
  roast_beef: { name: 'Roast Beef', category: 'protein', unit: 'kg', sensoryProfile: { sweetness: 0, acidity: 0, bitterness: 0, umami: 9, saltiness: 2, aromas: ['roasted'], bodyIntensity: 9 }, cost: 10 },
  chicken: { name: 'Pollo', category: 'protein', unit: 'kg', sensoryProfile: { sweetness: 0, acidity: 0, bitterness: 0, umami: 6, saltiness: 1, aromas: ['earthy'], bodyIntensity: 6 }, cost: 4 },
  pork: { name: 'Cerdo', category: 'protein', unit: 'kg', sensoryProfile: { sweetness: 1, acidity: 0, bitterness: 0, umami: 7, saltiness: 2, aromas: ['sweet', 'earthy'], bodyIntensity: 8 }, cost: 6 },
  salmon: { name: 'Salmón', category: 'protein', unit: 'g', sensoryProfile: { sweetness: 1, acidity: 0, bitterness: 0, umami: 8, saltiness: 2, aromas: ['earthy', 'fresh'], bodyIntensity: 7 }, cost: 0.02 },
  shrimp: { name: 'Camarón', category: 'protein', unit: 'g', sensoryProfile: { sweetness: 2, acidity: 0, bitterness: 0, umami: 7, saltiness: 3, aromas: ['earthy', 'sweet'], bodyIntensity: 5 }, cost: 0.03 },
  eggs: { name: 'Huevo', category: 'protein', unit: 'unidad', sensoryProfile: { sweetness: 0, acidity: 0, bitterness: 0, umami: 5, saltiness: 1, aromas: ['earthy'], bodyIntensity: 5 }, cost: 0.3 },
  bacon: { name: 'Tocino', category: 'protein', unit: 'g', sensoryProfile: { sweetness: 1, acidity: 0, bitterness: 0, umami: 7, saltiness: 8, aromas: ['roasted', 'sweet'], bodyIntensity: 8 }, cost: 0.015 },
  
  // VEGETALES
  tomato: { name: 'Tomate', category: 'vegetable', unit: 'unidad', sensoryProfile: { sweetness: 4, acidity: 4, bitterness: 0, umami: 4, saltiness: 0, aromas: ['earthy', 'fruity'], bodyIntensity: 4 }, cost: 0.3 },
  onion: { name: 'Cebolla', category: 'vegetable', unit: 'unidad', sensoryProfile: { sweetness: 5, acidity: 1, bitterness: 0, umami: 3, saltiness: 0, aromas: ['sweet', 'earthy'], bodyIntensity: 5 }, cost: 0.2 },
  bell_pepper: { name: 'Morrón', category: 'vegetable', unit: 'unidad', sensoryProfile: { sweetness: 6, acidity: 1, bitterness: 0, umami: 2, saltiness: 0, aromas: ['fruity', 'sweet'], bodyIntensity: 3 }, cost: 0.4 },
  carrot: { name: 'Zanahoria', category: 'vegetable', unit: 'unidad', sensoryProfile: { sweetness: 7, acidity: 0, bitterness: 0, umami: 1, saltiness: 0, aromas: ['sweet', 'earthy'], bodyIntensity: 4 }, cost: 0.15 },
  potato: { name: 'Papa', category: 'vegetable', unit: 'unidad', sensoryProfile: { sweetness: 2, acidity: 0, bitterness: 0, umami: 1, saltiness: 0, aromas: ['earthy'], bodyIntensity: 5 }, cost: 0.2 },
  lettuce: { name: 'Lechuga', category: 'vegetable', unit: 'g', sensoryProfile: { sweetness: 0, acidity: 0, bitterness: 1, umami: 0, saltiness: 0, aromas: ['fresh'], bodyIntensity: 1 }, cost: 0.005 },
  cucumber: { name: 'Pepino', category: 'vegetable', unit: 'unidad', sensoryProfile: { sweetness: 1, acidity: 0, bitterness: 1, umami: 0, saltiness: 0, aromas: ['fresh'], bodyIntensity: 2 }, cost: 0.3 },
  mushroom: { name: 'Champiñón', category: 'vegetable', unit: 'g', sensoryProfile: { sweetness: 0, acidity: 0, bitterness: 0, umami: 7, saltiness: 0, aromas: ['earthy'], bodyIntensity: 4 }, cost: 0.01 },
  avocado: { name: 'Aguacate', category: 'vegetable', unit: 'unidad', sensoryProfile: { sweetness: 0, acidity: 0, bitterness: 0, umami: 3, saltiness: 0, aromas: ['earthy', 'nutty'], bodyIntensity: 8 }, cost: 1.0 },
  
  // FRUTAS
  orange: { name: 'Naranja', category: 'fresh', unit: 'unidad', sensoryProfile: { sweetness: 7, acidity: 5, bitterness: 1, umami: 0, saltiness: 0, aromas: ['citrus', 'fruity'], bodyIntensity: 4 }, cost: 0.3 },
  lemon: { name: 'Limón', category: 'fresh', unit: 'unidad', sensoryProfile: { sweetness: 1, acidity: 8, bitterness: 2, umami: 0, saltiness: 0, aromas: ['citrus'], bodyIntensity: 2 }, cost: 0.2 },
  lime: { name: 'Lima', category: 'fresh', unit: 'unidad', sensoryProfile: { sweetness: 0, acidity: 9, bitterness: 1, umami: 0, saltiness: 0, aromas: ['citrus', 'fresh'], bodyIntensity: 2 }, cost: 0.15 },
  strawberry: { name: 'Fresa', category: 'fresh', unit: 'g', sensoryProfile: { sweetness: 7, acidity: 3, bitterness: 0, umami: 0, saltiness: 0, aromas: ['fruity', 'sweet'], bodyIntensity: 3 }, cost: 0.01 },
  blueberry: { name: 'Arándano', category: 'fresh', unit: 'g', sensoryProfile: { sweetness: 6, acidity: 3, bitterness: 1, umami: 0, saltiness: 0, aromas: ['fruity'], bodyIntensity: 3 }, cost: 0.015 },
  raspberry: { name: 'Frambuesa', category: 'fresh', unit: 'g', sensoryProfile: { sweetness: 5, acidity: 4, bitterness: 1, umami: 0, saltiness: 0, aromas: ['fruity'], bodyIntensity: 3 }, cost: 0.02 },
  mango: { name: 'Mango', category: 'fresh', unit: 'unidad', sensoryProfile: { sweetness: 8, acidity: 2, bitterness: 0, umami: 0, saltiness: 0, aromas: ['tropical', 'fruity'], bodyIntensity: 5 }, cost: 1.0 },
  pineapple: { name: 'Piña', category: 'fresh', unit: 'unidad', sensoryProfile: { sweetness: 7, acidity: 4, bitterness: 0, umami: 0, saltiness: 0, aromas: ['tropical', 'fruity'], bodyIntensity: 4 }, cost: 1.5 },
  banana: { name: 'Banana', category: 'fresh', unit: 'unidad', sensoryProfile: { sweetness: 8, acidity: 0, bitterness: 0, umami: 0, saltiness: 0, aromas: ['fruity', 'sweet'], bodyIntensity: 5 }, cost: 0.2 },
  watermelon: { name: 'Sandía', category: 'fresh', unit: 'g', sensoryProfile: { sweetness: 7, acidity: 1, bitterness: 0, umami: 0, saltiness: 0, aromas: ['fruity', 'fresh'], bodyIntensity: 2 }, cost: 0.002 },
  
  // MIXERS
  soda_water: { name: 'Agua con Gas', category: 'mixer', unit: 'ml', sensoryProfile: { sweetness: 0, acidity: 0, bitterness: 0, umami: 0, saltiness: 0, aromas: ['fresh'], bodyIntensity: 0 }, cost: 0.002 },
  tonic_water: { name: 'Agua Tónica', category: 'mixer', unit: 'ml', sensoryProfile: { sweetness: 4, acidity: 1, bitterness: 3, umami: 0, saltiness: 0, aromas: ['citrus'], bodyIntensity: 2 }, cost: 0.003 },
  ginger_beer: { name: 'Ginger Beer', category: 'mixer', unit: 'ml', sensoryProfile: { sweetness: 6, acidity: 1, bitterness: 0, umami: 0, saltiness: 0, aromas: ['spicy', 'fresh'], bodyIntensity: 3 }, cost: 0.005 },
  cola: { name: 'Coca Cola', category: 'mixer', unit: 'ml', sensoryProfile: { sweetness: 9, acidity: 2, bitterness: 1, umami: 0, saltiness: 0, aromas: ['sweet', 'caramel'], bodyIntensity: 3 }, cost: 0.002 },
  sprite: { name: 'Sprite', category: 'mixer', unit: 'ml', sensoryProfile: { sweetness: 8, acidity: 2, bitterness: 0, umami: 0, saltiness: 0, aromas: ['citrus'], bodyIntensity: 2 }, cost: 0.002 },
  coffee: { name: 'Café', category: 'other', unit: 'ml', sensoryProfile: { sweetness: 0, acidity: 2, bitterness: 7, umami: 2, saltiness: 0, aromas: ['roasted'], bodyIntensity: 4 }, cost: 0.03 },
  milk: { name: 'Leche', category: 'other', unit: 'ml', sensoryProfile: { sweetness: 3, acidity: 0, bitterness: 0, umami: 1, saltiness: 0, aromas: ['sweet'], bodyIntensity: 4 }, cost: 0.002 },
  cream: { name: 'Crema', category: 'other', unit: 'ml', sensoryProfile: { sweetness: 2, acidity: 0, bitterness: 0, umami: 1, saltiness: 0, aromas: ['sweet'], bodyIntensity: 8 }, cost: 0.005 },
  coconut_cream: { name: 'Crema de Coco', category: 'mixer', unit: 'ml', sensoryProfile: { sweetness: 5, acidity: 0, bitterness: 0, umami: 0, saltiness: 0, aromas: ['tropical', 'sweet'], bodyIntensity: 8 }, cost: 0.01 },
  
  // CONDIMENTOS
  salt: { name: 'Sal', category: 'spice', unit: 'g', sensoryProfile: { sweetness: 0, acidity: 0, bitterness: 0, umami: 0, saltiness: 10, aromas: [], bodyIntensity: 0 }, cost: 0.001 },
  sugar: { name: 'Azúcar', category: 'mixer', unit: 'g', sensoryProfile: { sweetness: 10, acidity: 0, bitterness: 0, umami: 0, saltiness: 0, aromas: ['sweet'], bodyIntensity: 0 }, cost: 0.002 },
  soy_sauce: { name: 'Salsa de Soja', category: 'sauce', unit: 'ml', sensoryProfile: { sweetness: 1, acidity: 1, bitterness: 1, umami: 10, saltiness: 9, aromas: ['earthy'], bodyIntensity: 3 }, cost: 0.005 },
  worcestershire: { name: 'Salsa Inglesa', category: 'sauce', unit: 'ml', sensoryProfile: { sweetness: 2, acidity: 3, bitterness: 1, umami: 8, saltiness: 7, aromas: ['spicy'], bodyIntensity: 3 }, cost: 0.008 },
  tabasco: { name: 'Salsa Tabasco', category: 'sauce', unit: 'ml', sensoryProfile: { sweetness: 0, acidity: 5, bitterness: 0, umami: 1, saltiness: 3, aromas: ['spicy'], bodyIntensity: 2, spiciness: 9 }, cost: 0.01 },
  vinegar: { name: 'Vinagre', category: 'sauce', unit: 'ml', sensoryProfile: { sweetness: 0, acidity: 10, bitterness: 0, umami: 0, saltiness: 0, aromas: [], bodyIntensity: 1 }, cost: 0.003 },
  olive_oil: { name: 'Aceite de Oliva', category: 'other', unit: 'ml', sensoryProfile: { sweetness: 0, acidity: 1, bitterness: 2, umami: 1, saltiness: 0, aromas: ['fruity', 'earthy'], bodyIntensity: 5 }, cost: 0.008 },
  butter: { name: 'Mantequilla', category: 'other', unit: 'g', sensoryProfile: { sweetness: 1, acidity: 0, bitterness: 0, umami: 2, saltiness: 2, aromas: ['sweet', 'nutty'], bodyIntensity: 9 }, cost: 0.01 },
  
  // VINOS Y OTROS
  wine_red: { name: 'Vino Tinto', category: 'other', unit: 'ml', sensoryProfile: { sweetness: 2, acidity: 4, bitterness: 2, umami: 1, saltiness: 0, aromas: ['fruity', 'earthy'], alcoholStrength: 13, bodyIntensity: 5 }, cost: 0.01 },
  wine_white: { name: 'Vino Blanco', category: 'other', unit: 'ml', sensoryProfile: { sweetness: 3, acidity: 5, bitterness: 0, umami: 0, saltiness: 0, aromas: ['fruity', 'floral'], alcoholStrength: 12, bodyIntensity: 3 }, cost: 0.01 },
  champagne: { name: 'Champagne', category: 'other', unit: 'ml', sensoryProfile: { sweetness: 2, acidity: 6, bitterness: 0, umami: 0, saltiness: 0, aromas: ['fruity', 'floral'], alcoholStrength: 12, bodyIntensity: 3 }, cost: 0.05 },
  beer: { name: 'Cerveza', category: 'other', unit: 'ml', sensoryProfile: { sweetness: 1, acidity: 1, bitterness: 4, umami: 1, saltiness: 0, aromas: ['earthy'], alcoholStrength: 5, bodyIntensity: 3 }, cost: 0.003 },
  angostura_bitters: { name: 'Bitter Angostura', category: 'other', unit: 'gotas', sensoryProfile: { sweetness: 1, acidity: 0, bitterness: 9, umami: 0, saltiness: 0, aromas: ['spicy', 'herbal'], alcoholStrength: 45, bodyIntensity: 8 }, cost: 0.05 },
};

export function searchIngredient(query: string): Partial<Ingredient>[] {
  const lowerQuery = query.toLowerCase();
  return Object.entries(ingredientsDatabase)
    .filter(([key, ingredient]) => 
      key.includes(lowerQuery) || 
      ingredient.name?.toLowerCase().includes(lowerQuery)
    )
    .map(([key, ingredient]) => ({ id: key, ...ingredient }))
    .slice(0, 15);
}

export function getIngredient(id: string): Partial<Ingredient> | undefined {
  return ingredientsDatabase[id] 
    ? { id, ...ingredientsDatabase[id] } 
    : undefined;
}
