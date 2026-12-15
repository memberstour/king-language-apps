# Korea Pass — all-in-one Korea travel prototype

An interactive, mobile-first super-app prototype for foreign travellers visiting Korea.
Everything here is sample data: no real bookings, payments or location data are used.

Open `index.html` (or the deployed URL) on a phone, or in a desktop browser where it
appears inside a 412 px device frame.

## What is inside

| Area | What you can try |
| --- | --- |
| Home | Trip header, live KRW ↔ USD/EUR/JPY/CNY/GBP/AUD converter, 8 quick-launch tiles, 7 curated destinations, next-stop card |
| Move | Digital T-money (top up with a foreign card, tap-to-ride QR), Climate Card passes, Incheon → Seoul fares with ticket purchase, taxi card with Korean address + audio, 5 routes with step-by-step directions |
| Eat & Book | Food delivery without a Korean phone number (5 restaurants, cart, foreign-card checkout, live order tracking), instant reservations (dining, K-pop class, hanbok, DMZ, clinic, tower), dish decoder and staff phrases with Korean text-to-speech |
| Wallet | Passes and tickets with QR codes, VAT refund calculator and receipt tracker, editable 3-day Seoul plan |
| Help | 1330 / 112 / 119 one-tap calling, Korean location card, pharmacy and hospital finder, etiquette guide |
| AI Genie | Concierge chat (3-day plan, routes, pharmacies, BBQ ordering, hanbok booking, tax refunds) and the AI Menu & Sign Lens with 4 sample photos, translation, allergy/diet warnings and Korean staff phrases |

## Languages

English, 한국어, 日本語, 中文, Español, Français — switch from the header pill.
The UI language is auto-detected from the browser on first visit and remembered after that.
Currency auto-detects to a sensible default per language.

## Files

- `index.html` — app shell (top bar, tab bar, sheets, AI panel)
- `assets/i18n.js` — string table, six languages in aligned arrays
- `assets/data.js` — sample content (places, restaurants, bookings, routes, lens samples)
- `assets/core.js` — state, storage, icons, illustrations, router
- `assets/views.js`, `assets/views2.js` — the five screens
- `assets/sheets.js` — bottom sheets for every flow
- `assets/ai.js` — AI concierge and lens
- `assets/actions.js` — interaction wiring
- `assets/styles.css` — design system

No build step, no external assets, no tracking.
