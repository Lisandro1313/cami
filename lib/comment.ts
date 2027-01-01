import type { Analysis } from './analyze.ts';
import type { Recipe } from './types.ts';

// Optional: a local model writes a short comment. It never changes the score, and
// if it is missing, slow or answers something odd, the analysis works the same.
export async function writeComment(recipe: Recipe, analysis: Analysis): Promise<string | null> {
  const url = process.env.OLLAMA_URL;
  if (!url) return null;

  const prompt = [
    'Describí en dos oraciones, en español y sin exagerar, cómo sería probar esta receta.',
    'Usá solo estos datos y no agregues ingredientes:',
    JSON.stringify({
      ingredientes: recipe.items.map(({ name, amount, unit }) => `${name} ${amount} ${unit}`),
      sabor: analysis.flavour,
      conflictos: analysis.conflicts.map((conflict) => conflict.name),
    }),
  ].join('\n');

  try {
    const response = await fetch(new URL('/api/generate', url), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: process.env.OLLAMA_MODEL || 'llama3.2', prompt, stream: false }),
      signal: AbortSignal.timeout(20_000),
    });
    if (!response.ok) return null;
    const { response: text } = await response.json();
    return typeof text === 'string' && text.trim() ? text.trim().slice(0, 600) : null;
  } catch {
    return null;
  }
}
