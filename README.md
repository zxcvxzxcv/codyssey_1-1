# 나를 소개하는 반응형 포트폴리오 웹사이트

<p>
  <img src="https://img.shields.io/badge/HTML5-18181B?style=flat-square&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-27272A?style=flat-square&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript_ES6+-3F3F46?style=flat-square&logo=javascript&logoColor=white" alt="JavaScript ES6+">
  <img src="https://img.shields.io/badge/GitHub_Pages-111111?style=flat-square&logo=github&logoColor=white" alt="GitHub Pages">
</p>

> React·Bootstrap 같은 외부 라이브러리 없이 **순수 HTML, CSS, JavaScript만으로** 만든 무채색 미니멀 반응형 포트폴리오입니다.  
> 화면을 단순히 그리는 데서 멈추지 않고, **`사용자 이벤트 → 상태 변경 → DOM 업데이트`** 흐름을 코드 구조로 직접 구현했습니다.

- **배포 사이트 (GitHub Pages):** https://zxcvxzxcv.github.io/codyssey_1-1/
- **GitHub 저장소:** https://github.com/zxcvxzxcv/codyssey_1-1

---

## 1. 한눈에 보는 구현 요약

### 필수 기능 & 제약 사항 체크리스트
| 구분 | 구현 내용 |
| :--- | :--- |
| **폴더 분리 & 개발환경** | `index.html`, `css/`, `js/`, `images/` 역할 분리 + `.vscode/` Live Server 설정 |
| **HTML 시맨틱 마크업** | `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` 사용, 6개 섹션(Hero·About·Skills·Projects·Contact·Footer), 이미지 `alt` 및 `<label for>`-`id` 매칭 |
| **CSS 반응형 & 테마** | 모바일 퍼스트(`768px`, `1024px`), `:root` / `[data-theme="dark"]` 무채색 CSS 변수, Flexbox 네비게이션, CSS Grid(`auto-fit`, `minmax`) 카드, `hover`·`transition`·`box-shadow` |
| **JS 기초 & 제약 준수** | `<script defer>`, `const`/`let`만 사용(`var` 미사용), `addEventListener`만 사용(`onclick` 미사용), 인라인 `style="..."` 미사용, 외부 프레임워크 미사용 |
| **인터랙션 & 상태 유지** | 햄버거 메뉴(`classList.toggle('active')`), 부드러운 스크롤, 다크 모드 `localStorage` 유지, 스크롤 헤더(`60px`), 스크롤 탑(`300px`), `IntersectionObserver(0.2)`, 문의 폼 검증(`preventDefault`) |
| **GitHub API 비동기** | `fetch` + `async/await` + `try/catch`로 저장소 호출, **로딩 / 성공 / 에러(403·429 포함 + 재시도) / 빈 상태** UI 분리 |

### 인터랙션 기준값 (과제 명시 항목)
| 항목 | 적용 기준값 | 코드 위치 |
| :--- | :--- | :--- |
| 네비게이션 스타일 변경 (`.scrolled`) | 스크롤 **`60px`** 이상 | `js/main.js` — `CONFIG.headerScrollThreshold` |
| 스크롤 탑 버튼 표시 (`.visible`) | 스크롤 **`300px`** 이상 | `js/main.js` — `CONFIG.scrollTopThreshold` |
| 스크롤 등장 애니메이션 (`IntersectionObserver`) | **`threshold: 0.2`** | `js/main.js` — `CONFIG.revealObserverThreshold` |
| 반응형 브레이크포인트 | **`768px`**(태블릿), **`1024px`**(데스크톱) | `css/style.css` — `@media (min-width: ...)` |

---

## 2. 핵심 개념 설명 (과제 목표 6가지)

발표나 코드 리뷰에서 바로 설명할 수 있도록 실제 구현 코드 기준으로 정리했습니다.

