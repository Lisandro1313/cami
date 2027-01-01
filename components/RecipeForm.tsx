'use client';

import { useState } from 'react';
import { INGREDIENTS } from '@/lib/ingredients';
import { findIngredient } from '@/lib/analyze';
import { MAX_ITEMS, UNITS } from '@/lib/recipe';
import { TECHNIQUES } from '@/lib/techniques';
import type { Mode, Recipe, RecipeItem, Unit } from '@/lib/types';

const EXAMPLES: Record<Mode, Recipe> = {
  bartender: {
    name: 'Margarita', mode: 'bartender', techniques: ['shake'],
    items: [
      { name: 'Tequila', amount: 50, unit: 'ml' },
      { name: 'Triple Sec', amount: 25, unit: 'ml' },
      { name: 'Jugo de Limón', amount: 25, unit: 'ml' },
      { name: 'Almíbar Simple', amount: 10, unit: 'ml' },
    ],
  },
  chef: {
    name: 'Roast beef braseado', mode: 'chef', techniques: ['braise'],
    items: [
      { name: 'Roast Beef', amount: 1, unit: 'kg' },
      { name: 'Naranja', amount: 2, unit: 'unidad' },
      { name: 'Cebolla', amount: 2, unit: 'unidad' },
      { name: 'Zanahoria', amount: 3, unit: 'unidad' },
      { name: 'Vino Tinto', amount: 200, unit: 'ml' },
    ],
  },
};
const emptyRecipe = (mode: Mode): Recipe => ({ name: '', mode, items: [], techniques: [] });
const EMPTY_LINE = { name: '', amount: '', unit: 'ml' as Unit, cost: '' };

interface Props { busy: boolean; onAnalyze: (recipe: Recipe) => void; onChange: () => void }

export default function RecipeForm({ busy, onAnalyze, onChange }: Props) {
  const [recipe, setRecipe] = useState<Recipe>(emptyRecipe('bartender'));
  const [line, setLine] = useState(EMPTY_LINE);

  function update(changes: Partial<Recipe>) {
    setRecipe({ ...recipe, ...changes });
    onChange(); // the previous result no longer matches the recipe
  }

  function changeName(name: string) {
    const known = findIngredient(name);
    setLine({ ...line, name, unit: known ? known.unit : line.unit });
  }

  function addLine(event: React.FormEvent) {
    event.preventDefault();
    const item: RecipeItem = {
      name: line.name.trim(),
      amount: Number(line.amount),
      unit: line.unit,
      ...(line.cost && { cost: Number(line.cost) }),
    };
    if (!item.name) return;
    update({ items: [...recipe.items, item] });
    setLine(EMPTY_LINE);
    document.getElementById('ingredient')?.focus();
  }

  const toggle = (id: string) => update({
    techniques: recipe.techniques.includes(id)
      ? recipe.techniques.filter((technique) => technique !== id)
      : [...recipe.techniques, id],
  });

  return (
    <section className="ticket" aria-labelledby="recipe-title">
      <div className="ticket-head">
        <h2 id="recipe-title">Receta</h2>
        <button type="button" className="link" onClick={() => update(EXAMPLES[recipe.mode])}>Cargar un ejemplo</button>
      </div>

      <fieldset className="modes">
        <legend>¿Qué vas a preparar?</legend>
        {(['bartender', 'chef'] as const).map((mode) => (
          <label key={mode}>
            <input type="radio" name="mode" checked={recipe.mode === mode} onChange={() => update(emptyRecipe(mode))} />
            <span>{mode === 'bartender' ? 'Un trago' : 'Un plato'}</span>
          </label>
        ))}
      </fieldset>

      <div className="field">
        <label htmlFor="name">Nombre (opcional)</label>
        <input id="name" value={recipe.name} maxLength={80} onChange={(event) => update({ name: event.target.value })} />
      </div>

      <form className="add" onSubmit={addLine}>
        <div className="field wide">
          <label htmlFor="ingredient">Ingrediente</label>
          <input
            id="ingredient" list="ingredients" required maxLength={60} autoComplete="off"
            value={line.name} onChange={(event) => changeName(event.target.value)}
          />
          <datalist id="ingredients">
            {INGREDIENTS.map((ingredient) => <option key={ingredient.id} value={ingredient.name} />)}
          </datalist>
        </div>
        <div className="field">
          <label htmlFor="amount">Cantidad</label>
          <input
            id="amount" type="number" inputMode="decimal" required min="0.01" max="100000" step="any"
            value={line.amount} onChange={(event) => setLine({ ...line, amount: event.target.value })}
          />
        </div>
        <div className="field">
          <label htmlFor="unit">Unidad</label>
          <select id="unit" value={line.unit} onChange={(event) => setLine({ ...line, unit: event.target.value as Unit })}>
            {UNITS.map((unit) => <option key={unit}>{unit}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="cost">Costo $ (opcional)</label>
          <input
            id="cost" type="number" inputMode="decimal" min="0" max="1000000000" step="any"
            value={line.cost} onChange={(event) => setLine({ ...line, cost: event.target.value })}
          />
        </div>
        <button type="submit" disabled={recipe.items.length >= MAX_ITEMS}>Agregar</button>
      </form>

      {recipe.items.length === 0 ? <p className="soft">Todavía no hay ingredientes.</p> : (
        <ul className="items">
          {recipe.items.map((item, i) => (
            <li key={`${item.name}-${i}`}>
              <span>{item.name}</span>
              <span className="amount">{item.amount.toLocaleString('es-AR')} {item.unit}</span>
              <button
                type="button" className="remove" aria-label={`Quitar ${item.name}`}
                onClick={() => update({ items: recipe.items.filter((_, index) => index !== i) })}
              >×</button>
            </li>
          ))}
        </ul>
      )}

      <fieldset className="techniques">
        <legend>Técnicas</legend>
        {TECHNIQUES.filter((technique) => technique.mode === recipe.mode).map((technique) => (
          <label key={technique.id}>
            <input type="checkbox" checked={recipe.techniques.includes(technique.id)} onChange={() => toggle(technique.id)} />
            <span>{technique.name}</span>
          </label>
        ))}
      </fieldset>

      <button type="button" className="primary" disabled={busy || recipe.items.length === 0} onClick={() => onAnalyze(recipe)}>
        {busy ? 'Analizando…' : 'Analizar receta'}
      </button>
    </section>
  );
}
