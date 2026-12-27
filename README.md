# 나를 소개하는 반응형 포트폴리오 웹사이트

<p>
  <img src="https://img.shields.io/badge/HTML5-18181B?style=flat-square&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-27272A?style=flat-square&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript_ES6+-3F3F46?style=flat-square&logo=javascript&logoColor=white" alt="JavaScript ES6+">
  <img src="https://img.shields.io/badge/GitHub_Pages-111111?style=flat-square&logo=github&logoColor=white" alt="GitHub Pages">
</p>

> React·Bootstrap 같은 외부 도구 없이, 브라우저가 직접 이해하는 **기본 언어 3가지(HTML · CSS · JavaScript)만으로** 처음부터 만든 무채색 미니멀 개인 소개 웹사이트입니다.

- **배포 사이트 (바로 보기):** https://zxcvxzxcv.github.io/codyssey_1-1/
- **GitHub 저장소:** https://github.com/zxcvxzxcv/codyssey_1-1

---

## 1. 세 파일의 역할과 연결 관계 (집 짓기 비유)

`index.html`이 `<link rel="stylesheet" href="./css/style.css">`로 스타일을 연결하고, `<script src="./js/main.js" defer>`로 화면 뼈대가 완성된 뒤 동작 스크립트를 연결하는 구조입니다.

| 파일 | 역할 (집 짓기 비유) | 맡은 책임 |
| :--- | :--- | :--- |
| **`index.html`** | **집의 뼈대와 방 구조** | 제목, 자기소개, 기술, 프로젝트, 문의 폼 등 문서 구조와 시맨틱 마크업·접근성 속성 정의 |
| **`css/style.css`** | **인테리어와 가구 배치** | 무채색 CSS 변수 테마, 다크 모드 전환, 모바일 퍼스트 반응형 레이아웃과 시각 효과 담당 |
| **`js/main.js`** | **전기·스위치·자동화** | 중앙 상태 관리, 이벤트 처리, 스크롤·메뉴 인터랙션, GitHub API 연동, 문의 폼 실시간 검증 담당 |

---

## 2. 핵심 원리 쉽게 이해하기

### ① 시맨틱 태그 & 접근성 — 방마다 이름표 붙이기
모든 구역을 `<div>`(빈 상자)로만 감싸지 않고, **상단 메뉴(`<header>`, `<nav>`), 본문(`<main>`, `<section>`), 독립 카드(`<article>`), 하단(`<footer>`)**처럼 역할이 드러나는 태그로 구조를 나눴습니다.
- **접근성 보조 장치:** 키보드 사용자가 상단 메뉴를 건너뛰고 바로 본문으로 이동할 수 있도록 `skip-link`를 두었고, 모든 이미지에 `alt`, 폼 입력란에 `<label for>`-`id`를 연결했습니다. 또한 `aria-pressed`(다크 모드 켜짐/꺼짐), `aria-expanded`(모바일 메뉴 열림/닫힘), `aria-live`/`aria-describedby`(API 상태·폼 에러 알림)를 함께 갱신해 스크린 리더 사용자도 현재 상태를 정확히 인지할 수 있게 했습니다.

### ② Flexbox vs CSS Grid, 모바일 퍼스트 & CSS 변수
- **Flexbox (선반 한 줄에 줄 세우기 — 1차원):** 콘텐츠 크기에 맞춰 한 줄 안에서 유연하게 간격을 분배할 때 적합합니다. 상단 메뉴 바(`.navbar`)에서 로고는 왼쪽, 메뉴와 버튼은 오른쪽에 나란히 배치할 때 사용했습니다.
- **CSS Grid (자동으로 칸이 늘어나는 진열장 — 2차원):** 아이템 수가 동적으로 변해도 가로·세로 행열 정렬의 일관성을 유지할 때 유리합니다. 프로젝트 카드 목록(`.projects-grid`)에 `repeat(auto-fit, minmax(min(100%, 260px), 1fr))`를 적용해 화면 폭에 맞춰 1열·2열·3열로 자동 정렬합니다.
- **모바일 퍼스트 (작은 방부터 정리하고 넓히기):** 좁은 휴대폰 화면용 단일 열 구조를 기본 진입점으로 삼아 **초기 CSS 구조와 진입점을 단순화**했고, 모바일 기기가 데스크톱용 스타일을 불필요하게 불러와 덮어쓰는 비용을 줄여 **성능을 최적화**했습니다. 이후 가로 메뉴가 자연스럽게 들어가는 **`768px`(태블릿)**과 넓은 화면에서 여백·타이포 가독성을 확장하는 **`1024px`(데스크톱)** 브레이크포인트에서 점진적으로 확장했습니다.
- **CSS 변수 다크 모드 (물감 통만 바꿔치기하기):** 색상(`--color-*`)과 폰트(`--font-sans`)뿐 아니라 간격(`--space-*`), 모서리(`--radius-*`), 그림자(`--shadow-*`), 전환 속도(`--transition-*`)까지 변수로 통일했습니다. 다크 모드를 켜면 `html[data-theme="dark"]`에서 색상 변수 통만 통째로 교체해 페이지 전체가 일관되게 전환됩니다.

