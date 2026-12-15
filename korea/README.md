# Korea Pass — all-in-one Korea travel (v5: AI interpreter · B2B invoice · partner admin · 11 languages)

An interactive, mobile-first super-app prototype for foreign travellers visiting Korea.
Everything here is sample data: no real bookings, payments or location data are used.

Open `index.html` (or the deployed URL) on a phone, or in a desktop browser where it
appears inside a 412 px device frame.

## What is inside

| Area | What you can try |
| --- | --- |
| Home | AI trip builder banner, trip header, live KRW ↔ USD/EUR/JPY/CNY/GBP/AUD converter, 14 quick-launch tiles (flights, stays, cars, guides, tours, Medical·Golf·MICE, eSIM, T-money, delivery, booking, lens, tax refund, rail, SOS), 7 curated destinations, next-stop card |
| Trip & Stay · Flights | Origin/destination search (8 origins → ICN/GMP/PUS/CJU), round trip or one-way, date and traveller pickers, sort by best price / direct / fastest, add-ons (23 kg bag, lounge, fast-track), live fare list, booking sheet → boarding pass QR in Wallet + arrival added to the plan, Korea entry checklist |
| Trip & Stay · Stays | Short-term (hotel, hanok, boutique guesthouse, beach hotel) and long-term (serviced residence, no-deposit studio, workation studio, share house) with deposit, utilities, foreigner contract and visa/ARC notes; booking sheet with dates, nights/months and guests → stay voucher QR |
| Trip & Stay · Cars | Rental cars at Seoul/Jeju/Busan by class (compact, SUV, EV, van) with day count and full-coverage insurance toggle, IDP + English GPS checklist, and a car & driver tab (airport VIP pickup, private day tours, licensed drivers) → car voucher QR |
| Trip & Stay · Rail | KTX and SRT tickets Seoul ↔ Busan / Gangneung / Gyeongju / Jeonju with departure times, standard or first class → rail QR with car and seat |
| Trip & Stay · Guides | Language-matched licensed guides (EN/JA/ZH/ES/FR) by specialty (food & night market, palaces & history, K-pop & Seongsu, medical & beauty) with half-day or full-day and group size → meet-up QR pass |
| Trip & Stay · Tours & themes | Day tours to 6-day nationwide circuits across **9 markets** (English, Chinese, Japanese, Middle East, Europe·LatAm, Russia·CIS, India, Southeast Asia, all) × 5 lengths (day, 1N2D, 2N3D, Jeju, nationwide 4d+) × 8 themes (culture, trekking, medical, beauty, golf, MICE, institutional visit, school group) — 27 sample packages with market-specific details (halal meals & prayer rooms, Russian medical interpreters & VIP vans, pure-veg/Jain kitchens, school chaperone rooms), **every package carries a real day-by-day itinerary** — timed stops, named hotels (star rating, room type), named restaurants per meal (Tosokchon Samgyetang, Jagalchi Market, Maison Glad Jeju…), clinics, golf clubs and MICE venues, B/L/D meal chips, transport per day, and Included / Not included lists, in all six languages — opened from the card's Itinerary button, expandable inside the quote sheet, and repeated in My bookings → Itinerary → tour/MICE voucher QR |
| Trip & Stay · Visa | Visa finder by nationality region and purpose (K-ETA, C-3, F-1-D, D-4, E-7, F-4) with allowed stay, K-ETA status, required documents and extension rules; arrival/departure steps (e-Arrival Card, K-ETA, Q-CODE, customs, SES, tax refund, Smart Pass, ARC return); 90+ day admin (ARC, HiKorea booking, address change) and a Stay D-Day pass in Wallet |
| Move | Digital T-money (top up with a foreign card, tap-to-ride QR), Climate Card passes, Incheon → Seoul fares with ticket purchase, taxi card with Korean address + audio, 5 routes with step-by-step directions |
| Eat & Book | Food delivery without a Korean phone number (5 restaurants, cart, foreign-card checkout, live order tracking), instant reservations (dining, K-pop class, hanbok, DMZ, clinic, tower), dish decoder and staff phrases with Korean text-to-speech |
| My bookings (Wallet tab) | At-a-glance dashboard (confirmed count, total booked, trip dates, visa D-Day) over every reservation grouped by category — flight, visa, stay, car, rail, tour/MICE, guide, dining, delivery — each row with a one-tap Show QR; sub-tabs Overview · QR passes · Itinerary · Tax refund. Passes and tickets with QR codes (T-money, AREX, Climate Card, booking, boarding pass, stay voucher, car, rail, guide, Stay D-Day, tax-free), VAT refund calculator and receipt tracker, editable 3-day Seoul plan |
| Help | 1330 / 112 / 119 one-tap calling, Korean location card, pharmacy and hospital finder, etiquette guide — reachable from the SOS button in the header on every screen |
| AI trip builder | One screen (Home banner, Tours tab, AI Genie) where market + length + purpose + pax + dietary needs generate a complete day-by-day itinerary and a combined quote for flights, entry kit & eSIM, stay, car/chauffeur/KTX, language guide, matching tour and visa check — "Book all" writes every pass into My bookings and the schedule in one tap |
| AI Genie | Concierge chat with intents for flights, long-term stays, cars & chauffeur, rail, guides, visa/K-ETA, plus plans, routes, pharmacies, BBQ ordering, hanbok booking and tax refunds; AI Menu & Sign Lens with 6 sample photos, translation, allergy/diet warnings and Korean staff phrases |
| AI interpreter (new in v5) | Live two-way Korean ↔ your language with on-device speech recognition, translation and read-aloud playback; four survival phrase cards (taxi destination, halal / no pork / vegan, medical symptoms, tax refund) with a full-screen Korean card to show the other person; and a simulated 1:1 auto-translated chat with the guide, chauffeur or medical coordinator assigned to you. Opened from the first Home tile, the floating globe button, or the row at the top of My bookings |
| Quote / Invoice (new in v5) | Print-ready A4 B2B/MICE document on the Tour quote sheet, the AI trip builder quote and every booking row in My bookings: Memberstour header, doc number, issue/valid dates, booking reference, itemised lines with qty and unit price, supply value + 10% VAT + total, live conversion to USD / CNY / JPY / AED / EUR / INR, B2B wire details, Korean tax-invoice note and `window.print()` |
| Global payment rails (new in v5) | Checkout and booking confirmation let the traveller pick Visa/Mastercard, Alipay+, WeChat Pay, Apple Pay, PayPal or a B2B corporate wire — no Korean phone number or card needed (prototype: nothing is charged) |
| Partner admin (new in v5) | Admin toggle in the header and the Home footer opens the Memberstour console: bookings queue over incoming tour / MICE / clinic requests with Pending → Confirmed → Guide assigned status and a per-request invoice; an Add tour product form (title, market, length, theme, price, Day 1 schedule) that writes straight into the live Tours catalog; and a market settlement summary with booking counts, revenue by market and a USD total |

