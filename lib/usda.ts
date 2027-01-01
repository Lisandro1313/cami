const SEARCH_URL = 'https://api.nal.usda.gov/fdc/v1/foods/search';
const ENERGY_KCAL = 1008; // USDA nutrient number

export interface Nutrition { food: string; fdcId: number; kcal: number }

interface SearchResponse {
  foods?: { fdcId: number; description: string; foodNutrients?: { nutrientId: number; value?: number }[] }[];
}

// The key goes in a header, not in the address, so it does not end up in logs or error messages
export async function lookUp(name: string, key: string, request = fetch): Promise<Nutrition | null> {
  const response = await request(SEARCH_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Api-Key': key },
    body: JSON.stringify({ query: name, pageSize: 1, dataType: ['SR Legacy'] }),
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) throw new Error(`USDA answered ${response.status} for "${name}"`);

  const [food] = ((await response.json()) as SearchResponse).foods ?? [];
  const kcal = food?.foodNutrients?.find((nutrient) => nutrient.nutrientId === ENERGY_KCAL)?.value;
  return food && kcal !== undefined ? { food: food.description, fdcId: food.fdcId, kcal } : null;
}
