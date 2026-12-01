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

## Add from bank screenshots
Everything happens on the phone. The iPhone reads the text in the screenshots, and nothing is sent anywhere.

**Each time (about a minute):**
1. In the bank app, open the list of transactions and take screenshots (Side + Volume Up). Scroll down and take more if the list is long. Overlapping screenshots are fine.
2. In **Photos**, select the screenshots, tap **Share**, then **Bank to Expenses**. A notification says the text was copied.
3. Open **Expenses**, tap **⋯ → Add from bank screenshots → Paste**. If the iPhone shows a small **Paste** bubble, tap it.
4. Check the list. New spending is ticked. These rows are not ticked:
   - money in
   - transfers
   - cash withdrawals
   - failed payments
   - rows already in the app (same amount within 3 days)
   - rows that appear twice because the screenshots overlap

   Tap a row to tick or untick it. Tap its icon to change the category. Then tap **Add**. Undo is offered.

The app remembers rows she unticked, so next time they start unticked. If a row matches a monthly bill that is due, it is linked to that bill.

**No shortcut?** Open one screenshot in Photos, tap the **text button** (bottom right), then **Copy All**. Paste it in the app. For the next screenshot, tap **+ Paste another screenshot**.

### One-time setup: the "Bank to Expenses" shortcut
This works on an iPhone XS or newer. It needs the free **Shortcuts** app, which is already on the phone.
1. Open **Shortcuts** and tap **+**.
2. Tap the name at the top and rename it **Bank to Expenses**.
3. Open the shortcut's settings: the **ⓘ** button, or the arrow next to the name, then **Details**. Turn on **Show in Share Sheet**. At the top of the shortcut, tap the input type and keep only **Images**.
4. Add the action **Repeat with Each**. It repeats with each item in *Shortcut Input*.
5. Inside the repeat, add **Extract Text from Image**. It uses *Repeat Item*.
6. Still inside the repeat, add a **Text** action. In its box:
   - tap the **Text from Image** variable above the keyboard,
   - press **Return**,
   - type `#####`. This line tells the app where each screenshot ends.
7. After **End Repeat**, add **Combine Text**, set to combine *Repeat Results* with **New Lines**.
8. Add **Copy to Clipboard**. It copies *Combined Text*.
9. Add **Show Notification** with the text: `Copied. Open Expenses → ⋯ → Add from bank → Paste`.

Test it once: select a screenshot in Photos → Share → **Bank to Expenses**.

### Optional: a 9 pm reminder
In **Shortcuts**, go to **Automation → +**, choose **Time of Day**, set **9:00 PM, Daily**, and choose **Run Immediately**. Add **Show Notification** with "Did you add today's expenses?".

A daily reminder in the **Reminders** app works just as well and is simpler.

### If the rows look wrong
The bank's screen layout decides how the text comes out. In the review list, open **Something looks wrong? → Copy this text** and send that text, with the screenshot, to whoever maintains the app. The reading rules live in `index.html` between `BANK-PARSER-START` and `BANK-PARSER-END`.

## Backup (every 2 weeks)
The data lives only on her phone, and **removing the app icon removes the data too**.
Tap **⋯ → Save a backup**, then choose **Save to Files** (iCloud Drive).
On a new phone: install the app, then **⋯ → Restore from a backup** and pick that file in Files.
Restoring never deletes anything. It only adds expenses that are missing.
The app shows a reminder 7 days after first use if there is no backup yet, then 14 days after each backup.

## How the data is protected
- **Every change is saved at once** on the phone. Closing the app or restarting the phone loses nothing.
- **If a save fails** (for example, the iPhone is full), the entry stays on screen and a red banner stays up until a later save works. Nothing is dropped silently.
- **Saved data the app can't read is never deleted.** It is kept on the phone and included in every backup, and a banner says so.
- **If something in the app breaks**, a banner says the data is safe and asks her to reopen the app.
- **Works offline**, and the app asks the iPhone to keep its storage permanently.
- **What can still lose data:** deleting the app icon, clearing Safari's website data, or losing the phone, if there is no recent backup. Backups in iCloud Drive are the real safety net.
- Don't rename the GitHub repository or account. The app's address would change, and the installed icon would start empty. A backup would restore it.

QA tests live in the `expense-app-qa` folder next to this one. Run them before every update.

## Changing the categories
In `index.html`, find `const CATS = [` and change the names or emojis. Don't change the `id` values of categories that already have expenses saved under them.
