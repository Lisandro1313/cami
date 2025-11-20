# 🚀 Sistema de Importación Masiva - 100,000 Ingredientes

## 📋 Resumen

Sistema automatizado para importar **100,000+ ingredientes** desde bases de datos públicas (USDA, Open Food Facts, FooDB) con datos nutricionales, sensoriales y químicos completos.

---

## 🎯 Fuentes de Datos

### 1️⃣ USDA FoodData Central (Principal)

- **API**: https://api.nal.usda.gov/fdc/v1
- **Datos**: 369,000+ alimentos
- **Incluye**:
  - Nutrición completa (50+ nutrientes)
  - Categorías
  - Ingredientes
- **API Key**: Gratis en https://fdc.nal.usda.gov/api-key-signup.html

### 2️⃣ Open Food Facts

- **API**: https://world.openfoodfacts.org/api/v0
- **Datos**: 2.8M+ productos
- **Incluye**: Marcas, ingredientes, alérgenos, precios

### 3️⃣ FooDB

- **URL**: http://foodb.ca/
- **Datos**: 70,000+ compuestos químicos
- **Incluye**: Aromas, sabores, compuestos volátiles

---

## 🛠️ Instalación

### 1. Obtener API Key de USDA (GRATIS)

1. Ir a: https://fdc.nal.usda.gov/api-key-signup.html
2. Completar formulario
3. Recibirás la key por email

### 2. Configurar variables de entorno

Crear archivo `.env.local` con:

```env
USDA_API_KEY=tu_api_key_aqui
```

### 3. Instalar dependencias

```bash
npm install
```

---

## 🚀 Ejecución

### Importar desde USDA

```bash
npm run import-ingredients
```

Esto ejecutará el script `scripts/import-usda-data.ts` que:

1. ✅ Conecta a la API de USDA
2. ✅ Descarga ingredientes por categorías
3. ✅ Convierte al formato CAMI
4. ✅ Estima perfil sensorial
5. ✅ Detecta alérgenos automáticamente
6. ✅ Guarda en `data/ingredients-usda.json`

### Progreso esperado:

```
🚀 Iniciando importación masiva desde USDA...

📂 Importando categoría: vegetables
   Página 1...
   ✅ 100 ingredientes importados...
   ✅ 200 ingredientes importados...
   ...

📂 Importando categoría: fruits
   ...

💾 Guardando 100000 ingredientes...

✨ Importación completada!
📊 Total ingredientes: 100000
📁 Archivo: data/ingredients-usda.json
📇 Índice: data/ingredients-index.json

📈 Estadísticas:
   Categorías: { vegetable: 25000, fresh: 20000, protein: 15000, ... }
   Con alérgenos: 12000
```

---

## 📊 Estructura de Datos Importados

Cada ingrediente tiene:

```json
{
  "id": "raw_tomato_red_ripe",
  "name": "Tomatoes, red, ripe, raw",
  "category": "vegetable",
  "fdcId": 170457,
  "nutrition": {
    "calories": 18,
    "protein": 0.9,
    "carbs": 3.9,
    "fat": 0.2,
    "fiber": 1.2,
    "sugar": 2.6,
    "sodium": 5,
    "vitamins": {
      "vitaminC": 13.7,
      "vitaminA": 833
    },
    "minerals": {
      "potassium": 237,
      "calcium": 10
    }
  },
  "sensory": {
    "sweetness": 4,
    "acidity": 6,
    "bitterness": 0,
    "umami": 7,
    "saltiness": 0
  },
  "warnings": {
    "allergens": ["nightshade"],
    "incompatibleWith": [],
    "chemicalReactions": [],
    "healthWarnings": []
  },
  "source": "USDA",
  "lastUpdated": "2025-11-19T..."
}
```

---

## 🔍 Uso en la App

### 1. Búsqueda de ingredientes

```typescript
import ingredientsLoader from "@/lib/ingredients-loader";

// Buscar
const results = ingredientsLoader.searchIngredients("tomato", 15);

// Por ID
const ingredient = ingredientsLoader.getIngredientById("raw_tomato_red_ripe");

// Por categoría
const vegetables = ingredientsLoader.getIngredientsByCategory("vegetable");

// Con filtros
const filtered = ingredientsLoader.filterIngredients({
  category: "protein",
  maxCalories: 200,
  minProtein: 20,
  allergenFree: ["milk", "eggs"],
});
```

