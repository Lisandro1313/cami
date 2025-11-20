# 🚀 GUÍA DE INICIO RÁPIDO - CAMI

## 📋 Pasos para ejecutar el proyecto

### 1️⃣ Instalar dependencias

```powershell
npm install
```

### 2️⃣ Configurar OpenAI API Key

Crea el archivo `.env.local`:

```powershell
Copy-Item .env.local.example .env.local
```

Edita `.env.local` y agrega tu API key de OpenAI:

```
OPENAI_API_KEY=sk-tu-clave-aqui
```

### 3️⃣ Ejecutar en desarrollo

```powershell
npm run dev
```

### 4️⃣ Abrir en el navegador

Visita: http://localhost:3000

---

## 🎯 Primer uso

1. **Selecciona el modo**: Bartender o Chef
2. **Agrega ingredientes**:
   - Busca en la base de datos
   - Especifica cantidad y unidad
3. **Selecciona técnicas**: Shake, stir, braseado, etc.
4. **Click en "Predecir Resultado Final"**
5. **¡Observa el análisis sensorial completo!**

---

## 🔑 Obtener API Key de OpenAI

1. Ve a: https://platform.openai.com/api-keys
2. Crea una cuenta (si no tienes)
3. Click en "Create new secret key"
4. Copia la key y pégala en `.env.local`

**Nota**: Necesitas créditos en tu cuenta de OpenAI para usar la API.

---

## ⚡ Comandos útiles

```powershell
# Desarrollo
npm run dev

# Build para producción
npm run build

# Ejecutar producción local
npm run start

# Linter
npm run lint
```

---

## 🐛 Troubleshooting

### Error: "Cannot find module 'next'"

```powershell
rm -r node_modules
npm install
```

### Error: "OpenAI API key not found"

- Verifica que `.env.local` existe
- Verifica que la key es correcta
- Reinicia el servidor de desarrollo

### El radar no se muestra

- Verifica que `recharts` está instalado
- Revisa la consola del navegador

---

## 📚 Recursos

- [Documentación Next.js](https://nextjs.org/docs)
- [OpenAI API Docs](https://platform.openai.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Recharts](https://recharts.org)

---

¡Disfruta usando CAMI! 🍸✨
