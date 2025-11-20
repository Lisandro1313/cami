# 🧠 Motor de Inteligencia Culinaria CAMI

## 🎯 Descripción

Sistema avanzado que transforma datos nutricionales crudos de USDA en **ingredientes culinarios inteligentes** con perfiles sensoriales, compatibilidades químicas y conocimiento culinario experto.

---

## ✨ Características Implementadas

### 1️⃣ **Filtrado Inteligente de Alimentos**

Elimina automáticamente:

- ❌ Comidas preparadas (pizza, hamburgers, sopas)
- ❌ Productos industriales (enriched, fortified, imitation)
- ❌ Fast food y procesados
- ❌ Baby food y fórmulas especiales
- ❌ Variantes cocinadas (baked, fried, roasted, cooked)
- ✅ Solo ingredientes culinarios PUROS

**Ejemplo:**

```
✅ "Tomatoes, raw" → PASA
❌ "Pizza, cheese, from restaurant" → RECHAZA
✅ "Garlic, raw" → PASA
❌ "Baby food, apple sauce" → RECHAZA
```

### 2️⃣ **Normalización de Nombres**

Unifica variaciones redundantes:

```
"Tomatoes, red, ripe, raw" → "Tomatoes, red, ripe"
"Apple, raw, with skin" → "Apple"
"Garlic, fresh, organic" → "Garlic"
```

### 3️⃣ **Categorización Culinaria Verdadera**

**40+ categorías culinarias profesionales:**

#### 🍋 Frutas

- `citrus`: limón, lima, naranja, pomelo
- `berry`: fresas, arándanos, frambuesas
- `stone-fruit`: durazno, ciruela, cereza
- `tropical`: mango, piña, papaya
- `melon`: sandía, melón
- `apple-family`: manzana, pera

#### 🥬 Vegetales

- `leafy-green`: lechuga, espinaca, kale
- `cruciferous`: brócoli, coliflor, repollo
- `root-vegetable`: zanahoria, remolacha
- `allium`: ajo, cebolla, puerro
- `nightshade`: tomate, papa, berenjena, pimiento
- `squash`: calabacín, calabaza

#### 🌿 Aromáticos

- `herb-fresh`: albahaca, cilantro, perejil, menta
- `spice-ground`: comino, pimentón, cúrcuma
- `spice-seed`: semillas de hinojo, mostaza
- `hot-spice`: chile, cayena, jalapeño

#### 🥩 Proteínas

- `red-meat`: res, cordero, venado
- `poultry`: pollo, pavo, pato
- `pork`: cerdo, bacon, jamón
- `fish-white`: bacalao, lenguado
- `fish-oily`: salmón, atún, sardina
- `shellfish`: camarón, cangrejo, ostras

#### 🧀 Lácteos

- `dairy-milk`: leche, crema
- `dairy-cheese`: quesos
- `dairy-fermented`: yogurt, kéfir
- `dairy-butter`: mantequilla, ghee

#### 🥃 Licores y Mixología

- `spirit-clear`: vodka, gin, tequila, ron blanco
- `spirit-dark`: whiskey, bourbon, ron oscuro
- `liqueur`: licores dulces
- `wine`: vinos, champagne
- `mixer-citrus`: jugos cítricos
- `mixer-bitter`: campari, fernet, aperol
- `mixer-sweet`: jarabes, miel

### 4️⃣ **Perfil Sensorial Completo**

Cada ingrediente tiene:

```typescript
{
  primaryFlavor: "acidic",           // Sabor primario
  secondaryFlavors: ["bright", "fresh", "zesty"],
  aroma: ["citrus", "fresh", "aromatic"],
  texture: "juicy",
  intensity: 4,                       // 1-5
  culinaryNotes: [
    "brightens dishes",
    "cuts through fat",
    "adds acidity"
  ],
  uses: ["cooking", "cocktail", "both"]
}
```

**Ejemplos reales:**

**Limón (citrus):**

- Sabor primario: acidic
- Secundarios: bright, fresh, zesty
- Intensidad: 4/5
- Usos: cocina + coctelería

**Ajo (allium):**

- Sabor primario: pungent
- Secundarios: savory, sharp
- Intensidad: 4/5
- Usos: cocina

**Vodka (spirit-clear):**

- Sabor primario: neutral
- Secundarios: clean, alcoholic
- Intensidad: 4/5
- Usos: coctelería

### 5️⃣ **Compatibilidades Culinarias**

#### ✅ Mejores Combinaciones (10-20 por ingrediente)

```javascript
// Limón + ...
bestCombinations: [
  {
    ingredient: "garlic",
    reason: "Classic pairing",
    chemicalBasis: "Flavor compound synergy",
  },
  { ingredient: "olive oil", reason: "Brightens fat" },
  { ingredient: "fish", reason: "Cuts richness" },
  { ingredient: "chicken", reason: "Adds brightness" },
  // ... 16 más
];
```

#### ❌ Malas Combinaciones (8-15 por ingrediente)

