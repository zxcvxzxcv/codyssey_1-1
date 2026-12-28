'use strict';

/* ==========================================================================
   설정 상수 (README에 명시한 스크롤·옵저버 기준값 및 GitHub 계정 설정)
   ========================================================================== */
const CONFIG = {
  githubUsername: 'zxcvxzxcv',
  maxRepos: 12,
  headerScrollThreshold: 60,     // 네비게이션 스타일 변경 기준 (60px)
  scrollTopThreshold: 300,       // 스크롤 탑 버튼 표시 기준 (300px)
  revealObserverThreshold: 0.2,  // IntersectionObserver 노출 임계값 (20%)
  themeStorageKey: 'portfolio-theme',
  typingPhrases: [
    '기본기를 다지는 개발자',
    '웹 표준을 지키는 개발자',
    '상태 흐름을 설계하는 개발자',
  ],
};

/* ==========================================================================
   중앙 상태 객체 (React의 state 개념 기초: 이벤트 → 상태 변경 → render 호출)
   ========================================================================== */
const state = {
  theme: 'light',                // 'light' | 'dark'
  isMenuOpen: false,             // 모바일 햄버거 메뉴 열림 여부
  projectsStatus: 'loading',     // API UI 상태: 'loading' | 'success' | 'error' | 'empty'
  projects: [],                  // GitHub API에서 받아온 저장소 목록
  selectedLanguage: 'All',       // 현재 선택된 언어 필터 (보너스)
  errorMessage: '',              // API 오류 시 사용자에게 보여줄 안내 문구
  form: {                        // 문의 폼 입력값·검사 여부·오류·제출 상태
    values: {
      name: '',
      email: '',
      message: '',
    },
    touched: {
      name: false,
      email: false,
      message: false,
    },
    errors: {
      name: '',
      email: '',
      message: '',
    },
    submitStatus: 'idle',        // 'idle' | 'success' | 'error'
    submitMessage: '',
  },
};

/* ==========================================================================
   DOM 요소 참조 (querySelector / querySelectorAll로 한곳에 모아 관리)
   ========================================================================== */
const dom = {
  root: document.documentElement,
  header: document.querySelector('#site-header'),
  navMenu: document.querySelector('#nav-menu'),
  navLinks: document.querySelectorAll('.nav-link'),
  smoothScrollLinks: document.querySelectorAll('.nav-link, .nav-scroll-link, .nav-logo'),
  hamburgerBtn: document.querySelector('#hamburger-btn'),
  themeToggleBtn: document.querySelector('#theme-toggle'),
  themeLabel: document.querySelector('#theme-label'),
  scrollTopBtn: document.querySelector('#scroll-top-btn'),
  typingText: document.querySelector('#typing-text'),
  revealSections: document.querySelectorAll('.reveal'),
  trackedSections: document.querySelectorAll('main section[id]'),
  projectFilters: document.querySelector('#project-filters'),
  projectsContainer: document.querySelector('#projects-container'),
  contactForm: document.querySelector('#contact-form'),
  formStatus: document.querySelector('#form-status'),
  formFields: {
    name: document.querySelector('#contact-name'),
    email: document.querySelector('#contact-email'),
    message: document.querySelector('#contact-message'),
  },
  formErrors: {
    name: document.querySelector('#name-error'),
    email: document.querySelector('#email-error'),
    message: document.querySelector('#message-error'),
  },
};

/* ==========================================================================
   유틸리티 함수 (XSS 방지 이스케이프 & 한국어 날짜 포맷)
   ========================================================================== */
// 외부 API 데이터를 innerHTML로 삽입하기 전에 특수문자를 이스케이프해 XSS 방지
const escapeHtml = (value) => {
  const safeText = String(value ?? '');
  return safeText
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
};