### 2. API Endpoint

```bash
# Búsqueda
GET /api/ingredients?q=tomato&limit=15

# Por categoría
GET /api/ingredients?category=vegetable&limit=20

# Estadísticas
GET /api/ingredients?stats=true
```

### 3. En el frontend

```typescript
// En RecipeInput.tsx
const searchIngredients = async (query: string) => {
  const response = await fetch(`/api/ingredients?q=${query}&limit=15`);
  const data = await response.json();
  return data.results;
};
```

---

## ⚙️ Configuración Avanzada

### Agregar más categorías

Editar `scripts/import-usda-data.ts`:

```typescript
const categories = [
  "vegetables",
  "fruits",
  "meat",
  "fish",
  // Agregar más aquí
  "desserts",
  "snacks",
  "condiments",
];
```

### Cambiar límite de ingredientes

```typescript
const MAX_INGREDIENTS = 200000; // Importar 200k
```

### Mejorar estimación sensorial

La función `estimateSensoryProfile()` usa reglas básicas. Puede mejorarse con:

1. **Machine Learning** - entrenar modelo con datos de sabor
2. **Base de datos de sabores** - FooDB, Flavornet
3. **Análisis de ingredientes** - parsear lista de ingredientes

---

## 📈 Performance

### Memoria

- **100,000 ingredientes** ≈ 500MB en JSON
- **Caché en RAM** ≈ 600MB
- **Búsqueda** ≈ 5-10ms con caché

### Optimizaciones futuras

1. **SQLite** - Base de datos embebida
2. **Índices** - B-tree para búsqueda O(log n)
3. **Compresión** - Gzip del JSON
4. **Lazy loading** - Cargar solo categorías necesarias

---

## 🔄 Actualización de Datos

Para actualizar la base de datos:

```bash
# 1. Eliminar datos antiguos
rm -rf data/ingredients-*.json

# 2. Reimportar
npm run import-ingredients
```

---

## 🧪 Testing

```bash
# Verificar importación
node -e "const loader = require('./lib/ingredients-loader'); console.log(loader.getStats())"

# Buscar ingrediente
node -e "const loader = require('./lib/ingredients-loader'); console.log(loader.searchIngredients('tomato', 5))"
```

---

## 📝 Scripts NPM

Agregar a `package.json`:

```json
{
  "scripts": {
    "import-ingredients": "tsx scripts/import-usda-data.ts",
    "stats-ingredients": "node -e \"require('./lib/ingredients-loader').getStats()\"",
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  }
}
```

---

## 🚨 Limitaciones

### USDA API

- **Rate limit**: 1000 requests/hora con DEMO_KEY
- **Solución**: Obtener API key real (sin límite)

### Datos incompletos

- No todos los alimentos tienen datos completos
- Perfil sensorial es estimado (no científico)
- **Solución**: Complementar con base manual para ingredientes clave

### Idioma

- Nombres en inglés (USDA es estadounidense)
- **Solución**: Agregar traducciones manualmente o con API

---

## 🎯 Próximos Pasos

### Fase 1: Básica ✅

- [x] Script de importación USDA
- [x] Sistema de caché
- [x] API de búsqueda
- [x] Detección de alérgenos

### Fase 2: Mejoras

- [ ] Importar desde Open Food Facts
- [ ] Agregar precios reales
- [ ] Traducir nombres al español
- [ ] Mejorar perfil sensorial con ML

### Fase 3: Avanzada

- [ ] Base de datos SQLite
- [ ] Sincronización automática
- [ ] Compuestos aromáticos (FooDB)
- [ ] Sistema de maridajes automático

---

## 💡 Tips

### Para desarrollo rápido

1. Importar solo 1,000 ingredientes primero (cambiar `MAX_INGREDIENTS = 1000`)
2. Verificar que todo funcione
3. Luego importar los 100,000 completos

### Para producción

1. Importar datos en local
2. Subir `data/ingredients-usda.json` al repositorio
3. No ejecutar import en producción (muy lento)

---

## 🤝 Contribuir

Para agregar más fuentes de datos:

1. Crear nuevo script en `scripts/import-[fuente].ts`
2. Convertir al formato CAMI
3. Mergear con datos existentes
4. Actualizar documentación

---

**¡Con este sistema tenemos acceso a 100,000+ ingredientes con datos científicos reales!** 🎉
