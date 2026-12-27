# 나를 소개하는 반응형 포트폴리오 웹사이트

<p>
  <img src="https://img.shields.io/badge/HTML5-18181B?style=flat-square&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-27272A?style=flat-square&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript_ES6+-3F3F46?style=flat-square&logo=javascript&logoColor=white" alt="JavaScript ES6+">
  <img src="https://img.shields.io/badge/GitHub_Pages-111111?style=flat-square&logo=github&logoColor=white" alt="GitHub Pages">
</p>

> 편한 도구(React, Bootstrap 등)에 기대지 않고, 브라우저가 직접 이해하는 **기본 언어 3가지(HTML · CSS · JavaScript)만으로** 처음부터 끝까지 만든 개인 소개 웹사이트입니다.

- **배포 사이트 (바로 보기):** https://zxcvxzxcv.github.io/codyssey_1-1/
- **GitHub 저장소:** https://github.com/zxcvxzxcv/codyssey_1-1

---

## 1. 웹을 처음 보는 분을 위한 30초 비유

웹사이트 하나를 만드는 일은 **집을 짓는 과정**과 똑같습니다.

| 파일 | 역할 (집 짓기 비유) | 이 프로젝트에서 한 일 |
| :--- | :--- | :--- |
| **`index.html`** | **집의 뼈대와 방 구조** (현관, 거실, 방, 창문) | 제목, 자기소개, 기술 목록, 프로젝트, 문의 폼 등 화면에 들어갈 내용과 구조를 작성 |
| **`css/style.css`** | **인테리어와 가구 배치** (벽지 색, 조명, 여백) | 무채색 디자인, 다크 모드 색상 전환, 휴대폰·태블릿·PC 크기에 맞춘 자동 배치 |
| **`js/main.js`** | **전기·스위치·자동화** (불 켜기, 자동문, 택배 받기) | 버튼 클릭 반응, 스크롤 효과, GitHub에서 실시간으로 프로젝트 목록 가져오기, 폼 검사 |

> **왜 외부 라이브러리를 안 썼나요?**  
> React나 Vue 같은 유명 도구들도 결국 마지막에는 브라우저가 알아들을 수 있는 **HTML·CSS·JavaScript로 번역**되어 실행됩니다. 이 과제는 그 기본 원리(**"사용자가 누르면 → 데이터가 바뀌고 → 화면이 다시 그려진다"**)를 바닥부터 직접 구현해 이해하는 것이 핵심입니다.

---

## 2. 한눈에 보는 구현 기능 & 기준값

### 필수 요구사항 & 코드 제약 체크리스트
- **폴더 역할 분리:** `index.html`, `css/`, `js/`, `images/`, `.vscode/`(Live Server 설정)
- **6개 핵심 구역:** Hero(첫인사) · About(자기소개) · Skills(기술) · Projects(GitHub 연동) · Contact(문의 폼) · Footer(저작권·링크)
- **코드 규칙 준수:** 외부 프레임워크 미사용 / `var` 미사용(`const`·`let`만 사용) / HTML `onclick` 미사용(`addEventListener` 사용) / 인라인 `style="..."` 미사용
- **보너스 과제 (3 / 4 완료):**
  1. **언어별 프로젝트 필터링** — 버튼 클릭 시 해당 언어의 프로젝트만 추려서 표시 (`filter`)
  2. **Hero 타이핑 효과** — 소개 문구가 타자기처럼 한 글자씩 입력·삭제되며 순환 (동작 줄이기 설정 존중)
  3. **OS 시스템 다크 모드 자동 감지** — 처음 접속 시 컴퓨터/휴대폰의 다크 모드 설정을 자동 반영 (`prefers-color-scheme`)
  - *(미구현 1개: Formspree/EmailJS 실제 메일 발송 — 외부 키 없이 클라이언트 검증 연습용 폼으로 구성)*

