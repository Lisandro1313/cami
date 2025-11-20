import { create } from 'zustand';
import { AppState, Ingredient, Technique, Recipe, AIAnalysis } from '@/types';

export const useStore = create<AppState>((set) => ({
  // Receta actual
  currentRecipe: null,
  setCurrentRecipe: (recipe) => set({ currentRecipe: recipe }),
  
  // Análisis actual
  currentAnalysis: null,
  setCurrentAnalysis: (analysis) => set({ currentAnalysis: analysis }),
  
  // Ingredientes
  ingredients: [],
  addIngredient: (ingredient) => 
    set((state) => ({ ingredients: [...state.ingredients, ingredient] })),
  removeIngredient: (id) => 
    set((state) => ({ 
      ingredients: state.ingredients.filter((i) => i.id !== id) 
    })),
  updateIngredient: (id, updates) =>
    set((state) => ({
      ingredients: state.ingredients.map((i) =>
        i.id === id ? { ...i, ...updates } : i
      ),
    })),
  clearIngredients: () => set({ ingredients: [] }),
  
  // Técnicas
  techniques: [],
  addTechnique: (technique) =>
    set((state) => ({ techniques: [...state.techniques, technique] })),
  removeTechnique: (id) =>
    set((state) => ({ 
      techniques: state.techniques.filter((t) => t.id !== id) 
    })),
  
  // Modo
  mode: 'bartender',
  setMode: (mode) => set({ mode }),
  
  // Loading
  isAnalyzing: false,
  setIsAnalyzing: (loading) => set({ isAnalyzing: loading }),
}));