const formatDate = (isoString) => {
  if (!isoString) {
    return '';
  }
  const date = new Date(isoString);
  return new Intl.DateTimeFormat('ko-KR', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
};

/* ==========================================================================
   1. 다크 모드 흐름: 클릭/OS 변경 → state.theme 갱신 & localStorage 저장 → renderTheme()
   ========================================================================== */
// 초기 테마 결정: 1순위 localStorage 저장값, 2순위 OS 시스템 다크 모드(보너스)
const getSavedTheme = () => {
  try {
    const savedTheme = localStorage.getItem(CONFIG.themeStorageKey);
    return savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : null;
  } catch {
    return null;
  }
};

const getInitialTheme = () => {
  const savedTheme = getSavedTheme();
  if (savedTheme) {
    return savedTheme;
  }

  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  return prefersDark ? 'dark' : 'light';
};

// 상태(state.theme)를 기반으로 html[data-theme], 버튼 텍스트, aria-pressed/aria-label을 함께 갱신
// 접근성(스크린 리더) 사용자가 현재 다크 모드 활성화 상태와 클릭 시 동작을 정확히 인지하도록 동기화
const renderTheme = () => {
  const isDark = state.theme === 'dark';
  dom.root.setAttribute('data-theme', state.theme);
  dom.themeToggleBtn.setAttribute('aria-pressed', String(isDark));
  dom.themeToggleBtn.setAttribute(
    'aria-label',
    isDark ? '라이트 모드로 전환' : '다크 모드로 전환'
  );
  dom.themeLabel.textContent = isDark ? '라이트 모드' : '다크 모드';
};

const setTheme = (nextTheme, { persist = true } = {}) => {
  state.theme = nextTheme;
  if (persist) {
    try {
      localStorage.setItem(CONFIG.themeStorageKey, nextTheme);
    } catch {
      // 프라이빗 브라우징 등으로 저장이 차단돼도 현재 화면 테마 전환은 정상 동작
    }
  }
  renderTheme();
};

const handleThemeToggle = () => {
  const nextTheme = state.theme === 'dark' ? 'light' : 'dark';
  setTheme(nextTheme, { persist: true });
};

/* ==========================================================================
   2. 모바일 햄버거 메뉴 흐름: 버튼 클릭 → state.isMenuOpen 변경 → renderMenu()
   ========================================================================== */
// classList.toggle('active')로 메뉴 표시/숨김 및 접근성 속성(aria-expanded) 동기화
const renderMenu = () => {
  dom.navMenu.classList.toggle('active', state.isMenuOpen);
  dom.hamburgerBtn.classList.toggle('active', state.isMenuOpen);
  dom.hamburgerBtn.setAttribute('aria-expanded', String(state.isMenuOpen));
  dom.hamburgerBtn.setAttribute(
    'aria-label',
    state.isMenuOpen ? '메뉴 닫기' : '메뉴 열기'
  );
};

const setMenuOpen = (isOpen) => {
  state.isMenuOpen = isOpen;
  renderMenu();
};

const handleHamburgerClick = () => {
  setMenuOpen(!state.isMenuOpen);
};

/* ==========================================================================
   3. 부드러운 스크롤, 스크롤 연동 스타일 변경 & IntersectionObserver 애니메이션
   ========================================================================== */
// 앵커 링크 기본 점프 동작을 preventDefault()로 막고 부드럽게 스크롤 이동
const handleSmoothScroll = (event) => {
  const anchor = event.currentTarget;
  const targetId = anchor.getAttribute('href');

  if (!targetId || !targetId.startsWith('#')) {
    return;
  }

  const targetSection = document.querySelector(targetId);
  if (!targetSection) {
    return;
  }

  event.preventDefault();
  targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });

  if (state.isMenuOpen) {
    setMenuOpen(false);
  }
};

const updateActiveNavLink = () => {
  const scrollPosition = window.scrollY + 120;
  let activeId = 'hero';

  dom.trackedSections.forEach((section) => {
    if (section.offsetTop <= scrollPosition) {
      activeId = section.id;
    }
  });

  dom.navLinks.forEach((link) => {
    const isMatch = link.getAttribute('href') === `#${activeId}`;
    link.classList.toggle('active', isMatch);
  });
};

// 스크롤 위치에 따라 헤더(.scrolled, 60px)와 맨 위로 버튼(.visible, 300px) 토글
const handleScroll = () => {
  const currentY = window.scrollY;
  dom.header.classList.toggle('scrolled', currentY >= CONFIG.headerScrollThreshold);
  dom.scrollTopBtn.classList.toggle('visible', currentY >= CONFIG.scrollTopThreshold);
  updateActiveNavLink();
};

const handleScrollTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

