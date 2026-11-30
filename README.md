# Expenses: simple monthly expense app

A one-screen iPhone app. Type an amount, tap a category, and it's saved.
The big number at the top is the total for the month. It starts again at zero on the 1st of each month.

## Files
| File | What it is |
|---|---|
| `index.html` | The whole app (screen + logic) |
| `sw.js` | Lets it open with no internet |
| `manifest.webmanifest` | Name and icon for the Home Screen |
| `icon-180.png`, `icon-192.png`, `icon-512.png` | App icon |
| `icon.svg` | Icon source (not needed online) |

## Put it online (one time)
The app has to be at an `https://` link so the iPhone can install it. Any free static host works:
- **GitHub Pages:** upload these files to a repository, then Settings → Pages → Deploy from branch `main`.
- **Netlify Drop:** drag this folder onto https://app.netlify.com/drop (sign in to keep the link).

## Install on her iPhone (one time)
1. Open the link in **Safari** (not Chrome).
2. Tap the **Share** button (square with an arrow), then **Add to Home Screen**, then **Add**.
3. From now on, open it from the new **Expenses** icon on the Home Screen.

> Add expenses only from the Home Screen icon. On iPhone, the icon and the Safari tab keep separate data.

## Daily use
- **Add:** tap *Add expense*, type the amount, tap a category. Done.
- **Note / date (optional):** type a note, or tap *Today* to pick another day, before tapping the category.
- **Fix or delete:** tap any expense in the list. Change it and tap a category to save, or tap *Delete* (you can *Undo*).
- **Past months:** use the ‹ › arrows. Tap the month name to jump back to this month.

## Helpers
- **Where the money went:** tap the green total card. It shows each category's total and share. Tap a category to list only those expenses, then tap *Show all* to go back.
- **Monthly budget:** in that same panel, type a budget. The card then shows a bar and "Rs … left" (or "over budget").
- **Monthly bills:** when adding rent, school fee, electricity and so on, tap **Monthly** before choosing the category. From next month it appears under *Bills due*: tap **Add** (same amount), tap the bill to change the amount first, or tap **✕** to skip it this month. To stop a bill for good, tap it under *Bills due* and tap **Stop bill** (Undo is offered). If she types a bill by hand with the same name and category (e.g. "Rent"), it counts as paid and won't be suggested twice.
- **Quick add:** anything she adds 2+ times with the same amount and note (e.g. "Milk 220") becomes a one-tap button. Every one-tap add shows **Undo**.

## Backup (once a month)
The data lives only on her phone, and **removing the app icon removes the data too**.
Tap **⋯ → Save a backup**, then choose **Save to Files** (iCloud Drive).
On a new phone: install the app, then **⋯ → Restore from a backup** and pick that file in Files.
Restoring never deletes anything. It only adds expenses that are missing.
The app also shows a reminder when a backup is overdue.

## Changing the categories
In `index.html`, find `const CATS = [` and change the names or emojis. Don't change the `id` values of categories that already have expenses saved under them.
