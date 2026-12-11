const TRANSLATIONS = {
  en: {
    pageTitle: 'Yeraly Abutalifuly · Klim Systems Engineering Portfolio',
    skip: 'Skip to main content',
    brandName: 'Yeraly Abutalifuly',
    brandRole: 'Klim Systems · KBTU SE',
    navIntro: 'Intro',
    navEdu: 'Education',
    navProj: 'Projects',
    navPlans: 'Plans',
    navContact: 'Contact',
    themeBtnDark: 'Light',
    themeBtnLight: 'Dark',
    heroBadge: 'Klim Systems · BSc Software Engineering',
    heroTitle: 'Yeraly Abutalifuly - Full-Stack & AI Systems Engineer',
    heroLead: '3rd-year Software Engineering student at KBTU and founder of Klim Systems. I architect resilient backend platforms, AI voice/telemetry systems, and deterministic verification pipelines.',
    heroCtaPrimary: 'Explore Systems',
    heroCtaGitHub: 'GitHub Profile',
    heroCaption: 'Klim Systems deterministic architecture: Specification -> Implementation -> Playwright QA.',
    eduTitle: 'Education & Academic Track',
    eduUni: 'Kazakh-British Technical University (KBTU)',
    eduProgram: 'BSc in Software Engineering · 3rd Year · Expected Graduation 2028',
    eduBody: 'Focused on software architecture, automated verification, distributed backend APIs, and applied AI systems engineering in Almaty, Kazakhstan.',
    eduStudioTitle: 'Klim Systems Engineering Practice',
    eduStudioRole: 'Founder & Lead Systems Architect',
    eduStudioBody: 'Applying formal SDLC discipline-traceable requirements, clean module boundaries, and zero-dependency static/edge delivery-to production products.',
    subjTitle: 'Core Engineering Subjects & Stack',
    actTitle: 'Hackathons, Finalist Milestones & Community',
    projTitle: 'Selected Engineering Systems',
    plansTitle: '2026–2028 Engineering Roadmap',
    contactTitle: 'Direct Contact & Verified Links',
    contactLead: 'Open to software engineering internships, applied AI systems research, and Klim Systems engineering collaborations.',
    lblEmail: 'Academic Email',
    privTitle: 'Privacy, Security & Zero-Telemetry Notice',
    privBody: 'This site is 100% static with zero analytics scripts, zero third-party CDNs, zero cookies, and no personal phone numbers exposed. Only the chosen theme and language code may stay in session state during navigation.',
    footerCopy: '© 2026 Yeraly Abutalifuly · Klim Systems · Built without third-party trackers.',
    subjects: [
      { tag: 'Backend', title: 'Python, Django, DRF & FastAPI', desc: 'REST architectures, async workers, PostgreSQL schemas, and Redis caching.' },
      { tag: 'Frontend & QA', title: 'Angular, React & Playwright', desc: 'Responsive accessible interfaces paired with automated headless verification.' },
      { tag: 'Systems & AI', title: 'Docker, Linux & Agent Tooling', desc: 'Containerized deployments, Voice/LLM pipelines, and Telegram bot engines (Aiogram).' }
    ],
    activities: [
      'IT FEST 2026 Astana EXPO Finalist - QYRAN drone and telemetry ecosystem.',
      'Decentrathon 5.0 Finalist - InVision U accessible computer vision & navigation assistant.',
      'Klim Systems Lead Architect - delivering full-cycle engineering builds and edge deployments.',
      'KBTU Software Engineering Cohort 2028 - Software Testing, Evolution, and AI-assisted SDLC.'
    ],
    projects: [
      { tag: 'Finalist · Expo 2026', title: 'QYRAN Platform', desc: 'Telemetry, tactical coordination, and live AI analysis engine built in Python & TypeScript.', url: 'https://github.com/overloooooord/qyran', label: 'View Repository' },
      { tag: 'Voice AI · Safety', title: 'QALQAN Voice', desc: 'Real-time scam-call detection and voice verification assistant protecting vulnerable users.', url: 'https://github.com/overloooooord/qalqan-voice', label: 'View Repository' },
      { tag: 'Live Production', title: 'Flavor Tree', desc: 'Full-stack consumer culinary discovery platform deployed live to Vercel CDN.', url: 'https://flavor-tree-frontend.vercel.app', label: 'Open Live App' },
      { tag: 'Studio Core', title: 'Klim Systems Showcase', desc: 'Obsidian & crimson interactive systems studio architecture engineered for low latency.', url: 'https://github.com/overloooooord/klim-systems', label: 'View Repository' }
    ],
    plans: [
      { tag: '2026 Q4', title: 'Production Reliability', desc: 'Scale automated CI Playwright & contract verification gates across all Klim Systems repositories.' },
      { tag: '2027', title: 'Distributed AI Infrastructure', desc: 'Advance low-latency Kazakh/Russian Voice AI inference and multi-tenant SaaS telemetry.' },
      { tag: '2028', title: 'KBTU Graduation & Research', desc: 'Complete BSc thesis in formal verification of AI-assisted software delivery pipelines.' }
    ]
  },
  ru: {
    pageTitle: 'Ералы Абуталифулы · Инженерное портфолио Klim Systems',
    skip: 'Перейти к основному содержимому',
    brandName: 'Ералы Абуталифулы',
    brandRole: 'Klim Systems · KBTU SE',
    navIntro: 'О себе',
    navEdu: 'Образование',
    navProj: 'Проекты',
    navPlans: 'Планы',
    navContact: 'Контакты',
    themeBtnDark: 'Светлая',
    themeBtnLight: 'Тёмная',
    heroBadge: 'Klim Systems · Бакалавриат Software Engineering',
    heroTitle: 'Ералы Абуталифулы - Full-Stack и AI-инженер систем',
    heroLead: 'Студент 3-го курса Software Engineering в КБТУ и основатель Klim Systems. Проектирую надёжные backend-платформы, голосовые и телеметрические AI-системы и детерминированные конвейеры верификации.',
    heroCtaPrimary: 'Смотреть проекты',
    heroCtaGitHub: 'Профиль GitHub',
    heroCaption: 'Детерминированная архитектура Klim Systems: Спецификация -> Реализация -> Playwright QA.',
    eduTitle: 'Образование и инженерный трек',
    eduUni: 'Казахстанско-Британский Технический Университет (КБТУ)',
    eduProgram: 'BSc Software Engineering · 3 курс · Выпуск 2028',
    eduBody: 'Специализация: архитектура ПО, автоматизированное тестирование, распределённые API и прикладные AI-системы в Алматы.',
    eduStudioTitle: 'Инженерная студия Klim Systems',
    eduStudioRole: 'Основатель и ведущий архитектор систем',
    eduStudioBody: 'Применяю строгую дисциплину SDLC - трассируемые требования, чистые границы модулей и статический edge-деплой без лишних зависимостей.',
    subjTitle: 'Ключевые дисциплины и стек технологий',
    actTitle: 'Хакатоны, финалы и инженерная активность',
    projTitle: 'Избранные инженерные проекты',
    plansTitle: 'План развития на 2026–2028 гг.',
    contactTitle: 'Контакты и проверенные профили',
    contactLead: 'Открыт к стажировкам, исследовательским проектам в области AI-систем и сотрудничеству с Klim Systems.',
    lblEmail: 'Университетская почта',
    privTitle: 'Приватность, безопасность и отсутствие телеметрии',
    privBody: 'Сайт полностью статичен: без аналитических трекеров, сторонних CDN, cookies и публикации личных телефонов. В памяти сессии сохраняются только выбранный язык и тема.',
    footerCopy: '© 2026 Ералы Абуталифулы · Klim Systems · Без сторонних трекеров.',
    subjects: [
      { tag: 'Backend', title: 'Python, Django, DRF и FastAPI', desc: 'REST API архитектура, асинхронные воркеры, PostgreSQL и кэширование Redis.' },
      { tag: 'Frontend и QA', title: 'Angular, React и Playwright', desc: 'Адаптивные доступные интерфейсы с автоматической сквозной браузерной проверкой.' },
      { tag: 'Системы и AI', title: 'Docker, Linux и Agent Tooling', desc: 'Контейнеризация, голосовые/LLM-пайплайны и Telegram-боты на Aiogram.' }
    ],
    activities: [
      'Финалист IT FEST 2026 Astana EXPO - экосистема телеметрии QYRAN.',
      'Финалист Decentrathon 5.0 - ассистент компьютерного зрения InVision U.',
      'Ведущий архитектор Klim Systems - полный цикл разработки и продакшн-деплоев.',
      'КБТУ Software Engineering (выпуск 2028) - тестирование, эволюция ПО и верификация AI-кода.'
    ],
    projects: [
      { tag: 'Финалист Expo 2026', title: 'Платформа QYRAN', desc: 'Телеметрия, координация и аналитика в реальном времени на Python и TypeScript.', url: 'https://github.com/overloooooord/qyran', label: 'Открыть репозиторий' },
      { tag: 'Voice AI · Безопасность', title: 'QALQAN Voice', desc: 'Распознавание телефонного мошенничества и защита уязвимых пользователей в реальном времени.', url: 'https://github.com/overloooooord/qalqan-voice', label: 'Открыть репозиторий' },
      { tag: 'Продакшн на Vercel', title: 'Flavor Tree', desc: 'Веб-платформа персонализированного подбора блюд, развёрнутая на Vercel CDN.', url: 'https://flavor-tree-frontend.vercel.app', label: 'Открыть сайт' },
      { tag: 'Ядро студии', title: 'Klim Systems Showcase', desc: 'Высокопроизводительный сайт инженерной студии в фирменной палитре Klim Systems.', url: 'https://github.com/overloooooord/klim-systems', label: 'Открыть репозиторий' }
    ],
    plans: [
      { tag: '2026 Q4', title: 'Надёжность в продакшне', desc: 'Внедрить обязательные Playwright-проверки и контрактные тесты во все репозитории Klim Systems.' },
      { tag: '2027', title: 'Распределённая AI-инфраструктура', desc: 'Развивать Voice AI на казахском и русском языках с минимальной задержкой инференса.' },
      { tag: '2028', title: 'Диплом КБТУ и исследования', desc: 'Защитить бакалаврский проект по формальной верификации AI-ассистированной разработки.' }
    ]
  },
  kk: {
    pageTitle: 'Ералы Абуталифұлы · Klim Systems инженерлік портфолиосы',
    skip: 'Негізгі мазмұнға өту',
    brandName: 'Ералы Абуталифұлы',
    brandRole: 'Klim Systems · ҚБТУ SE',
    navIntro: 'Таныстыру',
    navEdu: 'Білім',
    navProj: 'Жобалар',
    navPlans: 'Жоспарлар',
    navContact: 'Байланыс',
    themeBtnDark: 'Жарық',
    themeBtnLight: 'Қараңғы',
    heroBadge: 'Klim Systems · Software Engineering бакалавриаты',
    heroTitle: 'Ералы Абуталифұлы - Full-Stack және AI жүйелер инженері',
    heroLead: 'ҚБТУ Software Engineering 3-курс студенті және Klim Systems негізін қалаушы. Сенімді backend платформаларды, дауыстық/телеметриялық AI жүйелерін және детерминирленген тексеру конвейерлерін жобалаймын.',
    heroCtaPrimary: 'Жобаларды көру',
    heroCtaGitHub: 'GitHub профилі',
    heroCaption: 'Klim Systems детерминирленген архитектурасы: Спецификация -> Іске асыру -> Playwright QA.',
    eduTitle: 'Білім және академиялық бағыт',
    eduUni: 'Қазақстан-Британ Техникалық Университеті (ҚБТУ)',
    eduProgram: 'BSc Software Engineering · 3-курс · 2028 жылғы түлек',
    eduBody: 'Алматы қаласында БҚ архитектурасы, автоматтандырылған тестілеу, таратылған API және қолданбалы AI жүйелері бойынша білім аламын.',
    eduStudioTitle: 'Klim Systems инженерлік тәжірибесі',
    eduStudioRole: 'Негізін қалаушы және жетекші жүйелік сәулетші',
    eduStudioBody: 'Өндірістік өнімдерге қатаң SDLC тәртібін - бақыланатын талаптарды, таза модуль шекараларын және тәуелділіксіз статикалық орналастыруды қолданамын.',
    subjTitle: 'Негізгі пәндер мен технологиялық стек',
    actTitle: 'Хакатондар, финалист белестері және белсенділік',
    projTitle: 'Таңдаулы инженерлік жүйелер',
    plansTitle: '2026–2028 жж. инженерлік даму жоспары',
    contactTitle: 'Тікелей байланыс және расталған сілтемелер',
    contactLead: 'Software Engineering тағылымдамаларына, қолданбалы AI зерттеулеріне және Klim Systems жобаларына ашықпын.',
    lblEmail: 'Университет поштасы',
    privTitle: 'Құпиялылық, қауіпсіздік және телеметриясыз жұмыс',
    privBody: 'Бұл сайт 100% статикалық: аналитикалық трекерлерсіз, сыртқы CDN-сіз, cookie-сіз және жеке телефон нөмірлерін жарияламай жұмыс істейді.',
    footerCopy: '© 2026 Ералы Абуталифұлы · Klim Systems · Сыртқы трекерлерсіз жасалған.',
    subjects: [
      { tag: 'Backend', title: 'Python, Django, DRF және FastAPI', desc: 'REST API сәулеті, асинхронды воркерлер, PostgreSQL және Redis кэштеу.' },
      { tag: 'Frontend және QA', title: 'Angular, React және Playwright', desc: 'Барлық экрандарға бейімделген қолжетімді интерфейстер және E2E тестілеу.' },
      { tag: 'Жүйелер және AI', title: 'Docker, Linux және Agent Tooling', desc: 'Контейнерлік орналастыру, дауыстық/LLM арналары және Aiogram Telegram боттары.' }
    ],
    activities: [
      'IT FEST 2026 Astana EXPO финалисі - QYRAN дрон және телеметрия экожүйесі.',
      'Decentrathon 5.0 финалисі - InVision U компьютерлік көру көмекшісі.',
      'Klim Systems жетекші сәулетшісі - толық циклді веб және edge жүйелерін жеткізу.',
      'ҚБТУ Software Engineering 2028 легі - тестілеу, эволюция және AI-көмекші верификация.'
    ],
    projects: [
      { tag: 'Expo 2026 финалисі', title: 'QYRAN платформасы', desc: 'Python және TypeScript негізіндегі телеметрия және жедел аналитика жүйесі.', url: 'https://github.com/overloooooord/qyran', label: 'Репозиторийді ашу' },
      { tag: 'Voice AI · Қауіпсіздік', title: 'QALQAN Voice', desc: 'Телефон алаяқтығын нақты уақытта анықтайтын дауыстық қорғаныс жүйесі.', url: 'https://github.com/overloooooord/qalqan-voice', label: 'Репозиторийді ашу' },
      { tag: 'Vercel Live', title: 'Flavor Tree', desc: 'Vercel CDN-де орналастырылған толық стекті кулинариялық платформа.', url: 'https://flavor-tree-frontend.vercel.app', label: 'Live сайтты ашу' },
      { tag: 'Студия өзегі', title: 'Klim Systems Showcase', desc: 'Төмен кідірісті Klim Systems инженерлік студиясының интерактивті платформасы.', url: 'https://github.com/overloooooord/klim-systems', label: 'Репозиторийді ашу' }
    ],
    plans: [
      { tag: '2026 Q4', title: 'Өндірістік сенімділік', desc: 'Барлық Klim Systems жобаларына міндетті Playwright және келісімшарттық тексерулер енгізу.' },
      { tag: '2027', title: 'Таратылған AI инфрақұрылымы', desc: 'Қазақ және орыс тілдеріндегі кідірісі төмен Voice AI инференсін кеңейту.' },
      { tag: '2028', title: 'ҚБТУ дипломдық зерттеуі', desc: 'AI-көмекші БҚ жеткізу конвейерлерін формалды верификациялау жобасын қорғау.' }
    ]
  }
};

