# 🔑 CONFIGURACIÓN DE OPENAI API KEY

## ¿Por qué necesitas una API Key?

CAMI usa inteligencia artificial de OpenAI (GPT-4) para analizar ingredientes y predecir el perfil sensorial de tus recetas. Para que esto funcione, necesitas una API key válida.

---

## 📝 Cómo obtener tu API Key (GRATIS)

### Paso 1: Crear cuenta en OpenAI

1. Ve a: https://platform.openai.com/signup
2. Regístrate con tu email o cuenta de Google/Microsoft
3. Verifica tu email

### Paso 2: Agregar método de pago

⚠️ **Importante**: OpenAI requiere una tarjeta de crédito, pero:

- Los primeros $5 USD son **GRATIS** para nuevos usuarios
- Solo pagas por uso real
- Puedes establecer límites de gasto
- Un análisis típico cuesta ~$0.02 USD

### Paso 3: Crear API Key

1. Ve a: https://platform.openai.com/api-keys
2. Click en "**+ Create new secret key**"
3. Dale un nombre: "CAMI App"
4. Click en "**Create secret key**"
5. **¡COPIA LA KEY INMEDIATAMENTE!** (no podrás verla de nuevo)

### Paso 4: Configurar en CAMI

1. Abre el archivo `.env.local` en la raíz del proyecto
2. Pega tu key:
   ```
   OPENAI_API_KEY=sk-tu-key-completa-aqui
   ```
3. Guarda el archivo

---

## 💰 Costos Estimados

| Acción              | Costo Aproximado  |
| ------------------- | ----------------- |
| 1 análisis completo | $0.01 - $0.03 USD |
| 100 análisis        | $1 - $3 USD       |
| 1000 análisis       | $10 - $30 USD     |

**Con los $5 gratis puedes hacer ~200-500 análisis!**

---

## ⚙️ Establecer límites de gasto

Para evitar gastos inesperados:

1. Ve a: https://platform.openai.com/account/limits
2. Click en "**Set usage limits**"
3. Establece un límite mensual (ej: $10 USD)
4. Activa notificaciones por email

---

## 🔒 Seguridad

### ✅ HACER:

- Mantener tu API key privada
- Usar archivos `.env.local` (ignorados por git)
- Establecer límites de gasto
- Rotar keys periódicamente

### ❌ NO HACER:

- Compartir tu API key públicamente
- Subirla a GitHub/repositorios públicos
- Hardcodearla en el código
- Usarla en frontend (solo backend)

---

## 🚨 Troubleshooting

### Error: "Invalid API Key"

- Verifica que copiaste la key completa (empieza con `sk-`)
- Asegúrate de que no hay espacios extra
- Reinicia el servidor de desarrollo (`npm run dev`)

### Error: "Insufficient quota"

- Verifica tu saldo en: https://platform.openai.com/account/usage
- Agrega créditos si es necesario

### Error: "Rate limit exceeded"

- Has excedido las solicitudes por minuto
- Espera 1 minuto y vuelve a intentar
- Considera upgrade a plan con más límites

---

## 🎯 Alternativas

Si no quieres usar OpenAI, puedes integrar:

- **Anthropic Claude** (similar a GPT-4)
- **Google Gemini** (gratis con límites)
- **Hugging Face** (modelos open source)
- **Local LLMs** (Llama 2, Mistral)

Contacta para implementar estas alternativas.

---

## 📞 Soporte

¿Problemas con la configuración?

- Revisa la [documentación oficial de OpenAI](https://platform.openai.com/docs)
- Abre un issue en GitHub
- Revisa los logs en la consola del navegador

---

**¡Una vez configurada tu API key, CAMI estará listo para predecir sabores! 🚀**