### ① HTML 시맨틱 태그: 왜 썼고 어떤 기준으로 나눴나요?
`div`만으로 페이지를 감싸면 브라우저·검색 엔진·스크린 리더가 문서의 구조를 파악하기 어렵습니다. 그래서 각 영역의 **의미와 역할**에 따라 태그를 나눴습니다. (`index.html`)
- `<header>` / `<nav>`: 상단 고정 영역과 섹션 이동 앵커 메뉴
- `<main>` / `<section>`: 핵심 본문과 주제별 구역(Hero, About, Skills, Projects, Contact)
- `<article>`: 독립적인 콘텐츠 단위(자기소개 본문, 기술 카드, GitHub 프로젝트 카드)
- `<footer>`: 저작권 및 외부 소셜 링크
- `<label for="...">`와 `id`를 1:1로 매칭하고, 모든 `<img>`에 의미 있는 `alt`를 넣어 접근성을 챙겼습니다.

### ② CSS Flexbox vs Grid: 차이와 선택 기준은 무엇인가요?
- **Flexbox (1차원 정렬):** 한 줄 안에서 아이템을 배치할 때 적합합니다. 상단 네비게이션 바(`.navbar`)에서 로고는 왼쪽, 메뉴와 버튼은 오른쪽으로 정렬하는 데 사용했습니다.
- **CSS Grid (2차원 배치):** 행과 열을 동시에 제어해야 하는 카드 목록에 적합합니다. Projects 영역(`.projects-grid`)에 `grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr))`를 적용해 화면 크기에 따라 카드 열 수가 자동으로 맞춰지도록 구현했습니다.

### ③ DOM 선택과 이벤트 연결은 어떻게 동작하나요?
HTML에 `onclick`을 넣지 않고 JavaScript에서 구조와 동작을 분리했습니다. (`js/main.js`)
1. `querySelector` / `querySelectorAll`로 필요한 요소를 상단 `dom` 객체에 모아 참조합니다.
2. `bindEvents()`에서 `click`, `submit`, `scroll`, `input` 이벤트를 `addEventListener`로 연결합니다.
3. API 응답 후에 동적으로 만들어지는 **언어 필터 버튼**과 **다시 시도 버튼**은 부모 컨테이너에 이벤트를 거는 **이벤트 위임(`event.target.closest()`)**으로 처리해, DOM이 다시 렌더링되어도 이벤트가 끊기지 않습니다.

### ④ 화살표 함수, 구조분해 할당, 배열 메서드는 왜·어떻게 썼나요?
코드의 의도를 간결하고 읽기 쉽게 드러내기 위해 ES6+ 문법을 적극 활용했습니다. (`js/main.js`)
- **화살표 함수:** 콜백과 렌더링 함수를 간결하게 표현 (`const renderTheme = () => { ... }`)
- **구조분해 할당:** GitHub 응답 객체에서 필요한 필드만 추출 (`const { name, description, language, stargazers_count: stars } = repo`)
- **`filter()`:** 포크(`fork`) 저장소를 제외하고, 선택한 언어에 해당하는 프로젝트만 필터링
- **`map()` + 템플릿 리터럴:** 프로젝트 배열을 HTML 카드 문자열로 변환해 한 번에 렌더링
- **`forEach()`:** 여러 DOM 요소(네비게이션 링크, 폼 입력 필드, 스크롤 애니메이션 섹션)를 순회하며 이벤트·옵저버 연결

### ⑤ 비동기(`fetch`, `async/await`)와 로딩/성공/에러/빈 상태는 어떻게 표현했나요?
외부 API(`https://api.github.com/users/zxcvxzxcv/repos`)는 네트워크 지연이나 실패 가능성이 있으므로 `async/await`와 `try/catch`로 감싸 **4가지 상태**를 UI로 명확히 분기했습니다.
- **로딩 상태 (`loading`):** 요청 직전 스피너와 `"프로젝트를 불러오는 중..."` 표시
- **성공 상태 (`success`):** 언어 필터 버튼과 프로젝트 카드 그리드 렌더링
- **에러 상태 (`error`):** `403`/`429`(시간당 60회 레이트 리밋) 및 네트워크 오류 시 `"프로젝트를 불러올 수 없습니다."` + 사유 안내 + **다시 시도** 버튼 표시
- **빈 상태 (`empty`):** 저장소가 없거나 필터 결과가 0개일 때 `"표시할 프로젝트가 없습니다."` 안내

