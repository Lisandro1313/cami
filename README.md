# 🍸 CAMI - Cock And Mix Intelligent

**La primera app que predice sabor, aroma, textura y resultado final de comidas y tragos antes de hacerlos.**

![CAMI Logo](https://img.shields.io/badge/CAMI-Taste%20Simulator-orange?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue?style=for-the-badge&logo=typescript)
![OpenAI](https://img.shields.io/badge/OpenAI-GPT--4-green?style=for-the-badge&logo=openai)

---

## 💡 ¿Qué hace CAMI?

CAMI es una aplicación de análisis sensorial impulsada por IA que te permite:

- ✨ **Predecir el perfil de sabor** de cocteles y platos antes de prepararlos
- 👃 **Analizar aromas dominantes** (cítricos, herbales, florales, etc.)
- 👅 **Evaluar textura y cuerpo** (cremosidad, suavidad, jugosidad)
- 👁️ **Visualizar la apariencia final** con sugerencias de presentación
- 🔮 **Taste Simulator**: Radar chart interactivo que muestra el perfil sensorial
- 💡 **Sugerencias de mejora** personalizadas por IA
- 🎨 **Variantes automáticas** (versión más fresca, premium, instagrammable)
- 💰 **Calculadora de costos** y rentabilidad

---

## 🚀 Características Principales

### 1️⃣ Perfil de Sabor Final

Análisis completo de:

- Dulzor, acidez, amargor, frescura
- Intensidad alcohólica
- Balance del blend
- Persistencia en boca
- Contraste de aromas
- Notas altas, medias y bajas

### 2️⃣ Aromas Probables

Detecta y predice:

- Cítrico, herbal, floral
- Torrefacto, azucarado, especiado
- Aromas primarios y secundarios
- Intensidad aromática

### 3️⃣ Textura y Cuerpo

Evalúa:

- Nivel de cuerpo (ligero, medio, completo, cremoso, aterciopelado)
- Sensación en boca
- Suavidad, cremosidad, jugosidad
- Nivel de reducción esperado

### 4️⃣ Apariencia Final

Predice:

- Color y opacidad
- Presentación ideal según técnica
- Sugerencias de garnish/plating estilizado

### 5️⃣ Taste Simulator 🔮

**Spider Chart visual** que muestra:

- 8 dimensiones sensoriales
- Actualización dinámica al cambiar ingredientes
- Perfecto para compartir en redes sociales

### 6️⃣ Modos: Bartender & Chef

- **Modo Bartender**: Técnicas de coctelería (shake, stir, muddle, blend)
- **Modo Chef**: Técnicas culinarias (braseado, rostizado, sous-vide, ahumado)

---

## 🏗️ Arquitectura Técnica

### Frontend

- **Next.js 15** con App Router
- **TypeScript** para type safety
- **Tailwind CSS** para UI elegante y responsive
- **Recharts** para visualización de datos (radar chart)
- **Zustand** para state management
- **Lucide React** para iconografía
- **Framer Motion** para animaciones suaves

### Backend

- **Next.js API Routes** (serverless functions)
- **OpenAI GPT-4** para análisis sensorial
- Sistema de embeddings para ingredientes

### Base de Datos

- Base de datos en memoria de ingredientes con perfiles sensoriales
- Sistema de técnicas categorizadas
- (Fácilmente expandible a PostgreSQL/MongoDB)

---

## 📦 Instalación

### Prerrequisitos

- Node.js 18+
- npm, yarn o pnpm
- Cuenta de OpenAI con API key

### Paso 1: Clonar o navegar al proyecto

```bash
cd "c:\Users\Usuario\OneDrive\Escritorio\CAMI"
```

### Paso 2: Instalar dependencias

```bash
npm install
```

### Paso 3: Configurar variables de entorno

Crea un archivo `.env.local` en la raíz del proyecto:

```env
OPENAI_API_KEY=sk-tu-api-key-aqui
OPENAI_MODEL=gpt-4-turbo-preview
```

Para obtener tu API key:

1. Ve a [platform.openai.com](https://platform.openai.com)
2. Crea una cuenta o inicia sesión
3. Ve a API Keys y genera una nueva key

### Paso 4: Ejecutar en desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

---

## 🎯 Cómo Usar CAMI

### Ejemplo 1: Cóctel con Vodka y Frutos Rojos

1. **Selecciona modo Bartender**
2. **Agrega ingredientes:**

   - Vodka: 30 ml
   - Almíbar de frutos rojos: 15 ml
   - Jugo de lima: 10 ml
   - Menta: 5 hojas

3. **Selecciona técnica:** Shake
4. **Click en "Predecir Resultado Final"**

**Resultado esperado:**

- 🔮 Radar sensorial visual
- 👃 Aromas: Frutal, herbal, fresco
- 👅 Sabor: Dulce medio, ácido bajo, frescura alta
- 🎨 Color: Rubí suave
- 💡 Recomendación: "Cóctel refrescante ideal para aperitivo"

### Ejemplo 2: Roast Beef Braseado

1. **Selecciona modo Chef**
2. **Agrega ingredientes:**

   - Roast beef: 1 kg
   - Naranja: 1 unidad
   - Cebolla: 1 unidad
   - Morrón: 1 unidad
   - Zanahoria: 2 unidades

3. **Selecciona técnica:** Braseado (6h)
4. **Click en "Predecir Resultado Final"**

**Resultado esperado:**

- 🔮 Perfil sensorial con alto umami
- 👃 Aromas: Caramelizado, cítrico, dulce
- 👅 Textura: Extremadamente tierno, jugoso
- 🎨 Salsa espesa brillante
- 💡 Notas cítricas por la naranja

---

## 📊 Estructura del Proyecto

```
CAMI/
├── app/
│   ├── api/
│   │   └── analyze/
│   │       └── route.ts          # API endpoint con OpenAI
│   ├── layout.tsx                # Layout principal
│   ├── page.tsx                  # Página home
│   └── globals.css               # Estilos globales
├── components/
│   ├── Header.tsx                # Header con mode switcher
│   ├── RecipeInput.tsx           # Input de ingredientes/técnicas
│   ├── TasteRadar.tsx            # Spider chart (Taste Simulator)
│   └── ResultsPanel.tsx          # Panel de resultados completo
├── lib/
│   ├── store.ts                  # Zustand state management
│   ├── ingredients-database.ts   # Base de datos de ingredientes
│   └── techniques-database.ts    # Base de datos de técnicas
├── types/
│   └── index.ts                  # TypeScript types/interfaces
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.ts
```

---

## 🧪 Expansiones Futuras

### v2.0 Roadmap

- [ ] Base de datos persistente (PostgreSQL)
- [ ] Autenticación de usuarios
- [ ] Guardar recetas favoritas
- [ ] Compartir en redes sociales
- [ ] Modo colaborativo
- [ ] Integración con catálogos de proveedores
- [ ] App móvil (React Native)
- [ ] Sistema de ratings comunitario

### Funciones Premium

- [ ] Análisis nutricional completo
- [ ] Sugerencias basadas en maridaje
- [ ] Modo "chef virtual" con video paso a paso
- [ ] Generador de menús completos
- [ ] Integración con smart kitchen devices

---

## 🔧 Tecnologías Utilizadas

| Tecnología    | Uso                     |
| ------------- | ----------------------- |
| Next.js 15    | Framework React con SSR |
| TypeScript    | Type safety             |
| Tailwind CSS  | Styling                 |
| OpenAI GPT-4  | Análisis sensorial IA   |
| Recharts      | Visualización de datos  |
| Zustand       | State management        |
| Lucide React  | Iconografía             |
| Framer Motion | Animaciones             |

---

## 🤝 Contribuciones

¿Quieres mejorar CAMI? ¡Contribuciones son bienvenidas!

1. Fork el proyecto
2. Crea una rama (`git checkout -b feature/nueva-funcion`)
3. Commit tus cambios (`git commit -m 'Agrega nueva función'`)
4. Push a la rama (`git push origin feature/nueva-funcion`)
5. Abre un Pull Request

---

## 📝 Licencia

Este proyecto está bajo licencia MIT. Ver archivo `LICENSE` para más detalles.

---

## 👨‍💻 Autor

Desarrollado con ❤️ y mucha creatividad.

**CAMI** - _Cock And Mix Intelligent_

---

## 🌟 ¿Te gusta CAMI?

¡Dale una ⭐ al proyecto y compártelo con la comunidad!

**#CAMI #TasteSimulator #CocktailAI #FoodTech #OpenAI**
