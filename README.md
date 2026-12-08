# Minimal Monochrome Portfolio

<p>
  <img src="https://img.shields.io/badge/HTML5-18181B?style=flat-square&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-27272A?style=flat-square&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript_ES6+-3F3F46?style=flat-square&logo=javascript&logoColor=white" alt="JavaScript ES6+">
  <img src="https://img.shields.io/badge/GitHub_Pages-111111?style=flat-square&logo=github&logoColor=white" alt="GitHub Pages">
</p>

> 외부 프레임워크나 UI 라이브러리 없이 **순수 HTML5, CSS3, Vanilla JavaScript(ES6+)**만으로 제작한 **무채색 미니멀 반응형 포트폴리오 웹사이트**입니다.

- **배포 URL (GitHub Pages):** https://zxcvxzxcv.github.io/codyssey_1-1/
- **GitHub 저장소:** https://github.com/zxcvxzxcv/codyssey_1-1

---

## 프로젝트 개요

화려한 라이브러리나 프레임워크에 의존하기 전에, 브라우저가 실제로 동작하는 본질적인 원리인 **`사용자 이벤트 → 상태 변경 → DOM 업데이트`** 흐름을 직접 설계하고 구현하는 데 초점을 맞췄습니다.

- **Zero Dependency:** React, jQuery, Bootstrap, Tailwind CSS 없이 순수 웹 표준 기술만 사용
- **Monochrome Minimalism:** 라이트/다크 모드 모두 무채색(화이트·그레이·차콜·블랙) 팔레트로 통일해 콘텐츠 가독성 극대화
- **State-Driven UI:** 중앙 `state` 객체와 전용 렌더링 함수를 분리하여 React의 상태-렌더링 구조의 기초를 체득

---

## 주요 기능

### 필수 요구사항 구현
| 영역 | 구현 내용 |
| :--- | :--- |
| **시맨틱 마크업** | `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` 구조 설계 및 접근성(`skip-link`, `label-for`, `alt`, `aria-*`) 준수 |
| **반응형 레이아웃** | 모바일 퍼스트 CSS 설계, 브레이크포인트 `768px`(태블릿) / `1024px`(데스크톱), 네비게이션 **Flexbox** / 프로젝트 카드 **CSS Grid**(`auto-fit`, `minmax`) |
| **다크 모드 & 상태 유지** | `:root` 및 `[data-theme="dark"]` CSS 변수 전환, `localStorage` 저장으로 새로고침 후에도 유지 |
| **네비게이션 & 스크롤** | 모바일 햄버거 메뉴 토글(`active`), 부드러운 스크롤, 헤더 스타일 전환, 스크롤 탑 버튼, `IntersectionObserver` 등장 애니메이션 |
| **GitHub API 연동** | `fetch` + `async/await` + `try/catch`로 공개 저장소 실시간 조회 및 **로딩 / 성공 / 에러 / 빈 상태** UI 분리 |
| **문의 폼 UX** | `input` 실시간 검사 및 `submit` 시 `event.preventDefault()`, 필수값·이메일 형식 검증, 필드별 오류 안내 및 성공 피드백 |

### 보너스 과제 구현 현황 (3 / 4 완료)
| 보너스 항목 | 상태 | 구현 방식 |
| :--- | :---: | :--- |
| **프로젝트 언어별 필터링** | 완료 | 저장소 목록에서 언어를 추출해 필터 버튼을 동적 생성하고 `Array.prototype.filter()`로 실시간 필터링 |
| **Hero 타이핑 효과** | 완료 | 핵심 소개 문구가 한 글자씩 입력·삭제되며 순환 (`prefers-reduced-motion` 설정 시 정적 출력) |
| **시스템 다크 모드 감지** | 완료 | `localStorage` 저장값이 없을 때 `prefers-color-scheme: dark` 미디어 쿼리 감지 및 OS 테마 변경 이벤트 구독 |
| **폼 실제 전송 (Formspree / EmailJS)** | 미적용 | 외부 서비스 키 없이 동작하는 클라이언트 검증 연습용 폼으로 구성 |

---

## 상태 관리 아키텍처 (`Event → State → Render`)

`js/main.js`는 모든 UI 상태를 중앙 `state` 객체에서 관리하며, 이벤트가 발생하면 상태를 먼저 갱신한 뒤 해당 렌더링 함수를 호출합니다.

```mermaid
flowchart LR
    E["사용자 이벤트 / API 응답"] --> S["중앙 State 갱신"]
    S --> R["전용 Render 함수 실행"]
    R --> D["DOM & UI 업데이트"]
```

