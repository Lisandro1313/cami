import { Technique } from '@/types';

// Base de datos de técnicas de preparación
export const techniquesDatabase: Record<string, Technique> = {
  // ===== COCTELERÍA =====
  shake: {
    id: 'shake',
    name: 'Shake (Agitar)',
    category: 'shake',
    impactOnTexture: 'Crea espuma, dilución controlada, textura más cremosa y fría',
    impactOnAroma: 'Airea los ingredientes, intensifica aromas frescos y cítricos',
    duration: '10-15 segundos',
  },
  
  stir: {
    id: 'stir',
    name: 'Stir (Revolver)',
    category: 'stir',
    impactOnTexture: 'Mantiene claridad, textura sedosa sin burbujas',
    impactOnAroma: 'Preserva aromas sutiles, perfecto para licores aromáticos',
    duration: '30-45 segundos',
  },
  
  muddle: {
    id: 'muddle',
    name: 'Muddle (Machacar)',
    category: 'muddle',
    impactOnTexture: 'Libera aceites esenciales, añade pequeñas partículas',
    impactOnAroma: 'Extrae aromas intensos de hierbas y frutas frescas',
    duration: '5-10 golpes suaves',
  },
  
  blend: {
    id: 'blend',
    name: 'Blend (Licuar)',
    category: 'blend',
    impactOnTexture: 'Textura suave tipo frozen, cremosa y helada',
    impactOnAroma: 'Homogeniza todos los aromas, crea perfil unificado',
    duration: '30-60 segundos',
  },
  
  build: {
    id: 'build',
    name: 'Build (Construir directo en vaso)',
    category: 'build',
    impactOnTexture: 'Mantiene capas diferenciadas, mínima dilución',
    impactOnAroma: 'Aromas en capas, experiencia sensorial progresiva',
    duration: 'Instantáneo',
  },
  
  // ===== COCINA =====
  braise: {
    id: 'braise',
    name: 'Braseado',
    category: 'braise',
    impactOnTexture: 'Carne extremadamente tierna que se deshace, jugosa',
    impactOnAroma: 'Concentra sabores, aromas profundos y complejos',
    duration: '4-8 horas',
    temperature: 150,
  },
  
  roast: {
    id: 'roast',
    name: 'Rostizado',
    category: 'roast',
    impactOnTexture: 'Exterior caramelizado, interior jugoso, contraste de texturas',
    impactOnAroma: 'Aromas tostados, caramelizados, notas dulces naturales',
    duration: '1-3 horas',
    temperature: 180,
  },
  
  grill: {
    id: 'grill',
    name: 'Grill/Parrilla',
    category: 'grill',
    impactOnTexture: 'Marcas de parrilla, exterior crujiente, interior jugoso',
    impactOnAroma: 'Ahumado ligero, notas carbonizadas, intensidad alta',
    duration: '10-30 minutos',
    temperature: 220,
  },
  
  saute: {
    id: 'saute',
    name: 'Salteado',
    category: 'sauté',
    impactOnTexture: 'Ligeramente dorado, mantiene firmeza, sellado rápido',
    impactOnAroma: 'Aromas rápidos y frescos, caramelización superficial',
    duration: '5-15 minutos',
    temperature: 180,
  },
  
  simmer: {
    id: 'simmer',
    name: 'Cocción a fuego lento',
    category: 'simmer',
    impactOnTexture: 'Suave, tierno, textura homogénea',
    impactOnAroma: 'Integración completa de sabores, aromas complejos',
    duration: '1-4 horas',
    temperature: 85,
  },
  
  sous_vide: {
    id: 'sous_vide',
    name: 'Sous-vide',
    category: 'sous-vide',
    impactOnTexture: 'Textura perfecta borde a borde, jugosidad extrema',
    impactOnAroma: 'Concentración máxima de jugos, aromas puros',
    duration: '1-24 horas',
    temperature: 55,
  },
  
  smoke: {
    id: 'smoke',
    name: 'Ahumado',
    category: 'smoke',
    impactOnTexture: 'Exterior firme con corteza, interior jugoso',
    impactOnAroma: 'Aroma ahumado profundo, notas de madera',
    duration: '2-12 horas',
    temperature: 110,
  },
};

// Función para obtener técnica por ID
export function getTechnique(id: string): Technique | undefined {
  return techniquesDatabase[id];
}

// Función para buscar técnicas por categoría
export function getTechniquesByCategory(category: string): Technique[] {
  return Object.values(techniquesDatabase).filter(
    (tech) => tech.category === category
  );
}

// Técnicas recomendadas para bartender vs chef
export function getTechniquesByMode(mode: 'bartender' | 'chef'): Technique[] {
  if (mode === 'bartender') {
    return Object.values(techniquesDatabase).filter((tech) =>
      ['shake', 'stir', 'muddle', 'blend', 'build'].includes(tech.category)
    );
  } else {
    return Object.values(techniquesDatabase).filter((tech) =>
      ['braise', 'roast', 'grill', 'sauté', 'simmer', 'sous-vide', 'smoke'].includes(
        tech.category
      )
    );
  }
}
