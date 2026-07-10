# Generátor faktur (Czech Invoice Generator)

A standalone Czech **faktura** (tax invoice) generator. Unlike the textile-cleaning
calculator in the repository root, this is a **separate, self-contained site** with
**custom line items** — pick from a preset product/service menu and freely override
the description, quantity, unit, and price.

## Features

- Fully custom line items: preset menu (`Konzultace`, `Vývojové práce`, `Zboží`, …)
  plus editable free text, quantity, unit (MJ), and unit price per row.
- Add / remove any number of items.
- Czech invoice essentials: dodavatel / odběratel (IČO, DIČ), variabilní &
  konstantní symbol, datum vystavení / splatnosti / DUZP, způsob úhrady, číslo účtu, IBAN.
- Optional VAT (plátce DPH) with per-line rates (21 % / 12 % / 0 %) and a VAT breakdown.
- **QR Platba** payment QR code (Czech SPD 1.0 standard) generated from the payment
  details — IBAN, amount, variabilní & konstantní symbol, and message. If the IBAN
  field is empty, the local account number (`123456789/0800`) is converted to IBAN
  automatically. Scannable by all Czech banking apps.
- Save to browser (localStorage) and Print / export to PDF (browser print → Save as PDF).

## Usage

It is a single file with no build step. Either:

- **Open directly:** double-click `index.html` (or open it in any browser), or
- **Host it:** serve the folder on any static host (GitHub Pages, Netlify, S3, …).

React, Tailwind, and Babel load from CDNs, so an internet connection is required
on first load.

## Customizing presets

Edit the `PRESETS` array near the top of the `<script type="text/babel">` block in
`index.html` to change the default products/services, units, and prices.
