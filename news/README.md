# 히든로컬타임즈 · Hidden Local Times (news/)

로컬·여행 전문 인터넷신문 「히든로컬타임즈」의 창간 준비호 프로토타입입니다.
`https://memberstour.github.io/king-language-apps/news/` 에서 열립니다.

## 구성
- `index.html` — 매스트헤드(제호·발행일·다국어 전환·기사 검색·기사 송고), 속보 티커, 주요 기사 + 카드 그리드, 편집국/지역 특집 레일, 인터넷신문법 고지 푸터
- `assets/news.css` — PC 다단 그리드 / 모바일 단일 컬럼 반응형 스타일
- `assets/news.js` — 카테고리 필터, 검색, 지역 특집, 기사 상세 시트, 공유, 다국어(한/EN/日/中), 편집국(기사 송고·조회·삭제, localStorage)
- `assets/articles.js` — 샘플 기사 9편(4개 언어 본문)
- `assets/img/` — 기사 사진 17장(위키미디어 공용 자유 라이선스, 로컬 저장) + `CREDITS.md`

## 메모
- 기사 내용은 창간 준비호 샘플 콘텐츠이며, 사진은 자료사진입니다.
- 기사 상세 하단의 `Korea Pass에서 이 지역 여행 보기`는 `../korea/` 로 연결됩니다.
- 기사 송고 데모는 브라우저 localStorage(`hlt.savedArticles.v1`)에만 저장됩니다. 서버 전송은 없습니다.
- 다국어 전환은 UI와 기사 제목·요약·본문에 모두 적용되며, 편집국에서 송고한 기사는 한국어 원문으로 표시됩니다.
