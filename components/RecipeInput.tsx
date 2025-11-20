'use client';

import { useState } from 'react';
import { useStore } from '@/lib/store';
import { getTechniquesByMode } from '@/lib/techniques-database';
import { Ingredient, Technique } from '@/types';
import { Plus, X, Search, Sparkles } from 'lucide-react';

export default function RecipeInput() {
  const { 
    ingredients, 
    addIngredient, 
    removeIngredient, 
    techniques, 
    addTechnique, 
    removeTechnique,
    mode,
    setIsAnalyzing,
    setCurrentAnalysis,
  } = useStore();

  const [ingredientSearch, setIngredientSearch] = useState('');
  const [selectedAmount, setSelectedAmount] = useState('');
  const [selectedUnit, setSelectedUnit] = useState('ml');
  const [searchResults, setSearchResults] = useState<Partial<Ingredient>[]>([]);
  const [recipeName, setRecipeName] = useState('');

  const availableTechniques = getTechniquesByMode(mode);

  // Buscar ingredientes desde la API
  const handleSearch = async (query: string) => {
    setIngredientSearch(query);
    if (query.length > 1) {
      try {
        const response = await fetch(`/api/ingredients?q=${encodeURIComponent(query)}&limit=10`);
        const data = await response.json();
        if (data.success && data.results) {
          setSearchResults(data.results);
        }
      } catch (error) {
        console.error('Error searching ingredients:', error);
        setSearchResults([]);
      }
    } else {
      setSearchResults([]);
    }
  };

  // Agregar ingrediente
  const handleAddIngredient = (ingredientData?: Partial<Ingredient>) => {
    if (!selectedAmount || !ingredientSearch) return;

    // Si no hay ingrediente seleccionado de la BD, usar entrada manual
    const ingredient = ingredientData || {
      id: ingredientSearch.toLowerCase().replace(/\s+/g, '_'),
      name: ingredientSearch,
      category: 'other' as const,
    };

    const newIngredient: Ingredient = {
      id: `${ingredient.id || 'custom'}-${Date.now()}`,
      name: ingredient.name || ingredientSearch,
      amount: parseFloat(selectedAmount),
      unit: selectedUnit,
      category: ingredient.category || 'other',
      sensoryProfile: ingredient.sensoryProfile,
      cost: ingredient.cost,
    };

    addIngredient(newIngredient);
    setIngredientSearch('');
    setSelectedAmount('');
    setSearchResults([]);
  };

  // Analizar receta
  const handleAnalyze = async () => {
    if (ingredients.length === 0) return;

    setIsAnalyzing(true);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          recipe: {
            id: Date.now().toString(),
            name: recipeName || 'Mi Receta',
            type: mode === 'bartender' ? 'cocktail' : 'food',
            ingredients,
            techniques,
            createdAt: new Date(),
          },
          includeVariants: true,
          includeEconomics: true,
        }),
      });

      const data = await response.json();
      
      if (data.success) {
        setCurrentAnalysis(data.analysis);
      }
    } catch (error) {
      console.error('Error analyzing recipe:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-gourmet p-6 space-y-6">
      {/* Nombre de la receta */}
      <div>
        <label className="block text-sm font-medium text-gray-900 mb-2">
          Nombre de tu {mode === 'bartender' ? 'cóctel' : 'plato'}
        </label>
        <input
          type="text"
          value={recipeName}
          onChange={(e) => setRecipeName(e.target.value)}
          placeholder={mode === 'bartender' ? 'Ej: Mojito de frutos rojos' : 'Ej: Roast beef braseado'}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent text-gray-900 placeholder-gray-900"
        />
      </div>

      {/* Buscar ingredientes */}
      <div>
        <label className="block text-sm font-medium text-gray-900 mb-2">
          Agregar ingredientes
        </label>
        <div className="relative">
          <Search className="absolute left-3 top-3 text-gray-900" size={20} />
          <input
            type="text"
            value={ingredientSearch}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Buscar ingrediente..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent text-gray-900 placeholder-gray-900"
          />
        </div>

        {/* Resultados de búsqueda */}
        {searchResults.length > 0 && (
          <div className="mt-2 bg-gray-50 border border-gray-200 rounded-lg max-h-48 overflow-y-auto">
            {searchResults.map((result) => (
              <div
                key={result.id}
                className="p-3 hover:bg-gray-100 cursor-pointer flex items-center justify-between"
                onClick={() => {
                  setIngredientSearch(result.name || '');
                  setSearchResults([result]);
                }}
              >
                <span className="font-medium text-gray-900">{result.name}</span>
                <span className="text-sm text-gray-900">{result.category}</span>
              </div>
            ))}
          </div>
        )}

        {/* Input de cantidad */}
        {ingredientSearch && (
          <div className="mt-3 flex gap-2">
            <input
              type="number"
              value={selectedAmount}
              onChange={(e) => setSelectedAmount(e.target.value)}
              placeholder="Cantidad"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-900"
            />
            <select
              value={selectedUnit}
              onChange={(e) => setSelectedUnit(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg text-gray-900"
            >
              <option value="ml">ml</option>
              <option value="g">g</option>
              <option value="kg">kg</option>
              <option value="unidad">unidad</option>
              <option value="hojas">hojas</option>
            </select>
            <button
              onClick={() => handleAddIngredient(searchResults.length > 0 ? searchResults[0] : undefined)}
              disabled={!selectedAmount || !ingredientSearch}
              className="px-4 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              title={searchResults.length === 0 ? 'Agregar ingrediente personalizado' : 'Agregar ingrediente'}
            >
              <Plus size={20} />
            </button>
          </div>
        )}
      </div>

      {/* Lista de ingredientes agregados */}
      {ingredients.length > 0 && (
        <div>
          <h3 className="text-sm font-medium text-gray-900 mb-2">Ingredientes agregados</h3>
          <div className="space-y-2">
            {ingredients.map((ingredient) => (
              <div
                key={ingredient.id}
                className="flex items-center justify-between bg-gray-50 p-3 rounded-lg"
              >
                <div>
                  <span className="font-medium text-gray-900">{ingredient.name}</span>
                  <span className="text-gray-900 ml-2">
                    {ingredient.amount} {ingredient.unit}
                  </span>
                </div>
                <button
                  onClick={() => removeIngredient(ingredient.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <X size={18} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Técnicas */}
      <div>
        <h3 className="text-sm font-medium text-gray-900 mb-2">Técnicas de preparación</h3>
        <div className="grid grid-cols-2 gap-2">
          {availableTechniques.map((technique) => {
            const isSelected = techniques.some((t) => t.id === technique.id);
            return (
              <button
                key={technique.id}
                onClick={() => {
                  if (isSelected) {
                    removeTechnique(technique.id);
                  } else {
                    addTechnique(technique);
                  }
                }}
                className={`p-3 rounded-lg border-2 transition-all text-left ${
                  isSelected
                    ? 'border-amber-500 bg-amber-50 text-amber-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="font-medium text-sm text-gray-900">{technique.name}</div>
                <div className="text-xs text-gray-900 mt-1">{technique.duration}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Botón de análisis */}
      <button
        onClick={handleAnalyze}
        disabled={ingredients.length === 0}
        className="w-full py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-xl font-semibold text-lg hover:from-amber-600 hover:to-orange-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        <Sparkles size={24} />
        Predecir Resultado Final
      </button>
    </div>
  );
}
