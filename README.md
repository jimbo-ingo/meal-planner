# Tonight · Meal planner

A small web app for planning the week's dinners, shopping once, and cooking tonight's meal step by step. It runs in the browser and can be added to an iPhone home screen like a normal app.

## What it does

- **Today:** tonight's dinner, when to start cooking (worked back from your dinner time) on a simple timeline, a reminder when something needs doing early (like thawing), and the week at a glance.
- **Week:** a dinner for each night. Tap a day to change it, fill open nights, shuffle, or plan next week.
- **Groceries:** one list built from the next 7 days of dinners, grouped by aisle, with the meal each item is for. Pantry staples sit in their own section.
- **Cook:** one step at a time with working timers, an "Up next" card, "Do now" tips so prep happens before the heat goes on, and a Keep screen on switch.

Your plan and ticked items are saved on your phone. Nothing is sent anywhere.

## Run it

It's plain HTML, CSS and JavaScript with no build step.

- **On GitHub Pages:** in the repo, open Settings › Pages, pick "Deploy from a branch", choose `main` and the folder this app is in, and save. GitHub gives you a link after a minute or two.
- **On your computer:** run `python3 -m http.server` in this folder and open http://localhost:8000.

## Add it to your iPhone

Open the link in Safari, tap Share, then **Add to Home Screen**. It opens full screen with its own icon and works offline once it has loaded.

Keep screen on uses the browser's Wake Lock feature, so it needs a recent version of iOS. On browsers without it, the switch says it isn't supported.

## Change the recipes

Recipes live in `data.js`. Each one lists its ingredients (with an aisle) and its steps. Write steps prep-first: step 1 gets everything ready, and each step's `heads` line says what to start now so the next step goes smoothly. `STARTER_WEEK` sets the plan for the first week the app is opened.

## Files

- `index.html`, `styles.css`, `app.js`: the app
- `data.js`: recipes and the starter week
- `manifest.webmanifest`, `sw.js`: home-screen install and offline support
- `icons/`: the app icon (`icon.svg` is the source; the PNGs are made from it)
