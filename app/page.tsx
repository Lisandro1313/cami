'use client';

import { useRef, useState } from 'react';
import RecipeForm from '@/components/RecipeForm';
import Results from '@/components/Results';
import type { Analysis } from '@/lib/analyze';
import type { Recipe } from '@/lib/types';

type State =
  | { status: 'empty' | 'loading' }
  | { status: 'error'; message: string }
  | { status: 'done'; analysis: Analysis; comment: string | null };

export default function Home() {
  const [state, setState] = useState<State>({ status: 'empty' });
  const output = useRef<HTMLDivElement>(null);
  const request = useRef(0);

  function reset() {
    request.current += 1; // an answer still on its way belongs to the old recipe
    setState({ status: 'empty' });
  }

  async function analyze(recipe: Recipe) {
    const id = request.current += 1;
    setState({ status: 'loading' });
    let next: State;
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(recipe),
      });
      const data = await response.json();
      next = response.ok ? { status: 'done', ...data } : { status: 'error', message: data.error };
    } catch {
      next = { status: 'error', message: 'No se pudo analizar la receta. Revisá la conexión y probá de nuevo.' };
    }
    if (id !== request.current) return;
    setState(next);
    requestAnimationFrame(() => output.current?.scrollIntoView({ block: 'nearest' }));
  }

  return (
    <>
      <header>
        <p className="brand">CAMI</p>
        <h1>Probá la receta antes de prepararla.</h1>
        <p>Cargá los ingredientes y mirá qué sabor domina, si algo se corta o choca y cómo arreglarlo.</p>
      </header>
      <main>
        <RecipeForm busy={state.status === 'loading'} onAnalyze={analyze} onChange={reset} />
        <div ref={output} className="output" aria-live="polite">
          {state.status === 'empty' && <p className="placeholder">El resultado aparece acá.</p>}
          {state.status === 'loading' && <p className="placeholder">Analizando…</p>}
          {state.status === 'error' && <p className="placeholder error" role="alert">{state.message}</p>}
          {state.status === 'done' && <Results analysis={state.analysis} comment={state.comment} />}
        </div>
      </main>
      <footer className="foot">
        Los valores de sabor son estimaciones y las reglas son orientativas. No sirve como guía de alergias.
      </footer>
    </>
  );
}