### ⑥ "이벤트 → 상태 변경 → DOM 업데이트" 흐름 (React의 기초)
React의 `state` 기반 렌더링 구조를 바닐라 JS로 직접 구현하기 위해, 모든 UI 상태를 중앙 `state` 객체 하나에서 관리하고 전용 `render*()` 함수만 DOM을 바꾸도록 설계했습니다.

```mermaid
flowchart LR
    A["사용자 이벤트 / API 응답"] --> B["중앙 state 변경"]
    B --> C["전용 render 함수 호출"]
    C --> D["DOM & 화면 업데이트"]
```

| 기능 흐름 | 사용자 이벤트 | 상태 변경 (`state`) | DOM 업데이트 (`render`) |
| :--- | :--- | :--- | :--- |
| **다크 모드** | 테마 버튼 클릭 / OS 테마 변경 | `state.theme` 변경 + `localStorage` 저장 | `renderTheme()` → `data-theme` 속성·버튼 텍스트 전환 |
| **모바일 메뉴** | 햄버거 클릭 / `Escape` 키 | `state.isMenuOpen` 토글 | `renderMenu()` → `classList.toggle('active')` |
| **프로젝트 조회** | 페이지 로드 / 다시 시도 클릭 | `state.projectsStatus`, `state.projects`, `state.errorMessage` | `renderProjects()` → 로딩/성공/에러/빈 상태 전환 |
| **언어 필터링** | 필터 버튼 클릭 | `state.selectedLanguage` 변경 | `renderFilterButtons()`, `renderProjects()` → `filter()` 결과 반영 |
| **문의 폼 검증** | `input` 입력 / `submit` (`preventDefault`) | `state.form` (`values`, `touched`, `errors`, `submitStatus`) | `renderForm()` → 필드별 오류 및 성공 메시지 표시 |

---

## 3. 보너스 과제 구현 현황 (3 / 4 완료)

| 보너스 항목 | 구현 여부 | 설명 |
| :--- | :---: | :--- |
| **프로젝트 언어별 필터링** | 완료 | 저장소 언어를 자동 수집해 필터 버튼을 만들고 `array.filter()`로 실시간 필터링 |
| **Hero 타이핑 효과** | 완료 | 핵심 문구가 한 글자씩 입력·삭제되며 순환 (`prefers-reduced-motion` 접근성 존중) |
| **시스템 다크 모드 감지** | 완료 | `localStorage` 저장값이 없으면 `prefers-color-scheme: dark` 감지 및 변경 이벤트 반영 |
| **폼 실제 전송 (Formspree / EmailJS)** | 미구현 | 외부 서비스 키 없이 동작하는 클라이언트 유효성 검사 연습 폼으로 구성 |

---

## 4. 사용 기술 & 프로젝트 구조

- **Frontend:** HTML5, CSS3 (Custom Properties, Flexbox, Grid, Media Queries), Vanilla JavaScript (ES6+, Fetch API, Intersection Observer, LocalStorage)
- **Font:** Google Fonts (`Noto Sans KR`)
- **Deploy:** GitHub Pages (`main` 브랜치 루트 배포)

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

---

## 5. 로컬 실행 방법

1. **VS Code Live Server:** 폴더를 연 뒤 `index.html`에서 우클릭 → **Open with Live Server**
2. **Python 정적 서버:**
   ```bash
   python3 -m http.server 8000
   ```
   브라우저에서 `http://localhost:8000` 접속

> 다른 GitHub 계정의 저장소를 연결하려면 `js/main.js` 상단의 `CONFIG.githubUsername` 값만 변경하면 됩니다.
