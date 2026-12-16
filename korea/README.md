# Korea Pass v8 — 14 UI languages · 11-language AI interpreter

Three more languages on top of v7: **हिन्दी (hi)**, **Ελληνικά (el)** and **עברית (he)**.

| Where | What changed |
| --- | --- |
| Inbound UI language | 14 languages — English · 한국어 · 日本語 · 中文 · Español · Français · العربية · Русский · Tiếng Việt · ไทย · Bahasa Indonesia · **हिन्दी** · **Ελληνικά** · **עברית**. Every one of the 992 string rows carries all 14 columns, so nothing falls back to English (`window.KP_LANG_GAPS` reports 0). Language sheet, header pill (`HI` / `EL` / `HE`) and the signup preferred-language selects pick them up automatically, and the browser language is still auto-detected. |
| Hebrew RTL | `he` switches the whole app to `dir="rtl"` exactly like `ar` (text, cards, tab bar, FABs mirror; Korean and numeric lines stay LTR) and gets its own Hebrew font stack. |
| AI interpreter (inbound) | The survival phrases, the guide/chauffeur/coordinator replies and the big show-to-them card work in all 14 languages, with TTS voice codes `hi-IN` · `el-GR` · `he-IL`. |
| AI 통역 (국내 · 해외 모드) | Korean ↔ **11 languages** — Japanese · English · Chinese · Vietnamese · Thai · Spanish · French · **Russian** · **Hindi** · **Greek** · **Hebrew** — 12 situation phrases each, TTS per language, big-text sheet (Hebrew renders RTL inside it). |
| Currency | The same first-load default as before: ₹ INR when the browser is Hindi, € EUR for Greek, USD for Hebrew (Arabic already picks AED). |

# Korea Pass v6 — inbound · domestic · outbound on one platform

**Three travel modes, one app:** `🌏 방한 인바운드` (v5, unchanged) · `🇰🇷 국내 여행` (Korean travellers in Korea) · `✈️ 해외 아웃바운드` (Koreans going abroad).
Switch from the bar under the header, or open a mode directly:

- `…/korea/?mode=domestic` — 국내 여행 · `…/domestic/` redirects here
- `…/korea/?mode=outbound` — 해외 아웃바운드 · `…/outbound/` redirects here
- `…/korea/` — 방한 인바운드 (v5 Korea Pass)

## v6 — 국내 여행 (Domestic Pass, Korean UI, ₩)

| Area | What you can try |
| --- | --- |
| 국내 교통 | KTX·SRT (서울→부산 2시간 15분 59,800원~), 국내선 항공 (김포–제주), 렌터카·카셰어링, 프리미엄 고속버스, 섬 여객선 (울릉도·홍도·우도·거제) — route → date/time/pax → QR 승차권 |
| 국내 숙소 | 호텔·리조트 (제주신라·파크하얏트 부산·켄싱턴 평창), 한옥스테이 (학인당·라온재), 독채 풀빌라·펜션 (가평·태안), 제주/강원 한달살기·워케이션 — check-in/nights/guests → 숙소 바우처 |
| 국내 상품 15개 | 제주 한라산·올레길, 한라산 성판악, 설악·강릉 미식, 강원 효도, 부산 야경·미식, 부산 가족, 경주 역사, 여수·남해, 서울 당일, 전주 한옥, 울릉도·독도, 제주 골프, 기업 워크숍, 학단 수학여행, 가평 커플 — **모두 일자별 상세 일정** (시간·장소·식당·숙소명 포함) |
| 국내 AI 맞춤 설계 | 지역·목적·기간·인원·예산·이동수단 → 일자별 일정 + 1인/총 예상 견적, 예산 초과 시 조정 제안 |
| 내 예약 | 승차권·숙소 바우처·렌터카·투어 QR을 한곳에, 영수증·견적서 다시 열기 |
| 단체·워크숍 견적 | 인원·일정·지역 → MEMBERSTOUR 견적서 A4 (공급가액 + 부가세 10% + 합계, 인쇄·PDF 저장) |

## v6 — 해외 아웃바운드 (Global Outbound Pass)