// 섹션이 화면에 20%(threshold: 0.2) 이상 들어오면 .visible을 붙여 등장 애니메이션 실행
const initScrollReveal = () => {
  if (!('IntersectionObserver' in window)) {
    dom.revealSections.forEach((section) => section.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          currentObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: CONFIG.revealObserverThreshold }
  );

  dom.revealSections.forEach((section) => observer.observe(section));
};

/* ==========================================================================
   4. Hero 타이핑 효과 (보너스 과제 — prefers-reduced-motion 설정 시 정적 출력)
   ========================================================================== */
const initTypingEffect = () => {
  if (!dom.typingText) {
    return;
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    dom.typingText.textContent = CONFIG.typingPhrases[0];
    return;
  }

  let phraseIndex = 0;
  let charIndex = CONFIG.typingPhrases[0].length;
  let isDeleting = true;

  const tick = () => {
    const currentPhrase = CONFIG.typingPhrases[phraseIndex];

    if (isDeleting) {
      charIndex -= 1;
      dom.typingText.textContent = currentPhrase.slice(0, charIndex);

      if (charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % CONFIG.typingPhrases.length;
        window.setTimeout(tick, 350);
        return;
      }

      window.setTimeout(tick, 45);
      return;
    }

    charIndex += 1;
    dom.typingText.textContent = currentPhrase.slice(0, charIndex);

    if (charIndex === currentPhrase.length) {
      isDeleting = true;
      window.setTimeout(tick, 1800);
      return;
    }

    window.setTimeout(tick, 85);
  };

  window.setTimeout(tick, 1800);
};

/* ==========================================================================
   5. GitHub API 연동 & 언어별 필터 흐름 (보너스 포함)
      API 호출/필터 클릭 → state.projectsStatus / selectedLanguage → renderProjects()
   ========================================================================== */
// 저장소 배열에서 중복 없는 언어 목록을 추출해 필터 버튼 데이터 생성
const getAvailableLanguages = (repos) => {
  const languages = new Set(['All']);
  repos.forEach(({ language }) => {
    if (language) {
      languages.add(language);
    }
  });
  return Array.from(languages);
};

const renderFilterButtons = () => {
  if (state.projectsStatus !== 'success' || state.projects.length === 0) {
    dom.projectFilters.innerHTML = '';
    return;
  }

  const languages = getAvailableLanguages(state.projects);
  dom.projectFilters.innerHTML = languages
    .map((language) => {
      const isActive = state.selectedLanguage === language;
      const safeLanguage = escapeHtml(language);
      return `
        <button
          type="button"
          class="filter-btn${isActive ? ' active' : ''}"
          data-language="${safeLanguage}"
          aria-pressed="${isActive}"
        >
          ${safeLanguage}
        </button>
      `;
    })
    .join('');
};

// ES6 구조분해 할당 + 템플릿 리터럴로 저장소 1개를 프로젝트 카드 HTML로 변환
const createProjectCardMarkup = (repo) => {
  const {
    name,
    description,
    language,
    stargazers_count: stars,
    forks_count: forks,
    html_url: repoUrl,
    homepage,
    updated_at: updatedAt,
  } = repo;

  const safeName = escapeHtml(name);
  const safeDescription = escapeHtml(description || '등록된 저장소 설명이 없습니다.');
  const safeLanguage = escapeHtml(language || 'Etc');
  const safeRepoUrl = escapeHtml(repoUrl);
  const safeHomepage = homepage && homepage.startsWith('http') ? escapeHtml(homepage) : '';
  const updatedLabel = formatDate(updatedAt);

  return `
    <article class="project-card">
      <div>
        <header class="project-card-header">
          <h3 class="project-title">${safeName}</h3>
          <span class="project-language">${safeLanguage}</span>
        </header>
        <p class="project-description">${safeDescription}</p>
      </div>

      <div>
        <div class="project-meta">
          <span aria-label="스타 수">&#9733; ${stars}</span>
          <span aria-label="포크 수">&#9095; ${forks}</span>
          ${updatedLabel ? `<span>업데이트: ${updatedLabel}</span>` : ''}
        </div>

        <div class="project-links">
          <a
            href="${safeRepoUrl}"
            class="project-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub 보기 &rarr;
          </a>
          ${
            safeHomepage
              ? `<a
                  href="${safeHomepage}"
                  class="project-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live Demo &rarr;
                </a>`
              : ''
          }
        </div>
      </div>
    </article>
  `;
};