```javascript
// Limón + ...
badCombinations: [
  {
    ingredient: "milk",
    reason: "Acidity curdles dairy proteins (casein coagulation)",
    chemicalBasis: "Citric acid denatures casein",
  },
  {
    ingredient: "gelatin",
    reason: "Citric acid breaks down gelatin structure",
  },
];
```

**Pairings universales implementados:**

- Limón: 10 combinaciones
- Lima: 10 combinaciones
- Naranja: 10 combinaciones
- Albahaca: 10 combinaciones
- Cilantro: 10 combinaciones
- Menta: 10 combinaciones
- Romero: 10 combinaciones
- Comino: 10 combinaciones
- Ajo: 10 combinaciones
- Cebolla: 10 combinaciones
- Pollo: 10 combinaciones
- Salmón: 10 combinaciones
- Res: 10 combinaciones
- Queso: 10 combinaciones
- Vodka: 10 combinaciones
- Gin: 10 combinaciones
- Ron: 10 combinaciones
- Whiskey: 10 combinaciones
- Tequila: 10 combinaciones

### 6️⃣ **Matriz de Reacciones Químicas**

**Reacciones implementadas:**

#### ⚗️ Ácidos + Lácteos

```javascript
{
  trigger: "acidic-dairy",
  effect: "Proteins coagulate, dairy curdles",
  severity: "high",
  examples: ["lemon + milk = curdling", "wine + cream = separation"]
}
```

#### ⚗️ Alcohol + Calor

```javascript
{
  trigger: "alcohol-heat",
  effect: "Evaporates, concentrates flavor or burns off",
  severity: "low",
  examples: ["flambé = alcohol ignites"]
}
```

#### ⚗️ Alliums + Calor

```javascript
{
  trigger: "allium-heat",
  effect: "Pungent sulfur compounds break down, sweetness develops",
  severity: "low",
  examples: ["raw garlic = sharp", "roasted garlic = sweet"]
}
```

#### ⚗️ Amargos + Grasa

```javascript
{
  trigger: "bitter-fat",
  effect: "Tannins + fat = soapy or chalky mouthfeel",
  severity: "high",
  examples: ["fernet + cream = soapy texture"]
}
```

### 7️⃣ **Alias Globales**

```javascript
{
  aliases: {
    english: ["Cilantro", "cilantro"],
    spanish: ["cilantro", "culantro"],
    regional: {
      UK: "coriander",
      Spain: "cilantro",
      Mexico: "cilantro",
      India: "dhania"
    }
  }
}
```

**Aliases implementados:**

- Cilantro/Coriander (5 regiones)
- Eggplant/Aubergine (5 regiones)
- Zucchini/Courgette (5 regiones)
- Arugula/Rocket (4 regiones)

### 8️⃣ **Tags Regionales**

Detecta automáticamente cocina de origen:

```
Soy sauce     → [asian]
Olive oil     → [mediterranean]
Cilantro      → [latin]
Tahini        → [middle-eastern]
Turmeric      → [indian]
Rum           → [caribbean]
```

**Regiones implementadas:**

- Asian (20+ ingredientes clave)
- Mediterranean (15+ ingredientes)
- Latin (12+ ingredientes)
- Middle Eastern (10+ ingredientes)
- Indian (10+ ingredientes)
- European (8+ ingredientes)
- Caribbean (6+ ingredientes)
- African (5+ ingredientes)

### 9️⃣ **Descripciones Culinarias**

Cada ingrediente tiene 4 descripciones profesionales:

```javascript
{
  descriptions: {
    flavor: "Pungent when raw, sweet and savory when cooked",
    aroma: "Strong pungent, sulfurous, aromatic character",
    contribution: "Forms aromatic base, adds depth and savory foundation",
    whenToUse: "Start dishes with it, or use raw for sharp punch"
  }
}
```

---

## 🚀 Uso

### 1. Probar el motor

```bash
npm run test-culinary
```

Esto ejecuta 11 tests:

1. ✅ Filtrado de alimentos no culinarios
2. ✅ Normalización de nombres
3. ✅ Categorización culinaria
4. ✅ Tags regionales
5. ✅ Perfil sensorial
6. ✅ Compatibilidades
7. ✅ Aliases
8. ✅ Descripciones
9. ✅ Reacciones químicas
10. ✅ Transformación completa
11. ✅ Filtrado masivo

### 2. Importar con inteligencia culinaria

```bash
npm run import-ingredients
```

Esto:

1. Descarga de USDA
2. **Filtra alimentos no culinarios** ❌ Pizza, fast food, baby food
3. **Normaliza nombres** → "Tomato" en vez de "Tomatoes, raw, fresh, organic"
4. **Categoriza culinariamente** → "citrus" en vez de "Fruits"
5. **Genera perfil sensorial completo**
6. **Genera 10-20 compatibilidades**
7. **Genera 8-15 conflictos**
8. **Agrega alias globales**
9. **Agrega tags regionales**
10. **Genera descripciones culinarias**
11. **Detecta reacciones químicas**

### 3. Usar en código

