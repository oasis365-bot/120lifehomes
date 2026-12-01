## 무엇을 바꿨나 (원장님 승인안)

요양병원 모듈이 실제로 켜져 있는데(`/api/flags` → `hospital_module: true`, 1,275곳) 메뉴·첫 화면 어디에서도 들어갈 수 없었고, 검색 화면에는 제목·설명이 없었습니다. 이 세 가지를 한 번에 정리했습니다.

### 1. 상단 메뉴 · 푸터 (`assets/js/app.js`, `assets/css/style.css`)
- `시설 찾기` → **`요양시설 찾기`**(search.html)
- **`요양병원 찾기`**(hospital.html) 메뉴 신설 — `data-p="hospital"`
- `120 LIFE NEWS · 생활뉴스` → **`120 LIFE NEWS`** (한 줄 유지)
- 푸터 「시설 찾기」 칸에 `요양병원 찾기` 링크 추가
- `hospital.html` 이 `mountChrome("hospital")` 을 불러 메뉴에 현재 위치 표시
- 메뉴가 5개가 되어 960~1100px 대에서 줄이 넘칠 수 있어, 그 폭에서만 메뉴 간격을 줄이고 로고 옆 설명을 감춤(글자 크기 설정은 그대로 동작)

### 2. 요양원 ↔ 요양병원 상호 바로가기
- `search.html` 상단: **"치료·의료 관리가 필요하신가요? → 요양병원 찾기"** 배너
- `hospital.html`: **"생활 돌봄·입소 시설을 찾으시나요? → 요양원·시설 찾기"** 배너 — 검색 화면(`data-h="search"`)과 준비중 화면(`data-h="prep"`) 모두
- 기존 필터·검색 폼 바깥에 두어 동작에 관여하지 않음

### 3. 코너 제목 · 설명
- `search.html`: `<h1>요양원 · 장기요양시설 찾기</h1>` + "노인요양시설·그룹홈·주야간보호·방문요양 등 일상 돌봄이 필요한 어르신 시설 검색" (`hospital.html` 과 같은 크기·구성)
- `index.html`: 검색박스 하단에 **요양원·장기요양시설 / 요양병원** 두 갈래 카드
- `index.html` 수치 통일: 메타 `2만 7천여 개` → `3만 1천여 개`, 히어로 `31,000곳` → `3만 1천여 곳`, 통계 `31,028` → `/api/facilities` 응답의 `total` 실값(실패 시 `31,000+`)

### 4. 검색엔진 · 캐시
- `hospital.html` 의 `<meta name="robots" content="noindex,nofollow">` 제거 — 기능이 켜져 실제 검색이 동작하므로 색인 허용
- `hospital-facility.html`(상세)은 JS로만 그려지는 화면이라 **noindex 유지**
- `style.css` · `app.js` 참조 `?v=20261201a` 로 갱신(전 HTML)

## 테스트 변경 (게이트 해제)
공개 승인 전 상태를 고정해 둔 정적 테스트 4건을 현재 계약으로 바꿨습니다. 삭제가 아니라 **검사 대상을 바꿔** 남겼습니다.

| 기존 | 변경 후 |
|---|---|
| `요양병원 링크는 아직 메뉴에 없다` | 메뉴·푸터에 요양시설/요양병원 링크가 각각 1개 |
| `메뉴·홈 링크에 요양병원 항목을 추가하지 않았다` | 메뉴·홈에서 `hospital.html` 로 갈 수 있다 |
| `두 페이지 모두 noindex,nofollow` | hospital.html 은 색인 허용, hospital-facility.html 은 noindex 유지 |
| `LTC 화면이 요양병원 코드를 참조하지 않는다` | **링크는 허용**, `hospital.js` 로드·`/api/hospital/` 직접 호출은 금지 |

## 확인 방법
- `/` : 히어로 수치, 검색박스 아래 두 갈래 카드, 푸터
- `/search.html` : 제목·설명 + 요양병원 배너, 기존 필터 동작 그대로
- `/hospital.html` : 메뉴 active, 요양원 배너, 검색·목록 정상
- 390px 모바일: 햄버거 메뉴 5개, 배너 줄바꿈

## 손대지 않은 것
- `assets/js/hospital.js`, `assets/css/hospital.css`, 요양병원 API·수집 로직
- 요양원 쪽 데이터·필터 로직
- `robots.txt` 의 `Sitemap: https://120lifehomes.com/sitemap.xml` 은 현재 404 입니다(이번 범위 밖, 별도 처리 필요).
