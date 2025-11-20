/**
 * API Endpoint para búsqueda de ingredientes
 * 
 * GET /api/ingredients?q=search&limit=15
 * GET /api/ingredients/stats
 */

import { NextRequest, NextResponse } from 'next/server';
import ingredientsLoader from '@/lib/ingredients-loader';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q') || '';
    const limit = parseInt(searchParams.get('limit') || '15');
    const category = searchParams.get('category') || undefined;
    const stats = searchParams.get('stats');

    // Estadísticas
    if (stats === 'true') {
      const statistics = ingredientsLoader.getStats();
      return NextResponse.json({
        success: true,
        stats: statistics,
      });
    }

    // Búsqueda con filtros
    if (category) {
      const ingredients = ingredientsLoader.getIngredientsByCategory(category);
      return NextResponse.json({
        success: true,
        results: ingredients.slice(0, limit),
        total: ingredients.length,
      });
    }

    // Búsqueda normal
    const results = ingredientsLoader.searchIngredients(query, limit);

    return NextResponse.json({
      success: true,
      results,
      total: results.length,
      query,
    });
  } catch (error) {
    console.error('Error in ingredients API:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
