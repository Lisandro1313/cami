'use client';

import { useStore } from '@/lib/store';
import Header from '@/components/Header';
import RecipeInput from '@/components/RecipeInput';
import TasteRadar from '@/components/TasteRadar';
import ResultsPanel from '@/components/ResultsPanel';

export default function Home() {
  const { currentAnalysis, isAnalyzing } = useStore();

  return (
    <main className="min-h-screen bg-gradient-to-br from-gourmet-cream via-white to-amber-50">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-12 animate-fadeIn">
            <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
              CAMI
            </h1>
            <p className="text-xl text-gray-600 mb-2">
              Cock And Mix Intelligent
            </p>
            <p className="text-lg text-gray-500">
              🔮 Predice sabor, aroma y textura antes de preparar
            </p>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Input Section */}
            <div className="space-y-6">
              <RecipeInput />
            </div>

            {/* Results Section */}
            <div className="space-y-6">
              {isAnalyzing && (
                <div className="flex items-center justify-center h-64">
                  <div className="text-center">
                    <div className="w-16 h-16 border-4 border-gourmet-gold border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-600">Analizando perfil sensorial...</p>
                  </div>
                </div>
              )}
              
              {!isAnalyzing && currentAnalysis && (
                <>
                  <TasteRadar />
                  <ResultsPanel />
                </>
              )}
              
              {!isAnalyzing && !currentAnalysis && (
                <div className="bg-white rounded-2xl shadow-gourmet p-12 text-center">
                  <div className="text-6xl mb-4">🍸</div>
                  <h3 className="text-xl font-semibold text-gray-700 mb-2">
                    Agrega ingredientes para comenzar
                  </h3>
                  <p className="text-gray-500">
                    Ingresa los ingredientes, cantidades y técnicas para predecir el resultado final
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
