'use client';

import { useStore } from '@/lib/store';
import { Lightbulb, TrendingUp, DollarSign, Palette, AlertTriangle, CheckCircle, XCircle, Zap } from 'lucide-react';

export default function ResultsPanel() {
  const { currentAnalysis } = useStore();

  if (!currentAnalysis) return null;

  // Determinar ícono y colores del veredicto
  const getVerdictStyle = () => {
    const rating = currentAnalysis.verdict.rating;
    if (rating === 'excellent') return {
      icon: <CheckCircle size={32} />,
      bg: 'from-green-500 to-emerald-600',
      text: 'text-green-50',
      badge: 'bg-green-100 text-green-800'
    };
    if (rating === 'good') return {
      icon: <CheckCircle size={32} />,
      bg: 'from-blue-500 to-cyan-600',
      text: 'text-blue-50',
      badge: 'bg-blue-100 text-blue-800'
    };
    if (rating === 'improvable') return {
      icon: <Zap size={32} />,
      bg: 'from-amber-500 to-orange-600',
      text: 'text-amber-50',
      badge: 'bg-amber-100 text-amber-800'
    };
    if (rating === 'bad') return {
      icon: <AlertTriangle size={32} />,
      bg: 'from-orange-500 to-red-600',
      text: 'text-orange-50',
      badge: 'bg-orange-100 text-orange-800'
    };
    return {
      icon: <XCircle size={32} />,
      bg: 'from-red-600 to-rose-700',
      text: 'text-red-50',
      badge: 'bg-red-100 text-red-800'
    };
  };

  const verdictStyle = getVerdictStyle();

  // Función para traducir tipos de conflicto
  const translateConflictType = (type: string) => {
    const translations: Record<string, string> = {
      'chemical': '⚗️ Conflicto Químico',
      'flavor-clash': '👅 Choque de Sabores',
      'excessive': '⚠️ Sabor Excesivo',
      'texture': '🧊 Textura Incompatible',
      'visual': '👁️ Presentación Desagradable',
      'aroma-clash': '👃 Choque de Aromas'
    };
    return translations[type] || type;
  };

  const getSeverityColor = (severity: string) => {
    if (severity === 'critical') return 'bg-red-500 text-white';
    if (severity === 'high') return 'bg-orange-500 text-white';
    if (severity === 'medium') return 'bg-amber-500 text-white';
    return 'bg-yellow-400 text-gray-800';
  };

  return (
    <div className="space-y-6">
      {/* VEREDICTO PRINCIPAL */}
      <div className={`bg-gradient-to-br ${verdictStyle.bg} rounded-2xl shadow-gourmet p-8 text-white`}>
        <div className="flex items-center gap-4 mb-4">
          {verdictStyle.icon}
          <div className="flex-1">
            <h2 className="text-3xl font-bold">Veredicto Final</h2>
            <p className={`text-lg mt-1 ${verdictStyle.text}`}>
              {currentAnalysis.verdict.summary}
            </p>
          </div>
          <div className="text-right">
            <div className="text-5xl font-black opacity-90">
              {currentAnalysis.verdict.score.toFixed(1)}
            </div>
            <div className="text-sm opacity-75">/ 10</div>
          </div>
        </div>
        
        <div className="flex gap-3 mt-4">
          <span className={`${verdictStyle.badge} px-4 py-2 rounded-full font-semibold uppercase text-sm`}>
            {currentAnalysis.verdict.rating}
          </span>
          {currentAnalysis.verdict.isViable ? (
            <span className="bg-white/20 px-4 py-2 rounded-full font-semibold text-sm">
              ✅ Viable
            </span>
          ) : (
            <span className="bg-black/20 px-4 py-2 rounded-full font-semibold text-sm">
              ❌ No Recomendable
            </span>
          )}
        </div>
      </div>

      {/* CONFLICTOS DETECTADOS */}
      {currentAnalysis.conflicts && currentAnalysis.conflicts.length > 0 && (
        <div className="bg-white rounded-2xl shadow-gourmet p-6 border-2 border-red-200">
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <AlertTriangle className="text-red-600" size={24} />
            Conflictos Detectados
          </h3>
          
          <div className="space-y-4">
            {currentAnalysis.conflicts.map((conflict, idx) => (
              <div key={idx} className="border-l-4 border-red-500 pl-4 py-2">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-semibold text-gray-800">
                        {translateConflictType(conflict.type)}
                      </span>
                      <span className={`px-2 py-1 rounded text-xs font-bold ${getSeverityColor(conflict.severity)}`}>
                        {conflict.severity}
                      </span>
                    </div>
                    <p className="text-gray-700 mb-2">{conflict.description}</p>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {conflict.affectedIngredients.map((ing, i) => (
                        <span key={i} className="px-2 py-1 bg-red-100 text-red-700 rounded text-sm">
                          {ing}
                        </span>
                      ))}
                    </div>
                    {conflict.suggestion && (
                      <p className="text-sm text-blue-600 mt-2">
                        💡 <strong>Sugerencia:</strong> {conflict.suggestion}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VERSIÓN ARREGLADA */}
      {currentAnalysis.fixedVersion && (
        <div className="bg-gradient-to-br from-emerald-50 to-teal-100 rounded-2xl shadow-gourmet p-6 border-2 border-emerald-300">
          <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            ✨ Versión Arreglada
          </h3>
          
          <div className="bg-white rounded-xl p-5 mb-4">
            <h4 className="text-xl font-bold text-emerald-700 mb-2">
              {currentAnalysis.fixedVersion.name}
            </h4>
            <p className="text-gray-700 mb-4">{currentAnalysis.fixedVersion.description}</p>
            
            <div className="space-y-2 mb-4">
              <p className="font-semibold text-gray-800">Cambios sugeridos:</p>
              <ul className="list-disc list-inside space-y-1">
                {currentAnalysis.fixedVersion.changes.map((change, idx) => (
                  <li key={idx} className="text-gray-700">{change}</li>
                ))}
              </ul>
            </div>
            
            <div className="flex items-center gap-4 p-4 bg-emerald-50 rounded-lg">
              <div>
                <p className="text-sm text-gray-600">Score Esperado</p>
                <p className="text-3xl font-bold text-emerald-600">
                  {currentAnalysis.fixedVersion.expectedScore}/10
                </p>
              </div>
              <div className="flex-1 border-l-2 border-emerald-300 pl-4">
                <p className="text-sm font-semibold text-gray-700">Por qué funciona mejor:</p>
                <p className="text-gray-600 text-sm mt-1">
                  {currentAnalysis.fixedVersion.whyItWorks}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Perfil de Sabor */}
      <div className="bg-white rounded-2xl shadow-gourmet p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          👅 Perfil de Sabor Final
        </h3>
        
        <div className="space-y-3">
          <div>
            <h4 className="font-semibold text-gray-700 mb-2">Notas Altas (primeras)</h4>
            <div className="flex flex-wrap gap-2">
              {currentAnalysis.flavorNotes?.high?.map((note, i) => (
                <span key={i} className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-sm">
                  {note}
                </span>
              )) || <span className="text-gray-500">-</span>}
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-700 mb-2">Notas Medias</h4>
            <div className="flex flex-wrap gap-2">
              {currentAnalysis.flavorNotes?.mid?.map((note, i) => (
                <span key={i} className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm">
                  {note}
                </span>
              )) || <span className="text-gray-500">-</span>}
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-700 mb-2">Notas Bajas (persistentes)</h4>
            <div className="flex flex-wrap gap-2">
              {currentAnalysis.flavorNotes?.low?.map((note, i) => (
                <span key={i} className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm">
                  {note}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Aromas */}
      <div className="bg-white rounded-2xl shadow-gourmet p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          👃 Aromas Dominantes
        </h3>
        
        <div className="space-y-3">
          <div>
            <h4 className="font-semibold text-gray-700 mb-2">Primarios</h4>
            <div className="flex flex-wrap gap-2">
              {currentAnalysis.aromas?.primary?.map((aroma, i) => (
                <span key={i} className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm capitalize">
                  {aroma}
                </span>
              )) || <span className="text-gray-500">-</span>}
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-700 mb-2">Secundarios</h4>
            <div className="flex flex-wrap gap-2">
              {currentAnalysis.aromas?.secondary?.map((aroma, i) => (
                <span key={i} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm capitalize">
                  {aroma}
                </span>
              )) || <span className="text-gray-500">-</span>}
            </div>
          </div>
          
          <div className="mt-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Intensidad aromática</span>
              <span className="font-bold text-gray-800">{currentAnalysis.aromas?.intensity || 0}/10</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
              <div 
                className="bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full transition-all"
                style={{ width: `${(currentAnalysis.aromas?.intensity || 0) * 10}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Textura y Apariencia */}
      <div className="bg-white rounded-2xl shadow-gourmet p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Palette size={24} />
          Textura & Apariencia
        </h3>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600 mb-1">Cuerpo</p>
            <p className="font-semibold text-gray-800 capitalize">{currentAnalysis.texture?.bodyLevel || '-'}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Suavidad</p>
            <p className="font-semibold text-gray-800">{currentAnalysis.texture?.smoothness || 0}/10</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Color</p>
            <p className="font-semibold text-gray-800">{currentAnalysis.appearance?.color || '-'}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Opacidad</p>
            <p className="font-semibold text-gray-800 capitalize">{currentAnalysis.appearance?.opacity || '-'}</p>
          </div>
        </div>
        
        <div className="mt-4 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
          <p className="text-sm font-medium text-gray-700">Sensación en boca</p>
          <p className="text-gray-600 mt-1">{currentAnalysis.texture?.mouthfeel || '-'}</p>
        </div>
        
        <div className="mt-4 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
          <p className="text-sm font-medium text-gray-700">✨ Presentación sugerida</p>
          <p className="text-gray-600 mt-1">{currentAnalysis.appearance?.presentation || '-'}</p>
          <p className="text-sm text-blue-600 mt-2 font-medium">
            Garnish: {currentAnalysis.appearance?.garnishSuggestion || 'Sin sugerencia'}
          </p>
        </div>
      </div>

      {/* Recomendación Profesional */}
      <div className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl shadow-gourmet p-6 text-white">
        <h3 className="text-2xl font-bold mb-4">💡 Recomendación Profesional</h3>
        <p className="text-amber-50 leading-relaxed mb-4">
          {currentAnalysis.recommendation?.summary || 'Sin recomendaciones disponibles'}
        </p>
        
        <div className="grid grid-cols-2 gap-4 mt-4">
          <div className="bg-white/10 backdrop-blur rounded-lg p-3">
            <p className="text-xs text-amber-100">Complejidad</p>
            <p className="font-bold capitalize mt-1">{currentAnalysis.recommendation?.complexity || '-'}</p>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-lg p-3">
            <p className="text-xs text-amber-100">Temperatura ideal</p>
            <p className="font-bold mt-1">{currentAnalysis.recommendation?.idealTemperature || 'Ambiente'}</p>
          </div>
        </div>
        
        <div className="mt-4 bg-white/10 backdrop-blur rounded-lg p-3">
          <p className="text-xs text-amber-100 mb-2">Perfecto para</p>
          <div className="flex flex-wrap gap-2">
            {currentAnalysis.recommendation?.perfectFor?.map((occasion, i) => (
              <span key={i} className="px-2 py-1 bg-white/20 rounded text-sm">
                {occasion}
              </span>
            )) || <span className="text-sm text-amber-100">-</span>}
          </div>
        </div>
      </div>

      {/* Sugerencias de Mejora */}
      {currentAnalysis.improvements.length > 0 && (
        <div className="bg-white rounded-2xl shadow-gourmet p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Lightbulb size={24} className="text-yellow-500" />
            Sugerencias de Mejora
          </h3>
          
          <div className="space-y-3">
            {currentAnalysis.improvements.map((improvement, i) => (
              <div key={i} className="p-4 border-l-4 border-yellow-400 bg-yellow-50 rounded">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-gray-800 capitalize">{improvement.type}</span>
                  <span className={`text-xs px-2 py-1 rounded ${
                    improvement.difficulty === 'easy' ? 'bg-green-100 text-green-700' :
                    improvement.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {improvement.difficulty}
                  </span>
                </div>
                <p className="text-gray-700">{improvement.description}</p>
                <p className="text-sm text-gray-600 mt-2">
                  <strong>Impacto:</strong> {improvement.impact}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Variantes */}
      {currentAnalysis.variants.length > 0 && (
        <div className="bg-white rounded-2xl shadow-gourmet p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <TrendingUp size={24} className="text-blue-500" />
            Variantes Sugeridas
          </h3>
          
          <div className="grid gap-4">
            {currentAnalysis.variants.map((variant, i) => (
              <div key={i} className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
                <h4 className="font-bold text-gray-800 mb-2">{variant.name}</h4>
                <p className="text-gray-600 text-sm mb-3">{variant.description}</p>
                <div className="space-y-1">
                  {variant.changes.map((change, j) => (
                    <p key={j} className="text-sm text-blue-600">• {change}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Economics */}
      {currentAnalysis.economics && (
        <div className="bg-white rounded-2xl shadow-gourmet p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <DollarSign size={24} className="text-green-500" />
            Costos y Rentabilidad
          </h3>
          
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600">Costo Total</p>
              <p className="text-2xl font-bold text-gray-800">
                ${currentAnalysis.economics?.totalCost?.toFixed(2) || '0.00'}
              </p>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-gray-600">Precio Sugerido</p>
              <p className="text-2xl font-bold text-blue-600">
                ${currentAnalysis.economics?.suggestedPrice?.toFixed(2) || '0.00'}
              </p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <p className="text-sm text-gray-600">Margen</p>
              <p className="text-2xl font-bold text-green-600">
                {currentAnalysis.economics?.profitMargin?.toFixed(0) || '0'}%
              </p>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-700 mb-3">Desglose de Costos</h4>
            <div className="space-y-2">
              {currentAnalysis.economics?.costBreakdown?.map((item, i) => (
                <div key={i} className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-700">{item.ingredient}</span>
                  <span className="font-semibold text-gray-800">${item.cost?.toFixed(2) || '0.00'}</span>
                </div>
              )) || <p className="text-gray-500">No hay datos de costos</p>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
