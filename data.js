// The family's 3-week rotation, brought over unchanged from the Family Meal Plan
// page (jimbo-ingo/Report, meal-plan/index.html). Edit meals, prep and shopping here.
// Each week runs Sunday to Saturday. Week 1 starts on CYCLE_START.
window.CYCLE_START = [2026, 10, 29]; // Sun 29 Nov 2026 (month is 0-based)

var SHE = "https://simplehomeedit.com/recipe/";
var WEEKS = [
  {
    label: "Week 1", theme: "Mince & Mexican", current: true,
    prepTitle: "Sunday prep — Week 1",
    prepIntro: "About 60 minutes, once. It sets up the Big Mac bowls, nachos and enchiladas: mince for two meals, potatoes for two meals, cheese for the week, the burger sauce and two spice mixes.",
    prep: [
      "Heat the oven to 200°C fan (220°C conventional). Dice 1.4 kg potatoes into 2 cm cubes and toss with double the Big Mac bowl potato seasoning. Spread over two lined trays and roast 40–45 minutes, turning once and swapping the trays halfway — half for tonight, half for Monday.",
      "Food processor: pulse 2 brown onions until finely diced. Switch to the grating disc and grate a 1 kg block of tasty cheese for the whole week. Store it in a container.",
      "Brown the onion and 750 g beef mince in a large pan for 5–6 minutes. Scoop one-third into a container, unseasoned, for Wednesday's nachos. Add the Big Mac seasoning to the rest and cook 1 more minute. Cool both and refrigerate.",
      "Mix the burger sauce and refrigerate it (it keeps 3 days).",
      "Mix the nachos spice mix and the enchilada seasoning in two labelled jars.",
      "Cook tonight's salmon.",
      "Optional, Wednesday night: assemble the enchiladas once the sauce has cooled, so Thursday is just baking."
    ],
    shop: [
      { group: "Meat and fish", items: [
        "Salmon fillets, skin on — 4 (about 550 g)",
        "Lean beef mince — 750 g",
        "Chicken breast — 600 g",
        "Lamb mince — 1 kg"
      ]},
      { group: "Fruit and veg", items: [
        "Potatoes — 2.6 kg",
        "Brown onions — 4",
        "Red onions — 2",
        "Garlic — 1 bulb",
        "Carrots — 2",
        "Celery — 2 stalks",
        "Lemons — 2",
        "Limes — 2",
        "Cos lettuce — 2",
        "Avocados — 3",
        "Tomatoes — 3",
        "Coriander — 1 bunch",
        "Parsley — 1 bunch (optional)",
        "Rosemary and thyme — 1 small bunch each (or dried)",
        "Green beans or broccolini — 300 g, plus 2 bunches broccolini",
        "Zucchini — 2 medium",
        "Spring onions — 1 bunch",
        "Lebanese cucumbers — 2"
      ]},
      { group: "Dairy and eggs", items: [
        "Butter — 250 g block (110 g needed)",
        "Tasty cheese block — 1 kg",
        "Sour cream — 250 g",
        "Greek yoghurt — 500 g",
        "Milk — 125 ml",
        "Parmesan — small wedge",
        "Eggs — 2"
      ]},
      { group: "Pantry and bread", items: [
        "Whole-egg mayonnaise — 250 g",
        "Gherkins — 1 jar",
        "Red kidney beans — 400 g can",
        "Corn kernels — 2 × 420 g cans",
        "Corn chips — 200 g",
        "Regular flour tortillas — 8",
        "Passata — 700 g",
        "Beef stock — 500 ml",
        "Red wine (80 ml) or red wine vinegar",
        "Red wine vinegar — for the pickled onion",
        "Worcestershire sauce",
        "Apple cider vinegar",
        "Frozen peas — 1 cup",
        "Olive oil spray",
        "Check stock: dijon mustard, tomato ketchup, honey, tomato paste (about 130 g needed), plain and self-raising flour, white and brown sugar, sweet paprika, ground cumin, onion powder, garlic powder, dried oregano",
        "Jalapeños (optional)"
      ]}
    ],
    days: [
      { day: "Sun", meal: "Baked lemon garlic salmon with roast potatoes and greens", time: "20 min", serves: "4",
        source: SHE + "baked-lemon-garlic-butter-salmon/",
        ingredients: [
          "4 salmon fillets, skin on (about 550 g)",
          "30 g butter, melted, and 30 ml olive oil",
          "30 ml lemon juice, plus lemon slices to serve",
          "1 tsp minced garlic and 1 tsp honey",
          "1 tsp each sweet paprika, dried oregano and salt flakes; ½ tsp pepper",
          "Chopped parsley (optional)",
          "To serve: half the roast potatoes and 300 g green beans or broccolini, steamed"
        ],
        method: [
          "Mix everything except the salmon.",
          "Put the salmon skin-side down in a roasting tin and spoon the mixture over.",
          "Bake at 200°C fan (220°C conventional) for 12 minutes, then switch to the grill on high for 3 minutes until caramelised. Put it in when the potatoes have about 15 minutes left (the potatoes roast in Sunday prep).",
          "Serve with lemon, parsley, potatoes and greens."
        ] },
      { day: "Mon", meal: "Big Mac bowls", time: "15 min", serves: "4",
        source: SHE + "loaded-potato-big-mac-bowl/",
        ingredients: [
          { h: "Potatoes" },
          "700 g diced potatoes (roasted Sunday)",
          "2 tbsp olive oil",
          "1 tsp sweet paprika, 1 tsp onion powder, ½ tsp salt flakes, ¼ tsp pepper",
          { h: "Beef" },
          "500 g lean beef mince with 1 onion (cooked Sunday)",
          "1 tsp salt flakes, 1 tsp sweet paprika, ½ tsp each onion and garlic powder, ¼ tsp pepper",
          { h: "Burger sauce" },
          "250 g whole-egg mayonnaise",
          "2 tbsp chopped gherkins",
          "1 tsp dijon mustard",
          "1 tbsp tomato ketchup",
          "1 tsp each sweet paprika, onion powder and garlic powder",
          "Water to thin",
          { h: "To serve" },
          "250 g grated cheese",
          "1 cos lettuce, shredded",
          "½ cup sliced gherkins"
        ],
        method: [
          "Re-crisp the potatoes on a tray at 200°C fan (220°C conventional) for 10–15 minutes.",
          "Reheat the beef in a pan or the microwave until piping hot.",
          "Layer potatoes, beef and cheese in bowls, then lettuce, gherkins and sauce."
        ],
        tip: "Lighter option: make the sauce with half mayonnaise and half Greek yoghurt, use 150 g cheese, and add cherry tomatoes and cucumber." },
      { day: "Tue", meal: "Zucchini and corn fritters with salad", time: "30 min", serves: "4 (about 16 fritters)",
        ingredients: [
          "2 medium zucchini (400 g)",
          "420 g can corn kernels, drained",
          "2 spring onions, sliced",
          "2 eggs",
          "¾ cup (110 g) self-raising flour",
          "½ cup (60 g) grated cheese, or 100 g crumbled feta",
          "½ tsp salt and pepper; olive oil for frying",
          { h: "Dip" },
          "1 cup Greek yoghurt with 1 tbsp lemon juice",
          { h: "Salad" },
          "Cos lettuce, 2 cucumbers, 2 tomatoes, 1 avocado"
        ],
        method: [
          "Grate the zucchini in the food processor. Toss with the salt, leave 10 minutes, then squeeze dry in a clean tea towel.",
          "Mix in the corn, spring onion, eggs, flour, cheese and pepper.",
          "Heat 2 tbsp oil in a frying pan over medium heat. Fry heaped tablespoons, flattened, for about 3 minutes a side. Add oil between batches.",
          "Serve with the dip and salad. Leftover fritters are good cold in lunchboxes."
        ] },
      { day: "Wed", meal: "Homemade nachos", time: "15 min", serves: "4", tonight: true,
        source: SHE + "homemade-nachos/",
        ingredients: [
          { h: "Spice mix" },
          "1 tbsp sweet paprika",
          "1 tbsp ground cumin",
          "1 tsp onion powder",
          "1 tsp dried oregano",
          "1 tsp salt flakes",
          { h: "Beef" },
          "The reserved cooked mince (250 g raw weight, with onion)",
          "1 tsp minced garlic",
          "2 tbsp tomato paste",
          "400 g can kidney beans, drained",
          "60 ml water",
          "200 g corn chips and 125 g grated cheese",
          { h: "Avocado salsa" },
          "1 avocado, 1 tbsp chopped coriander, 1 tbsp lime juice, salt",
          { h: "Tomato salsa" },
          "1 tomato, ½ red onion, 1 tbsp coriander, 1 tbsp lime juice, salt",
          { h: "To serve" },
          "125 g sour cream; jalapeños (optional)"
        ],
        method: [
          "Heat the grill. Warm the mince with the garlic in a pan, then stir in the spice mix, tomato paste, beans and water. Simmer 2–3 minutes.",
          "Mash the avocado salsa. Dice and mix the tomato salsa.",
          "Spread the chips in an ovenproof dish, top with the beef and cheese, and grill for 2–4 minutes until melted.",
          "Top with salsas and sour cream."
        ] },
      { day: "Thu", meal: "Cheesy chicken enchiladas", time: "50 min", serves: "4",
        source: SHE + "cheesy-chicken-enchiladas/",
        ingredients: [
          { h: "Quick pickled onion" },
          "1 small red onion, finely sliced",
          "1 tbsp white sugar, 60 ml red wine vinegar, 60 ml water",
          { h: "Seasoning (half for the chicken, half for the sauce)" },
          "1 tbsp each ground cumin, sweet paprika and dried oregano",
          "1 tsp each onion powder, garlic powder and salt flakes; ½ tsp pepper",
          { h: "Chicken" },
          "600 g chicken breast, 2 tbsp olive oil, 60 ml water",
          { h: "Sauce" },
          "1 brown onion, diced",
          "1 tbsp minced garlic",
          "1 tbsp apple cider vinegar",
          "700 g passata, 60 ml water, 1 tbsp brown sugar",
          { h: "Assembly" },
          "200 g corn kernels",
          "250 g grated cheese",
          "8 regular flour tortillas",
          "Chopped coriander",
          { h: "Smashed avocado" },
          "1 small avocado, juice of ½ lime, salt and pepper"
        ],
        method: [
          "Mix the onion with the sugar, vinegar and water and leave it to pickle. Heat the oven to 180°C fan (200°C conventional).",
          "Coat the chicken in half the seasoning. Cook it in the oil in a lidded pan over medium heat for 5–6 minutes a side, adding the water halfway. Rest, then shred.",
          "In the same pan, cook the onion and garlic for 2–3 minutes. Add the vinegar for 30 seconds, then the passata, water, sugar and the rest of the seasoning. Simmer 2 minutes.",
          "Mix the chicken with 125 g of the sauce, the corn and half the cheese.",
          "Spread 125 g of sauce in a large baking dish. Roll about ½ cup of filling in each tortilla and lay them seam-side down.",
          "Spoon over the rest of the sauce, scatter the remaining cheese and bake about 10 minutes until bubbling. If assembled ahead, bake covered for 15 minutes, then uncovered for 10, at the same temperature.",
          "Top with the avocado, pickled onion and coriander."
        ],
        tip: "50 minutes, or about 25 minutes if assembled Wednesday night (see Sunday prep)." },
      { day: "Fri", meal: "Eat out", time: "Night off", eatout: true,
        ingredients: [], method: [] },
      { day: "Sat", meal: "Shepherd's pie", time: "1 hr 25 min", serves: "6",
        source: SHE + "shepherds-pie/",
        ingredients: [
          { h: "Filling" },
          "1 tbsp olive oil",
          "1 onion, 2 carrots, 2 celery stalks (all diced in the food processor)",
          "1 tsp salt flakes",
          "1 kg lamb mince",
          "1 tbsp minced garlic",
          "1 tsp rosemary, 1 tbsp thyme",
          "90 g tomato paste",
          "3 tbsp plain flour",
          "500 ml beef stock",
          "80 ml red wine (or 2 tbsp red wine vinegar)",
          "2 tbsp Worcestershire sauce",
          "½ tsp pepper",
          "1 cup (155 g) frozen peas",
          { h: "Mash" },
          "1.2 kg potatoes, peeled, in 3 cm chunks",
          "80 g butter",
          "125 ml warm milk",
          "1 tsp salt flakes",
          "125 g grated cheese",
          { h: "Top" },
          "Olive oil spray and 1 tbsp grated parmesan",
          "To serve: steamed broccolini"
        ],
        method: [
          "Cook the onion, carrot, celery and half the salt in the oil in a large, deep pan for 4–5 minutes. Add the lamb and brown it for 4–5 minutes, breaking it up.",
          "Stir in the garlic, herbs and remaining salt for 1 minute, then the tomato paste and the flour.",
          "Add the stock, wine, Worcestershire and pepper. Simmer covered for 10 minutes, then uncovered for 10 minutes until it is a thick gravy. Stir in the peas and tip into a 1.5 litre baking dish.",
          "Meanwhile, boil the potatoes in salted water for 15–20 minutes until tender. Drain, steam dry, then mash with the butter, milk, salt and cheese.",
          "Heat the oven to 180°C fan (200°C conventional). Spread the mash over the filling and rough up the top. Spray with oil and sprinkle with parmesan.",
          "Bake 30 minutes until golden and bubbling at the edges. Rest 10 minutes and serve with broccolini."
        ] }
    ]
  },
  {
    label: "Week 2", theme: "Italian veg",
    prepTitle: "Sunday prep — Week 2",
    prepIntro: "About 75 minutes, including the lasagna. One food-processor session preps the vegetables for both the lasagna and a double batch of Simple Home Edit's hidden veggie bolognese — that covers Sunday, Monday, Wednesday and Week 3's Saturday.",
    prep: [
      "Food processor, lasagna veg: pulse 3 large carrots, 1 red capsicum, 1 medium zucchini and 1 brown onion until finely chopped, not puréed.",
      "Food processor, bolognese veg: finely chop 2 large onions, 2 celery stalks and 400 g mushrooms. Switch to the grating disc and grate 4 peeled carrots and 2 large peeled zucchini. Keep in one bowl.",
      "Make the lasagna and put it in the oven.",
      "While it bakes, make the double batch of bolognese (Monday's recipe).",
      "Cool the bolognese, take out the bay leaves, then put half in the fridge for Monday and half in a labelled container in the freezer for Week 3's Saturday.",
      "Monday night (optional): mix the drunken noodle sauce and slice the chicken and vegetables for Tuesday.",
      "Wednesday night: put the tenderloins in the Nando's marinade for Thursday."
    ],
    shop: [
      { group: "Meat and fish", items: [
        "Lean beef mince — 1 kg",
        "Chicken breast — 500 g",
        "Chicken tenderloins — 900 g"
      ]},
      { group: "Fruit and veg", items: [
        "Carrots — 9 (3 large for the lasagna)",
        "Red capsicums — 2",
        "Zucchini — 1 medium and 2 large",
        "Brown onions — 4 (2 large)",
        "Celery — 2 stalks",
        "Garlic — 1 bulb",
        "Baby spinach — 2 × 120 g bags",
        "Basil — 1 bunch",
        "Thai basil — 1 bunch (or a second bunch of basil)",
        "Bok choy — 1 bunch",
        "Spring onions — 1 bunch",
        "Lemon — 1",
        "Lebanese cucumbers — 3",
        "Tomatoes — 4",
        "Cos lettuce — 1",
        "Avocado — 1",
        "Mixed salad leaves — 1 bag",
        "Mushrooms, Swiss brown — 500 g"
      ]},
      { group: "Dairy and eggs", items: [
        "Low-fat cottage cheese — 500 g",
        "Grated mozzarella — 400 g",
        "Parmesan — small wedge",
        "Greek yoghurt — small tub"
      ]},
      { group: "Pantry and bread", items: [
        "Diced tomatoes — 2 × 400 g cans",
        "Tomato passata — 3 × 700 g jars (2 for the bolognese, a little for Saturday's pizzas)",
        "Instant lasagne sheets — 1 pack (9 needed)",
        "Wholemeal spaghetti — 500 g",
        "Beef stock — 1 litre",
        "Dried wide rice noodles — 200 g",
        "Oyster sauce",
        "Dark soy sauce",
        "Rice wine vinegar",
        "Fish sauce (optional)",
        "Nando's PERi-PERi marinade, Lemon & Herb — 1 bottle",
        "Wholemeal wraps — 8",
        "Wholemeal Lebanese bread — 4",
        "Pineapple pieces — 1 small can",
        "Check stock: light soy sauce, sesame oil, brown sugar, caster sugar, bay leaves (4), mayonnaise, tomato paste, dried oregano",
        "Optional: olives, chilli oil, Nando's hot sauce, roasted peanuts"
      ]}
    ],
    days: [
      { day: "Sun", meal: "Best vegetable lasagna", time: "1 hr + resting", serves: "8",
        source: "https://cookieandkate.com/best-vegetable-lasagna-recipe/print/27109/",
        ingredients: [
          { h: "Vegetables" },
          "2 tbsp olive oil",
          "The lasagna veg from Sunday prep (3 large carrots, 1 red capsicum, 1 medium zucchini, 1 brown onion)",
          "¼ tsp salt",
          "150 g baby spinach",
          { h: "Tomato sauce" },
          "2 × 400 g cans diced tomatoes",
          "¼ cup chopped fresh basil",
          "2 tbsp olive oil",
          "2 garlic cloves",
          "½ tsp salt",
          { h: "Filling and layers" },
          "500 g low-fat cottage cheese",
          "Salt and pepper",
          "9 instant (no-boil) lasagne sheets",
          "225 g grated mozzarella",
          "A 23 cm square baking dish"
        ],
        method: [
          "Heat the oven to 200°C fan (220°C conventional). Cook the vegetables and salt in the oil for 8–12 minutes until golden. Add the spinach a handful at a time until wilted.",
          "Drain the tomatoes briefly, then pulse in the food processor with the basil, oil, garlic and salt until spreadable. You should have just over 2 cups.",
          "Blend half the cottage cheese until smooth and tip into a bowl with the rest. Pulse the cooked vegetables a few times until fine, then stir them into the cheese. Season.",
          "Layer: ½ cup sauce, 3 sheets, half the filling, ¾ cup sauce, ½ cup mozzarella. Then 3 sheets, the rest of the filling, ½ cup mozzarella. Finish with 3 sheets, ¾ cup sauce and 1 cup mozzarella. Break sheets to fit the dish.",
          "Cover with baking paper or foil, keeping it off the cheese, and bake 18 minutes. Uncover, turn the dish around and bake 10–15 minutes more until spotty brown.",
          "Rest 15–20 minutes before slicing. Serve with basil."
        ] },
      { day: "Mon", meal: "Hidden veggie bolognese", time: "15 min tonight", serves: "4 (double batch: 2 dinners)",
        source: SHE + "hidden-veggie-bolognese/",
        ingredients: [
          { h: "Double batch, made in Sunday prep" },
          "4 tbsp extra-virgin olive oil",
          "The bolognese veg from Sunday prep: 2 large onions, 2 celery stalks and 400 g mushrooms (finely chopped), 4 carrots and 2 large zucchini (peeled and grated)",
          "1 tsp sea salt flakes, plus extra to taste",
          "2 tsp minced garlic",
          "1 kg lean beef mince",
          "4 tbsp tomato paste",
          "2 × 700 g jars passata",
          "1 litre beef stock",
          "4 bay leaves",
          "2 tsp caster sugar",
          "Pepper",
          { h: "Each dinner" },
          "300 g wholemeal spaghetti (or fettuccine)",
          "50 g grated parmesan"
        ],
        method: [
          "Heat the oil in a large, heavy pot over medium-high heat. Cook the onion for 1–2 minutes until it starts to soften.",
          "Add the celery, carrot, zucchini and the salt. Cook, stirring, for 4–5 minutes until soft but not browned.",
          "Add the mushrooms and garlic and cook for 2–3 minutes until the mushrooms soften.",
          "Add the mince and brown it for 3–5 minutes, breaking it up.",
          "Stir in the tomato paste, then the passata, stock, bay leaves, sugar and some pepper. Bring to a simmer.",
          "Turn the heat to medium-low, set the lid ajar and simmer 25–30 minutes, stirring now and then. A double batch can take 10–15 minutes longer to thicken. Take out the bay leaves.",
          "Monday: cook the spaghetti, reheat half the sauce until piping hot, toss the pasta through it and serve with parmesan. The other half is already in the freezer for Week 3 Saturday."
        ],
        tip: "Simple Home Edit's recipe serves 6. This is a double batch, so it covers two family dinners." },
      { day: "Tue", meal: "Drunken noodles", time: "About 30 min", serves: "4",
        source: SHE + "drunken-noodles/",
        ingredients: [
          { h: "Sauce" },
          "3 tbsp oyster sauce",
          "2 tbsp light soy sauce",
          "2 tbsp dark soy sauce",
          "1 tbsp rice wine vinegar",
          "2 tsp fish sauce (optional)",
          "1 tbsp brown sugar",
          "2 tbsp water",
          { h: "Noodles" },
          "200 g dried wide rice noodles",
          "1 tbsp sesame oil",
          "500 g chicken breast, sliced 5 mm thick",
          "1 brown onion, sliced, and 1 tbsp grated garlic",
          "1 carrot, cut into thin matchsticks",
          "1 bunch bok choy, sliced 1.5 cm wide",
          "4 spring onions, cut into 3 cm lengths",
          "1 cup (50 g) Thai basil, or regular basil",
          "To serve: chilli oil mixed with rice wine vinegar, and crushed peanuts"
        ],
        method: [
          "Mix the sauce.",
          "Boil the noodles for only about 3 minutes, until just bendy. Rinse in cold water and drain.",
          "Heat the sesame oil in a large, deep pan over high heat. Stir-fry the chicken until it just changes colour, then add the onion and garlic for 30 seconds.",
          "Add the carrot, bok choy, spring onion, noodles and sauce. Toss for 2–3 minutes until the vegetables soften and the noodles soak up the sauce.",
          "Off the heat, stir in the basil."
        ],
        tip: "The recipe says 18 minutes; allow about 30 the first time." },
      { day: "Wed", meal: "Lasagna leftovers and garden salad", time: "25 min", serves: "4",
        source: "https://cookieandkate.com/best-vegetable-lasagna-recipe/print/27109/",
        ingredients: [
          "The other half of Sunday's vegetable lasagna",
          { h: "Garden salad" },
          "Mixed leaves",
          "1 cucumber",
          "2 tomatoes",
          "Olive oil, lemon juice and salt, to dress"
        ],
        method: [
          "Reheat the lasagna covered at 180°C for 20–25 minutes, or microwave portions until piping hot.",
          "Toss the salad: mixed leaves, cucumber and tomatoes, dressed with olive oil, lemon juice and salt."
        ] },
      { day: "Thu", meal: "Nando's chicken tenderloin wraps with salad", time: "20 min + marinating", serves: "4",
        family: true,
        ingredients: [
          "900 g chicken tenderloins",
          "½ cup (125 ml) bottled Nando's PERi-PERi marinade, Lemon & Herb",
          { h: "Creamy sauce" },
          "3 tbsp mayonnaise",
          "3 tbsp Greek yoghurt",
          "1 tsp marinade straight from the bottle",
          "8 wholemeal wraps",
          { h: "Salad" },
          "Shredded cos, 2 tomatoes, 1 cucumber, 1 avocado, 1 carrot grated in the food processor",
          "Nando's hot sauce (optional)"
        ],
        method: [
          "Coat the tenderloins in the marinade and refrigerate for 30 minutes to 24 hours.",
          "Cook them in a hot grill pan or on the barbecue for 3–4 minutes a side until cooked through. Rest 5 minutes and slice.",
          "Mix the creamy sauce. Warm the wraps.",
          "Set out the chicken, salad and sauce so everyone builds their own, and serve the rest of the salad on the side. Refrigerate 200 g of the chicken for Saturday."
        ] },
      { day: "Fri", meal: "Eat out", time: "Night off", eatout: true,
        ingredients: [], method: [] },
      { day: "Sat", meal: "Flatbread pizzas", time: "20 min", serves: "4",
        ingredients: [
          "4 wholemeal Lebanese breads or large pitas",
          "¾ cup (185 ml) tomato passata mixed with ½ tsp dried oregano",
          "150 g grated mozzarella",
          { h: "Toppings" },
          "200 g leftover Nando's chicken",
          "1 red capsicum, sliced",
          "100 g mushrooms, sliced",
          "A handful of baby spinach",
          "½ cup pineapple pieces",
          "Olives",
          "Side: carrot and cucumber sticks"
        ],
        method: [
          "Heat the oven to 200°C. Put the breads on lined trays.",
          "Spread with passata, scatter half the cheese, add toppings, then the rest of the cheese.",
          "Bake for 8–10 minutes until the bases are crisp and the cheese bubbles."
        ] }
    ]
  },
  {
    label: "Week 3", theme: "Spiced chicken",
    prepTitle: "Sunday prep — Week 3",
    prepIntro: "About 45 minutes, then the tagine simmers. One paste and one tray of diced chicken make both the tagine and the curry; Monday's extra rice becomes Tuesday's fried rice.",
    prep: [
      "Food processor: blitz 2 brown onions, 6 garlic cloves, 40 g peeled ginger and 2 tbsp olive oil to a coarse paste. Split it in half. Refrigerate one half for Monday.",
      "Dice 1.4 kg chicken thigh fillets into 3 cm pieces. Put 700 g in a container for Monday's curry and refrigerate.",
      "Switch to the slicing disc and slice 2 carrots for the tagine.",
      "Cook the tagine.",
      "Tuesday night: whisk the peanut sauce and shred the cabbage (slicing disc) for Wednesday. Both keep in the fridge.",
      "Friday morning: move the bolognese from the freezer to the fridge to thaw for Saturday."
    ],
    shop: [
      { group: "Meat and fish", items: [
        "Chicken thigh fillets — 1.4 kg",
        "Chicken breast — 300 g",
        "Chicken mince — 500 g"
      ]},
      { group: "Fruit and veg", items: [
        "Brown onions — 3",
        "Garlic — 2 bulbs",
        "Ginger — 60 g",
        "Carrots — 2",
        "Zucchini — 1",
        "Mangoes — 2 (or frozen mango)",
        "Red capsicum — 1",
        "Baby spinach — 120 g",
        "Lemon — 1",
        "Limes — 2",
        "Coriander — 1 bunch",
        "Spring onions — 2 bunches",
        "Leek — 1",
        "Broccoli — 1 head",
        "Cabbage — ¼",
        "Bean sprouts — 90 g",
        "Mixed salad leaves — 1 bag",
        "Lebanese cucumbers — 2",
        "Tomatoes — 2"
      ]},
      { group: "Dairy and eggs", items: [
        "Greek yoghurt — 500 g",
        "Eggs — 4",
        "Butter (30 g needed)",
        "Thickened cream — 375 ml",
        "Parmesan — 1 wedge",
        "Grated mozzarella — 150 g"
      ]},
      { group: "Pantry and bread", items: [
        "Diced tomatoes — 400 g can",
        "Chickpeas — 400 g can",
        "Dried apricots — 80 g",
        "Salt-reduced chicken stock — 1.5 litres",
        "Light coconut milk — 2 × 400 ml cans",
        "Fresh lasagne sheets — 250 g",
        "Wholemeal couscous — 300 g",
        "Basmati rice — 600 g",
        "Flat rice noodles — 250 g",
        "Natural peanut butter",
        "Red curry paste",
        "Frozen peas, corn and carrot — 500 g bag",
        "Wholemeal spaghetti — 300 g (check Week 2's leftover pack)",
        "Check stock: mild curry powder, ground cumin, ground coriander, turmeric, cinnamon, sweet paprika, Italian herbs, tomato paste, plain flour, soy sauce, sesame oil, rice vinegar, honey",
        "Optional: harissa, naan, roasted peanuts and chilli oil"
      ]}
    ],
    days: [
      { day: "Sun", meal: "Chicken tagine with couscous", time: "45 min", serves: "4, with a little left over",
        family: true,
        ingredients: [
          "1 tbsp olive oil and half the ginger-garlic-onion paste (from Sunday prep)",
          "700 g chicken thigh fillets, diced",
          "2 tsp ground cumin, 1 tsp ground coriander, 1 tsp sweet paprika, ½ tsp ground turmeric, ½ tsp ground cinnamon",
          "1 tbsp tomato paste",
          "2 carrots, sliced",
          "400 g can diced tomatoes",
          "400 g can chickpeas, drained",
          "250 ml salt-reduced chicken stock",
          "½ cup (80 g) dried apricots, chopped",
          "1 zucchini, diced",
          "Juice of ½ lemon, chopped coriander, salt",
          "To serve: 1½ cups (300 g) wholemeal couscous, Greek yoghurt, harissa (optional)"
        ],
        method: [
          "Cook the paste in the oil over medium heat for 4–5 minutes until soft and fragrant, without browning.",
          "Add the chicken and spices and cook 3–4 minutes, stirring. Stir in the tomato paste for 1 minute.",
          "Add the carrots, tomatoes, chickpeas, stock and apricots. Cover and simmer 20 minutes.",
          "Add the zucchini and simmer uncovered 10 minutes, until the chicken is tender and the sauce thickens.",
          "Stir in the lemon juice and coriander, and season.",
          "Couscous: pour 375 ml boiling water over it with a drizzle of oil and a pinch of salt. Cover for 5 minutes, then fluff with a fork."
        ],
        tip: "15 minutes hands-on, 30 minutes simmering." },
      { day: "Mon", meal: "Mango chicken curry with rice", time: "30 min", serves: "4, plus rice for Tuesday",
        family: true,
        ingredients: [
          "1 tbsp olive oil and the other half of the paste",
          "700 g diced chicken thigh (prepped Sunday)",
          "2 tbsp mild curry powder, 1 tsp ground cumin, ½ tsp ground turmeric",
          "1 tbsp tomato paste",
          "2 ripe mangoes (or 2 cups frozen mango)",
          "400 ml light coconut milk",
          "1 red capsicum, diced",
          "120 g baby spinach",
          "Juice of ½ lime, salt",
          "To serve: 3 cups (600 g) basmati rice, Greek yoghurt, coriander; chilli (optional)"
        ],
        method: [
          "Cook all the rice. Spread about 4 cups on a tray to cool quickly and refrigerate within an hour for Tuesday.",
          "Food processor: blend the flesh of 1 mango with the coconut milk until smooth. Dice the other mango.",
          "Cook the paste in the oil for 4–5 minutes. Add the chicken and spices for 3–4 minutes, then the tomato paste for 1 minute.",
          "Add the capsicum and the mango sauce. Simmer uncovered for 15 minutes, until the chicken is cooked and the sauce thickens.",
          "Stir in the diced mango and spinach for 1–2 minutes. Add the lime juice and season."
        ] },
      { day: "Tue", meal: "Egg and veg fried rice", time: "15 min", serves: "4",
        ingredients: [
          "4 cups cold cooked rice (from Monday)",
          "4 eggs, beaten",
          "2 tbsp neutral oil",
          "2 garlic cloves and 1 tsp ginger, finely chopped",
          "2 cups (300 g) frozen peas, corn and carrot",
          "3 spring onions, sliced",
          "2 tbsp salt-reduced soy sauce and 1 tsp sesame oil"
        ],
        method: [
          "Heat 1 tbsp oil in a wok or large pan over high heat. Scramble the eggs, then tip them out.",
          "Add the rest of the oil with the garlic, ginger and spring onion for 30 seconds. Add the frozen vegetables for 2–3 minutes.",
          "Add the rice and stir-fry 3–4 minutes, breaking up clumps, until piping hot.",
          "Stir in the soy sauce, sesame oil and eggs."
        ] },
      { day: "Wed", meal: "Creamy coconut peanut noodles", time: "25 min", serves: "4",
        source: SHE + "creamy-coconut-peanut-noodles/",
        ingredients: [
          { h: "Sauce" },
          "3 tbsp natural peanut butter",
          "1½ tbsp red curry paste",
          "2½ tbsp tamari or soy sauce",
          "1½ tbsp rice vinegar",
          "1 tbsp honey",
          "250 ml coconut milk",
          "½ tsp sesame oil",
          { h: "Noodles" },
          "250 g flat rice noodles",
          "2 tbsp neutral oil",
          "500 g chicken mince (or crumbled firm tofu for a meat-free night)",
          "2 spring onions, whites and greens sliced separately, plus extra to serve",
          "1 tsp each minced garlic and ginger",
          "2 cups (150 g) finely shredded cabbage",
          "1 cup (90 g) bean sprouts",
          "Up to 250 ml chicken stock",
          "To serve: lime wedges; crushed roasted peanuts and chilli oil"
        ],
        method: [
          "Whisk the sauce.",
          "Boil the noodles for 2–3 minutes until just bendy. Drain, rinse in cold water and toss with 1 tbsp of the oil.",
          "Heat the rest of the oil in a wok or deep pan over medium-high heat. Cook the chicken for 5–6 minutes, breaking it up, until browned and cooked.",
          "Add the spring onion whites, garlic and ginger for 1 minute, then the cabbage for 2–3 minutes.",
          "Pour in the sauce and simmer 1–2 minutes. Toss in the noodles, sprouts and spring onion greens, adding stock 60 ml at a time until saucy."
        ],
        tip: "Under 15 minutes if the sauce and cabbage were prepped Tuesday night (see Sunday prep)." },
      { day: "Thu", meal: "Chicken and broccoli lasagne", time: "45 min", serves: "4",
        source: SHE + "one-pan-chicken-and-broccoli-lasagne/",
        ingredients: [
          { h: "Chicken" },
          "2 tbsp olive oil",
          "300 g chicken breast, sliced horizontally into thin steaks",
          "½ tsp salt flakes, ¼ tsp pepper",
          "60 ml water",
          { h: "Sauce" },
          "30 g butter",
          "1 small brown onion, diced",
          "1 tbsp minced garlic",
          "1 leek (white part), finely sliced",
          "30 g plain flour",
          "625 ml chicken stock",
          "375 ml thickened cream",
          "1 tbsp Italian herbs",
          "90 g broccoli florets in 1 cm pieces",
          "1 tsp salt flakes (taste first), ¼ tsp pepper",
          { h: "Pasta and cheese" },
          "250 g fresh lasagne sheets, cut into 10 cm squares",
          "50 g grated parmesan",
          "150 g grated mozzarella"
        ],
        method: [
          "Turn the oven grill to high. Cook the seasoned chicken in the oil in a large, deep pan for 5–6 minutes, turning once. Rest it, then shred with two forks.",
          "Add the water to the pan and scrape up the bits. Add the butter, onion and garlic for 1–2 minutes, then the leek for 3–4 minutes.",
          "Stir in the flour for 1 minute. Add the stock and stir until smooth, then the cream, herbs, broccoli, salt and pepper. Bring to a simmer.",
          "Push the lasagne squares into the sauce. Cover and simmer on low for 6–7 minutes.",
          "Uncover and simmer 4–6 minutes, stirring often, until the pasta is almost done and the sauce is thick.",
          "Fold in the chicken and parmesan, scatter the mozzarella and grill for 3–5 minutes until golden. Rest 5 minutes."
        ],
        tip: "Healthier options: use a whole head of broccoli instead of 90 g, and swap half the cream for milk (the flour still thickens it)." },
      { day: "Fri", meal: "Eat out", time: "Night off", eatout: true,
        ingredients: [], method: [] },
      { day: "Sat", meal: "Bolognese from the freezer with pasta and salad", time: "20 min", serves: "4",
        ingredients: [
          "The frozen bolognese from Week 2 (half the double batch)",
          "300 g wholemeal spaghetti",
          "Grated parmesan",
          "Salad of leaves, cucumber and tomato"
        ],
        method: [
          "Reheat the thawed bolognese in a pot with a splash of water until it bubbles and is piping hot.",
          "Serve over 300 g wholemeal spaghetti with parmesan, and a salad of leaves, cucumber and tomato."
        ] }
    ]
  }
];

window.SHE = SHE;
window.WEEKS = WEEKS;

// What's in the freezer and when to use it.
window.FREEZER = [
  { what: '1 × hidden veggie bolognese, half the Week 2 double batch', made: 'Week 2 Sunday prep', use: 'Week 3 Saturday', thaw: 'Move it to the fridge on Friday morning of Week 3 so it thaws in time.' }
];
