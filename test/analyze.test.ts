import { test } from 'node:test';
import assert from 'node:assert/strict';
import { analyze, findIngredient } from '../lib/analyze.ts';
import { INGREDIENTS } from '../lib/ingredients.ts';
import type { Recipe, Unit } from '../lib/types.ts';

type Line = [name: string, amount: number, unit?: Unit, cost?: number];
const recipe = (lines: Line[], mode: Recipe['mode'] = 'bartender'): Recipe => ({
  name: 'Prueba', mode, techniques: [],
  items: lines.map(([name, amount, unit = 'ml', cost]) => ({ name, amount, unit, cost })),
});
const conflictsOf = (...names: string[]) =>
  analyze(recipe(names.map((name) => [name, 50]))).conflicts.map((conflict) => conflict.name);

const margarita = recipe([['Tequila', 50], ['Triple Sec', 25], ['Jugo de Limón', 25], ['Almíbar Simple', 10]]);

test('a classic margarita is balanced and scores well', () => {
  const result = analyze(margarita);
  assert.equal(result.alcohol, 22.7);
  assert.ok(result.score! >= 8);
  assert.deepEqual(result.conflicts, []);
});

test('lemon with milk is a serious conflict, in any order', () => {
  const [conflict] = analyze(recipe([['Jugo de Limón', 30], ['Leche', 100]])).conflicts;
  assert.equal(conflict.severity, 'critical');
  assert.deepEqual(conflictsOf('Leche', 'Jugo de Limón'), conflictsOf('Jugo de Limón', 'Leche'));
});

test('rules compare whole words', () => {
  assert.deepEqual(conflictsOf('Ginger Beer', 'Leche'), []); // not "gin"
  assert.deepEqual(conflictsOf('Salmón', 'Salsa Inglesa'), []); // not "sal"
  assert.deepEqual(conflictsOf('Crema de Coco', 'Jugo de Lima'), []); // not dairy
});

test('ingredients written by hand also use the rules', () => {
  assert.equal(conflictsOf('leche condensada', 'limón').length, 1);
});

test('too much sugar or acid lowers the score and explains why', () => {
  const sweet = analyze(recipe([['Ron', 50], ['Almíbar Simple', 80]]));
  const sour = analyze(recipe([['Gin', 50], ['Jugo de Lima', 80]]));
  assert.match(sweet.suggestions[0], /dulce/);
  assert.match(sour.suggestions[0], /ácido/);
  assert.ok(sweet.score! < analyze(margarita).score!);
});

test('the amount matters, and units are converted', () => {
  const grams = analyze(recipe([['Papa', 1000, 'g'], ['Sal', 10, 'g']], 'chef'));
  const kilos = analyze(recipe([['Papa', 1, 'kg'], ['Sal', 10, 'g']], 'chef'));
  assert.deepEqual(grams, kilos);
});

test('unknown ingredients are reported, not guessed', () => {
  const result = analyze(recipe([['Ron', 50], ['Yerba', 10]]));
  assert.deepEqual(result.unknown, ['Yerba']);
  assert.equal(analyze(recipe([['Yerba', 10]])).score, null);
});

test('cost adds only what the person entered', () => {
  assert.equal(analyze(margarita).cost, null);
  const { cost } = analyze(recipe([['Ron', 50, 'ml', 900], ['Cola', 150, 'ml', 300], ['Lima', 1, 'unidad']]));
  assert.deepEqual(cost, { total: 1200, price: 4800, missing: 1 });
});

test('calories appear only when every ingredient has data', () => {
  const table = { rum: { kcal: 231 }, cola: { kcal: 42 } };
  assert.equal(analyze(recipe([['Ron', 50], ['Coca Cola', 100]]), table).calories, 158);
  assert.equal(analyze(margarita, table).calories, null);
});

test('the ingredient list has no repeated ids and is found without accents', () => {
  assert.equal(new Set(INGREDIENTS.map((item) => item.id)).size, INGREDIENTS.length);
  assert.equal(findIngredient('  jugo de limon ')?.id, 'lemon_juice');
});
