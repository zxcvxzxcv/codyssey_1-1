# 반응형 개발자 포트폴리오 웹사이트

외부 프레임워크나 UI 라이브러리 없이 **순수 HTML5, CSS3, Vanilla JavaScript(ES6+)**만으로 제작한 반응형 개인 포트폴리오 웹사이트입니다.

**"사용자 이벤트 → 상태 변경 → DOM 업데이트"** 흐름을 중심으로 설계하여, React 등 모던 프레임워크의 상태-렌더링 개념의 기초가 되는 브라우저 동작 원리를 직접 구현했습니다.

---

## 배포 URL

- **GitHub Pages:** https://zxcvxzxcv.github.io/codyssey_1-1/
- **GitHub 저장소:** https://github.com/zxcvxzxcv/codyssey_1-1

---

## 주요 기능

### 1. 시맨틱 마크업 & 반응형 레이아웃
- `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` 등 시맨틱 태그 기반 구조 설계
- **Hero, About, Skills, Projects, Contact, Footer** 6개 핵심 섹션 구성
- **모바일 퍼스트** CSS 설계 및 브레이크포인트 적용 (`768px` 태블릿, `1024px` 데스크톱)
- **Flexbox**(네비게이션 바)와 **CSS Grid**(`repeat(auto-fit, minmax(280px, 1fr))`, Projects 카드) 적재적소 활용

### 2. 인터랙티브 UI & 상태 유지
- **다크 모드 토글**: 무채색(화이트/그레이/차콜) 기반 CSS 변수(`:root`, `[data-theme="dark"]`) 전환 + `localStorage` 저장으로 새로고침 후에도 유지
- **시스템 다크 모드 감지 (보너스)**: 저장된 사용자 설정이 없으면 `prefers-color-scheme` 미디어 쿼리를 감지해 자동 적용
- **햄버거 메뉴 토글**: 모바일 환경에서 `classList.toggle('active')`로 메뉴 열기/닫기 및 `Escape` 키 지원
- **부드러운 스크롤**: 네비게이션 및 CTA 버튼 클릭 시 대상 섹션으로 부드럽게 이동
- **스크롤 연동 인터랙션**:
  - 네비게이션 스타일 변경 기준값: **`60px`** (`CONFIG.headerScrollThreshold`)
  - 스크롤 탑 버튼 표시 기준값: **`300px`** (`CONFIG.scrollTopThreshold`)
  - 스크롤 애니메이션 (`IntersectionObserver`): **`threshold: 0.2`** (`CONFIG.revealObserverThreshold`)
- **Hero 타이핑 효과 (보너스)**: 핵심 문구가 타자기처럼 순환 출력 (`prefers-reduced-motion` 접근성 설정 존중)

### 3. GitHub API 연동 & 비동기 상태 UI
- `fetch`와 `async/await`, `try/catch`를 사용해 `https://api.github.com/users/{username}/repos` 호출
- 4가지 UI 상태 명확히 구분:
  - **로딩 상태**: 스피너 애니메이션 + 안내 문구
  - **성공 상태**: 언어별 필터 버튼 + 저장소 카드 리스트 (`array.map()` 활용)
  - **에러 상태**: 오류 안내 메시지(403 레이트 리밋 포함) + **다시 시도** 버튼
  - **빈 상태**: 표시할 프로젝트가 없을 때 안내 메시지
- **언어별 프로젝트 필터링 (보너스)**: `array.filter()`로 선택한 언어의 프로젝트만 필터링

### 4. Contact 폼 유효성 검사 UX
- 이름, 이메일, 메시지 필드에 `<label for="...">`와 `id` 1:1 매칭
- `input` 실시간 검증 및 `submit` 시 `event.preventDefault()` 처리
- 필수 입력 및 이메일 형식 정규식 검증, 필드별 에러 메시지 표시 및 성공 피드백 제공

---

## 상태 관리 흐름 (`Event → State → Render`)

`js/main.js`는 중앙 `state` 객체를 통해 UI 상태를 관리하고 전용 렌더링 함수를 호출합니다.

1. **다크 모드**: 토글 버튼 클릭 → `state.theme` 변경 & `localStorage` 저장 → `renderTheme()`
2. **모바일 메뉴**: 햄버거 버튼 클릭 → `state.isMenuOpen` 변경 → `renderMenu()`
3. **GitHub 프로젝트 & 필터**: API 요청/필터 클릭 → `state.projectsStatus`, `state.projects`, `state.selectedLanguage` 변경 → `renderProjects()`
4. **문의 폼**: 입력/제출 이벤트 → `state.form` 유효성 및 제출 상태 변경 → `renderForm()`

---

## 사용 기술

- **HTML5**: Semantic Markup, Accessibility (`aria-*`, `label-for`, skip link)
- **CSS3**: Custom Properties (`:root`), Dark Theme, Flexbox, Grid, Media Queries, Keyframes
- **JavaScript (ES6+)**: `const`/`let`, Arrow Functions, Template Literals, Destructuring, `map`/`filter`/`forEach`, `fetch`, `async/await`, `IntersectionObserver`, `localStorage`
- **Fonts**: Google Fonts (`Plus Jakarta Sans`, `Noto Sans KR`)

---

## 프로젝트 구조

```text
portfolio/
├── .vscode/            # VS Code Live Server 권장 확장 및 설정
├── index.html          # 메인 시맨틱 HTML 페이지
├── css/
│   └── style.css       # 무채색 CSS 변수, 다크모드, 모바일 퍼스트 반응형 스타일
├── js/
│   └── main.js         # 상태 관리, DOM 인터랙션, GitHub API 연동, 폼 검증
├── images/
│   └── profile.svg     # 무채색 미니멀 프로필 심볼 & 파비콘
└── README.md           # 프로젝트 문서
```

---

## 로컬 실행 방법

1. VS Code에서 `portfolio` 폴더를 엽니다.
2. **Live Server** 확장을 실행하거나, 터미널에서 간단히 정적 서버를 띄웁니다.
   ```bash
   python3 -m http.server 8000
   ```
3. 브라우저에서 `http://localhost:8000`에 접속합니다.
4. 본인의 GitHub 아이디로 변경하려면 `js/main.js` 상단의 `CONFIG.githubUsername` 값을 수정하세요.

---

## GitHub Pages 배포 방법

```bash
cd portfolio
git init
git add .
git commit -m "feat: create vanilla JS responsive portfolio website"
git branch -M main
git remote add origin https://github.com/<본인아이디>/<저장소이름>.git
git push -u origin main
```

1. GitHub 저장소의 **Settings → Pages**로 이동합니다.
2. **Source**에서 `Deploy from a branch`를 선택하고, 브랜치를 `main` / `/ (root)`로 지정한 뒤 저장합니다.
3. 잠시 후 생성되는 `https://<본인아이디>.github.io/<저장소이름>/` URL에서 동작을 확인합니다.

---

## 스크린샷

> 배포 후 데스크톱, 모바일, 다크모드 화면을 캡처해 `images/` 폴더에 저장하고 아래 링크를 연결하세요.

| 데스크톱 (라이트 모드) | 데스크톱 (다크 모드) | 모바일 (햄버거 메뉴) |
| :---: | :---: | :---: |
| ![Desktop Light](images/screenshot-desktop-light.png) | ![Desktop Dark](images/screenshot-desktop-dark.png) | ![Mobile View](images/screenshot-mobile.png) |