// 현재 상태(loading / error / empty / success)에 맞춰 Projects 영역 전체를 렌더링
// 발표 시 콘솔에서 renderProjects('loading' | 'empty' | 'error' | 'success')로 즉시 상태 시연 가능
const renderProjects = (previewStatus) => {
  if (
    previewStatus === 'loading' ||
    previewStatus === 'error' ||
    previewStatus === 'empty' ||
    previewStatus === 'success'
  ) {
    state.projectsStatus = previewStatus;
    if (previewStatus === 'error' && !state.errorMessage) {
      state.errorMessage = 'GitHub API 요청 한도(403) 또는 네트워크 오류 시 표시되는 화면입니다.';
    }
  }

  renderFilterButtons();

  // 상태 1: 로딩 중 (스피너 표시)
  if (state.projectsStatus === 'loading') {
    dom.projectsContainer.innerHTML = `
      <div class="state-box" role="status">
        <div class="spinner" aria-hidden="true"></div>
        <p class="state-title">프로젝트를 불러오는 중...</p>
        <p class="state-message">GitHub API에서 최신 저장소 정보를 가져오고 있습니다.</p>
      </div>
    `;
    return;
  }

  // 상태 2: 에러 발생 (안내 문구 + 다시 시도 버튼)
  if (state.projectsStatus === 'error') {
    dom.projectsContainer.innerHTML = `
      <div class="state-box state-error" role="alert">
        <p class="state-title">프로젝트를 불러올 수 없습니다.</p>
        <p class="state-message">${escapeHtml(state.errorMessage)}</p>
        <button type="button" class="btn btn-primary" data-action="retry-projects">
          다시 시도
        </button>
      </div>
    `;
    return;
  }

  // 1단계(filter): 선택된 언어 조건에 맞는 프로젝트만 선별
  const filteredProjects =
    state.selectedLanguage === 'All'
      ? state.projects
      : state.projects.filter(({ language }) => language === state.selectedLanguage);

  // 상태 3: 빈 데이터 (공개 저장소가 0개이거나, 선택한 언어 필터 결과가 0개일 때)
  if (state.projectsStatus === 'empty' || filteredProjects.length === 0) {
    dom.projectsContainer.innerHTML = `
      <div class="state-box">
        <p class="state-title">표시할 프로젝트가 없습니다.</p>
        <p class="state-message">
          ${
            state.selectedLanguage === 'All'
              ? '공개된 GitHub 저장소가 아직 등록되어 있지 않습니다.'
              : `'${escapeHtml(state.selectedLanguage)}' 언어로 등록된 프로젝트가 없습니다.`
          }
        </p>
      </div>
    `;
    return;
  }

  // 2단계(map): filter로 거른 배열을 카드 HTML 문자열로 변환해 CSS Grid 컨테이너에 한 번에 렌더링
  const cardsHtml = filteredProjects.map(createProjectCardMarkup).join('');
  dom.projectsContainer.innerHTML = `<div class="projects-grid">${cardsHtml}</div>`;
};

// fetch + async/await + try/catch 비동기 흐름:
// 로딩 표시 → HTTP 상태 검사(403/429·404·!ok 예외 처리) → JSON 파싱/fork 제외 → success|empty 또는 catch(error) 렌더
let isFetchingProjects = false;

const fetchGitHubProjects = async () => {
  // 로딩 중 중복 API 요청 방지
  if (isFetchingProjects) {
    return;
  }
  isFetchingProjects = true;
  state.projectsStatus = 'loading';
  state.errorMessage = '';
  renderProjects();

  const endpoint = `https://api.github.com/users/${CONFIG.githubUsername}/repos?sort=updated&per_page=${CONFIG.maxRepos}`;

  try {
    const response = await fetch(endpoint, {
      headers: {
        Accept: 'application/vnd.github+json',
      },
    });

    // 비인증 호출 시간당 60회 제한(레이트 리밋) 발생 시 안내
    if (response.status === 403 || response.status === 429) {
      throw new Error('GitHub API 요청 한도(시간당 60회)를 초과했습니다. 잠시 후 다시 시도해 주세요.');
    }

    if (response.status === 404) {
      throw new Error(`GitHub 사용자(${CONFIG.githubUsername})를 찾을 수 없습니다.`);
    }

    if (!response.ok) {
      throw new Error(`서버 응답 오류가 발생했습니다. (HTTP ${response.status})`);
    }

    // 본인이 직접 작성한 저장소만 표시하기 위해 fork 저장소 제외
    const data = await response.json();
    const repositories = Array.isArray(data)
      ? data.filter(({ fork }) => !fork)
      : [];

    state.projects = repositories;
    state.selectedLanguage = 'All';
    state.projectsStatus = repositories.length > 0 ? 'success' : 'empty';
  } catch (error) {
    state.projects = [];
    state.projectsStatus = 'error';
    state.errorMessage =
      error instanceof Error && error.message
        ? error.message
        : '네트워크 연결을 확인한 뒤 다시 시도해 주세요.';
  } finally {
    isFetchingProjects = false;
  }

  renderProjects();
};

