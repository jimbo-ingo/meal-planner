// Recipes and starter plan. Every recipe is written prep-first:
// step 1 gets things ready, and each step's `heads` says what to start now
// so the next step goes smoothly.
window.RECIPES = [
  {
    id: 'salmon', name: 'Miso salmon bowls', mins: 35, serves: 4,
    tags: ["Uses leftover rice"],
    nudge: { text: 'Take the salmon out of the freezer', detail: 'It needs about an hour in the fridge to soften.', fromMins: 240, untilMins: 40 },
    ingredients: [
      { name: 'Salmon fillets', qty: '4', aisle: 'Meat & fish' },
      { name: 'White miso paste', qty: '2 tbsp', aisle: 'Pantry' },
      { name: 'Honey', qty: '1 tbsp', aisle: 'Pantry', staple: true },
      { name: 'Soy sauce', qty: '1 tbsp', aisle: 'Pantry', staple: true },
      { name: 'Spring onions', qty: '1 bunch', aisle: 'Produce' },
      { name: 'Avocados', qty: '2', aisle: 'Produce' },
      { name: 'Leftover rice', qty: '4 cups', aisle: 'Fridge', staple: true },
      { name: 'Oil', qty: '1 tbsp', aisle: 'Pantry', staple: true }
    ],
    steps: [
      { text: 'Get everything ready first.', tip: 'Turn the grill on high, slice the spring onions and pat the salmon dry. Nothing goes in a pan yet.', items: ['3 spring onions', '4 salmon fillets', 'Paper towel'], heads: '' },
      { text: 'Mix the miso glaze.', tip: 'Stir until smooth. It should coat a spoon.', items: ['2 tbsp miso', '1 tbsp honey', '1 tbsp soy sauce'], heads: 'Put the frying pan on medium-high so it’s hot for the salmon.' },
      { text: 'Sear the salmon skin-side down, then flip.', tip: 'Medium-high heat. Don’t move it until the skin lets go of the pan.', timer: 240, timerLabel: 'Then flip for 2 more', items: ['4 salmon fillets', '1 tbsp oil'], heads: 'Check the grill is hot. You turned it on in step 1.' },
      { text: 'Brush on the glaze and grill.', tip: 'Watch closely. Miso burns fast once it bubbles.', timer: 180, timerLabel: 'Under the grill', items: ['Miso glaze'], heads: 'Start the rice while this grills. It only takes 2 minutes.' },
      { text: 'Warm the leftover rice.', tip: 'Splash of water, lid on, 2 minutes in the microwave. The salmon keeps grilling.', timer: 120, timerLabel: 'Microwave', items: ['Leftover rice', '1 tbsp water'], heads: 'Get 4 bowls out.' },
      { text: 'Slice the avocado and build the bowls.', tip: 'Avocado goes last so it stays green. Rice, then salmon, avocado and spring onions.', items: ['2 avocados', '4 bowls'], heads: '' }
    ]
  },
  {
    id: 'tacos', name: 'Fish tacos', mins: 30, serves: 4, tags: [],
    ingredients: [
      { name: 'White fish fillets', qty: '500 g', aisle: 'Meat & fish' },
      { name: 'Corn tortillas', qty: '12', aisle: 'Pantry' },
      { name: 'Red cabbage', qty: '½ head', aisle: 'Produce' },
      { name: 'Limes', qty: '3', aisle: 'Produce' },
      { name: 'Avocados', qty: '1', aisle: 'Produce' },
      { name: 'Sour cream', qty: '1 tub', aisle: 'Dairy' },
      { name: 'Smoked paprika', qty: '1 tsp', aisle: 'Pantry', staple: true },
      { name: 'Oil', qty: '2 tbsp', aisle: 'Pantry', staple: true }
    ],
    steps: [
      { text: 'Get everything ready first.', tip: 'Turn the oven to 150°C for the tortillas. Shred the cabbage and cut the limes.', items: ['½ red cabbage', '3 limes'], heads: '' },
      { text: 'Make the lime sour cream.', tip: 'Juice of one lime into the sour cream, pinch of salt.', items: ['Sour cream', '1 lime'], heads: 'Heat the frying pan on medium-high.' },
      { text: 'Season and fry the fish.', tip: 'Rub with paprika, salt and oil. 3 minutes a side.', timer: 360, timerLabel: '3 minutes a side', items: ['500 g fish', '1 tsp paprika'], heads: 'Wrap the tortillas in foil and put them in the oven now.' },
      { text: 'Slice the avocado and build the tacos.', tip: 'Flake the fish. Tortilla, cabbage, fish, avocado, sour cream, lime.', items: ['Warm tortillas', '1 avocado'], heads: '' }
    ]
  },
  {
    id: 'traybake', name: 'Chicken tray bake', mins: 55, serves: 4, tags: ['Makes leftovers'],
    ingredients: [
      { name: 'Chicken thighs', qty: '1 kg', aisle: 'Meat & fish' },
      { name: 'Potatoes', qty: '800 g', aisle: 'Produce' },
      { name: 'Lemon', qty: '1', aisle: 'Produce' },
      { name: 'Garlic', qty: '1 bulb', aisle: 'Produce' },
      { name: 'Rosemary', qty: '1 bunch', aisle: 'Produce' },
      { name: 'Oil', qty: '3 tbsp', aisle: 'Pantry', staple: true }
    ],
    steps: [
      { text: 'Get everything ready first.', tip: 'Oven on to 220°C. Cut the potatoes into chunks, halve the lemon, break up the garlic.', items: ['800 g potatoes', '1 lemon', '1 garlic bulb'], heads: '' },
      { text: 'Toss everything on the tray.', tip: 'Chicken skin-side up, potatoes around it, oil, salt, rosemary.', items: ['1 kg chicken thighs', '3 tbsp oil', 'Rosemary'], heads: 'Check the oven has reached 220°C.' },
      { text: 'Roast until golden.', tip: 'Turn the potatoes once halfway.', timer: 2400, timerLabel: 'In the oven', items: ['Tray'], heads: 'Set aside half for a leftovers night.' },
      { text: 'Rest, then serve.', tip: 'Five minutes on the tray. Squeeze the roasted lemon over.', timer: 300, timerLabel: 'Resting', items: ['Roasted lemon'], heads: '' }
    ]
  },
  {
    id: 'friedrice', name: 'Veggie fried rice', mins: 30, serves: 4, tags: ['Makes extra rice'],
    ingredients: [
      { name: 'Jasmine rice', qty: '3 cups', aisle: 'Pantry' },
      { name: 'Eggs', qty: '4', aisle: 'Dairy' },
      { name: 'Frozen peas', qty: '1 cup', aisle: 'Frozen' },
      { name: 'Carrots', qty: '2', aisle: 'Produce' },
      { name: 'Spring onions', qty: '1 bunch', aisle: 'Produce' },
      { name: 'Soy sauce', qty: '3 tbsp', aisle: 'Pantry', staple: true }
    ],
    steps: [
      { text: 'Start the rice, then prep the veg.', tip: 'Cook all 3 cups so there’s extra for another night. Dice the carrots, slice the spring onions.', timer: 900, timerLabel: 'Rice cooking', items: ['3 cups rice', '2 carrots', 'Spring onions'], heads: 'Beat the eggs while the rice cooks.' },
      { text: 'Scramble the eggs and set aside.', tip: 'Hot wok, soft curds, out onto a plate.', items: ['4 eggs'], heads: 'Spread the extra rice on a tray to cool, then fridge it.' },
      { text: 'Fry the veg and rice.', tip: 'Carrots first, then peas, then rice. Keep it moving.', timer: 300, timerLabel: 'Stir-frying', items: ['Carrots', '1 cup peas', 'Rice'], heads: '' },
      { text: 'Add the eggs and soy, then serve.', tip: 'Spring onions on top.', items: ['Eggs', '3 tbsp soy sauce'], heads: '' }
    ]
  },
  {
    id: 'beefragu', name: 'Slow-cooker beef ragu', mins: 380, serves: 6, tags: ['Start in the morning'],
    ingredients: [
      { name: 'Beef chuck', qty: '1 kg', aisle: 'Meat & fish' },
      { name: 'Tinned tomatoes', qty: '2 × 400 g', aisle: 'Pantry' },
      { name: 'Onions', qty: '2', aisle: 'Produce' },
      { name: 'Carrots', qty: '2', aisle: 'Produce' },
      { name: 'Celery', qty: '2 sticks', aisle: 'Produce' },
      { name: 'Pappardelle', qty: '500 g', aisle: 'Pantry' },
      { name: 'Parmesan', qty: '100 g', aisle: 'Dairy' }
    ],
    steps: [
      { text: 'Get everything ready first.', tip: 'Dice the onion, carrot and celery. Cut the beef into large chunks.', items: ['2 onions', '2 carrots', '2 celery sticks', '1 kg beef'], heads: '' },
      { text: 'Brown the beef and soften the veg.', tip: 'In batches, so it browns rather than steams.', timer: 600, timerLabel: 'Browning', items: ['Beef', 'Veg'], heads: 'Get the slow cooker out and plugged in.' },
      { text: 'Into the slow cooker on low.', tip: 'Add the tomatoes and a cup of water. Lid on.', timer: 21600, timerLabel: 'Slow cooking', items: ['2 tins tomatoes'], heads: 'Put the pasta water on 15 minutes before the end.' },
      { text: 'Shred the beef and cook the pasta.', tip: 'Two forks. Pasta for 8 minutes.', timer: 480, timerLabel: 'Pasta', items: ['500 g pappardelle', 'Parmesan'], heads: '' }
    ]
  },
  {
    id: 'lentilragu', name: 'Lentil ragu', mins: 35, serves: 4, tags: ['Vegetarian'],
    ingredients: [
      { name: 'Brown lentils (tinned)', qty: '2 × 400 g', aisle: 'Pantry' },
      { name: 'Tinned tomatoes', qty: '1 × 400 g', aisle: 'Pantry' },
      { name: 'Onions', qty: '1', aisle: 'Produce' },
      { name: 'Carrots', qty: '2', aisle: 'Produce' },
      { name: 'Spaghetti', qty: '400 g', aisle: 'Pantry' },
      { name: 'Parmesan', qty: '50 g', aisle: 'Dairy' }
    ],
    steps: [
      { text: 'Get everything ready first.', tip: 'Put the pasta water on. Dice the onion and carrots, drain the lentils.', items: ['1 onion', '2 carrots', '2 tins lentils'], heads: '' },
      { text: 'Soften the onion and carrot.', tip: 'Medium heat, a good splash of oil.', timer: 480, timerLabel: 'Softening', items: ['Onion', 'Carrots'], heads: 'Pasta into the water once it boils.' },
      { text: 'Add lentils and tomatoes, then simmer.', tip: 'Season well. It should thicken.', timer: 900, timerLabel: 'Simmering', items: ['Lentils', '1 tin tomatoes', '400 g spaghetti'], heads: 'Grate the parmesan.' },
      { text: 'Toss with the pasta and serve.', tip: 'Loosen with a little pasta water.', items: ['Parmesan'], heads: '' }
    ]
  }
];

// Starter plan by weekday (0 = Monday). Used once, for the first week the app is opened.
window.STARTER_WEEK = ['traybake', 'friedrice', 'leftovers', 'salmon', 'tacos', null, 'beefragu'];
