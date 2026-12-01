import * as fs from "node:fs";
import * as path from "node:path";

const RECIPE = `Peanut-Lime Crunch Chicken Noodles
1 pack chicken instant noodles, 1 tbsp smooth peanut butter, 1 tsp chilli crisp, 1 tsp lime juice, 1 egg, 60g shredded rotisserie chicken, 40g frozen peas, 1 carrot (grated), 1 spring onion (sliced), 1 tsp sesame seeds.
1. Heat 1 tbsp oil on medium; fry a handful of dry noodles 30 sec until golden, then set aside.
2. Boil 400ml water on high; add noodles, cook 2 min, then peas and carrot for 1 min more.
3. Drain, leaving 3 tbsp water. Off the heat, stir in the seasoning, peanut butter, chilli crisp and lime.
4. Add chicken, crack in the egg, cover and cook on low 2 min until the white sets, yolk runny.
5. Top with spring onion, sesame and crispy noodles. Eat at once.
Variations: swap chicken for 80g fried tofu plus 1 tsp soy sauce; or swap lime for 1 tsp rice vinegar plus 1 tsp honey.
Tips: keep only 3 tbsp broth so noodles stay springy, not soggy; stir peanut butter in off the heat so it turns silky; add crunchy toppings last so they stay crisp.
`;

const outDir = "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), RECIPE, "utf8");
