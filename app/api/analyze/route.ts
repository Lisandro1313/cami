import { NextRequest, NextResponse } from 'next/server';
import { AnalyzeRequest, AIAnalysis, TasteRadarData } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const body: AnalyzeRequest = await request.json();
    const { recipe, includeVariants = true, includeEconomics = true } = body;

    console.log('📋 Analyzing recipe:', recipe.name);
    console.log('🤖 Using Ollama (llama3.2) - Local AI');

    // Construir el prompt para Ollama
    const systemPrompt = `Eres un experto sommelier y chef con conocimientos profundos en análisis sensorial, coctelería y gastronomía. 
Tu trabajo es predecir con precisión el sabor, aroma, textura y apariencia final de recetas basándote en ingredientes y técnicas.
Debes proporcionar análisis detallados, científicos pero comprensibles, con recomendaciones profesionales.
Siempre responde en formato JSON válido siguiendo el schema proporcionado.`;

    const userPrompt = buildAnalysisPrompt(recipe);
    const fullPrompt = `${systemPrompt}\n\n${userPrompt}`;

    // Llamar a Ollama API
    const ollamaResponse = await fetch('http://localhost:11434/api/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama3.2',
        prompt: fullPrompt,
        stream: false,
        format: 'json',
        options: {
          temperature: 0.7,
          num_predict: 2500,
        },
      }),
    });

    if (!ollamaResponse.ok) {
      throw new Error(`Ollama API error: ${ollamaResponse.status}`);
    }

    const ollamaData = await ollamaResponse.json();
    console.log('✅ Ollama response received');

    const responseText = ollamaData.response;
    if (!responseText) {
      throw new Error('No response from Ollama');
    }

    const analysisData = JSON.parse(responseText);

    // Construir el análisis completo
    const analysis: AIAnalysis = {
      verdict: analysisData.verdict || {
        score: 5,
        rating: 'improvable',
        summary: 'Análisis pendiente',
        isViable: true,
      },
      conflicts: analysisData.conflicts || [],
      flavorProfile: analysisData.flavorProfile || {
        sweetness: 5,
        acidity: 5,
        bitterness: 5,
        freshness: 5,
        alcoholStrength: 5,
        balance: 0.7,
        persistence: 5,
        aromaContrast: 5,
      },
      flavorNotes: analysisData.flavorNotes || {
        high: [],
        mid: [],
        low: [],
      },
      aromas: analysisData.aromas || {
        primary: [],
        secondary: [],
        intensity: 5,
      },
      texture: analysisData.texture || {
        bodyLevel: 'medium',
        mouthfeel: '',
        smoothness: 5,
      },
      appearance: analysisData.appearance || {
        color: '',
        opacity: 'translucent',
        presentation: '',
        garnishSuggestion: '',
      },
      recommendation: analysisData.recommendation || {
        summary: '',
        complexity: 'medium',
        servingSuggestion: '',
        perfectFor: [],
      },
      improvements: analysisData.improvements || [],
      variants: includeVariants ? (analysisData.variants || []) : [],
      fixedVersion: analysisData.fixedVersion || undefined,
    };

    // Calcular economics si se solicitó
    if (includeEconomics) {
      analysis.economics = calculateEconomics(recipe);
    }

    return NextResponse.json({
      success: true,
      analysis,
    });
  } catch (error) {
    console.error('❌ Error analyzing recipe:', error);
    
    // Log más detalles del error
    if (error instanceof Error) {
      console.error('Error message:', error.message);
      console.error('Error stack:', error.stack);
    }
    
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}