### 인터랙션 기준값 (과제 명시 항목)
| 동작 | 기준값 | 설명 |
| :--- | :--- | :--- |
| 상단 메뉴 배경/그림자 변화 (`.scrolled`) | 스크롤 **`60px`** 이상 | 페이지를 살짝 내리면 메뉴 바가 본문과 구분되도록 배경·그림자 추가 (`CONFIG.headerScrollThreshold`) |
| 맨 위로 이동 버튼 표시 (`.visible`) | 스크롤 **`300px`** 이상 | 어느 정도 내려갔을 때만 우측 하단에 `↑` 버튼 표시 (`CONFIG.scrollTopThreshold`) |
| 섹션 등장 애니메이션 (`IntersectionObserver`) | **`threshold: 0.2`** | 각 구역이 화면에 20% 이상 보일 때 부드럽게 나타남 (`CONFIG.revealObserverThreshold`) |
| 반응형 화면 전환 기준 | **`768px`** / **`1024px`** | 모바일 기본 → 768px(태블릿: 가로 메뉴 펼침) → 1024px(데스크톱: 여백 확대) |

---

## 3. 쉽게 이해하고 깊게 답하는 핵심 원리 6가지

초보자에게 설명할 때의 **쉬운 개념**과, 깊이 있는 질문이 들어왔을 때의 **기술적 근거(Why)**를 함께 정리했습니다.

### ① HTML 시맨틱 태그 — "방마다 이름표를 붙이는 이유"
- **쉽게 설명하면:** 집을 지을 때 모든 방에 그냥 `방1`, `방2`(`<div>`)라고 적는 대신 **현관(`<header>`), 안내판(`<nav>`), 거실(`<main>`), 방(`<section>`), 액자(`<article>`), 바닥(`<footer>`)**처럼 용도에 맞는 이름표를 붙이는 것입니다.
- **깊게 물어본다면 (Why?):**
  - 눈이 보이지 않는 사용자가 쓰는 **스크린 리더**가 "여기가 메뉴이고, 여기가 본문이다"라고 정확히 읽어줄 수 있습니다. (`skip-link`, `aria-label`, 이미지 `alt`, `<label for>`-`id` 연결 포함)
  - 구글 같은 **검색 엔진(SEO)**이 문서의 중요 구조를 잘 파악합니다.
  - 개발자가 나중에 코드를 봐도 구조를 한눈에 파악해 유지보수하기 쉽습니다.

### ② CSS Flexbox vs Grid & 모바일 퍼스트 — "한 줄 진열 vs 바둑판 진열"
- **쉽게 설명하면:**
  - **Flexbox**는 책꽂이 **한 줄(1차원)**에 왼쪽·오른쪽 간격을 맞춰 나란히 세울 때 씁니다. → 상단 메뉴 바(`.navbar`: 로고 왼쪽, 메뉴 오른쪽)
  - **CSS Grid**는 진열장 **바둑판(2차원: 가로·세로)**처럼 카드를 규칙적으로 채울 때 씁니다. → 프로젝트 카드 목록(`.projects-grid`)
- **깊게 물어본다면 (Why?):**
  - 프로젝트 카드 개수는 GitHub API 결과에 따라 매번 달라집니다. Grid의 `repeat(auto-fit, minmax(min(100%, 260px), 1fr))`를 쓰면 미디어 쿼리를 일일이 쓰지 않아도 화면 폭에 맞춰 1열 → 2열 → 3열로 자동 배치됩니다.
  - **모바일 퍼스트**로 좁은 화면(모바일) 스타일을 먼저 작성하고 `@media (min-width: 768px / 1024px)`로 넓혀 가면, 모바일 기기가 불필요한 데스크톱 스타일을 덮어쓰는 비용을 줄이고 코드가 간결해집니다.
  - **다크 모드**는 `:root`에 색상 변수(`--color-bg`, `--color-text` 등)를 모아두고 `[data-theme="dark"]`에서 변수 값만 바꿔치기하므로, 요소마다 다크 모드 CSS를 중복 작성할 필요가 없습니다.

### ③ DOM 선택 & 이벤트 연결 — "스위치와 전구를 따로 연결하기"
- **쉽게 설명하면:** HTML(벽지)에 직접 `onclick` 전선을 박아 넣지 않고, JavaScript(배전함)에서 `querySelector`로 전구(화면 요소)를 찾은 뒤 `addEventListener`로 스위치(클릭·입력·스크롤)를 깔끔하게 연결합니다.
- **깊게 물어본다면 (Why?):**
  - `<script src="./js/main.js" defer>`의 **`defer`** 속성 덕분에 HTML을 끝까지 다 읽고 화면 뼈대가 만들어진 뒤에 JS가 실행되므로, `querySelector`가 `null`을 반환하는 오류를 막고 페이지 로딩 속도도 떨어뜨리지 않습니다.
  - 언어 필터 버튼과 '다시 시도' 버튼은 GitHub API 응답이 온 뒤에야 생기는 동적 요소입니다. 버튼마다 일일이 이벤트를 붙이지 않고 부모 요소에 한 번만 걸어두는 **이벤트 위임(`event.target.closest()`)**을 써서 메모리 낭비와 이벤트 유실을 방지했습니다.

