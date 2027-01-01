import { analyze } from '@/lib/analyze';
import { writeComment } from '@/lib/comment';
import { parseRecipe } from '@/lib/recipe';
import nutrition from '@/data/nutrition.json';

const MAX_BYTES = 20_000;

export async function POST(request: Request) {
  if (!request.headers.get('content-type')?.startsWith('application/json')) {
    return Response.json({ error: 'Se esperaba JSON' }, { status: 415 });
  }

  let input: unknown;
  try {
    const body = await request.text();
    if (body.length > MAX_BYTES) return Response.json({ error: 'La receta es demasiado grande' }, { status: 413 });
    input = JSON.parse(body);
  } catch {
    return Response.json({ error: 'La receta no es válida' }, { status: 400 });
  }

  const result = parseRecipe(input);
  if ('error' in result) return Response.json(result, { status: 400 });

  const analysis = analyze(result.recipe, nutrition);
  return Response.json({ analysis, comment: await writeComment(result.recipe, analysis) });
}