| 기능 흐름 | 트리거 이벤트 | 변경되는 상태 (`state`) | 렌더링 함수 |
| :--- | :--- | :--- | :--- |
| **다크 모드** | `#theme-toggle` 클릭 / OS 테마 변경 | `state.theme` + `localStorage` | `renderTheme()` |
| **모바일 메뉴** | `#hamburger-btn` 클릭 / `Escape` 키 | `state.isMenuOpen` | `renderMenu()` |
| **GitHub 프로젝트** | 페이지 로드 / 재시도 클릭 | `state.projectsStatus`, `state.projects`, `state.errorMessage` | `renderProjects()` |
| **언어 필터링** | `.filter-btn` 클릭 | `state.selectedLanguage` | `renderFilterButtons()`, `renderProjects()` |
| **문의 폼 검증** | `input` 입력 / `submit` 제출 | `state.form` (`values`, `touched`, `errors`, `submitStatus`) | `renderForm()` |

---

## 인터랙션 기준값 & API 상태 설계

### 스크롤 · 옵저버 · 반응형 기준값
| 항목 | 기준값 | 위치 (`js/main.js` / `css/style.css`) |
| :--- | :--- | :--- |
| 네비게이션 스타일 변경 (`.scrolled`) | `60px` 이상 | `CONFIG.headerScrollThreshold` |
| 스크롤 탑 버튼 표시 (`.visible`) | `300px` 이상 | `CONFIG.scrollTopThreshold` |
| 스크롤 애니메이션 (`IntersectionObserver`) | `threshold: 0.2` | `CONFIG.revealObserverThreshold` |
| 반응형 브레이크포인트 | `768px` (태블릿), `1024px` (데스크톱) | `@media (min-width: ...)` |

### GitHub API 비동기 UI 상태
- **엔드포인트:** `https://api.github.com/users/zxcvxzxcv/repos?sort=updated&per_page=12`
- **로딩 상태 (`loading`):** 스피너 애니메이션 + `"프로젝트를 불러오는 중..."`
- **성공 상태 (`success`):** 언어 필터 버튼 + `Array.prototype.map()`으로 생성한 프로젝트 카드 그리드
- **에러 상태 (`error`):** `"프로젝트를 불러올 수 없습니다."` + 상세 사유(`403`/`429` 레이트 리밋 포함) + **다시 시도** 버튼
- **빈 상태 (`empty`):** `"표시할 프로젝트가 없습니다."` (저장소 0개 또는 선택 언어 결과 없음)

---

## 프로젝트 구조

```text
portfolio/
├── .vscode/
│   ├── extensions.json   # VS Code Live Server 권장 확장 설정
│   └── settings.json     # Live Server 루트 경로 설정
├── css/
│   └── style.css         # 무채색 CSS 변수, 다크모드, 모바일 퍼스트 반응형 스타일
├── images/
│   └── profile.svg       # 무채색 미니멀 프로필 심볼 및 파비콘
├── js/
│   └── main.js           # 중앙 상태 관리, DOM 이벤트, GitHub API, 폼 유효성 검사
├── index.html            # 시맨틱 마크업 기반 메인 페이지
└── README.md             # 프로젝트 문서
```

---

## 핵심 학습 포인트 정리

<details>
<summary><strong>1. 시맨틱 태그를 사용하는 이유와 설계 기준</strong></summary>

`div`만으로 감싸지 않고 `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`를 사용해 문서의 역할과 계층을 명확히 했습니다. 이는 검색 엔진 최적화(SEO), 스크린 리더 접근성, 코드 유지보수성을 높여 줍니다.
</details>

<details>
<summary><strong>2. Flexbox와 CSS Grid의 선택 기준</strong></summary>

- **Flexbox:** 로고·메뉴·버튼을 한 줄(1차원)로 정렬하는 상단 네비게이션 바에 사용했습니다.
- **CSS Grid:** 카드 개수가 동적으로 변하고 화면 너비에 따라 행과 열(2차원)이 유연하게 바뀌어야 하는 Projects 영역에 `repeat(auto-fit, minmax(min(100%, 260px), 1fr))`로 적용했습니다.
</details>

<details>
<summary><strong>3. ES6+ 문법과 배열 메서드 활용</strong></summary>

- `var`를 배제하고 `const`/`let`으로 스코프를 명확히 했습니다.
- 구조분해 할당(`const { name, description, language, ... } = repo`)과 템플릿 리터럴로 카드 마크업을 간결하게 구성했습니다.
- `map()`으로 데이터 배열을 카드 HTML로 변환하고, `filter()`로 포크 저장소 제외 및 언어별 필터링을 구현했으며, `forEach()`로 DOM 노드에 이벤트를 바인딩했습니다.
</details>

---

## 로컬 실행 방법

### 방법 1. VS Code Live Server (권장)
1. VS Code에서 `portfolio` 폴더를 엽니다.
2. 권장 확장 **Live Server**를 설치합니다.
3. `index.html`을 우클릭하고 **Open with Live Server**를 선택합니다.

### 방법 2. Python 내장 정적 서버
```bash
python3 -m http.server 8000
```
브라우저에서 `http://localhost:8000`에 접속합니다.

> **GitHub 아이디 변경:** `js/main.js` 상단의 `CONFIG.githubUsername` 값을 수정하면 다른 계정의 저장소 목록도 바로 연동할 수 있습니다.
