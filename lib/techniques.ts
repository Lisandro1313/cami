import type { Technique } from './types.ts';

export const TECHNIQUES: Technique[] = [
  {
    id: 'shake', mode: 'bartender', name: 'Shake (Agitar)', duration: '10-15 segundos',
    texture: 'Crea espuma, dilución controlada, textura más cremosa y fría',
    aroma: 'Airea los ingredientes, intensifica aromas frescos y cítricos',
  },
  {
    id: 'stir', mode: 'bartender', name: 'Stir (Revolver)', duration: '30-45 segundos',
    texture: 'Mantiene claridad, textura sedosa sin burbujas',
    aroma: 'Preserva aromas sutiles, perfecto para licores aromáticos',
  },
  {
    id: 'muddle', mode: 'bartender', name: 'Muddle (Machacar)', duration: '5-10 golpes suaves',
    texture: 'Libera aceites esenciales, añade pequeñas partículas',
    aroma: 'Extrae aromas intensos de hierbas y frutas frescas',
  },
  {
    id: 'blend', mode: 'bartender', name: 'Blend (Licuar)', duration: '30-60 segundos',
    texture: 'Textura suave tipo frozen, cremosa y helada',
    aroma: 'Homogeniza todos los aromas, crea perfil unificado',
  },
  {
    id: 'build', mode: 'bartender', name: 'Build (Construir directo en vaso)', duration: 'Instantáneo',
    texture: 'Mantiene capas diferenciadas, mínima dilución',
    aroma: 'Aromas en capas, experiencia sensorial progresiva',
  },
  {
    id: 'braise', mode: 'chef', name: 'Braseado', duration: '4-8 horas',
    texture: 'Carne extremadamente tierna que se deshace, jugosa',
    aroma: 'Concentra sabores, aromas profundos y complejos',
  },
  {
    id: 'roast', mode: 'chef', name: 'Rostizado', duration: '1-3 horas',
    texture: 'Exterior caramelizado, interior jugoso, contraste de texturas',
    aroma: 'Aromas tostados, caramelizados, notas dulces naturales',
  },
  {
    id: 'grill', mode: 'chef', name: 'Grill/Parrilla', duration: '10-30 minutos',
    texture: 'Marcas de parrilla, exterior crujiente, interior jugoso',
    aroma: 'Ahumado ligero, notas carbonizadas, intensidad alta',
  },
  {
    id: 'saute', mode: 'chef', name: 'Salteado', duration: '5-15 minutos',
    texture: 'Ligeramente dorado, mantiene firmeza, sellado rápido',
    aroma: 'Aromas rápidos y frescos, caramelización superficial',
  },
  {
    id: 'simmer', mode: 'chef', name: 'Cocción a fuego lento', duration: '1-4 horas',
    texture: 'Suave, tierno, textura homogénea',
    aroma: 'Integración completa de sabores, aromas complejos',
  },
  {
    id: 'sous_vide', mode: 'chef', name: 'Sous-vide', duration: '1-24 horas',
    texture: 'Textura perfecta borde a borde, jugosidad extrema',
    aroma: 'Concentración máxima de jugos, aromas puros',
  },
  {
    id: 'smoke', mode: 'chef', name: 'Ahumado', duration: '2-12 horas',
    texture: 'Exterior firme con corteza, interior jugoso',
    aroma: 'Aroma ahumado profundo, notas de madera',
  },
];
