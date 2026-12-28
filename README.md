# zxcvxzxcv 자기소개 웹페이지

- **배포 사이트**: https://zxcvxzxcv.github.io/codyssey_1-1/
- **GitHub 저장소**: https://github.com/zxcvxzxcv/codyssey_1-1
- **구성 파일**: `index.html`, `css/style.css`, `js/main.js`, `images/`, `screenshots/`, `.vscode/`

## 과제 소개
외부 도구(React, Bootstrap 등) 없이 웹의 기본 3요소인 **뼈대(HTML) · 디자인(CSS) · 동작(JavaScript)**만으로 만든 무채색 미니멀 반응형 자기소개 페이지입니다.
`index.html`이 스타일시트(`<link>`)와 스크립트(`<script defer>`)를 연결하며, 세 파일의 책임을 분리해 두어 한쪽을 수정해도 다른 코드가 꼬이지 않고 유지보수·재사용하기 쉽습니다.

![웹페이지 3요소와 핵심 기능 한눈에 보기](images/overview-map.svg)

---

## 핵심 개념 정리 (Q1 ~ Q6)

### Q1. 시맨틱 태그와 페이지 구조 · 접근성
> **한 줄 요약:** *"빈 상자(`<div>`) 대신 **방마다 용도 이름표**를 붙여서, 사람·검색엔진·스크린 리더가 구조를 바로 알 수 있게 만드는 것"*