// 이벤트 위임으로 중복 등록 제어: 필터 버튼이 다시 렌더링될 때마다 리스너를 재등록하지 않고
// 부모 컨테이너(#project-filters)에 1회만 등록해 이벤트 중복 실행과 메모리 누수를 방지
const handleFilterClick = (event) => {
  const button = event.target.closest('.filter-btn');
  if (!button) {
    return;
  }

  const { language } = button.dataset;
  if (!language || language === state.selectedLanguage) {
    return;
  }

  state.selectedLanguage = language;
  renderProjects();
};

// 이벤트 위임으로 중복 등록 제어: 에러 화면이 반복 렌더링되어도 부모 컨테이너에서 1회만 위임 처리
const handleProjectsContainerClick = (event) => {
  const retryButton = event.target.closest('[data-action="retry-projects"]');
  if (retryButton) {
    fetchGitHubProjects();
  }
};

/* ==========================================================================
   6. 문의 폼 유효성 검사 흐름 (필수값 체크 + 이메일 형식 검증 + 입력 즉시 인라인 피드백)
      - input 이벤트 발생 즉시 validateField()로 필수 입력과 이메일 정규식을 검사
      - state.form에 결과 저장 후 renderForm()이 입력란 바로 아래 에러 문구와 테두리 클래스를 즉시 갱신
      - submit 시 preventDefault()로 새로고침을 막고 전체 필드 재검증 후 성공 메시지 출력
   ========================================================================== */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 개별 필드(이름·이메일·메시지)의 필수값 및 형식 검사 후 오류 문구 반환
const validateField = (fieldName, rawValue) => {
  const value = rawValue.trim();

  if (fieldName === 'name') {
    if (!value) {
      return '이름을 입력해 주세요.';
    }
    if (value.length < 2) {
      return '이름은 2글자 이상 입력해 주세요.';
    }
    return '';
  }

  if (fieldName === 'email') {
    if (!value) {
      return '이메일을 입력해 주세요.';
    }
    if (!EMAIL_REGEX.test(value)) {
      return '올바른 이메일 형식을 입력해 주세요. (예: name@example.com)';
    }
    return '';
  }

  if (fieldName === 'message') {
    if (!value) {
      return '메시지를 입력해 주세요.';
    }
    if (value.length < 10) {
      return '메시지는 10자 이상 입력해 주세요.';
    }
    return '';
  }

  return '';
};

// 폼 상태(state.form)를 읽어 에러 메시지·테두리 클래스·성공 안내를 DOM에 반영
const renderForm = () => {
  const fieldNames = ['name', 'email', 'message'];

  fieldNames.forEach((fieldName) => {
    const inputEl = dom.formFields[fieldName];
    const errorEl = dom.formErrors[fieldName];
    const isTouched = state.form.touched[fieldName];
    const errorMessage = state.form.errors[fieldName];

    errorEl.textContent = isTouched ? errorMessage : '';
    inputEl.classList.toggle('invalid', isTouched && Boolean(errorMessage));
    inputEl.classList.toggle('valid', isTouched && !errorMessage);
    inputEl.setAttribute('aria-invalid', String(isTouched && Boolean(errorMessage)));
  });

  dom.formStatus.textContent = state.form.submitMessage;
  dom.formStatus.classList.remove('success', 'error');
  if (state.form.submitStatus === 'success') {
    dom.formStatus.classList.add('success');
  } else if (state.form.submitStatus === 'error') {
    dom.formStatus.classList.add('error');
  }
};

