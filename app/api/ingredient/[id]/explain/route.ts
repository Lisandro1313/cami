import { NextRequest, NextResponse } from 'next/server';
import { findReactionsForPair, REACTION_RULES } from '@/lib/reaction-matrix';
import fs from 'fs';
import path from 'path';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    // Cargar ingrediente desde JSON
    const filePath = path.join(process.cwd(), 'data', 'ingredients-cami-curated.json');
    const fileContent = fs.readFileSync(filePath, 'utf-8');
    const ingredients = JSON.parse(fileContent);

    const ingredient = ingredients.find((ing: any) => ing.id === id);

    if (!ingredient) {
      return NextResponse.json(
        { success: false, error: 'Ingredient not found' },
        { status: 404 }
      );
    }

    // Generar explicación detallada
    const explanation = {
      ingredient: ingredient.name,
      category: ingredient.category,
      
      // Perfil sensorial explicado
      sensoryExplanation: {
        flavorProfile: {
          primary: ingredient.flavorProfile.primary,
          description: `Este ingrediente presenta sabores primarios de: ${ingredient.flavorProfile.primary.join(', ')}. Intensidad: ${ingredient.intensity}/5.`,
        },
        aroma: {
          notes: ingredient.aroma,
          description: `Aromas dominantes: ${ingredient.aroma.join(', ')}.`,
        },
        texture: {
          characteristics: ingredient.texture,
          description: `Textura: ${ingredient.texture.join(', ')}.`,
        },
      },

      // Compatibilidades explicadas
      pairingExplanation: {
        bestCombinations: ingredient.bestCombinations.map((combo: string) => ({
          ingredient: combo,
          reason: `Funciona bien por complementariedad de sabores y aromas.`,
        })),
        badCombinations: ingredient.badCombinations.map((combo: string) => {
          // Buscar reglas aplicables
          const reactions = findReactionsForPair(ingredient.name, combo);
          const reason = reactions.length > 0
            ? reactions[0].explanation
            : 'Incompatibilidad sensorial o química.';
          
          return {
            ingredient: combo,
            reason,
            severity: reactions.length > 0 ? reactions[0].severity : 'medium',
            reactions: reactions.map(r => ({
              type: r.type,
              effect: r.effect,
              solution: r.solution,
            })),
          };
        }),
      },

      // Reglas químicas aplicables
      chemicalRules: REACTION_RULES.filter(rule => {
        const namePatterns = [...rule.trigger.ingredientA, ...rule.trigger.ingredientB];
        return namePatterns.some(pattern => 
          pattern !== '*' && ingredient.name.toLowerCase().includes(pattern.toLowerCase())
        );
      }).map(rule => ({
        id: rule.id,
        name: rule.name,
        type: rule.type,
        severity: rule.severity,
        explanation: rule.explanation,
        solution: rule.solution,
        examples: rule.examples,
      })),

      // Usos culinarios
      culinaryUses: {
        primary: ingredient.uses,
        regions: ingredient.culinaryRegions,
        techniques: ingredient.commonTechniques,
        description: `Se usa principalmente en: ${ingredient.uses.join(' y ')}. Regiones: ${ingredient.culinaryRegions.join(', ')}.`,
      },

      // Notas técnicas
      technicalNotes: ingredient.technicalNotes,
    };

    return NextResponse.json({
      success: true,
      explanation,
    });
  } catch (error) {
    console.error('Error generating explanation:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
