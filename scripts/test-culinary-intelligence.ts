/**
 * Prueba del Motor de Inteligencia Culinaria
 * 
 * Prueba todas las funciones de transformación USDA → CAMI
 */

import culinaryIntelligence from '../lib/culinary-intelligence';

console.log('🧪 Probando Motor de Inteligencia Culinaria CAMI\n');

// ===== TEST 1: Filtrar alimentos no culinarios =====
console.log('📋 TEST 1: Filtrado de alimentos no culinarios');
console.log('='.repeat(60));

const testFoods = [
  'Tomatoes, raw',
  'Pizza, cheese, from restaurant',
  'Chicken breast, cooked with added salt',
  'Garlic, raw',
  'Baby food, apple sauce',
  'Vodka, 80 proof',
  'Fast food, hamburger',
  'Basil, fresh',
  'Milk, whole, enriched',
  'Apple, raw, with skin',
];

testFoods.forEach(food => {
  const isCulinary = culinaryIntelligence.isCulinaryIngredient(food);
  const status = isCulinary ? '✅ PASA' : '❌ RECHAZA';
  console.log(`${status} - ${food}`);
});

// ===== TEST 2: Normalización de nombres =====
console.log('\n📋 TEST 2: Normalización de nombres');
console.log('='.repeat(60));

const redundantNames = [
  'Tomatoes, red, ripe, raw',
  'Apple, raw, with skin',
  'Garlic, fresh, organic',
  'Lemon, whole, natural',
];

redundantNames.forEach(name => {
  const normalized = culinaryIntelligence.normalizeIngredientName(name);
  console.log(`"${name}"`);
  console.log(`→ "${normalized}"\n`);
});

// ===== TEST 3: Categorización culinaria =====
console.log('📋 TEST 3: Categorización culinaria');
console.log('='.repeat(60));

const ingredients = [
  'Lemon',
  'Basil',
  'Garlic',
  'Vodka',
  'Salmon',
  'Beef',
  'Jalapeño',
  'Olive oil',
  'Fernet',
  'Tomato',
];

ingredients.forEach(ing => {
  const category = culinaryIntelligence.categorizeCulinary(ing);
  console.log(`${ing.padEnd(20)} → ${category}`);
});

// ===== TEST 4: Tags regionales =====
console.log('\n📋 TEST 4: Tags regionales');
console.log('='.repeat(60));

const regionalIngredients = [
  'Soy sauce',
  'Olive oil',
  'Cilantro',
  'Tahini',
  'Turmeric',
  'Rum',
];

regionalIngredients.forEach(ing => {
  const tags = culinaryIntelligence.getRegionalTags(ing);
  console.log(`${ing.padEnd(20)} → [${tags.join(', ')}]`);
});

// ===== TEST 5: Perfil sensorial =====
console.log('\n📋 TEST 5: Generación de perfil sensorial');
console.log('='.repeat(60));

const testIngredient = 'Lemon';
const category = culinaryIntelligence.categorizeCulinary(testIngredient);
const sensory = culinaryIntelligence.generateSensoryProfile(category, testIngredient);

console.log(`Ingrediente: ${testIngredient}`);
console.log(`Categoría: ${category}`);
console.log(JSON.stringify(sensory, null, 2));

// ===== TEST 6: Compatibilidades =====
console.log('\n📋 TEST 6: Generación de compatibilidades');
console.log('='.repeat(60));

const testPairings = 'Lemon';
const { best, bad } = culinaryIntelligence.generateCompatibilities(testPairings, 'citrus');

console.log(`\n✅ Mejores combinaciones para ${testPairings}:`);
best.slice(0, 5).forEach(c => {
  console.log(`   + ${c.ingredient}: ${c.reason}`);
});

console.log(`\n❌ Malas combinaciones para ${testPairings}:`);
bad.slice(0, 3).forEach(c => {
  console.log(`   × ${c.ingredient}: ${c.reason}`);
});

// ===== TEST 7: Aliases =====
console.log('\n📋 TEST 7: Generación de aliases');
console.log('='.repeat(60));