## Languages

Eleven UI languages — English, 한국어, 日本語, 中文, Español, Français, العربية, Русский, Tiếng Việt, ไทย, Bahasa Indonesia — switch from the header pill.
The UI language is auto-detected from the browser on first visit and remembered after that.
Arabic switches the whole app to `dir="rtl"` (text, cards, tab bar and FABs mirror; Korean and numeric lines stay LTR).
Currency auto-detects to a sensible default per language (AED for Arabic).
Every string is translated in all eleven languages and no row is allowed to fall back or leak a key:
`i18n.js` holds the original rows (en·ko·ja·zh·es·fr), `i18n-extra.js` fills columns 6–10 (ar·ru·vi·th·id) for
those same rows at load time, `i18n-trip.js` / `i18n-tours.js` hold the Trip & Stay, tours and bookings strings,
and `i18n-v5.js` / `i18n-v5b.js` / `i18n-v5c.js` hold the v5 interpreter, invoice, payment and admin strings in all eleven columns.
Sample content (tour titles, itineraries, restaurant names) is authored in six languages and falls back to English outside them.

## Layout

Five bottom tabs — Home · Trip · Move · Eat & Book · My bookings — with six sub-pills inside
Trip (Flights, Stays, Cars, Rail, Guides, Visa) on a 3 × 2 grid plus a full-width Tours &
theme packages entry, and a 9-market filter row that wraps to 3 per line so nothing is
clipped in any language. Help/SOS sits in the header instead of the tab bar.

## Files

- `index.html` — app shell (top bar, tab bar, sheets, AI panel)
- `assets/i18n.js`, `assets/i18n-extra.js`, `assets/i18n-trip.js`, `assets/i18n-tours.js`, `assets/i18n-v5*.js` — string tables, eleven languages in aligned arrays
- `assets/data.js`, `assets/data-trip.js`, `assets/data-tours.js` — sample content (places, restaurants, bookings, routes, flights, stays, cars, rail, guides, visa, lens samples)
- `assets/core.js` — state, storage, icons, illustrations, router
- `assets/views.js`, `assets/views2.js`, `assets/views-trip.js`, `assets/views-tours.js`, `assets/views-bookings.js` — the screens
- `assets/ai-builder.js` — AI trip builder: itinerary + combined quote, Book all
- `assets/sheets.js` — bottom sheets for the food, booking and payment flows
- `assets/ai.js` — AI concierge and lens
- `assets/invoice.js` — payment rails + print-ready A4 quote / invoice
- `assets/interp.js` — live AI interpreter, phrase cards and team chat
- `assets/admin.js` — partner admin console (queue, products, settlement)
- `assets/actions.js` — interaction wiring
- `assets/styles.css`, `assets/trip.css`, `assets/v5.css` — design system (+ RTL and print rules)

No build step, no external assets, no tracking.
