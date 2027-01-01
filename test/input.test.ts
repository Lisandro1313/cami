import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseRecipe } from '../lib/recipe.ts';
import { lookUp } from '../lib/usda.ts';

const valid = { name: 'Mojito', mode: 'bartender', items: [{ name: 'Ron', amount: 50, unit: 'ml' }], techniques: ['muddle'] };

test('a valid recipe passes and extra fields are dropped', () => {
  const result = parseRecipe({ ...valid, admin: true, items: [{ ...valid.items[0], score: 10 }] });
  assert.deepEqual(result, { recipe: valid });
});

test('bad data gives an error instead of reaching the analysis', () => {
  const item = valid.items[0];
  const bad: unknown[] = [
    null, [], 'texto', {},
    { ...valid, mode: 'otro' },
    { ...valid, name: 'x'.repeat(81) },
    { ...valid, items: [] },
    { ...valid, items: Array(31).fill(item) },
    { ...valid, items: [{ ...item, name: ' ' }] },
    { ...valid, items: [{ ...item, amount: 0 }] },
    { ...valid, items: [{ ...item, amount: '50' }] },
    { ...valid, items: [{ ...item, unit: 'constructor' }] },
    { ...valid, items: [{ ...item, cost: -1 }] },
    { ...valid, techniques: ['braise'] }, // a kitchen technique in bar mode
  ];
  for (const input of bad) assert.ok('error' in parseRecipe(input), JSON.stringify(input)?.slice(0, 80));
});

test('USDA: the key travels in a header and never in the address or the error', async () => {
  let call: { url: string; init: RequestInit } | undefined;
  const fake = (status: number, body: unknown) => (async (url: unknown, init: unknown) => {
    call = { url: String(url), init: init as RequestInit };
    return Response.json(body, { status });
  }) as typeof fetch;

  const foods = [{ fdcId: 1, description: 'Milk, whole', foodNutrients: [{ nutrientId: 1008, value: 61 }] }];
  assert.deepEqual(await lookUp('milk', 'test-key', fake(200, { foods })), { food: 'Milk, whole', fdcId: 1, kcal: 61 });
  assert.ok(!call!.url.includes('test-key'));
  assert.equal(new Headers(call!.init.headers).get('x-api-key'), 'test-key');

  assert.equal(await lookUp('nada', 'test-key', fake(200, { foods: [] })), null);
  await assert.rejects(lookUp('milk', 'test-key', fake(403, {})), (error: Error) => !error.message.includes('test-key'));
});
