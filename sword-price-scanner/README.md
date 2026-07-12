# 🗡️ Sword Price Scanner

A phone app for pricing swords quickly at conventions. Point the camera at a
tag (or type the code), and it instantly shows the price in **EUR (€)** plus a
**live-converted second currency** for wherever you're selling, and how many
are in stock.

It's a **Progressive Web App (PWA)** — no app store needed. It runs in the
phone's browser and can be "installed" to the home screen so it opens like a
normal app and works **offline** at the venue.

---

## What it does

- **Scan a tag** – tap 📷, point at the code, tap *Capture*. The app reads the
  number and shows matching swords to tap. (Handwritten tags don't always read
  cleanly — you can always just type the 3–4 digit code, it's very fast.)
- **Type a code** – e.g. `9374A`, `661`, `745`. Partial codes and "digits only"
  both work.
- **See the price** – big **EUR** price (the base price) plus the same price
  **converted live** into your chosen currency, and the stock count.
- **Pick the currency** – tap **€ → XXX** in the top bar to choose the country's
  currency (HUF, CZK, PLN, GBP, USD, and more). EUR always stays the base; the
  second line updates with live exchange rates.
- **Update the list anywhere** – add / edit / delete swords in the app, or
  import a spreadsheet (CSV) — see *Updating prices on the road* below.
- **Confirm prices** – tap an item and **✓ Confirm** so it loses the "unverified"
  badge. Changes save on the phone.

---

## 💱 Live currency conversion

EUR is always the **main price** (the source of truth). By default that's the
**only** price shown — there's no second currency until you add one:

- Tap **＋ currency** (top bar) to pick the country you're selling in; the button
  then reads **€ → XXX** and a converted second price appears under every EUR
  price. Your choice is remembered. Pick **None** to go back to Euro-only.
- Rates come from a free European Central Bank feed and are **cached on the
  phone**, so the last known rate keeps working **offline**. The picker shows how
  fresh they are and has an **"Update exchange rates now"** button.
- Converted prices are rounded to a sensible cash amount (e.g. HUF to the
  nearest 500, USD to the nearest 1).
- **Tip:** open the app on Wi-Fi when you arrive in a new country to refresh the
  rate for the day.

---

## 🔄 Updating prices on the road

Two ways, both reliable:

1. **In the app** – *Data → ＋ Add a sword* to add a new code, or tap any sword
   to edit its price / stock / name, or **Delete** it. Saved on the phone.
2. **Import a spreadsheet (CSV)** – keep the master list in Excel or Google
   Sheets, export it as **CSV**, then *Data → Import CSV*. This replaces the
   whole list at once — ideal for big updates or per-country price lists.
   - Columns: `code, name, category, eur, stock, verified` (only `code` is
     required). *Data → Export CSV* gives you a correctly-formatted starting file.
   - *Export / Import JSON* does the same with full fidelity — handy for copying
     everything to a second phone.

> **Note:** the app deliberately does **not** auto-read the handwritten paper
> sheet — handwriting can't be read reliably enough to trust at the till. Edit in
> the app or import a spreadsheet instead.

---

## ⚠️ Please verify the prices first

The starting price list was **transcribed from the handwritten inventory sheet**,
so every item starts marked **"unverified"** (amber badge). Some handwritten
numbers were hard to read, and a few cells were blank (shown as *no price*).

**Before the first event:** open the app, go through the items, correct anything
wrong, and tap **✓ Confirm price**. Confirmed items lose the amber badge so you
can trust them at a glance. Then use *Data → Export* to keep a backup.

---

## How the codes work (from the tags)

The **code** is the identifier on the tag — usually the number in brackets:

| Tag style | Example | Code |
|---|---|---|
| Printed name + brackets | `Elden Ring (9362).` | `9362` |
| Printed, with series | `Roronoa Zoro Enma -One Piece- (661)` | `661` |
| Printed, dash suffix | `Meliodas Magic(644-2)` | `644-2` |
| Handwritten card | `Ghost of Yotei (745)` | `745` |
| Orange sticker | `9413` | `9413` |

The price sheet also encodes it: **€ price** was in the left margin, the
**Forint price** in the "OUT" column (written in thousands, e.g. `20` = 20,000 Ft),
and **BALANCE** was the stock count.

---

## Running it

### Easiest: host it (recommended)
Put this folder on any static host so it has an `https://` address, then open
that link on the phone and choose **"Add to Home Screen"**.

- **GitHub Pages:** enable Pages for this repo and browse to
  `.../sword-price-scanner/`.
- Or any static host (Netlify, Cloudflare Pages, etc.).

The camera and offline install both require `https://` (or `localhost`).

### Test on a computer
From this folder:
```bash
python3 -m http.server 8000
```
then open <http://localhost:8000/>.

> Opening `index.html` directly with `file://` works for search/editing but the
> camera and offline install won't — browsers only allow those on `https`/`localhost`.

---

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole app (UI, search, camera/OCR, editor). |
| `products.js` | The price database (seed data from the sheet). |
| `sw.js` | Service worker — offline caching. |
| `manifest.webmanifest` | Makes it installable as an app. |
| `icons/` | Home-screen icons. |

## What needs the internet (and what doesn't)

The app itself is **fully self-contained** — React, Tailwind and the code are
bundled in `vendor/`, so search, pricing and editing all work offline
immediately. Two things reach the internet when available:

- **Exchange rates** – fetched and then cached; last known rate works offline.
- **Camera OCR** – downloads its reading model on the first scan, then it's
  cached.

So **open the app once on Wi-Fi before an event** to warm both up. After that it
runs offline; typing codes and EUR prices never needed the internet anyway.

The original built-in price list lives in `products.js`. *Data → Reset to the
original built-in list* restores it if you ever want to start over.
