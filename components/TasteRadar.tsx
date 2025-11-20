'use client';

import { useStore } from '@/lib/store';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Legend } from 'recharts';
import { TasteRadarData } from '@/types';

export default function TasteRadar() {
  const { currentAnalysis } = useStore();

  if (!currentAnalysis) return null;

  // Convertir el análisis a datos del radar - 10 DIMENSIONES
  const radarData: { attribute: string; value: number; fullMark: number }[] = [
    { attribute: 'Dulzor', value: currentAnalysis.flavorProfile.sweetness, fullMark: 10 },
    { attribute: 'Acidez', value: currentAnalysis.flavorProfile.acidity, fullMark: 10 },
    { attribute: 'Amargor', value: currentAnalysis.flavorProfile.bitterness, fullMark: 10 },
    { attribute: 'Frescura', value: currentAnalysis.flavorProfile.freshness, fullMark: 10 },
    { attribute: 'Alcohol', value: currentAnalysis.flavorProfile.alcoholStrength, fullMark: 10 },
    { attribute: 'Balance', value: currentAnalysis.flavorProfile.balance * 10, fullMark: 10 },
    { attribute: 'Persistencia', value: currentAnalysis.flavorProfile.persistence, fullMark: 10 },
    { attribute: 'Contraste', value: currentAnalysis.flavorProfile.aromaContrast, fullMark: 10 },
    { attribute: 'Complejidad', value: currentAnalysis.verdict.score, fullMark: 10 },
    { attribute: 'Presentación', value: currentAnalysis.verdict.score, fullMark: 10 },
  ];

  // Determinar color según veredicto
  const getVerdictColor = () => {
    const rating = currentAnalysis.verdict.rating;
    if (rating === 'excellent') return { stroke: '#10b981', fill: '#34d399' };
    if (rating === 'good') return { stroke: '#3b82f6', fill: '#60a5fa' };
    if (rating === 'improvable') return { stroke: '#f59e0b', fill: '#fbbf24' };
    if (rating === 'bad') return { stroke: '#ef4444', fill: '#f87171' };
    return { stroke: '#dc2626', fill: '#ef4444' };
  };

  const colors = getVerdictColor();

  return (
    <div className="bg-white rounded-2xl shadow-gourmet p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        🔮 Taste Simulator
      </h2>
      <p className="text-gray-600 mb-6">
        Perfil sensorial dinámico de tu {currentAnalysis ? 'creación' : 'receta'}
      </p>

      <div className="h-96">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={radarData}>
            <PolarGrid stroke="#e5e7eb" />
            <PolarAngleAxis 
              dataKey="attribute" 
              tick={{ fill: '#6b7280', fontSize: 12 }}
            />
            <PolarRadiusAxis 
              angle={90} 
              domain={[0, 10]} 
              tick={{ fill: '#9ca3af', fontSize: 10 }}
            />
            <Radar
              name="Perfil Sensorial"
              dataKey="value"
              stroke={colors.stroke}
              fill={colors.fill}
              fillOpacity={0.6}
              strokeWidth={2}
            />
            <Legend />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {/* Balance Score */}
      <div className="mt-6 p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">Balance General</p>
            <p className="text-2xl font-bold text-amber-600">
              {(currentAnalysis.flavorProfile.balance * 10).toFixed(1)}/10
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">Complejidad</p>
            <p className="text-lg font-semibold text-orange-600 capitalize">
              {currentAnalysis.recommendation.complexity}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
