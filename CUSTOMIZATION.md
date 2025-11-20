# 🎨 GUÍA DE PERSONALIZACIÓN - CAMI

## Colores y Branding

### Cambiar colores principales

Edita `tailwind.config.ts`:

```typescript
colors: {
  gourmet: {
    cream: '#TU_COLOR_AQUI',
    gold: '#TU_COLOR_AQUI',
    dark: '#TU_COLOR_AQUI',
  }
}
```

### Cambiar gradientes

En `app/globals.css`:

```css
.gourmet-gradient {
  background: linear-gradient(135deg, #COLOR1 0%, #COLOR2 100%);
}
```

---

## Agregar Más Ingredientes

Edita `lib/ingredients-database.ts`:

```typescript
nuevo_ingrediente: {
  name: 'Nombre del Ingrediente',
  category: 'spirit', // o 'liqueur', 'mixer', etc.
  unit: 'ml',
  sensoryProfile: {
    sweetness: 5,      // 0-10
    acidity: 3,        // 0-10
    bitterness: 1,     // 0-10
    umami: 0,          // 0-10
    saltiness: 0,      // 0-10
    aromas: ['citrus', 'herbal'],
    alcoholStrength: 40,
    bodyIntensity: 5,
  },
  cost: 0.5, // costo por unidad
}
```

---

## Agregar Más Técnicas

Edita `lib/techniques-database.ts`:

```typescript
nueva_tecnica: {
  id: 'nueva_tecnica',
  name: 'Nombre de la Técnica',
  category: 'shake', // o 'braise', 'roast', etc.
  impactOnTexture: 'Descripción del impacto en textura',
  impactOnAroma: 'Descripción del impacto en aroma',
  duration: '10 minutos',
  temperature: 180, // opcional
}
```

---

## Modificar el Prompt de OpenAI

Para ajustar cómo la IA analiza las recetas, edita `app/api/analyze/route.ts`:

```typescript
// Modifica la función buildAnalysisPrompt
// Agrega más instrucciones específicas
// Ajusta el nivel de detalle
```

---

## Agregar Nuevos Campos al Análisis

1. Modifica `types/index.ts` para agregar campos a `AIAnalysis`
2. Actualiza el prompt en `app/api/analyze/route.ts`
3. Modifica `components/ResultsPanel.tsx` para mostrar los nuevos datos

---

## Cambiar el Modelo de IA

En `.env.local`:

```env
# Para más creatividad
OPENAI_MODEL=gpt-4-turbo-preview

# Para análisis más técnico
OPENAI_MODEL=gpt-4

# Opción económica (menor calidad)
OPENAI_MODEL=gpt-3.5-turbo
```

---

## Personalizar el Radar Chart

Edita `components/TasteRadar.tsx`:

```typescript
// Cambia los colores
<Radar stroke="#TU_COLOR" fill="#TU_COLOR" fillOpacity={0.6} />;

// Agrega más atributos
const radarData = [
  { attribute: "Nuevo Atributo", value: 7 },
  // ... más atributos
];
```

---

## Agregar Persistencia (Base de Datos)

### Opción 1: Supabase (Recomendado)

```bash
npm install @supabase/supabase-js
```

### Opción 2: MongoDB

```bash
npm install mongodb mongoose
```

### Opción 3: PostgreSQL con Prisma

```bash
npm install @prisma/client
npx prisma init
```

---

## Integración con Redes Sociales

### Agregar compartir en Twitter/X

```typescript
const shareUrl = `https://twitter.com/intent/tweet?text=Mira mi ${recipe.name} en CAMI&url=${window.location.href}`;
window.open(shareUrl);
```

### Exportar imagen del Radar

Usa `html2canvas` para capturar el radar:

```bash
npm install html2canvas
```

---

## Desplegar en Producción

### Vercel (Recomendado - Gratis)

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm install -g netlify-cli
netlify deploy
```

### Railway

Conecta tu repo de GitHub y deploya automáticamente.

---

## Variables de Entorno en Producción

Agrega en tu plataforma de hosting:

```
OPENAI_API_KEY=tu-key
OPENAI_MODEL=gpt-4-turbo-preview
```

---

¿Necesitas ayuda? Revisa el README.md o abre un issue en GitHub! 🚀