- **시맨틱 태그란?**: 태그 이름만 봐도 어떤 역할인지 바로 알 수 있는 **의미 있는 HTML 태그**입니다.
- **우리 페이지 구조** ([`index.html`](index.html#L21-L249)):
  - 상단 고정 영역(`<header>`, `<nav>`), 핵심 본문(`<main>`), 5개 구역(`<section>`: Hero·About·Skills·Projects·Contact), 독립 콘텐츠 카드(`<article>`), 맨 아래 저작권 영역(`<footer>`)으로 역할을 나눴습니다.
- **접근성 보조 장치**: 키보드 사용자가 반복 메뉴를 건너뛰는 `skip-link`, 모든 이미지의 `alt`, 폼 입력란의 `<label for>`-`id` 매칭, 그리고 현재 상태를 읽어주는 `aria-pressed`(다크 모드)·`aria-expanded`(모바일 메뉴)·`aria-live`/`aria-describedby`(API·폼 오류 알림)를 함께 적용했습니다.

![시맨틱 태그 페이지 구조도](images/semantic-layout.svg)

### Q2. 플렉스박스 · 그리드, 색상 변수, 모바일 우선 디자인
> **한 줄 요약:** *"한 줄 정렬은 **선반(Flexbox)**, 바둑판 카드는 **진열장(Grid)**, 다크 모드는 **물감 통 바꿔치기(CSS 변수)**, 반응형은 **작은 방부터 넓히기(모바일 퍼스트)**"*

- **플렉스박스 vs 그리드** ([`css/style.css`](css/style.css#L249-L542)):
  - **플렉스박스(1차원 · 선반 한 줄 정렬)**: 콘텐츠 크기에 맞춰 한 줄 안에서 유연하게 간격을 분배할 때 적합합니다. 상단 메뉴 바(`.navbar`)에서 로고는 왼쪽, 메뉴와 버튼은 오른쪽에 나란히 놓을 때 썼습니다.
  - **그리드(2차원 · 자동으로 칸이 늘어나는 진열장)**: 아이템 수가 동적으로 변해도 가로·세로 행열 정렬의 일관성을 유지할 때 유리합니다. 프로젝트 카드(`.projects-grid`)에 `repeat(auto-fit, minmax(min(100%, 260px), 1fr))`를 적용해 화면 폭에 맞춰 1열~3열로 자동 조절되도록 썼습니다.
- **CSS 변수 한곳 관리 (물감 통 바꿔치기)** ([`css/style.css`](css/style.css#L1-L68)):
  - 색상(`--color-*`)과 폰트(`--font-sans`)뿐 아니라 간격(`--space-*`), 모서리(`--radius-*`), 그림자(`--shadow-*`), 전환 속도(`--transition-*`)까지 변수로 통일해 디자인 일관성과 재사용성을 높였습니다.
  - 다크 모드에서는 `html[data-theme="dark"]`의 색상 변수 통만 통째로 바꿔치기해 테마를 전환합니다.
- **모바일 우선(모바일 퍼스트) & 브레이크포인트** ([`css/style.css`](css/style.css#L836-L895)):
  - 좁은 폰 화면의 단순한 단일 열 구조를 기본 진입점으로 삼아 **초기 CSS 구조와 진입점을 단순화**했고, 모바일 기기가 데스크톱 스타일을 불필요하게 불러와 덮어쓰는 렌더링 비용을 줄여 **성능을 최적화**했습니다.
  - 이후 상단 가로 메뉴가 자연스럽게 들어가는 **`768px`(태블릿)**과 넓은 화면에서 본문 여백·타이포 가독성을 확장하는 **`1024px`(데스크톱)**에서 점진적으로 확장했습니다.

![플렉스박스와 그리드 비교](images/flex-vs-grid.svg)

### Q3. DOM 선택, 이벤트 연결 & 중복 등록 제어
> **한 줄 요약:** *"방 안의 **전구(HTML 버튼)**를 찾아 **스위치(클릭 동작)**를 연결하되, 같은 스위치가 두 번 달리지 않게 막는 것"*

- **요소 찾고 연결하기 (`querySelector` + `addEventListener`)** ([`js/main.js`](js/main.js#L703-L742)):
  - HTML(화면)에 `onclick`을 직접 섞지 않고, `js/main.js`에서 `querySelector` / `querySelectorAll`로 버튼을 찾은 뒤 `bindEvents()`에서 클릭·입력·스크롤 동작을 한곳에 연결했습니다. 화면과 동작을 분리해 두어 수정과 관리가 깔끔합니다.
- **중복 등록을 막는 이유 (`eventsBound` 가드 & 이벤트 위임)**:
  - 같은 버튼에 스위치가 2번, 3번 겹쳐 달리면 **한 번 클릭했는데 기능이 여러 번 실행**되거나 **메모리 누수**가 생깁니다.
  - 그래서 `bindEvents()`는 `eventsBound` 체크로 **처음 딱 1번만** 실행되게 잠갔고, GitHub 데이터를 불러올 때마다 새로 그려지는 **언어 필터 버튼·다시 시도 버튼**은 버튼마다 스위치를 매번 달지 않고 바깥 **부모 상자(`#project-filters`, `#projects-container`)에 스위치 1개만 달아두는 이벤트 위임**으로 중복 등록을 원천 차단했습니다.

![DOM 선택 및 이벤트 중복 방지 흐름](images/event-flow.svg)

### Q4. 화살표 함수, 구조분해 할당, 걸러내기(`filter`) → 변환하기(`map`)
> **한 줄 요약:** *"코드를 짧게 쓰고, 상자에서 필요한 값만 꺼낸 뒤, **`filter`로 체에 거르고 `map`으로 카드 모양으로 포장해** 화면에 띄우는 것"*

- **화살표 함수 (`() => {}`)**: 긴 `function() {}` 대신 화살표로 짧고 깔끔하게 작성한 함수 문법입니다.
- **구조분해 할당 (`const { name, description, language } = repo`)**: 택배 상자(`repo`)에서 매번 `repo.name`처럼 쓰지 않고 필요한 값(이름·설명·언어·스타 수)만 한 번에 쏙 꺼냅니다 ([`js/main.js`](js/main.js#L352-L413)).
- **2단계 흐름 (`filter` → `map`)** ([`js/main.js`](js/main.js#L455-L483)):
  1. **걸러내기 (`filter` = 체로 거르기)**: 전체 GitHub 저장소 중 남이 만든 복사본(`fork`)은 빼고, 내가 선택한 언어(예: `JavaScript`)에 맞는 프로젝트만 골라냅니다.
  2. **변환하기 (`map` = 카드로 포장하기)**: `filter`로 골라낸 저장소 하나하나를 `map(createProjectCardMarkup)`으로 프로젝트 카드 HTML로 바꿔 CSS Grid에 한 번에 렌더링합니다.

![걸러내기와 변환하기 흐름](images/filter-map-flow.svg)

### Q5. GitHub API 비동기 불러오기와 4가지 상태 처리
> **한 줄 요약:** *"배달을 시켜두고 기다리는 동안 폰을 계속 쓰듯, **화면이 멈추지 않게 데이터를 받아오고** 결과에 따라 **4가지 안내 화면**을 보여주는 것"*

- **응답·예외 처리 순서** ([`js/main.js`](js/main.js#L490-L539)):
  `로딩 전환` → `fetch` + `async/await` 요청(중복 요청 방지 가드) → `HTTP 상태 검사(403/429 요청 제한·404·!ok 시 예외 발생)` → `JSON 파싱 및 fork 제외` → `success / empty 분기` → `catch 시 error 화면 + 다시 시도 버튼 표시`

| API 상태 (`projectsStatus`) | 전환 조건 | 화면 표시 내용 |
| --- | --- | --- |
| **`loading`** | 페이지 열기 또는 '다시 시도' 클릭 직후 | 스피너 애니메이션 + `"프로젝트를 불러오는 중..."` |
| **`success`** | 응답 성공 및 표시할 프로젝트가 1개 이상 | 언어 필터 버튼 + 프로젝트 카드 Grid |
| **`empty`** | 공개 저장소가 0개이거나, 선택한 언어 필터 결과가 0개 | `"표시할 프로젝트가 없습니다."` 안내 문구 |
| **`error`** | `403`/`429`(시간당 60회 제한)·`404`·네트워크 예외 발생 | `"프로젝트를 불러올 수 없습니다."` + 사유 + **다시 시도** 버튼 |

**실제 화면 시연 (크롬 `F12` → `Console` 탭에 복사·붙여넣기)**
```js
renderProjects("loading")
```
```js
renderProjects("empty")
```
```js
renderProjects("error")
```
*(복구는 화면에 뜬 **다시 시도** 버튼 클릭 또는 `renderProjects("success")` 입력)*

```mermaid
flowchart TD
    A["페이지 열기 / 다시 시도"] --> B["로딩 중... (스피너)"]
    B --> C{"GitHub API 응답"}
    C -- "성공 (1개 이상)" --> D["언어 필터 + 프로젝트 카드 Grid"]
    C -- "성공 (0개)" --> F["표시할 프로젝트가 없습니다"]
    C -- "실패 (403/429 등)" --> G["에러 문구 + 다시 시도 버튼"]
    G --> A
```

### Q6. 사용자 행동 → 중앙 상태 변경 → 화면 업데이트
> **한 줄 요약:** *"전등 스위치를 누르면(행동) **중앙 메모장(`state`)**의 켜짐 값이 바뀌고(상태 변경), 그 메모장을 보고 화면이 다시 그려지는(화면 변화) 구조"*

- **상태를 한곳에 모아 일관성을 지키는 사례** ([`js/main.js`](js/main.js#L23-L49)):
  - **다크 모드** ([`js/main.js`](js/main.js#L134-L157)): `state.theme` 하나만 바꾸면 `renderTheme()`가 `html[data-theme]`, 버튼 텍스트(`다크 모드`/`라이트 모드`), 접근성 상태(`aria-pressed`, `aria-label`), `localStorage`를 동시에 맞춰 화면과 접근성 정보가 어긋나지 않습니다.
  - **언어 필터**: `state.selectedLanguage` 하나만 바꾸면 필터 버튼의 활성 표시(`.active`)와 아래 카드 목록이 항상 같은 언어로 일치합니다.
  - **문의 폼** ([`js/main.js`](js/main.js#L620-L693)): `input` 입력 즉시 필수값과 이메일 정규식을 검사해 `state.form`을 갱신하고, 입력란 바로 아래 인라인 에러 문구와 테두리를 실시간 반영합니다.

| 기능 | 사용자 행동 | 중앙 상태 변화 (`state`) | 화면 변화 (`render`) |
| --- | --- | --- | --- |
| **다크 모드** | 테마 버튼 클릭 / OS 변경 | `state.theme`: `'light' ↔ 'dark'` + `localStorage` | `renderTheme()` → 테마·라벨·`aria-pressed` 동기화 |
| **모바일 메뉴** | 햄버거 버튼 클릭 / `Esc` | `state.isMenuOpen`: `false ↔ true` | `renderMenu()` → `active` 클래스·`aria-expanded` 토글 |
| **GitHub 목록** | 페이지 열기 / 다시 시도 | `state.projectsStatus`: `'loading' → 'success'\|'empty'\|'error'` | `renderProjects()` → 상태별 UI 또는 카드 Grid 교체 |
| **언어 필터** | 언어 버튼 클릭 | `state.selectedLanguage`: `'All' → 선택 언어` | `renderFilterButtons()` & `renderProjects()` |
| **문의 폼** | 입력(`input`) / 제출(`submit`) | `state.form` (`touched`, `errors`, `submitStatus`) | `renderForm()` → 필드 아래 인라인 오류 또는 성공 안내 |

```mermaid
flowchart LR
    E["1. 클릭 · 입력 (사용자 행동)"] --> S["2. 중앙 state 값 변경"]
    S --> D["3. 전담 render 함수로 화면 갱신"]
```

---

## 보너스 과제 (3 / 4 완료)
- **언어별 프로젝트 필터링**: GitHub 저장소에서 사용된 언어를 자동 추출해 필터 버튼을 만들고 `Array.filter()`로 실시간 걸러내기
- **Hero 타이핑 효과**: 소개 문구가 타자기처럼 한 글자씩 입력·삭제되며 순환 (`prefers-reduced-motion` 설정 존중)
- **시스템 다크 모드 감지**: `localStorage` 저장값이 없으면 `prefers-color-scheme: dark`로 OS 다크 모드 자동 감지 및 실시간 반영

## 탐색 인터랙션 연결 & 스크롤 기준값
모바일 햄버거 메뉴(섹션 링크 클릭 시 자동 닫힘), 스크롤 위치 감지, 등장 애니메이션이 하나의 페이지 탐색 흐름으로 연결됩니다.
- **상단 메뉴 배경/그림자 변경 (`.scrolled`)**: 화면을 `60px` 이상 내렸을 때 (`CONFIG.headerScrollThreshold`)
- **맨 위로(`↑`) 버튼 표시 (`.visible`)**: 화면을 `300px` 이상 내렸을 때 (`CONFIG.scrollTopThreshold`)
- **섹션 등장 애니메이션 (`IntersectionObserver`)**: 각 구역이 화면에 `20%` (`threshold: 0.2`) 이상 보일 때 (`CONFIG.revealObserverThreshold`)

## 로컬 실행 방법
1. **VS Code + Live Server (권장)**: `portfolio` 폴더를 열고 `index.html` 우클릭 → **Open with Live Server**
2. **터미널 정적 서버**: `python3 -m http.server 8000` 실행 후 `http://localhost:8000` 접속

## 실행 화면
| 데스크톱 (라이트 모드) | 데스크톱 (다크 모드) | 모바일 |
| :---: | :---: | :---: |
| ![데스크톱 라이트 모드](screenshots/desktop.png) | ![데스크톱 다크 모드](screenshots/dark.png) | ![모바일 화면](screenshots/mobile.jpg) |
