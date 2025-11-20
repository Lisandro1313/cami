# 📊 Base de Datos Profesional de Ingredientes - CAMI

## 🎯 Objetivo

Base de datos **científica y práctica** con información completa de cada ingrediente para análisis sensorial profesional, detección de incompatibilidades, cálculo nutricional y predicción de resultados.

---

## 📋 Estructura de Datos

Cada ingrediente contiene **10 categorías de información**:

### 1️⃣ **Identificación Básica**

```typescript
id: string              // Identificador único
name: string           // Nombre en español
category: string       // spirit, vegetable, fruit, etc
aliases: string[]      // Nombres alternativos
```

### 2️⃣ **Información Nutricional** (por 100g/100ml)

```typescript
nutrition: {
  calories: number     // kcal
  protein: number      // g
  carbs: number        // g
  fat: number          // g
  fiber: number        // g
  sugar: number        // g
  sodium: number       // mg
  vitamins: { vitaminC, vitaminA, vitaminE, vitaminK, ... }
  minerals: { calcium, iron, magnesium, potassium, ... }
}
```

### 3️⃣ **Perfil Sensorial Científico** (0-10)

```typescript
sensory: {
  sweetness: number; // Dulzor
  acidity: number; // Acidez
  bitterness: number; // Amargor
  umami: number; // Umami/Sabroso
  saltiness: number; // Salinidad
  astringency: number; // Astringencia/Taninos
  pungency: number; // Picante/Pungencia
  cooling: number; // Efecto refrescante (menta)
}
```

### 4️⃣ **Propiedades Químicas**

```typescript
chemical: {
  pH: number                      // 0-14
  waterContent: number            // %
  alcoholContent: number          // % vol (bebidas)
  volatileCompounds: string[]     // Compuestos aromáticos
  dominantAcids: string[]         // Ácidos principales
  enzymes: string[]               // Enzimas presentes
  antioxidants: string[]          // Antioxidantes
}
```

### 5️⃣ **Aromas y Descriptores**

```typescript
aromas: {
  primary: string[]        // citrus, herbal, fruity, etc
  secondary: string[]      // woody, floral, earthy, etc
  intensity: number        // 0-10
  descriptors: string[]    // Descriptores detallados
}
```

### 6️⃣ **Información Culinaria**

```typescript
culinary: {
  defaultUnit: string              // ml, g, unidad, etc
  cookingMethods: string[]         // grill, sauté, raw, etc
  optimalTemp: { min, max }        // °C
  shelfLife: {
    fresh: number                  // días
    refrigerated: number           // días
    frozen: number                 // meses
  }
  preparationTips: string[]        // Tips profesionales
}
```

### 7️⃣ **Incompatibilidades y Alergias** ⚠️

```typescript
warnings: {
  allergens: string[]              // Alérgenos comunes
  incompatibleWith: string[]       // NO MEZCLAR CON
  chemicalReactions: string[]      // Reacciones químicas
  healthWarnings: string[]         // Advertencias de salud
}
```

### 8️⃣ **Maridajes y Combinaciones**

```typescript
pairings: {
  excellentWith: string[]          // Combina excelente
  goodWith: string[]               // Combina bien
  avoidWith: string[]              // Evitar mezclar
  classicCombinations: string[]    // Combos clásicos
}
```

### 9️⃣ **Precio y Disponibilidad** (USD)

```typescript
economics: {
  avgPricePerKg: number            // USD
  avgPricePerLiter: number         // USD
  avgPricePerUnit: number          // USD
  seasonality: string[]            // Meses de temporada
  availability: 'common' | 'seasonal' | 'rare' | 'exotic'
  origin: string[]                 // Países de origen
}
```

### 🔟 **Propiedades Físicas**

```typescript
physical: {
  color: string;
  opacity: "transparent" | "translucent" | "opaque";
  texture: string;
  viscosity: "thin" | "medium" | "thick" | "syrupy";
  mouthfeel: string;
}
```

### 1️⃣1️⃣ **Datos Científicos**

```typescript
science: {
  botanicalName: string
  family: string
  bioactiveCompounds: string[]
  glycemicIndex: number
  glycemicLoad: number
}
```

---

## 🌟 Ingredientes Completados

### ✅ Vegetales

- [x] **Ajo** (Garlic) - Completo con 11 categorías
- [x] **Tomate** (Tomato) - Completo con 11 categorías

### ✅ Cítricos

- [x] **Limón** (Lemon) - Completo con 11 categorías

### ✅ Bebidas Alcohólicas

- [x] **Vodka** - Completo con 11 categorías

---

## 📝 Ingredientes Pendientes (Prioridad)

### 🥬 Vegetales

- [ ] Cebolla
- [ ] Pimiento/Morrón
- [ ] Zanahoria
- [ ] Papa
- [ ] Lechuga
- [ ] Pepino
- [ ] Aguacate
- [ ] Champiñón
- [ ] Espinaca
- [ ] Brócoli

### 🍊 Frutas

- [ ] Naranja
- [ ] Lima
- [ ] Fresa
- [ ] Manzana
- [ ] Plátano
- [ ] Piña
- [ ] Mango
- [ ] Sandía
- [ ] Uvas
- [ ] Durazno