function buildAnalysisPrompt(recipe: any): string {
  const ingredientsList = recipe.ingredients
    .map((ing: any) => `${ing.name} (${ing.amount} ${ing.unit})`)
    .join(', ');

  const techniquesList = recipe.techniques
    .map((tech: any) => tech.name)
    .join(', ');

  return `
Eres un experto sommelier y chef con 20 años de experiencia. Tu trabajo es analizar combinaciones de ingredientes con HONESTIDAD BRUTAL.

REGLAS CRÍTICAS:
1. Si algo NO funciona, DILO. No endulces desastres.
2. Detecta conflictos químicos (leche+ácido, alcohol fuerte+lácteos, etc)
3. Detecta choques de sabor (ajo+chocolate, anís+cítricos, amargo+amargo excesivo)
4. Detecta problemas de textura (gelatina+gas, palta+soda)
5. Detecta problemas visuales (aunque sepa bien, si se ve horrible, márcalo)
6. Si la mezcla tiene salvación, sugiere la VERSIÓN ARREGLADA

Analiza esta ${recipe.type === 'cocktail' ? 'receta de cóctel' : 'receta de cocina'}:

NOMBRE: ${recipe.name}
INGREDIENTES: ${ingredientsList}
TÉCNICAS: ${techniquesList}

Responde en JSON con EXACTAMENTE esta estructura:

{
  "verdict": {
    "score": [0-10], // 0=desastre, 5=funciona con ajustes, 8-10=excelente
    "rating": "excellent|good|improvable|bad|disaster",
    "summary": "Una oración directa: 'Funciona bien' / 'Desastre sensorial' / 'Mejorable si...'",
    "isViable": true/false
  },
  "conflicts": [
    {
      "type": "chemical|flavor-clash|excessive|texture|visual|aroma-clash",
      "severity": "low|medium|high|critical",
      "description": "Descripción específica del conflicto",
      "affectedIngredients": ["ingrediente1", "ingrediente2"],
      "suggestion": "Cómo resolverlo o si no tiene solución"
    }
  ],
  "flavorProfile": {
    "sweetness": [0-10],
    "acidity": [0-10],
    "bitterness": [0-10],
    "freshness": [0-10],
    "alcoholStrength": [0-10],
    "balance": [0-1 decimal], // qué tan balanceado, 0=caos, 1=perfecto
    "persistence": [0-10], // cuánto dura en boca
    "aromaContrast": [0-10] // contraste de aromas
  },
  "flavorNotes": {
    "high": ["nota inicial 1", "nota inicial 2"],
    "mid": ["nota media 1", "nota media 2"],
    "low": ["nota persistente 1", "nota persistente 2"]
  },
  "aromas": {
    "primary": ["citrus", "herbal", "fruity", etc],
    "secondary": ["floral", "woody", "spicy", etc],
    "intensity": [0-10]
  },
  "texture": {
    "bodyLevel": "light|medium|full|creamy|velvety",
    "mouthfeel": "Descripción detallada de sensación en boca",
    "smoothness": [0-10],
    "creaminess": [0-10],
    "juiciness": [0-10],
    "expected": "Palabra clave: jugoso/sedoso/áspero/cremoso/etc"
  },
  "appearance": {
    "color": "Descripción del color final",
    "opacity": "transparent|translucent|opaque",
    "presentation": "Descripción de cómo se ve",
    "garnishSuggestion": "Sugerencia de decoración",
    "plating": "Sugerencia de emplatado (para comida)"
  },
  "recommendation": {
    "summary": "Resumen profesional de 2-3 oraciones sobre el resultado final",
    "complexity": "easy|medium|advanced|expert",
    "servingSuggestion": "Cómo servir idealmente",
    "idealTemperature": "Temperatura ideal",
    "perfectFor": ["ocasión1", "ocasión2", "ocasión3"]
  },
  "improvements": [
    {
      "type": "ingredient|technique|proportion|garnish",
      "description": "Qué cambiar o agregar",
      "impact": "Qué mejora produce",
      "difficulty": "easy|medium|hard"
    }
  ],
  "variants": [
    {
      "name": "Nombre de variante",
      "description": "Descripción de la variante",
      "changes": ["cambio1", "cambio2", "cambio3"]
    }
  ],
  "fixedVersion": {
    "name": "Nombre de la versión arreglada (si score < 6)",
    "description": "Qué cambiaste y por qué",
    "changes": ["cambio1", "cambio2"],
    "expectedScore": [0-10],
    "whyItWorks": "Explicación de por qué esta versión funciona mejor"
  } // SOLO si verdict.score < 6
}

IMPORTANTE: 
- Si score >= 7: NO incluyas "fixedVersion"
- Si score < 6: SIEMPRE incluye "fixedVersion" con una receta mejorada
- Sé HONESTO: mejor decir "esto no funciona" que mentir
- Usa lenguaje técnico pero comprensible
`;
}

function calculateEconomics(recipe: any) {
  // Calcular costo total sumando ingredientes
  const totalCost = recipe.ingredients.reduce((sum: number, ing: any) => {
    const ingredientCost = (ing.cost || 0) * ing.amount;
    return sum + ingredientCost;
  }, 0);

  // Calcular precio sugerido con margen del 300% (estándar en coctelería/restaurantes)
  const suggestedPrice = totalCost * 4;

  // Calcular margen de ganancia
  const profitMargin = ((suggestedPrice - totalCost) / suggestedPrice) * 100;

  // Desglose de costos por ingrediente
  const costBreakdown = recipe.ingredients.map((ing: any) => ({
    ingredient: ing.name,
    cost: (ing.cost || 0) * ing.amount,
  }));

  return {
    totalCost,
    suggestedPrice,
    profitMargin,
    costBreakdown,
  };
}