### ③ DOM 선택과 이벤트 연결 & 중복 등록 제어 — 전구와 스위치 따로 연결하기
HTML 안에 `onclick`을 섞지 않고, `js/main.js`에서 `querySelector` / `querySelectorAll`로 요소를 찾은 뒤 `bindEvents()`에서 `addEventListener`로 이벤트를 한곳에 묶어 연결했습니다.
- **이벤트 중복 등록 제어:** `bindEvents()`에 `eventsBound` 가드를 두어 초기화 이벤트가 두 번 이상 등록되지 않도록 막았습니다. 특히 API 응답마다 다시 그려지는 언어 필터 버튼과 '다시 시도' 버튼은 버튼마다 리스너를 반복 등록하면 **클릭 시 핸들러가 중복 실행되거나 메모리 누수가 발생**할 수 있으므로, 변하지 않는 부모 컨테이너(`#project-filters`, `#projects-container`)에 **이벤트 위임으로 1회만 등록**해 중복 등록을 방지했습니다.

### ④ 탐색 인터랙션 연결 (햄버거 메뉴 · 스크롤 · 등장 애니메이션)
페이지 탐색과 관련된 세 가지 인터랙션이 하나의 사용자 흐름으로 자연스럽게 연결됩니다.
1. **모바일 햄버거 메뉴:** 모바일에서 버튼 클릭 시 `classList.toggle('active')`로 메뉴를 열고, 앵커 링크를 눌러 섹션으로 부드럽게 이동하면 메뉴가 자동으로 닫힙니다(`Esc` 키 닫기 지원).
2. **스크롤 위치 감지:** 스크롤이 **`60px`** 이상 내려가면 헤더에 `.scrolled` 클래스를 붙여 본문과 구분하고, **`300px`** 이상 내려가면 우측 하단에 맨 위로 이동 버튼(`.visible`)을 표시합니다.
3. **스크롤 등장 애니메이션:** 사용자가 아래로 내려가 각 섹션이 화면에 **20%(`threshold: 0.2`)** 이상 보이면 `IntersectionObserver`가 `.visible` 클래스를 추가해 부드럽게 등장시킵니다.

### ⑤ 비동기 API 연동(`fetch`, `async/await`) & `filter` → `map` 변환
GitHub API(`https://api.github.com/users/zxcvxzxcv/repos`) 호출은 **로딩 전환 → `fetch` 응답 확인(`403`/`429` 레이트 리밋·`404`·`!ok` 시 예외 발생) → JSON 파싱 및 `fork` 제외 → `success`/`empty` 판정 → `catch` 시 `error` 전환** 순서로 처리합니다.
- **배열 2단계 변환 (`filter` → `map`):** 저장소 배열에서 `filter()`로 선택된 언어에 맞는 프로젝트만 골라낸 뒤, 이어서 `map(createProjectCardMarkup)`으로 각 데이터를 카드 HTML 문자열로 변환해 CSS Grid에 한 번에 렌더링합니다.

| API 상태 (`projectsStatus`) | 전환 조건 | 화면 표시 내용 |
| :--- | :--- | :--- |
| **`loading`** | API 요청 시작 또는 '다시 시도' 클릭 직후 | 스피너 애니메이션 + `"프로젝트를 불러오는 중..."` |
| **`success`** | 응답 성공 및 표시할 프로젝트가 1개 이상 | 언어 필터 버튼 + 프로젝트 카드 그리드 |
| **`empty`** | 공개 저장소가 0개이거나, 선택한 언어 필터 결과가 0개 | `"표시할 프로젝트가 없습니다."` 안내 문구 |
| **`error`** | `403`/`429`(시간당 60회 제한)·`404`·네트워크 예외 발생 | `"프로젝트를 불러올 수 없습니다."` + 사유 + **다시 시도** 버튼 |

### ⑥ "사용자 행동 → 상태 변경 → 화면 업데이트" 흐름
버튼을 누르면 화면을 여기저기 직접 고치지 않고, **중앙 메모장(`state`)의 값만 먼저 바꾼 뒤 전담 함수(`render`)가 그 메모장을 보고 화면을 다시 그리도록** 만들었습니다.
- **중앙 상태 관리로 일관성을 지키는 예시:**
  - **다크 모드:** `state.theme` 값 하나만 바꾸면 `renderTheme()`가 문서 테마(`data-theme`), 버튼 텍스트(`다크 모드`/`라이트 모드`), 접근성 상태(`aria-pressed`, `aria-label`), `localStorage`를 한꺼번에 맞춰 화면과 접근성 정보가 어긋나지 않습니다.
  - **언어 필터:** `state.selectedLanguage` 값 하나만 바꾸면 필터 버튼의 활성 표시(`.active`)와 아래 프로젝트 카드 목록이 항상 같은 언어로 일치합니다.

