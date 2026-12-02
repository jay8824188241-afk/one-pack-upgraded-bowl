// SPDX-License-Identifier: MIT
// one-pack-upgraded-bowl: writes one upgraded instant-noodle recipe
// to /output/entry.txt for make.fun's "One Pack, One Seriously Upgraded Bowl" bounty.
// Node 22, standard library only, no dependencies, no network.
import { mkdirSync, writeFileSync } from "node:fs";

// Revision (v2): butter replaces oil and the paste is fried till
// "brick-red & sweet" for savoury depth; shrimp get a beginner doneness
// cue ("till shrimp pink"); the egg is drizzled "off a fork" into silky
// ribbons; lemon is framed as cutting the richness so flavour, not salt,
// leads. Same contract, sharper flavour layering (acid/heat/richness).
const ENTRY = `Creamy Tomato Egg-Ribbon Noodles
1x85g pack instant noodles + 1/2 seasoning.
Broth boost: 1 tbsp tomato paste, 5g butter, 400ml water, 60ml milk, 1 tsp sugar, 1/2 tsp white pepper, 1 tsp lemon juice. Protein: 90g peeled shrimp. Veg: 50g frozen peas, 40g corn. Egg: 1 egg + 1 tsp water, beaten. Toppings: 1 tsp chilli crisp, 2 spring onions sliced, 1 tsp sesame.
Cook: 1) Medium: fry paste in butter 60s till brick-red & sweet. 2) Add water, seasoning, sugar, pepper; boil. 3) Shrimp, peas, corn in; simmer 2 min till shrimp pink. 4) Noodles in; cook 2 min. 5) Low heat: stir in milk; drizzle egg off a fork, wait 20s, stir once: silky ribbons. 6) Off heat: lemon in; add toppings, serve hot.
Variations: A) Swap shrimp: 100g tofu + 50g mushrooms, fried 3 min first. B) At step 3 add 60g kimchi + 1 tsp juice.
Tips: 1) Noodles 30s under packet time; they finish in broth. 2) Half seasoning only; lemon cuts richness, flavour leads, not salt. 3) Egg last, serve at once: springy noodles, never soggy.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
console.log(`chars=${[...ENTRY].length}`);