let currentLang = 'en';

function createPanelCard(item, isProject = false) {
  const article = document.createElement('article');
  article.className = 'panel';

  const badge = document.createElement('span');
  badge.className = 'tag-badge';
  badge.textContent = item.tag;
  article.appendChild(badge);

  const title = document.createElement('h3');
  title.textContent = item.title;
  article.appendChild(title);

  const desc = document.createElement('p');
  desc.className = 'muted';
  desc.textContent = item.desc;
  article.appendChild(desc);

  if (isProject && item.url) {
    const link = document.createElement('a');
    link.className = 'proj-link';
    link.href = item.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = item.label;
    article.appendChild(link);
  }
  return article;
}

function renderLists(dict) {
  const subjRoot = document.getElementById('subjectsList');
  subjRoot.replaceChildren(...dict.subjects.map(item => createPanelCard(item, false)));

  const actRoot = document.getElementById('activitiesList');
  actRoot.replaceChildren(...dict.activities.map(text => {
    const li = document.createElement('li');
    li.textContent = text;
    return li;
  }));

  const projRoot = document.getElementById('projectsList');
  projRoot.replaceChildren(...dict.projects.map(item => createPanelCard(item, true)));

  const plansRoot = document.getElementById('plansList');
  plansRoot.replaceChildren(...dict.plans.map(item => createPanelCard(item, false)));
}

function applyLanguage(lang) {
  if (!TRANSLATIONS[lang]) return;
  currentLang = lang;
  const dict = TRANSLATIONS[lang];

  document.documentElement.lang = lang;
  document.title = dict.pageTitle;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (key === 'themeBtn') {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      el.textContent = isLight ? dict.themeBtnLight : dict.themeBtnDark;
    } else if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll('.lang-switch button').forEach(btn => {
    btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
  });

  renderLists(dict);
}

function toggleTheme() {
  const html = document.documentElement;
  const next = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  html.setAttribute('data-theme', next);
  const btn = document.getElementById('themeToggle');
  btn.setAttribute('aria-pressed', String(next === 'light'));
  const dict = TRANSLATIONS[currentLang];
  btn.textContent = next === 'light' ? dict.themeBtnLight : dict.themeBtnDark;
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.lang-switch button').forEach(btn => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });
  document.getElementById('themeToggle').addEventListener('click', toggleTheme);
  applyLanguage('en');
});
