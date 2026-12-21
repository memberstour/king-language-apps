# Korea Pass GOLF — 해외 골프 패키지 전용관

유튜브·인스타그램 골프 채널에서 유입된 방문자가 **해외 골프 패키지 6종**을 비교하고
**1분 맞춤 견적**을 신청하는 모바일 우선 랜딩 페이지(프로토타입). 빌드 없음, 순수 정적 HTML/CSS/JS.

- 라이브: https://memberstour.github.io/king-language-apps/golf/
- 연결: Korea Pass 아웃바운드 홈(`../korea/?mode=outbound`)과 투어 탭에 `../golf/` 배너/링크가 붙어 있고,
  이 페이지에서 다시 `../korea/?mode=outbound` · `../b2b/`로 이어집니다.

## 구성

| 영역 | 내용 |
| --- | --- |
| 히어로 | 채널 유입 문구, 1분 견적 CTA, 요약 지표 4종 |
| 패키지 6종 | 광저우 명문 3색 72홀(3박4일) · 구마모토 아소 온천 54홀(3박4일) · 가고시마 3색 54홀(3박4일) · 다낭 3색 54홀(3박5일) · 치앙마이 가싼쿤탄 54홀(3박5일) · 삿포로·북해도 3색 54홀(3박4일). 필터 칩, 상세 시트(일정 요약·포함/불포함·현지 지불 예상·참고 가격대) |
| 1분 견적 | 희망 지역·인원·출발 희망월·연락처(+선택: 이름·유입 채널·전용 코드) → 검증 → localStorage 저장 → 접수번호·알림톡 시뮬레이션(3단계 진행)·내 신청 내역 |
| 단체·채널 특전 | 유튜버·인플루언서 / 동호회·단체(8인 이상) / 부부·아빠 모임(2~4인). 버튼을 누르면 폼에 조건이 자동으로 채워집니다 |
| 기타 | 진행 절차 3단계, FAQ, Korea Pass 아웃바운드 연결 카드, 푸터 |

## 파일

```
golf/index.html              랜딩 페이지 셸
golf/assets/golf.css         디자인 시스템·반응형(390px~데스크톱)·상세 시트·알림 시뮬레이션
golf/assets/golf-data.js     패키지 6종·지역·필터 데이터 (표시 가격은 프로토타입 샘플 참고 가격대)
golf/assets/golf.js          렌더링·필터·상세 시트·견적 폼(localStorage `kpgolf.quotes.v1`)·알림 시뮬레이션·특전 프리필
golf/assets/img/             목적지 사진 8장 + CREDITS.md (Wikimedia Commons, 로컬 저장·외부 요청 없음)
```

## 검증

`/workspace/verify-golf.py` (Playwright) — 로컬/라이브에서 패키지 6종·상세 시트·필터·견적 폼 저장/알림 시뮬레이션·
특전 프리필·아웃바운드 링크·390px/1440px 가로 넘침 0을 확인하고 스크린샷을 저장합니다.

```bash
python3 verify-golf.py            # 로컬 서버 (tmp-korea)
python3 verify-golf.py --live     # 라이브 + downloads/korea-pass-golf 스크린샷
```

## 주의

이 페이지는 프로토타입입니다. 가격·일정·특전 금액은 샘플이며, 견적 신청 내용은 브라우저 localStorage에만
저장됩니다(서버 전송·실제 알림 발송·결제 없음).