const aliasTests = ['Cilantro', 'Eggplant', 'Zucchini'];
aliasTests.forEach(ing => {
  const aliases = culinaryIntelligence.generateAliases(ing);
  console.log(`${ing}:`);
  console.log(`   English: [${aliases.english.join(', ')}]`);
  console.log(`   Spanish: [${aliases.spanish.join(', ')}]`);
  console.log(`   Regional:`, aliases.regional);
});

// ===== TEST 8: Descripciones =====
console.log('\n📋 TEST 8: Generación de descripciones');
console.log('='.repeat(60));

const descTest = 'Garlic';
const descCategory = culinaryIntelligence.categorizeCulinary(descTest);
const descSensory = culinaryIntelligence.generateSensoryProfile(descCategory, descTest);
const descriptions = culinaryIntelligence.generateDescriptions(descTest, descCategory, descSensory);

console.log(`Ingrediente: ${descTest}`);
console.log(`Sabor: ${descriptions.flavor}`);
console.log(`Aroma: ${descriptions.aroma}`);
console.log(`Aporta: ${descriptions.contribution}`);
console.log(`Cuándo usar: ${descriptions.whenToUse}`);

// ===== TEST 9: Reacciones químicas =====
console.log('\n📋 TEST 9: Generación de reacciones químicas');
console.log('='.repeat(60));

const reactionTests = [
  { name: 'Lemon', category: 'citrus' },
  { name: 'Vodka', category: 'spirit-clear' },
  { name: 'Garlic', category: 'allium' },
  { name: 'Fernet', category: 'mixer-bitter' },
];

reactionTests.forEach(({ name, category }) => {
  const reactions = culinaryIntelligence.generateReactions(category, name);
  console.log(`\n${name} (${category}):`);
  if (reactions.length > 0) {
    reactions.forEach(r => {
      console.log(`   ⚗️ ${r.trigger} → ${r.effect} [${r.severity}]`);
      console.log(`      Ejemplos: ${r.examples.join(', ')}`);
    });
  } else {
    console.log('   Sin reacciones químicas significativas');
  }
});

// ===== TEST 10: Transformación completa =====
console.log('\n📋 TEST 10: Transformación completa USDA → CAMI');
console.log('='.repeat(60));

const mockUSDAFood = {
  fdcId: 170457,
  description: 'Tomatoes, red, ripe, raw',
  nutrition: {
    calories: 18,
    protein: 0.9,
    carbs: 3.9,
  },
  warnings: {
    allergens: ['nightshade'],
  },
};

const culinaryIngredient = culinaryIntelligence.transformToCulinaryIngredient(mockUSDAFood);

if (culinaryIngredient) {
  console.log('✅ Transformación exitosa!');
  console.log(JSON.stringify(culinaryIngredient, null, 2));
} else {
  console.log('❌ El ingrediente fue filtrado');
}

// ===== TEST 11: Filtrado masivo =====
console.log('\n📋 TEST 11: Filtrado masivo de alimentos');
console.log('='.repeat(60));

const massiveTest = [
  'Apple, raw',
  'Pizza, pepperoni, frozen',
  'Chicken breast, raw',
  'Baby food, banana',
  'Vodka',
  'Fast food, french fries',
  'Basil, fresh',
  'Soup, tomato, canned',
  'Garlic, raw',
  'Milk, enriched with vitamin D',
];

let passed = 0;
let rejected = 0;

massiveTest.forEach(food => {
  const result = culinaryIntelligence.transformToCulinaryIngredient({
    description: food,
    fdcId: 0,
  });
  
  if (result) {
    passed++;
    console.log(`✅ ${food.padEnd(40)} → ${result.culinaryCategory}`);
  } else {
    rejected++;
    console.log(`❌ ${food.padEnd(40)} → RECHAZADO`);
  }
});

console.log(`\n📊 Resultado: ${passed} aprobados, ${rejected} rechazados`);
console.log(`   Tasa de aprobación: ${((passed / massiveTest.length) * 100).toFixed(1)}%`);

console.log('\n✅ ¡Todas las pruebas completadas!\n');