### 🌿 Hierbas Aromáticas

- [ ] Albahaca
- [ ] Perejil
- [ ] Cilantro
- [ ] Menta
- [ ] Romero
- [ ] Tomillo
- [ ] Orégano
- [ ] Salvia

### 🌶️ Especias

- [ ] Sal
- [ ] Pimienta negra
- [ ] Canela
- [ ] Jengibre
- [ ] Comino
- [ ] Pimentón
- [ ] Cúrcuma
- [ ] Nuez moscada

### 🥃 Bebidas Alcohólicas

- [ ] Gin
- [ ] Ron
- [ ] Tequila
- [ ] Whisky
- [ ] Bourbon
- [ ] Campari
- [ ] Fernet
- [ ] Vermouth
- [ ] Triple Sec
- [ ] Amaretto

### 🥛 Lácteos

- [ ] Leche
- [ ] Crema
- [ ] Mantequilla
- [ ] Queso cheddar
- [ ] Queso parmesano
- [ ] Mozzarella
- [ ] Yogurt

### 🍖 Proteínas

- [ ] Pollo
- [ ] Carne de res
- [ ] Cerdo
- [ ] Salmón
- [ ] Atún
- [ ] Camarón
- [ ] Huevo

### 🧃 Jugos y Mezcladores

- [ ] Jugo de naranja
- [ ] Jugo de tomate
- [ ] Agua tónica
- [ ] Ginger beer
- [ ] Cola
- [ ] Sprite
- [ ] Café
- [ ] Té

### 🍯 Endulzantes

- [ ] Azúcar
- [ ] Miel
- [ ] Almíbar simple
- [ ] Jarabe de agave
- [ ] Stevia

---

## 🔬 Fuentes de Datos

### Bases de Datos Oficiales

1. **USDA FoodData Central** - https://fdc.nal.usda.gov/
   - Datos nutricionales certificados
2. **PubChem** - https://pubchem.ncbi.nlm.nih.gov/

   - Compuestos químicos y propiedades

3. **Flavornet** - http://www.flavornet.org/

   - Compuestos volátiles aromáticos

4. **The Good Scents Company** - http://www.thegoodscentscompany.com/
   - Perfiles aromáticos

### Literatura Científica

- "On Food and Cooking" - Harold McGee
- "The Flavor Bible" - Karen Page & Andrew Dornenburg
- "Molecular Gastronomy" - Hervé This
- Journals: Food Chemistry, Journal of Agricultural and Food Chemistry

### Datos de Mercado

- USDA Market News
- FAO Food Price Index
- Mercados locales (promedio 2024-2025)

---

## 🛠️ Funciones Disponibles

### `searchIngredientPro(query: string)`

Busca ingredientes por nombre, ID o alias.

### `getIngredientPro(id: string)`

Obtiene datos completos de un ingrediente.

### `checkIncompatibility(ing1Id: string, ing2Id: string)`

Verifica si dos ingredientes son incompatibles.

### `getAllAllergens(ingredientIds: string[])`

Lista todos los alérgenos presentes en una receta.

### `calculateNutrition(ingredientId: string, amount: number, unit: string)`

Calcula valores nutricionales según cantidad.

---

## 📈 Roadmap

### Fase 1: Base Sólida (Actual)

- [x] Estructura de datos completa
- [x] 4 ingredientes de referencia
- [x] Funciones de búsqueda y compatibilidad

### Fase 2: Expansión Básica

- [ ] 50 ingredientes comunes
- [ ] Sistema de conversión de unidades
- [ ] API de precios en tiempo real

### Fase 3: Profesional

- [ ] 200+ ingredientes
- [ ] Machine learning para sugerir maridajes
- [ ] Integración con APIs nutricionales

### Fase 4: Experto

- [ ] 500+ ingredientes
- [ ] Análisis molecular automático
- [ ] Predicción de reacciones químicas

---

## 🎯 Cómo Agregar un Nuevo Ingrediente

1. Copiar template de `IngredientDataPro`
2. Buscar datos en USDA FoodData Central
3. Investigar perfil sensorial en literatura
4. Verificar incompatibilidades químicas
5. Agregar a `ingredientsProDatabase`
6. Actualizar este README

---

## 💡 Ejemplos de Uso

```typescript
// Buscar limón
const lemons = searchIngredientPro("lemon");

// Ver incompatibilidades
const conflict = checkIncompatibility("lemon", "milk");
// → "⚠️ Limón es incompatible con Leche"

// Calcular nutrición
const nutrition = calculateNutrition("garlic", 2, "diente");
// → { calories: 11.9, protein: 0.51, carbs: 2.64, fat: 0.04 }

// Ver alérgenos de una receta
const allergens = getAllAllergens(["tomato", "garlic", "milk"]);
// → ['nightshade (solanáceas)', 'lactose']
```

---

## 🤝 Contribuir

Para agregar ingredientes:

1. Seguir estructura exacta de `IngredientDataPro`
2. Usar fuentes científicas verificables
3. Incluir todas las 11 categorías
4. Agregar referencias en comentarios

---

**Base de datos en construcción continua** 🚧

_Última actualización: Noviembre 2025_
