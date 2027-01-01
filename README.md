# CAMI

Write a drink or a dish and CAMI estimates how it will taste, warns you when two ingredients clash and tells you how to fix it. The interface is in Spanish.

![Analysis of a margarita with milk](docs/analysis.png)

<img src="docs/analysis-mobile.png" alt="Result on a phone" width="300">

## What it does

- Estimates sweetness, acidity, bitterness, umami, salt, body and alcohol from the amount of each ingredient.
- Detects conflicts such as lemon with milk, and explains the cause and the solution.
- Gives a score and says what took points away.
- Adds up the cost if you enter prices, and suggests a selling price.
- Says which ingredients it does not know instead of guessing.

## Run it

You need Node.js 22.18 or newer. No key or account is needed.

```bash
npm install
npm run dev    # http://localhost:3000
```

## Optional extras

Copy `.env.local.example` to `.env.local`. These values are only read on the server.

- **Calories.** Add a free `USDA_API_KEY` and run `npm run import-nutrition`. It looks up each ingredient in USDA FoodData Central and fills `data/nutrition.json`. Check the names it found before using them. The file is empty in this repository, so calories are not shown until you run it.
- **Written comment.** Set `OLLAMA_URL` to a local [Ollama](https://ollama.com) server. The model only writes two sentences. It never changes the score.

## How it works

```
components/, app/page.tsx   form and results
app/api/analyze/route.ts    receives the recipe
lib/recipe.ts               checks the data
lib/analyze.ts              flavour, score and suggestions
lib/reactions.ts            conflict rules
lib/ingredients.ts          flavour values
lib/comment.ts              optional local model
```

The score starts at 9. Each conflict and each imbalance takes points away, so the same recipe always gets the same result and every point can be explained.

## Security

- The API checks types, ranges and sizes before using the data.
- The USDA key is used only by the import script, and travels in a header so it does not end up in logs.
- Text from people and from the model is shown as plain text.

## Tests

```bash
npm test
```

They cover known recipes, conflicts, units, invalid data and the USDA client with simulated answers.

## Known limits

- The 86 flavour values are hand-made estimates, not measurements.
- Conflict rules look at pairs. They do not know that some classics, such as a White Russian, work thanks to the technique.
- It is not a guide for allergies.