### ④ ES6+ 문법과 `map` / `filter` — "데이터를 깔끔하게 고르고 포장하기"
- **쉽게 설명하면:** GitHub에서 받아온 창고 목록(배열) 중에서,
  - **`filter()`**는 "남의 걸 복사한 프로젝트(fork)는 빼고, 내가 선택한 언어만 **골라내는 체**" 역할이고,
  - **`map()`**은 골라낸 데이터를 화면에 보여줄 **카드 모양으로 하나씩 포장**해 주는 역할입니다.
- **깊게 물어본다면 (Why?):**
  - `var`는 함수 스코프와 호이스팅 때문에 의도치 않은 값 덮어쓰기 버그가 생기기 쉬워, 블록 스코프를 가진 **`const`(기본)와 `let`(재할당 필요 시)만** 사용했습니다.
  - **구조분해 할당**(`const { name, description, stargazers_count: stars } = repo`)을 쓰면 `repo.stargazers_count`를 반복하지 않고 필요한 속성만 명확한 이름으로 꺼낼 수 있습니다.
  - **템플릿 리터럴**로 HTML 카드를 조립할 때는, 외부 데이터에 악성 `<script>`가 섞여 들어오는 **XSS 공격을 막기 위해 `escapeHtml()`로 특수문자를 안전하게 치환**했습니다.

### ⑤ 비동기(`fetch`, `async/await`)와 4가지 상태 UI — "택배를 기다리는 동안 화면이 멈추지 않게"
- **쉽게 설명하면:** 다른 사이트(GitHub)에 데이터를 요청하는 것은 **택배를 시키는 것**과 같습니다. 택배가 올 때까지 집안 모든 일을 멈추면 안 되므로(비동기), 기다리는 동안에는 "배달 중"을 보여주고 도착 결과에 따라 화면을 다르게 보여줍니다.
- **깊게 물어본다면 (Why?):**
  - `fetch`는 Promise를 반환하며, `async/await`와 `try/catch`를 함께 쓰면 비동기 코드를 위에서 아래로 읽히는 동기 코드처럼 작성하면서도 네트워크 장애와 HTTP 오류를 한 곳에서 안전하게 잡을 수 있습니다.
  - 실제 서비스에서 반드시 챙겨야 하는 **4가지 상태**를 모두 구현했습니다:
    1. **로딩 (`loading`):** 요청 시작 즉시 스피너 + `"프로젝트를 불러오는 중..."`
    2. **성공 (`success`):** 언어 필터 버튼 + 프로젝트 카드 그리드 렌더링
    3. **에러 (`error`):** 비인증 GitHub API의 시간당 60회 제한(**`403`/`429`**)이나 네트워크 오류 시 안내 문구 + **다시 시도 버튼** 제공
    4. **빈 상태 (`empty`):** 공개 저장소가 없거나 필터 결과가 0개일 때 `"표시할 프로젝트가 없습니다."` 안내

### ⑥ "이벤트 → 상태 변경 → 화면 업데이트" — "React를 배우기 전 가장 중요한 원리"
- **쉽게 설명하면:** 버튼을 누르자마자 화면을 여기저기 직접 고치면 나중에 꼬이기 쉽습니다. 대신 **중앙 메모장(`state`)에 현재 상태만 먼저 적어두고, 화면 그리는 담당자(`render` 함수)가 그 메모장을 보고 화면을 다시 그리게** 만들었습니다.
- **깊게 물어본다면 (Why?):**
  - 이것이 바로 React의 **`useState` → 리렌더링(단방향 데이터 흐름)**의 원형입니다. 상태가 한곳(`state`)에 모여 있어서(단일 진실 공급원, Single Source of Truth) 화면 불일치 버그가 줄어들고, 어느 시점에 왜 화면이 바뀌었는지 추적하기 쉽습니다.

