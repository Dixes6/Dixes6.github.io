const PROJECTS = [
  {
    id: 'gamesite',
    title: 'GameSite',
    description: 'Браузерная игра: уровни и XP, внутренняя валюта, кейсы, мини-игры, ежедневные задания и стрик.',
    stack: 'FastAPI  ·  PostgreSQL  ·  React',
    images: ['assets/gamesite-1.jpg', 'assets/gamesite-2.jpg', 'assets/gamesite-3.jpg', 'assets/gamesite-4.jpg'],
    demo: {
      enabled: false,
      type: 'modal',
      siteUrl: 'https://example.com',
      login: 'demo@game.site',
      password: 'demo1234',
      text: 'Можно начать с нуля и пройти путь с первого уровня, а можно сразу зайти за героя, прокачанного на максимум, и пощупать всё: магазин, кейсы, мини-игры, квесты.'
    }
  },
  {
    id: 'dashboard',
    title: 'Dashboard',
    description: 'Веб-приложение для мастера маникюра: запись клиентов, расписание, прайс-лист, учёт доходов и расходов. Требования, архитектура и ревью мои, код писали ИИ-агенты.',
    stack: 'AI-assisted  ·  Claude Code  ·  Antigravity',
    images: ['assets/dashboard-1.jpg', 'assets/dashboard-2.jpg', 'assets/dashboard-3.jpg', 'assets/dashboard-4.jpg', 'assets/dashboard-5.jpg', 'assets/dashboard-6.jpg'],
    demo: {
      enabled: false,
      type: 'modal',
      siteUrl: 'https://example.com',
      login: 'demo@dashboard.app',
      password: 'demo5678',
      text: 'Это рабочая панель мастера: записи, расписание, прайс и учёт. Регистрации тут нет, поэтому вот готовый демо-аккаунт с заполненной базой.'
    }
  },
  {
    id: 'bot',
    title: 'Subscription-Bot',
    description: 'Telegram-бот, который напоминает о списаниях за подписки. Бот на aiogram ходит в FastAPI, данные лежат в SQLite.',
    stack: 'aiogram  ·  FastAPI  ·  SQLite',
    images: ['assets/bot-1.png', 'assets/bot-2.png', 'assets/bot-3.png', 'assets/bot-4.png'],
    demo: {
      enabled: false,
      type: 'redirect',
      url: 'https://t.me/example_bot'
    }
  }
];

const SVG_PREV = `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M10 12L6 8L10 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const SVG_NEXT = `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M6 4L10 8L6 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

function buildCarousel(images, projectTitle) {
  const hasImages = images && images.length > 0;
  const hasMultiple = images && images.length > 1;
  const total = hasImages ? images.length : 0;
  let current = 0;
  let dots = null;

  const screenshotWrap = document.createElement('div');
  screenshotWrap.className = 'card-screenshot';

  const carousel = document.createElement('div');
  carousel.className = 'carousel';

  if (hasMultiple) {
    carousel.setAttribute('tabindex', '0');
    carousel.setAttribute('role', 'region');
    carousel.setAttribute('aria-label', `Скриншоты проекта ${projectTitle}`);
  }

  const carouselMain = document.createElement('div');
  carouselMain.className = 'carousel-main';

  const phoneFrame = document.createElement('div');
  phoneFrame.className = 'phone-frame';

  let imgEl = null;

  if (!hasImages) {
    const placeholder = document.createElement('span');
    placeholder.className = 'screenshot-placeholder';
    placeholder.textContent = 'скриншот';
    phoneFrame.appendChild(placeholder);
  } else {
    imgEl = document.createElement('img');
    imgEl.src = images[0];
    imgEl.alt = `${projectTitle}, скриншот 1 из ${total}`;
    imgEl.loading = 'lazy';
    phoneFrame.appendChild(imgEl);
  }

  function goTo(index) {
    current = ((index % total) + total) % total;
    imgEl.src = images[current];
    imgEl.alt = `${projectTitle}, скриншот ${current + 1} из ${total}`;
    if (dots) {
      dots.forEach((dot, i) => dot.classList.toggle('carousel-dot--active', i === current));
    }
  }

  function makeBtn(label, svg, onClick, extraClass) {
    const btn = document.createElement('button');
    btn.className = 'carousel-btn ' + extraClass;
    btn.setAttribute('aria-label', label);
    btn.innerHTML = svg;
    btn.addEventListener('click', onClick);
    return btn;
  }

  if (hasMultiple) {
    carouselMain.appendChild(makeBtn('Предыдущий скриншот', SVG_PREV, () => goTo(current - 1), 'carousel-btn--side'));
  }

  carouselMain.appendChild(phoneFrame);

  if (hasMultiple) {
    carouselMain.appendChild(makeBtn('Следующий скриншот', SVG_NEXT, () => goTo(current + 1), 'carousel-btn--side'));
  }

  carousel.appendChild(carouselMain);

  if (hasMultiple) {
    const carouselBottom = document.createElement('div');
    carouselBottom.className = 'carousel-bottom';

    carouselBottom.appendChild(makeBtn('Предыдущий скриншот', SVG_PREV, () => goTo(current - 1), 'carousel-btn--bottom'));

    const dotsWrap = document.createElement('div');
    dotsWrap.className = 'carousel-dots';
    dotsWrap.setAttribute('aria-hidden', 'true');

    dots = images.map((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'carousel-dot' + (i === 0 ? ' carousel-dot--active' : '');
      dot.setAttribute('aria-label', `Слайд ${i + 1}`);
      dot.setAttribute('tabindex', '-1');
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
      return dot;
    });

    carouselBottom.appendChild(dotsWrap);
    carouselBottom.appendChild(makeBtn('Следующий скриншот', SVG_NEXT, () => goTo(current + 1), 'carousel-btn--bottom'));

    carousel.appendChild(carouselBottom);

    carousel.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(current - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); goTo(current + 1); }
    });

    let touchStartX = 0;
    carousel.addEventListener('touchstart', (e) => {
      touchStartX = e.touches[0].clientX;
    }, { passive: true });
    carousel.addEventListener('touchend', (e) => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) goTo(diff > 0 ? current + 1 : current - 1);
    }, { passive: true });
  }

  screenshotWrap.appendChild(carousel);
  return screenshotWrap;
}