| Area | What you can try |
| --- | --- |
| 필수 허브 | 국제선 항공 16개 노선 (도쿄 39만원~), 해외 호텔 10곳, eSIM·유심 5종 (QR 즉시 발급), 공항 픽업 5곳, 해외 렌터카 + **국제운전면허 안내**, 여행자보험 4종, 실시간 환율·환전 (JPY·USD·EUR·VND·THB·TWD·SGD·HKD), 국가별 출입국·비자 체크리스트 (Visit Japan Web·ESTA·ETIAS·TDAC·eVisitor·SG Arrival Card) |
| 해외 상품 19개 | 도쿄·오사카·교토·후쿠오카·홋카이도·다낭·방콕·발리(허니문)·싱가포르·서유럽·스페인·스위스·하와이·미서부·타이베이·홍콩·시드니·괌·방콕골프·도쿄 출장 — **일자별 일정에 항공편·호텔·식당·관광지명 포함** |
| 해외 AI 일정 설계 | 도시·스타일·기간·인원·예산 → 일자별 일정 + 예상 비용 |
| 양방향 AI 통역 | 한국어 ↔ 일본어·영어·중국어·베트남어·태국어·스페인어·프랑스어·러시아어·힌디어·그리스어·히브리어 (11개 언어), 상황별 회화 12개, 기기 TTS 재생, 크게 보기 카드 |
| 내 예약 | e-티켓·호텔 바우처·eSIM QR·보험증권·픽업·렌터카 |
| 해외 단체·출장 견적 | 도시·인원·숙박·클래스(이코노미/비즈니스) → 항공·호텔·픽업·통역·보험 라인 견적서 A4 |
| 긴급 SOS | 영사콜센터 +82-2-3210-0404 원터치, 국가별 경찰·소방·구급 번호, 보험 청구 절차 |

## Photos

Cards, stay/hotel cards and the three hero banners use real travel photos shipped inside the app
(`assets/img/`, 59 files, Wikimedia Commons lead images re-encoded to 720–900 px JPEG, sources in
`assets/img/CREDITS.md`). Nothing is hotlinked, so nothing can break or be blocked; if a file is
missing the illustrated SVG scene shows through instead.

# Korea Pass v5 — all-in-one Korea travel (AI interpreter · B2B invoice · partner admin · 11 languages)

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

Fourteen UI languages — English, 한국어, 日本語, 中文, Español, Français, العربية, Русский, Tiếng Việt, ไทย, Bahasa Indonesia, हिन्दी, Ελληνικά, עברית — switch from the header pill and the language sheet.
The UI language is auto-detected from the browser on first visit and remembered after that.
Arabic and Hebrew switch the whole app to `dir="rtl"` (text, cards, tab bar and FABs mirror; Korean and numeric lines stay LTR).
Currency auto-detects to a sensible default per language on first load (AED for Arabic, INR for Hindi, EUR for Greek).
Every string is translated in all fourteen languages and no row is allowed to fall back or leak a key:
`i18n.js` holds the original rows (en·ko·ja·zh·es·fr), `i18n-extra.js` fills columns 6–10 (ar·ru·vi·th·id) and
`i18n-v8.js` columns 11–13 (hi·el·he) for those same rows at load time, `i18n-trip.js` / `i18n-tours.js` hold the Trip & Stay, tours and bookings strings,
and `i18n-v5.js` / `i18n-v5b.js` / `i18n-v5c.js` hold the v5 interpreter, invoice, payment and admin strings in all fourteen columns.
Sample content (tour titles, itineraries, restaurant names) is authored in six languages and falls back to English outside them.

## Layout

Five bottom tabs — Home · Trip · Move · Eat & Book · My bookings — with six sub-pills inside
Trip (Flights, Stays, Cars, Rail, Guides, Visa) on a 3 × 2 grid plus a full-width Tours &
theme packages entry, and a 9-market filter row that wraps to 3 per line so nothing is
clipped in any language. Help/SOS sits in the header instead of the tab bar.

## Files

- `index.html` — app shell (top bar, tab bar, sheets, AI panel)
- `assets/i18n.js`, `assets/i18n-extra.js`, `assets/i18n-v8.js`, `assets/i18n-trip.js`, `assets/i18n-tours.js`, `assets/i18n-v5*.js`, `assets/i18n-v7.js` — string tables, fourteen languages in aligned arrays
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
- `assets/modes.js` — v6 mode switch, mode tab bars, shared tour/itinerary/booking/quote parts, A4 quote layer
- `assets/data-domestic.js`, `assets/views-domestic.js` — 국내 여행 교통·숙소·상품·AI 설계·B2B 견적
- `assets/data-outbound.js`, `assets/views-outbound.js` — 해외 항공·호텔·eSIM·픽업·보험·환율·비자·상품·AI·통역·SOS
- `assets/photos.js` — photo map per card
- `assets/img/` — 59 travel photos + `CREDITS.md`
- `assets/styles.css`, `assets/trip.css`, `assets/v5.css`, `assets/modes.css` — design system (+ RTL and print rules)

No build step, no external requests, no tracking. All images are local files.