```mermaid
flowchart LR
    A["1. 사용자 행동 / API 응답\n(클릭, 입력, 스크롤, fetch)"] --> B["2. 중앙 메모장 갱신\n(state 값 변경)"]
    B --> C["3. 그리기 함수 실행\n(renderTheme / renderProjects 등)"]
    C --> D["4. 화면(DOM) 자동 반영\n(색상, 카드, 에러 문구 변경)"]
```

| 기능 | 1. 트리거 이벤트 | 2. 바뀌는 상태 (`state`) | 3. 화면 업데이트 (`render`) |
| :--- | :--- | :--- | :--- |
| **다크 모드** | 테마 버튼 클릭 / OS 설정 변경 | `state.theme` + `localStorage` 저장 | `renderTheme()` → `data-theme` 전환 (새로고침해도 유지) |
| **모바일 메뉴** | 햄버거 버튼 클릭 / `Esc` 키 | `state.isMenuOpen` (`true`/`false`) | `renderMenu()` → `classList.toggle('active')` |
| **GitHub 프로젝트** | 페이지 로드 / 다시 시도 클릭 | `state.projectsStatus`, `state.projects`, `state.errorMessage` | `renderProjects()` → 로딩/성공/에러/빈 상태 전환 |
| **언어 필터** | 언어 버튼 클릭 | `state.selectedLanguage` | `renderFilterButtons()` + `renderProjects()` → `filter()` 결과 표시 |
| **문의 폼** | 글자 입력(`input`) / 제출(`submit`) | `state.form` (`values`, `touched`, `errors`, `submitStatus`) | `renderForm()` → 필드별 오류 표시 및 `preventDefault()` 후 성공 안내 |

---

## 4. 자주 나오는 심화 질문 Q&A

- **Q. 다크 모드가 새로고침해도 유지되는 원리가 뭔가요?**  
  A. 브라우저 안에 있는 작은 보관함인 **`localStorage`**에 `'dark'` 또는 `'light'` 문자열을 저장해 둡니다. 페이지가 다시 열릴 때 `getInitialTheme()`가 이 값을 먼저 꺼내 쓰고, 저장된 값이 없으면 OS 설정(`prefers-color-scheme`)을 따라갑니다.
- **Q. 문의 폼 제출 시 페이지가 새로고침되지 않는 이유는?**  
  A. HTML `<form>`은 기본적으로 제출하면 서버로 이동하며 새로고침을 일으킵니다. `handleFormSubmit` 맨 첫 줄에서 **`event.preventDefault()`**로 기본 동작을 막고, JavaScript가 이름·이메일 정규식·메시지 길이를 검사한 뒤 화면에 바로 결과를 표시합니다.
- **Q. `innerHTML` 대신 `textContent`를 쓴 곳과 구분한 기준이 있나요?**  
  A. 단순 글자만 바꾸는 곳(에러 메시지, 버튼 라벨, 타이핑 문구)은 안전하고 빠른 **`textContent`**를 썼고, HTML 태그 구조를 통째로 만들어 넣어야 하는 프로젝트 카드·필터 영역만 **`innerHTML` + `escapeHtml()`**을 함께 사용했습니다.

---

## 5. 프로젝트 구조 & 실행 방법

```text
portfolio/
├── .vscode/
│   ├── extensions.json   # VS Code Live Server 권장 확장
│   └── settings.json     # Live Server 루트 경로 설정
├── css/
│   └── style.css         # 무채색 CSS 변수, 다크모드, 모바일 퍼스트 반응형 스타일
├── images/
│   └── profile.svg       # 무채색 미니멀 프로필 심볼 및 파비콘
├── js/
│   └── main.js           # 중앙 상태 관리, DOM 이벤트, GitHub API, 폼 검증
├── index.html            # 시맨틱 마크업 기반 메인 페이지
└── README.md             # 프로젝트 및 발표 설명 문서
```

### 로컬에서 직접 실행해 보기
1. **VS Code + Live Server (권장):** `portfolio` 폴더를 열고 `index.html` 우클릭 → **Open with Live Server**
2. **터미널 정적 서버:**
   ```bash
   python3 -m http.server 8000
   ```
   브라우저에서 `http://localhost:8000` 접속

> 다른 GitHub 계정의 저장소를 불러오려면 `js/main.js` 상단의 `CONFIG.githubUsername` 값만 바꾸면 됩니다.
