# 킹 웹스튜디오 (King Web Studio)

홈페이지 제작·월 구독 관리 대행 사업용 홍보 사이트 + 샘플 템플릿 3종.
순수 정적 HTML/CSS/JS — 빌드 과정 없음, GitHub Pages에 그대로 올라갑니다.

라이브: https://memberstour.github.io/king-language-apps/
(GitHub 저장소: https://github.com/memberstour/king-language-apps — 사이트는 이 저장소에 올라가 있습니다)

## 파일 구성

```
index.html              메인 홍보 페이지
samples/company.html    샘플 ① 회사·브랜드 소개형 (누리클라우드)
samples/event.html      샘플 ② 세미나·행사 모집형 (모멘텀랩)
samples/shop.html       샘플 ③ 학원·병원·매장형 (하루영어학원)
assets/base.css         공통 색·타이포·버튼·헤더·푸터
assets/site.css         메인 페이지 전용
assets/samples.css      샘플 페이지 공통 (테마별 색상 변수)
assets/main.js          메인 페이지 문의 폼·메뉴
assets/samples.js       샘플 페이지 신청/예약 폼
.nojekyll               GitHub Pages Jekyll 처리 끄기
```

## 배포 전에 바꿀 것 (중요)

1. **메일 주소** — `assets/main.js` 맨 위 `CONFIG.email` (현재 `hello@kingwebstudio.example`은 예시 주소).
   실제 주소로 바꾸면 메인 페이지 「메일로 보내기」 버튼과 푸터 메일 링크가 그 주소로 동작합니다.
   예시 주소(.example)로 두면 버튼이 문의 내용을 클립보드에 복사하는 방식으로 대신 안내합니다.
2. **상호·연락처** — `index.html` 푸터의 사업자 정보 줄과 이메일. 지금은 "가칭"과 "상담 신청 시 안내"로 되어 있습니다.
3. **요금** — `index.html`의 `<section id="pricing">` 안 `plan` 3개(59,000 / 99,000 / 199,000).
   「오픈 예시 요금」 표시 문구도 함께 조정하세요.
4. **샘플 페이지의 가상 정보** — 누리클라우드·모멘텀랩·하루영어학원은 모두 지어낸 브랜드이고,
   전화번호는 `02-0000-0000`, 주소·이메일도 예시입니다. 실제 고객용으로 낼 때는 그 고객 정보로 교체합니다.
5. **카카오톡** — 별도 채널 링크 없이 「복사 후 카톡에 붙여넣기」 방식으로 만들었습니다.
   채널 주소가 생기면 `index.html` 문의 폼 버튼을 `https://pf.kakao.com/_xxxx` 링크로 바꿔도 됩니다.

## 고치기

- 색은 `assets/base.css`의 `:root` 변수(`--accent`, `--ink`, `--cream`)만 바꾸면 전체 톤이 바뀝니다.
- 샘플 3종의 색은 `assets/samples.css`의 `theme-company` / `theme-event` / `theme-shop` 블록에서 각각 바꿉니다.
- 문의·신청 폼은 서버 없이 브라우저에서만 동작합니다(전송·저장 없음). 실제 접수를 받으려면
  Formspree·Google Forms 같은 폼 서비스 주소를 form `action`에 연결하거나, 문의 내용 복사 → 카톡/메일로 받는 지금 방식을 씁니다.

## 배포

```bash
git add -A && git commit -m "..." && git push origin main
git push origin main:gh-pages
```

`main`과 `gh-pages` 두 브랜치에 같은 내용이 올라가고, GitHub Pages는 `gh-pages` 브랜치를 바라봅니다.
저장소: `github.com/memberstour/king-language-apps` (로컬 폴더 이름은 `king-web-studio`).