// 사용자가 입력할 때마다(input 이벤트) 실시간으로 해당 필드의 유효성 상태를 갱신
const handleFormInput = (event) => {
  const { name, value } = event.target;
  if (!(name in state.form.values)) {
    return;
  }

  state.form.values[name] = value;
  state.form.touched[name] = true;
  state.form.errors[name] = validateField(name, value);
  state.form.submitStatus = 'idle';
  state.form.submitMessage = '';

  renderForm();
};

// 폼 제출 시 preventDefault()로 새로고침을 막고 전체 필드 검증 후 성공 메시지 출력
const handleFormSubmit = (event) => {
  event.preventDefault();

  const fieldNames = ['name', 'email', 'message'];
  let firstInvalidField = null;

  fieldNames.forEach((fieldName) => {
    const currentValue = dom.formFields[fieldName].value;
    state.form.values[fieldName] = currentValue;
    state.form.touched[fieldName] = true;
    state.form.errors[fieldName] = validateField(fieldName, currentValue);

    if (!firstInvalidField && state.form.errors[fieldName]) {
      firstInvalidField = dom.formFields[fieldName];
    }
  });

  if (firstInvalidField) {
    state.form.submitStatus = 'error';
    state.form.submitMessage = '입력 내용을 다시 확인해 주세요.';
    renderForm();
    firstInvalidField.focus();
    return;
  }

  const submittedName = state.form.values.name.trim();
  dom.contactForm.reset();

  fieldNames.forEach((fieldName) => {
    state.form.values[fieldName] = '';
    state.form.touched[fieldName] = false;
    state.form.errors[fieldName] = '';
  });

  state.form.submitStatus = 'success';
  state.form.submitMessage = `${submittedName}님, 메시지가 성공적으로 전송되었습니다! 빠르게 회신드리겠습니다.`;
  renderForm();
};

/* ==========================================================================
   7. 이벤트 일괄 연결(addEventListener) 및 앱 초기화
   - eventsBound 가드로 bindEvents()의 중복 실행을 막아 동일 요소에 리스너가 중복 등록되는 것을 제어
   - 동적 생성 요소(필터/재시도 버튼)는 부모 컨테이너 이벤트 위임으로 1회만 등록해 중복 실행·메모리 누수 방지
   ========================================================================== */
let eventsBound = false;

const bindEvents = () => {
  if (eventsBound) {
    return;
  }
  eventsBound = true;

  dom.themeToggleBtn.addEventListener('click', handleThemeToggle);
  dom.hamburgerBtn.addEventListener('click', handleHamburgerClick);
  dom.scrollTopBtn.addEventListener('click', handleScrollTop);
  dom.projectFilters.addEventListener('click', handleFilterClick);
  dom.projectsContainer.addEventListener('click', handleProjectsContainerClick);
  dom.contactForm.addEventListener('submit', handleFormSubmit);

  // forEach로 모든 입력 필드와 앵커 링크에 이벤트 연결
  Object.values(dom.formFields).forEach((field) => {
    field.addEventListener('input', handleFormInput);
  });

  dom.smoothScrollLinks.forEach((link) => {
    link.addEventListener('click', handleSmoothScroll);
  });

  window.addEventListener('scroll', handleScroll, { passive: true });

  // 모바일 메뉴가 열려 있을 때 Esc 키로 닫기 지원
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && state.isMenuOpen) {
      setMenuOpen(false);
    }
  });

  // 보너스: 사용자가 직접 테마를 고정하지 않았을 때 OS 다크 모드 변경을 실시간 반영
  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
  mediaQuery.addEventListener('change', (event) => {
    if (!getSavedTheme()) {
      setTheme(event.matches ? 'dark' : 'light', { persist: false });
    }
  });
};

// 발표·평가 시 브라우저 콘솔에서 상태별 UI를 바로 시연할 수 있도록 전역 노출
window.renderProjects = renderProjects;

// 페이지 로드 시 초기 상태 설정 → 이벤트 연결 → 인터랙션 및 GitHub API 시작
const init = () => {
  setTheme(getInitialTheme(), { persist: false });
  renderMenu();
  renderForm();
  bindEvents();
  handleScroll();
  initScrollReveal();
  initTypingEffect();
  fetchGitHubProjects();
};

init();
