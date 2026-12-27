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

## 1. 웹을 처음 보는 분을 위한 30초 비유

웹사이트 하나를 만드는 일은 **집을 짓는 과정**과 같습니다.

| 파일 | 역할 (집 짓기 비유) | 이 페이지에서 하는 일 |
| :--- | :--- | :--- |
| **`index.html`** | **집의 뼈대와 방 구조** (현관, 거실, 방) | 제목, 자기소개, 기술 목록, 프로젝트, 문의 폼 등 화면에 들어갈 내용과 구조를 작성 |
| **`css/style.css`** | **인테리어와 가구 배치** (벽지 색, 조명, 여백) | 무채색 디자인, 다크 모드 색상 전환, 휴대폰·태블릿·PC 크기에 맞춘 자동 배치 |
| **`js/main.js`** | **전기·스위치·자동화** (불 켜기, 자동문, 택배 받기) | 버튼 클릭 반응, 스크롤 효과, GitHub에서 프로젝트 목록 불러오기, 문의 폼 검사 |

---

## 2. 핵심 원리 쉽게 이해하기

### ① 시맨틱 태그 — 방마다 용도에 맞는 이름표 붙이기
모든 구역을 그냥 `<div>`(빈 상자)로만 감싸지 않고, **상단 메뉴(`<header>`, `<nav>`), 본문(`<main>`, `<section>`), 카드(`<article>`), 하단(`<footer>`)**처럼 역할이 드러나는 태그로 구조를 나눴습니다.

### ② Flexbox vs CSS Grid — 한 줄 진열 vs 바둑판 진열
- **Flexbox (선반 한 줄에 줄 세우기):** 책상이나 선반 한 줄에 물건을 세우듯, 상단 메뉴 바에서 로고는 왼쪽, 메뉴와 버튼은 오른쪽에 나란히 배치할 때 사용했습니다.
- **CSS Grid (자동으로 칸이 늘어나는 진열장):** 가로·세로 바둑판 칸에 카드를 채워 넣는 방식입니다. 휴대폰처럼 좁으면 1열로 쌓이고, 태블릿·PC처럼 넓어지면 알아서 2열·3열로 칸을 나눠 프로젝트 카드를 정렬합니다.
- **모바일 퍼스트 (작은 방부터 정리하고 넓히기):** 좁은 휴대폰 화면에 꼭 맞게 먼저 정리해 둔 뒤, 화면이 넓어질 때(`768px` 태블릿 → `1024px` 데스크톱) 접어뒀던 메뉴를 펼치고 여백을 넓혔습니다.
- **CSS 색상 변수 다크 모드 (물감 통만 바꿔치기하기):** 화면 곳곳에 직접 색을 칠하는 대신 "배경색·글자색" 이름표만 붙여 두고, 다크 모드를 켜면 색상 통(`:root` → `[data-theme="dark"]`)만 통째로 바꿔 전체 화면이 한 번에 전환되게 만들었습니다.

### ③ DOM 선택과 이벤트 연결 — 전구와 스위치 따로 연결하기
HTML 안에 직접 클릭 동작(`onclick`)을 섞지 않고, `js/main.js`에서 화면 요소를 찾은 뒤(`querySelector`) 클릭·입력·스크롤 이벤트(`addEventListener`)를 한곳에서 연결했습니다.

### ④ 배열 메서드(`filter`, `map`) — 데이터 골라내고 카드 만들기
GitHub에서 받아온 프로젝트 목록 중에서 **`filter()`**로 내가 선택한 언어의 프로젝트만 골라내고, **`map()`**으로 각 데이터를 화면에 보여줄 카드 모양 HTML로 변환했습니다.

### ⑤ 비동기 데이터 불러오기 (`fetch`, `async/await`) — 택배 기다리기
GitHub에서 프로젝트 목록을 받아오는 동안 화면이 멈추지 않도록 비동기로 요청하고, 결과에 따라 **4가지 화면**을 구분해 보여줍니다.
- **불러오는 중:** 로딩 스피너 + `"프로젝트를 불러오는 중..."`
- **성공:** 언어 필터 버튼 + 프로젝트 카드 목록
- **오류 발생:** `"프로젝트를 불러올 수 없습니다."` + **다시 시도** 버튼 (403/429 요청 제한 안내 포함)
- **비어 있음:** `"표시할 프로젝트가 없습니다."`

### ⑥ "사용자 행동 → 상태 변경 → 화면 업데이트" 흐름
버튼을 누르면 화면을 여기저기 직접 고치지 않고, **중앙 메모장(`state`)의 값만 먼저 바꾼 뒤 전담 함수(`render`)가 그 메모장을 보고 화면을 다시 그리도록** 만들었습니다.

```mermaid
flowchart LR
    A["1. 사용자 행동 / API 응답"] --> B["2. 중앙 메모장 갱신 (state)"]
    B --> C["3. 화면 다시 그리기 (render)"]
    C --> D["4. 화면(DOM) 반영"]
```

| 기능 | 사용자 행동 | 바뀌는 상태 (`state`) | 화면 변화 (`render`) |
| :--- | :--- | :--- | :--- |
| **다크 모드** | 다크 모드 버튼 클릭 | `state.theme` + `localStorage` 저장 | 전체 화면 색상 전환 (새로고침해도 유지) |
| **모바일 메뉴** | 햄버거 버튼 클릭 | `state.isMenuOpen` 토글 | 모바일 메뉴 열기 / 닫기 |
| **프로젝트 목록** | 페이지 열기 / 다시 시도 | `state.projectsStatus`, `state.projects` | 로딩 / 카드 목록 / 에러 / 빈 상태 전환 |
| **언어 필터** | 언어 버튼 클릭 | `state.selectedLanguage` 변경 | 선택한 언어의 프로젝트만 표시 |
| **문의 폼** | 글자 입력 / 보내기 클릭 | `state.form` 유효성 및 제출 상태 | 입력 오류 안내 및 전송 완료 메시지 표시 |

---

## 3. 구현 기능 & 기준값 요약

### 인터랙션 기준값
| 동작 | 기준값 | 코드 위치 |
| :--- | :--- | :--- |
| 상단 메뉴 배경/그림자 변경 (`.scrolled`) | 스크롤 **`60px`** 이상 | `js/main.js` (`CONFIG.headerScrollThreshold`) |
| 맨 위로 이동 버튼 표시 (`.visible`) | 스크롤 **`300px`** 이상 | `js/main.js` (`CONFIG.scrollTopThreshold`) |
| 섹션 등장 애니메이션 (`IntersectionObserver`) | **`threshold: 0.2`** | `js/main.js` (`CONFIG.revealObserverThreshold`) |
| 반응형 브레이크포인트 | **`768px`**(태블릿), **`1024px`**(데스크톱) | `css/style.css` |

### 보너스 과제 구현 현황 (3 / 4 완료)
- **프로젝트 언어별 필터링:** 저장소 언어를 모아 필터 버튼을 만들고 `filter()`로 실시간 필터링
- **Hero 타이핑 효과:** 소개 문구가 한 글자씩 입력·삭제되며 순환 (동작 줄이기 설정 존중)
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
