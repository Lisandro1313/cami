// Ejemplos de recetas para probar CAMI
// Puedes usar estos como referencia

export const exampleRecipes = {
  // ===== COCTELES =====
  mojito_frutos_rojos: {
    name: "Mojito de Frutos Rojos",
    type: "cocktail",
    ingredients: [
      { name: "Ron", amount: 50, unit: "ml" },
      { name: "Almíbar de Frutos Rojos", amount: 15, unit: "ml" },
      { name: "Jugo de Lima", amount: 20, unit: "ml" },
      { name: "Menta", amount: 10, unit: "hojas" },
      { name: "Agua con Gas", amount: 100, unit: "ml" },
    ],
    techniques: ["muddle", "build"],
    glassware: "Highball",
    garnish: "Menta + frutos rojos",
  },

  margarita_clasica: {
    name: "Margarita Clásica",
    type: "cocktail",
    ingredients: [
      { name: "Tequila", amount: 50, unit: "ml" },
      { name: "Triple Sec", amount: 25, unit: "ml" },
      { name: "Jugo de Limón", amount: 25, unit: "ml" },
      { name: "Almíbar Simple", amount: 10, unit: "ml" },
    ],
    techniques: ["shake"],
    glassware: "Copa Margarita",
    garnish: "Sal en el borde + rueda de lima",
  },

  old_fashioned: {
    name: "Old Fashioned",
    type: "cocktail",
    ingredients: [
      { name: "Whisky", amount: 60, unit: "ml" },
      { name: "Almíbar Simple", amount: 10, unit: "ml" },
      { name: "Bitter Angostura", amount: 3, unit: "gotas" },
    ],
    techniques: ["stir"],
    glassware: "Old Fashioned",
    garnish: "Cáscara de naranja + cereza",
  },

  // ===== PLATOS =====
  roast_beef_braseado: {
    name: "Roast Beef Braseado Cítrico",
    type: "food",
    ingredients: [
      { name: "Roast Beef", amount: 1, unit: "kg" },
      { name: "Naranja", amount: 2, unit: "unidad" },
      { name: "Cebolla", amount: 2, unit: "unidad" },
      { name: "Morrón", amount: 1, unit: "unidad" },
      { name: "Zanahoria", amount: 3, unit: "unidad" },
      { name: "Vino Tinto", amount: 200, unit: "ml" },
      { name: "Caldo de Carne", amount: 500, unit: "ml" },
    ],
    techniques: ["braise"],
    cookingTime: "6 horas",
    temperature: "150°C",
  },

  salmon_sous_vide: {
    name: "Salmón Sous-Vide con Hierbas",
    type: "food",
    ingredients: [
      { name: "Salmón", amount: 500, unit: "g" },
      { name: "Mantequilla", amount: 50, unit: "g" },
      { name: "Limón", amount: 1, unit: "unidad" },
      { name: "Eneldo", amount: 5, unit: "ramas" },
      { name: "Ajo", amount: 2, unit: "dientes" },
    ],
    techniques: ["sous_vide"],
    cookingTime: "45 minutos",
    temperature: "52°C",
  },

  pollo_ahumado: {
    name: "Pollo Ahumado BBQ",
    type: "food",
    ingredients: [
      { name: "Pollo", amount: 1.5, unit: "kg" },
      { name: "Paprika", amount: 20, unit: "g" },
      { name: "Miel", amount: 30, unit: "ml" },
      { name: "Mostaza", amount: 20, unit: "ml" },
      { name: "Ajo en Polvo", amount: 10, unit: "g" },
    ],
    techniques: ["smoke"],
    cookingTime: "4 horas",
    temperature: "110°C",
  },
};

// Tips para mejores resultados
export const tips = {
  bartender: [
    "Usa hielo de calidad (grande y cristalino) para dilución controlada",
    "Enfría previamente copas para cocteles servidos sin hielo",
    "El shake es para ingredientes que necesitan emulsionar (jugos, cremas)",
    "El stir es para solo licores (Martini, Manhattan, Negroni)",
    "Fresh is best: usa jugos recién exprimidos",
  ],
  chef: [
    "Sella carnes a fuego alto antes de brasear para sellado máximo",
    "Temperatura baja y tiempo largo = máxima terneza",
    "Descansa carnes asadas al menos 10 minutos antes de cortar",
    "Sous-vide permite precisión imposible con métodos tradicionales",
    "El ahumado funciona mejor con maderas aromáticas (manzano, cerezo)",
  ],
};
