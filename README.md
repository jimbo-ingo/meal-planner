# Tonight · Meal planner

A small web app for planning the week's dinners, shopping once, and cooking tonight's meal step by step. It runs in the browser and can be added to an iPhone home screen like a normal app.

## What it does

It runs the family's 3-week rotation (Mince & Mexican, Italian veg, Spiced chicken), brought over from the Family Meal Plan page in the Report repo. Week 1 started on Sunday 29 November 2026 and the cycle repeats from there.

- **Today:** tonight's dinner from the rotation, when to start cooking (worked back from your dinner time), reminders from the prep list on the right day (like "Friday morning: move the bolognese to the fridge"), a Sunday prep reminder, the ingredients, and the week at a glance.
- **Week:** Sunday to Saturday. Tap a night to swap in any recipe from the rotation, leftovers, eat out or nothing. Swaps only change that night, and one tap puts the week back to the rotation.
- **Prep:** the Sunday prep checklist for each week, plus the freezer tracker.
- **Shop:** each week's shopping list by aisle. Tick things off, then copy what's left for Coles or Woolworths.
- **Cook:** the recipe's method one step at a time, with timers taken from the step ("5–6 minutes" sets a 5-minute timer), an "Up next" card, "Do now" tips when the next step needs the oven, grill or a pot of boiling water, the ingredients, and a Keep screen on switch.

Prep and Shop open on the week you're getting ready for: the coming Sunday's week, or this week if it's Sunday.

Your swaps and ticks are saved on your phone. Nothing is sent anywhere.

## Run it

It's plain HTML, CSS and JavaScript with no build step.

- **On GitHub Pages:** in the repo, open Settings › Pages, pick "Deploy from a branch", choose `main` and the folder this app is in, and save. GitHub gives you a link after a minute or two.
- **On your computer:** run `python3 -m http.server` in this folder and open http://localhost:8000.

## Add it to your iPhone

Open the link in Safari, tap Share, then **Add to Home Screen**. It opens full screen with its own icon and works offline once it has loaded.

Keep screen on uses the browser's Wake Lock feature, so it needs a recent version of iOS. On browsers without it, the switch says it isn't supported.

## Change the meals

Everything lives in `data.js`, in the same shape as the original page: `WEEKS` holds each week's theme, Sunday prep list, shopping list and seven days. Each day has the meal, time, serves, ingredients, method and an optional tip and source link. A day with `eatout: true` is a night off. Prep lines that start with a day and time, like "Wednesday night: …", also show up as reminders on Today that day. `FREEZER` lists what's in the freezer.

## Files

- `index.html`, `styles.css`, `app.js`: the app
- `data.js`: the 3-week rotation, recipes, prep, shopping lists and freezer
- `manifest.webmanifest`, `sw.js`: home-screen install and offline support
- `icons/`: the app icon (`icon.svg` is the source; the PNGs are made from it)