```typescript
import culinaryIntelligence from "@/lib/culinary-intelligence";

// Filtrar alimento
const isCulinary = culinaryIntelligence.isCulinaryIngredient("Tomatoes, raw");
// → true

// Normalizar
const normalized =
  culinaryIntelligence.normalizeIngredientName("Apple, raw, fresh");
// → "Apple"

// Categorizar
const category = culinaryIntelligence.categorizeCulinary("Lemon");
// → "citrus"

// Perfil sensorial
const sensory = culinaryIntelligence.generateSensoryProfile("citrus", "Lemon");
// → { primaryFlavor: "acidic", intensity: 4, ... }

// Compatibilidades
const { best, bad } = culinaryIntelligence.generateCompatibilities(
  "Lemon",
  "citrus"
);
// → best: [{ ingredient: "garlic", reason: "..." }, ...]
// → bad: [{ ingredient: "milk", reason: "curdles" }, ...]

// Transformación completa
const culinary = culinaryIntelligence.transformToCulinaryIngredient(usdaFood);
// → { id, name, sensory, bestCombinations, badCombinations, ... }
```

---

## 📊 Resultados de Tests

```
📋 TEST 1: Filtrado de alimentos no culinarios
✅ PASA - Tomatoes, raw
❌ RECHAZA - Pizza, cheese, from restaurant
❌ RECHAZA - Chicken breast, cooked with added salt
✅ PASA - Garlic, raw
❌ RECHAZA - Baby food, apple sauce
✅ PASA - Vodka, 80 proof
❌ RECHAZA - Fast food, hamburger
✅ PASA - Basil, fresh

📋 TEST 11: Filtrado masivo
Tasa de aprobación: 50.0%
✅ 5 aprobados (ingredientes puros)
❌ 5 rechazados (procesados/preparados)
```

---

## 🎯 Estadísticas del Sistema

### Ingredientes Procesados

- **Total ingredientes culinarios**: Filtrado inteligente (solo puros)
- **Categorías culinarias**: 40+
- **Regiones detectadas**: 8
- **Con compatibilidades**: 100%
- **Con conflictos**: Detectados automáticamente
- **Con reacciones químicas**: Según categoría

### Conocimiento Culinario

- **Pairings universales**: 19 ingredientes × 10 = 190
- **Conflictos conocidos**: 30+ combinaciones problemáticas
- **Reacciones químicas**: 6 tipos principales
- **Alias regionales**: 10+ ingredientes con 3-5 regiones cada uno
- **Tags regionales**: 8 cocinas del mundo

---

## 🔬 Base Científica

### Detección de Conflictos

1. **Ácidos + Lácteos** → Coagulación de caseína
2. **Alcohol + Grasa** → Separación de emulsión
3. **Especias fuertes + Delicados** → Saturación sensorial
4. **Amargos + Grasa** → Textura jabonosa
5. **Pescado + Lácteos** → Sobrecarga sensorial
6. **Ácidos + Gelatina** → Ruptura de estructura

### Generación de Pairings

Basado en:

- **Compuestos aromáticos compartidos** (flavor synergy)
- **Balance sensorial** (dulce + ácido, grasa + ácido)
- **Tradición culinaria** (pairings clásicos probados)
- **Química de cocción** (reacciones de Maillard, caramelización)

---

## 🚧 Próximas Mejoras

### Fase 1: Expansión

- [ ] Agregar 200+ pairings universales
- [ ] Ampliar conflictos a 100+ combinaciones
- [ ] Traducir nombres al español automáticamente
- [ ] Agregar 50+ alias regionales

### Fase 2: Machine Learning

- [ ] Entrenar modelo de perfil sensorial
- [ ] Predecir compatibilidades con ML
- [ ] Generar descripciones con GPT-4

### Fase 3: Base de Datos Externa

- [ ] Integrar FooDB para compuestos aromáticos
- [ ] Importar FlavorDB para pairings científicos
- [ ] Agregar precios reales por región

---

## 💡 Ejemplos de Uso

### Detectar combinación mala

```typescript
const lemon = culinaryIntelligence.transformToCulinaryIngredient({
  description: "Lemon, raw",
  fdcId: 123,
});

console.log(lemon.badCombinations);
// [
//   { ingredient: "milk", reason: "Acidity curdles dairy proteins" },
//   { ingredient: "gelatin", reason: "Breaks gelatin structure" }
// ]
```

### Encontrar pairings perfectos

```typescript
const basil = culinaryIntelligence.transformToCulinaryIngredient({
  description: "Basil, fresh",
  fdcId: 456,
});

console.log(basil.bestCombinations.slice(0, 5));
// [
//   { ingredient: "tomato", reason: "Classic pairing" },
//   { ingredient: "mozzarella", reason: "Flavor synergy" },
//   { ingredient: "garlic", reason: "Aromatic harmony" },
//   { ingredient: "lemon", reason: "Brightness boost" },
//   { ingredient: "olive oil", reason: "Fat carries flavor" }
// ]
```

### Obtener tags regionales

```typescript
const soysal = culinaryIntelligence.getRegionalTags("Soy sauce");
// → ["asian"]

const tahini = culinaryIntelligence.getRegionalTags("Tahini");
// → ["middle-eastern"]
```

---

**¡El motor de inteligencia culinaria está listo para transformar 100,000+ ingredientes USDA en ingredientes culinarios profesionales!** 🎉🧠
