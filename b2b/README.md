# Korea Pass B2B — 파트너 포털 · 통합 ERP

국내·해외 파트너가 입점 신청(KYB 심사) → 상품 등록·본사 승인 → 소비자 화면 판매 → 오더·배차 → 국내/해외 정산까지 이어지는 B2B 올인원 프로토타입.
순수 정적 HTML/CSS/JS — 빌드 없음, GitHub Pages에서 바로 동작.

라이브: https://memberstour.github.io/king-language-apps/b2b/
소비자 앱: https://memberstour.github.io/king-language-apps/korea/

## 파일 구성

```
b2b/index.html            진입 (로그인 → 대시보드 셸)
b2b/assets/b2b-data.js    환율·수수료 규칙, 카테고리, 한/영 사전
b2b/assets/b2b-store.js   localStorage 저장소(파트너·상품·오더·정산) + 데모 시드
b2b/assets/b2b-app.js     로그인·셸·대시보드·파트너 KYB 심사
b2b/assets/b2b-app2.js    상품 PIM · 오더 OMS · 정산 ERP · 서류 발행
korea/assets/b2b-bridge.js  소비자 화면 연결 (승인 상품 주입 + 예약 → OMS 미러링)
```

## 데모 계정

- **최고 관리자(본사 총괄)** — 로그인 화면에서 「최고 관리자 입장」. 입점 심사(체크리스트 전부 확인 후에만 최종 승인 가능), 상품 승인 큐, 전사 정산.
- **데모 파트너** — 승인된 파트너((주)제주여행공작소 · Bali Vacations Tours PT)로 로그인해 상품 등록·내 오더·내 정산 확인.
- **입점 신청** — 신청 즉시 심사중 상태로 본사 큐에 들어감.

## 승인 워크플로 (유령회사 차단)

1. 파트너 가입 시 국내(사업자등록증·관광사업등록증·통신판매업·공제증서·통장사본) / 해외(Certificate of Incorporation·여행업 라이선스·레퍼런스·SWIFT/IBAN) 증빙 필수 제출.
2. 최고 관리자가 실사 체크리스트(국세청 계속/휴폐업, 서류 진위, 보증보험, 계좌, 실사)를 항목별 확인 → **최종 승인(활성화) / 서류 보완 요청 / 반려·차단**.
3. 미승인 파트너는 상품 등록 자체가 불가.
4. 파트너가 등록한 상품은 **승인대기** → 본사가 일정표·호텔/식당 실명·원가/도매가/소비자가·수수료율 검수 후 **최종 승인 및 판매 개시**를 눌러야 `korea/`(인바운드·국내·아웃바운드) 판매 화면에 즉시 노출. 보완요청·판매중지 시 즉시 내려감.

## 소비자 화면 연동

같은 도메인(localStorage 공유)이라 `korea/assets/b2b-bridge.js`가:
- 승인 완료 상품만 채널별 목록(투어 · 숙소/호텔 · 국내 파트너 차량·가이드·티켓)에 주입하고, 승인 해제 시 즉시 제거 (다른 탭에도 storage 이벤트로 실시간 반영)
- 소비자 예약을 B2B 오더(OMS)에 자동 접수

## 정산

- 국내: KRW 정산, 공급가액/부가세(10%) 분리, **전자세금계산서 발행 요청서** 인쇄·PDF
- 해외: USD/EUR/JPY/CNY/SGD 데모 환율 환산, T/T 수수료(본사 25,000원 + 중계 15,000원) 공제, **Commercial Invoice · Payout Statement** 인쇄·PDF
- 미수금(AR)/미지급금(AP), 정산 상태 정산대기 → 지급예정 → 지급완료

샘플 데이터 프로토타입입니다 — 실제 결제·정산·전자세금계산서 발행은 이뤄지지 않습니다.
데이터 초기화: 개발자 콘솔에서 `localStorage.removeItem("koreapass.b2b.v1")` 후 새로고침.