```mermaid
flowchart LR
    A["1. 사용자 행동 / API 응답"] --> B["2. 중앙 메모장 갱신 (state)"]
    B --> C["3. 화면 다시 그리기 (render)"]
    C --> D["4. 화면(DOM) 반영"]
```

| 기능 | 사용자 행동 | 상태 변화 (`state`) | 화면 변화 (`render`) |
| :--- | :--- | :--- | :--- |
| **다크 모드** | 다크 모드 버튼 클릭 / OS 변경 | `state.theme`: `'light' ↔ 'dark'` + `localStorage` 저장 | `renderTheme()` → 테마·버튼 라벨·`aria-pressed` 동기화 |
| **모바일 메뉴** | 햄버거 클릭 / `Esc` 키 | `state.isMenuOpen`: `false ↔ true` | `renderMenu()` → `active` 클래스·`aria-expanded` 토글 |
| **프로젝트 목록** | 페이지 열기 / 다시 시도 | `state.projectsStatus`: `'loading' → 'success'\|'empty'\|'error'` | `renderProjects()` → 상태별 UI 박스 또는 카드 그리드 출력 |
| **언어 필터** | 언어 버튼 클릭 | `state.selectedLanguage`: `'All' → 선택 언어` | `renderFilterButtons()` & `renderProjects()` → 필터 결과 반영 |
| **문의 폼** | 입력(`input`) / 제출(`submit`) | `state.form`: 필드별 `touched`/`errors` 및 `submitStatus` 갱신 | `renderForm()` → 입력란 아래 즉시 인라인 에러 및 성공 메시지 표시 |

---

## 3. 인터랙션 기준값 & 보너스 과제

### 인터랙션 기준값
| 동작 | 기준값 | 코드 위치 |
| :--- | :--- | :--- |
| 상단 메뉴 배경/그림자 변경 (`.scrolled`) | 스크롤 **`60px`** 이상 | `js/main.js` (`CONFIG.headerScrollThreshold`) |
| 맨 위로 이동 버튼 표시 (`.visible`) | 스크롤 **`300px`** 이상 | `js/main.js` (`CONFIG.scrollTopThreshold`) |
| 섹션 등장 애니메이션 (`IntersectionObserver`) | **`threshold: 0.2`** | `js/main.js` (`CONFIG.revealObserverThreshold`) |
| 반응형 브레이크포인트 | **`768px`**(태블릿), **`1024px`**(데스크톱) | `css/style.css` |

### 보너스 과제 구현 현황 (3 / 4 완료)
- **프로젝트 언어별 필터링:** 저장소 언어를 모아 필터 버튼을 만들고 `filter()`로 실시간 필터링
- **Hero 타이핑 효과:** 소개 문구가 한 글자씩 입력·삭제되며 순환 (`prefers-reduced-motion` 접근성 설정 존중)
- **시스템 다크 모드 감지:** 저장된 설정이 없으면 OS 다크 모드(`prefers-color-scheme`) 자동 반영
- *(미구현 1개: Formspree/EmailJS 실제 메일 발송 — 클라이언트 검증 연습용 폼으로 구성)*

---

## 4. 프로젝트 구조 & 실행 방법

```text
portfolio/
├── .vscode/
│   ├── extensions.json   # VS Code Live Server 권장 확장
│   └── settings.json     # Live Server 루트 경로 설정
├── css/
│   └── style.css         # 무채색 디자인, 다크 모드, 반응형 스타일
├── images/
│   └── profile.svg       # 무채색 프로필 심볼 및 파비콘
├── screenshots/          # 데스크톱(라이트/다크) 및 모바일 화면 캡처
├── js/
│   └── main.js           # 상태 관리, 인터랙션, GitHub API 연동, 폼 검사
├── index.html            # 메인 웹페이지 구조
└── README.md             # 프로젝트 안내 문서
```

### 로컬에서 실행하기
1. **VS Code + Live Server (권장):** `portfolio` 폴더를 열고 `index.html` 우클릭 → **Open with Live Server**
2. **터미널 정적 서버:**
   ```bash
   python3 -m http.server 8000
   ```
   브라우저에서 `http://localhost:8000` 접속

> 다른 GitHub 계정의 저장소를 불러오려면 `js/main.js` 상단의 `CONFIG.githubUsername` 값만 바꾸면 됩니다.

---

## 5. 화면 미리보기

| 데스크톱 (라이트 모드) | 데스크톱 (다크 모드) | 모바일 |
| :---: | :---: | :---: |
| ![데스크톱 라이트 모드](screenshots/desktop.png) | ![데스크톱 다크 모드](screenshots/dark.png) | ![모바일 화면](screenshots/mobile.jpg) |
