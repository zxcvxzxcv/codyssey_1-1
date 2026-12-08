'use strict';

/* ==========================================================================
   Configuration Constants
   ========================================================================== */
const CONFIG = {
  githubUsername: 'zxcvxzxcv',
  maxRepos: 12,
  headerScrollThreshold: 60,
  scrollTopThreshold: 300,
  revealObserverThreshold: 0.2,
  themeStorageKey: 'portfolio-theme',
  typingPhrases: [
    '문제를 해결하는 개발자',
    '웹 표준을 지키는 개발자',
    '상태 흐름을 설계하는 개발자',
  ],
};

/* ==========================================================================
   Centralized Application State (Event -> State -> Render)
   ========================================================================== */
const state = {
  theme: 'light',
  isMenuOpen: false,
  projectsStatus: 'loading', // 'loading' | 'success' | 'error' | 'empty'
  projects: [],
  selectedLanguage: 'All',
  errorMessage: '',
  form: {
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
    submitStatus: 'idle', // 'idle' | 'success' | 'error'
    submitMessage: '',
  },
};

/* ==========================================================================
   DOM Element References
   ========================================================================== */
const dom = {
  root: document.documentElement,
  header: document.querySelector('#site-header'),
  navMenu: document.querySelector('#nav-menu'),
  navLinks: document.querySelectorAll('.nav-link'),
  smoothScrollLinks: document.querySelectorAll('.nav-link, .nav-scroll-link, .nav-logo'),
  hamburgerBtn: document.querySelector('#hamburger-btn'),
  themeToggleBtn: document.querySelector('#theme-toggle'),
  themeIcon: document.querySelector('#theme-icon'),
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
   Utilities
   ========================================================================== */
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
   1. Theme Flow: Event -> state.theme -> renderTheme()
   ========================================================================== */
const getInitialTheme = () => {
  const savedTheme = localStorage.getItem(CONFIG.themeStorageKey);
  if (savedTheme === 'light' || savedTheme === 'dark') {
    return savedTheme;
  }

  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  return prefersDark ? 'dark' : 'light';
};

const renderTheme = () => {
  const isDark = state.theme === 'dark';
  dom.root.setAttribute('data-theme', state.theme);
  dom.themeToggleBtn.setAttribute('aria-pressed', String(isDark));
  dom.themeToggleBtn.setAttribute(
    'aria-label',
    isDark ? '라이트 모드로 전환' : '다크 모드로 전환'
  );
  dom.themeIcon.textContent = isDark ? '☀️' : '🌙';
  dom.themeLabel.textContent = isDark ? 'Light' : 'Dark';
};

const setTheme = (nextTheme, { persist = true } = {}) => {
  state.theme = nextTheme;
  if (persist) {
    localStorage.setItem(CONFIG.themeStorageKey, nextTheme);
  }
  renderTheme();
};

const handleThemeToggle = () => {
  const nextTheme = state.theme === 'dark' ? 'light' : 'dark';
  setTheme(nextTheme, { persist: true });
};

/* ==========================================================================
   2. Mobile Navigation Flow: Event -> state.isMenuOpen -> renderMenu()
   ========================================================================== */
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
   3. Smooth Scroll, Scroll Effects & Intersection Observer
   ========================================================================== */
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

const handleScroll = () => {
  const currentY = window.scrollY;
  dom.header.classList.toggle('scrolled', currentY >= CONFIG.headerScrollThreshold);
  dom.scrollTopBtn.classList.toggle('visible', currentY >= CONFIG.scrollTopThreshold);
  updateActiveNavLink();
};

const handleScrollTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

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
   4. Hero Typing Effect (Bonus)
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
   5. GitHub API & Filter Flow:
      Event/Fetch -> state.projectsStatus & state.selectedLanguage -> renderProjects()
   ========================================================================== */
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

const renderProjects = () => {
  renderFilterButtons();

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

  const filteredProjects =
    state.selectedLanguage === 'All'
      ? state.projects
      : state.projects.filter(({ language }) => language === state.selectedLanguage);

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

  const cardsHtml = filteredProjects.map(createProjectCardMarkup).join('');
  dom.projectsContainer.innerHTML = `<div class="projects-grid">${cardsHtml}</div>`;
};

const fetchGitHubProjects = async () => {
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

    if (response.status === 403) {
      throw new Error('GitHub API 요청 한도(시간당 60회)를 초과했습니다. 잠시 후 다시 시도해 주세요.');
    }

    if (response.status === 404) {
      throw new Error(`GitHub 사용자(${CONFIG.githubUsername})를 찾을 수 없습니다.`);
    }

    if (!response.ok) {
      throw new Error(`서버 응답 오류가 발생했습니다. (HTTP ${response.status})`);
    }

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
  }

  renderProjects();
};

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

const handleProjectsContainerClick = (event) => {
  const retryButton = event.target.closest('[data-action="retry-projects"]');
  if (retryButton) {
    fetchGitHubProjects();
  }
};

/* ==========================================================================
   6. Contact Form Validation Flow:
      Input/Submit -> state.form -> renderForm()
   ========================================================================== */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
   7. Event Binding & Initialization
   ========================================================================== */
const bindEvents = () => {
  dom.themeToggleBtn.addEventListener('click', handleThemeToggle);
  dom.hamburgerBtn.addEventListener('click', handleHamburgerClick);
  dom.scrollTopBtn.addEventListener('click', handleScrollTop);
  dom.projectFilters.addEventListener('click', handleFilterClick);
  dom.projectsContainer.addEventListener('click', handleProjectsContainerClick);
  dom.contactForm.addEventListener('submit', handleFormSubmit);

  Object.values(dom.formFields).forEach((field) => {
    field.addEventListener('input', handleFormInput);
  });

  dom.smoothScrollLinks.forEach((link) => {
    link.addEventListener('click', handleSmoothScroll);
  });

  window.addEventListener('scroll', handleScroll, { passive: true });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && state.isMenuOpen) {
      setMenuOpen(false);
    }
  });

  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
  mediaQuery.addEventListener('change', (event) => {
    if (!localStorage.getItem(CONFIG.themeStorageKey)) {
      setTheme(event.matches ? 'dark' : 'light', { persist: false });
    }
  });
};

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
