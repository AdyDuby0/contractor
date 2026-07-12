# 🗡️ Sword Price Scanner

A phone app for pricing swords quickly at conventions. Point the camera at a
tag (or type the code), and it instantly shows the price in **EUR (€)** and
**Hungarian Forint (Ft)**, plus how many are in stock.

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
- **See the price** – big EUR price, Forint price, and stock count.
- **Edit prices on the phone** – tap any item to change its price/stock and
  **Confirm** it. Changes are saved on the phone.
- **Back up / share data** – *Data → Export* saves all prices to a file you can
  keep or send to another phone (*Import*).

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

## Editing prices in bulk
Prices can be changed right in the app. If you'd rather edit many at once,
*Export* the JSON, edit it, and *Import* it back — or edit `products.js`
directly (that's the original list everyone starts from).

Notes on first launch: the app pulls React/Tailwind and the OCR engine from the
internet the first time and caches them, so **open it once with internet
before the event** — after that it works offline.