function buildCard(project) {
  const article = document.createElement('article');
  article.className = 'project-card';
  article.setAttribute('role', 'listitem');

  const cardHeader = document.createElement('div');
  cardHeader.className = 'card-header';

  const title = document.createElement('h3');
  title.textContent = project.title;
  cardHeader.appendChild(title);

  if (project.demo.enabled) {
    const btn = document.createElement('button');
    btn.className = 'btn-demo';
    btn.textContent = 'Попробовать';
    btn.addEventListener('click', () => handleDemo(project, btn));
    cardHeader.appendChild(btn);
  }

  article.appendChild(cardHeader);

  const desc = document.createElement('p');
  desc.className = 'card-description';
  desc.textContent = project.description;
  article.appendChild(desc);

  const stack = document.createElement('p');
  stack.className = 'card-stack mono-label';
  stack.textContent = project.stack;
  article.appendChild(stack);

  article.appendChild(buildCarousel(project.images, project.title));

  return article;
}

function copyToClipboard(text, btn) {
  navigator.clipboard.writeText(text).then(() => {
    const original = btn.textContent;
    btn.textContent = 'Скопировано';
    btn.classList.add('btn-copy--copied');
    setTimeout(() => {
      btn.textContent = original;
      btn.classList.remove('btn-copy--copied');
    }, 1500);
  });
}

function getFocusable(container) {
  return [...container.querySelectorAll(
    'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
  )];
}

const modal = (() => {
  let triggerEl = null;

  const overlay = document.createElement('div');
  overlay.id = 'demo-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-labelledby', 'demo-modal-title');
  overlay.hidden = true;

  const box = document.createElement('div');
  box.id = 'demo-modal';

  const closeBtn = document.createElement('button');
  closeBtn.className = 'demo-close';
  closeBtn.setAttribute('aria-label', 'Закрыть');
  closeBtn.innerHTML = `<svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M1 1L13 13M13 1L1 13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`;

  const titleEl = document.createElement('h2');
  titleEl.id = 'demo-modal-title';
  titleEl.className = 'demo-modal-title';

  const textEl = document.createElement('p');
  textEl.className = 'demo-modal-text';

  const credLabel = document.createElement('p');
  credLabel.className = 'mono-label';
  credLabel.textContent = 'Готовый аккаунт для проверки';

  const credBlock = document.createElement('div');
  credBlock.className = 'demo-credentials';

  function makeCredRow(labelText) {
    const row = document.createElement('div');
    row.className = 'demo-credential-row';

    const label = document.createElement('span');
    label.className = 'mono-label demo-credential-label';
    label.textContent = labelText;

    const value = document.createElement('span');
    value.className = 'demo-credential-value';

    const copyBtn = document.createElement('button');
    copyBtn.className = 'btn-copy';
    copyBtn.textContent = 'Копировать';
    copyBtn.addEventListener('click', () => copyToClipboard(value.textContent, copyBtn));

    row.appendChild(label);
    row.appendChild(value);
    row.appendChild(copyBtn);
    return { row, value };
  }

  const { row: loginRow, value: loginValue } = makeCredRow('Логин');
  const { row: passRow, value: passValue } = makeCredRow('Пароль');
  credBlock.appendChild(loginRow);
  credBlock.appendChild(passRow);

  const visitBtn = document.createElement('a');
  visitBtn.className = 'btn-visit';
  visitBtn.target = '_blank';
  visitBtn.rel = 'noopener noreferrer';
  visitBtn.textContent = 'Перейти на сайт';

  box.appendChild(closeBtn);
  box.appendChild(titleEl);
  box.appendChild(textEl);
  box.appendChild(credLabel);
  box.appendChild(credBlock);
  box.appendChild(visitBtn);
  overlay.appendChild(box);
  document.body.appendChild(overlay);

  function open(project, trigger) {
    triggerEl = trigger;
    titleEl.textContent = project.title;
    textEl.textContent = project.demo.text || '';
    loginValue.textContent = project.demo.login || '—';
    passValue.textContent = project.demo.password || '—';
    visitBtn.href = project.demo.siteUrl || '#';

    overlay.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function close() {
    overlay.hidden = true;
    document.body.style.overflow = '';
    if (triggerEl) { triggerEl.focus(); triggerEl = null; }
  }

  closeBtn.addEventListener('click', close);

  overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });

  overlay.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { close(); return; }
    if (e.key === 'Tab') {
      const focusable = getFocusable(box);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first) { e.preventDefault(); last.focus(); }
      } else {
        if (document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    }
  });

  return { open };
})();

function handleDemo(project, trigger) {
  if (project.demo.type === 'redirect') {
    window.open(project.demo.url, '_blank', 'noopener,noreferrer');
    return;
  }
  modal.open(project, trigger);
}

const grid = document.getElementById('projects-grid');
PROJECTS.forEach(project => grid.appendChild(buildCard(project)));
