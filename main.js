import { CATEGORY_LABELS, countByCategory, normalizeProjects, selectProjects } from './assets/gallery.mjs';
import { createProjectViewer } from './assets/project-viewer.mjs';
import { getProjectPrompt } from './assets/prompts.mjs';
import {
  initAboutDialog,
  initDisclosures,
  initNavShell,
  initOffscreenScenes,
  initThemeSync,
} from './assets/page-shell.mjs';
import {
  animateGridFlip,
  captureCardRects,
  createClipPill,
  initBentoReveal,
  initHeroChips,
  initScrollSpotlight,
  revealCardsWithDoubleRAF,
} from './assets/motion-scenes.mjs';

const grid = document.querySelector('#card-grid');
const search = document.querySelector('#project-search');
const sort = document.querySelector('#project-sort');
const resultsCount = document.querySelector('#results-count');
const heroCount = document.querySelector('#hero-count');
const emptyState = document.querySelector('#empty-state');
const errorState = document.querySelector('#error-state');
const aboutDialog = document.querySelector('#about-dialog');
const filterTabs = document.querySelector('#filter-tabs');
const filterButtons = [...document.querySelectorAll('#filter-tabs .filter-button[data-category]')];
const params = new URLSearchParams(location.search);

const state = {
  projects: [],
  status: 'loading',
  category: Object.hasOwn(CATEGORY_LABELS, params.get('category')) ? params.get('category') : 'all',
  query: (params.get('q') || '').slice(0, 100),
  sort: ['newest', 'oldest', 'name'].includes(params.get('sort')) ? params.get('sort') : 'newest',
};

const cards = new Map();
const projectDialog = document.querySelector('#project-dialog');
const projectViewer = createProjectViewer(projectDialog, {
  getProjects: () => selectProjects(state.projects, state),
  getPrompt: project => getProjectPrompt(project),
});

const filterPill = createClipPill(filterTabs, '.filter-button', '.is-active');

const previewObserver = typeof ResizeObserver === 'function'
  ? new ResizeObserver(entries => {
      for (const entry of entries) {
        entry.target.style.setProperty('--preview-scale', entry.contentRect.width / 1200);
      }
    })
  : null;

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function expandIcon() {
  const ns = 'http://www.w3.org/2000/svg';
  const icon = document.createElementNS(ns, 'svg');
  for (const [name, value] of Object.entries({
    viewBox: '0 0 20 20',
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': '1.5',
    'aria-hidden': 'true',
    class: 'project-arrow',
  })) {
    icon.setAttribute(name, value);
  }
  const path = document.createElementNS(ns, 'path');
  path.setAttribute('d', 'M7 3H3v4m10-4h4v4m0 6v4h-4M7 17H3v-4');
  icon.append(path);
  return icon;
}

function previewFallback(preview, title) {
  const fallback = element('div', 'preview-fallback');
  fallback.setAttribute('aria-hidden', 'true');
  fallback.append(element('span', '', '</>'), element('span', '', title));
  preview.append(fallback);
  preview.classList.add('is-loaded');
}

function mountLivePreview(preview, project) {
  const url = new URL(project.url);
  if (url.origin !== location.origin) {
    previewFallback(preview, project.title);
    return;
  }
  url.searchParams.set('preview', '1');
  const frame = element('iframe');
  frame.title = `${project.title}网页预览`;
  frame.setAttribute('sandbox', 'allow-scripts');
  frame.setAttribute('aria-hidden', 'true');
  frame.setAttribute('inert', '');
  frame.tabIndex = -1;
  frame.loading = 'lazy';
  frame.referrerPolicy = 'no-referrer';
  frame.addEventListener('load', () => {
    frame.classList.add('is-loaded');
    preview.classList.add('is-loaded');
  }, { once: true });
  frame.src = url.href;
  preview.append(frame);
  preview.style.setProperty('--preview-scale', (preview.clientWidth || 360) / 1200);
  previewObserver?.observe(preview);
}

function createCard(project) {
  const card = element('article', 'card project-card');
  card.dataset.project = project.id;
  card.dataset.category = project.category;
  if (project.featured) card.dataset.featured = 'true';

  const link = element('a', 'project-link');
  link.href = project.url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.setAttribute('aria-label', `在页面内预览项目：${project.title}`);
  link.setAttribute('aria-haspopup', 'dialog');
  link.setAttribute('aria-controls', 'project-dialog');
  link.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (projectViewer.open(project, link)) event.preventDefault();
  });

  const preview = element('div', 'project-preview');
  preview.setAttribute('aria-hidden', 'true');
  if (project.preview) {
    const image = element('img');
    image.src = project.preview;
    image.alt = '';
    image.loading = 'lazy';
    image.decoding = 'async';
    image.width = 1200;
    image.height = 750;
    const markImageLoaded = () => {
      image.classList.add('is-loaded');
      preview.classList.add('is-loaded');
    };
    image.addEventListener('load', markImageLoaded, { once: true });
    image.addEventListener('error', () => {
      image.remove();
      mountLivePreview(preview, project);
    }, { once: true });
    preview.append(image);
    if (image.complete && image.naturalWidth > 0) markImageLoaded();
  }

  const previewAction = element('span', 'project-preview-action', '页内预览');
  previewAction.append(expandIcon());
  preview.append(previewAction);

  const copy = element('div', 'project-copy');
  const titleRow = element('div', 'project-title-row');
  titleRow.append(element('h3', 'project-title', project.title), expandIcon());

  const bottom = element('div', 'project-bottom');
  const tags = element('div', 'project-tags');
  const categoryTag = element('span', 'project-tag project-tag--category', CATEGORY_LABELS[project.category]);
  categoryTag.dataset.category = project.category;
  tags.append(categoryTag);
  for (const tag of project.tags.slice(0, 2)) tags.append(element('span', 'project-tag', tag));
  const date = element('time', 'project-date', project.date.replaceAll('-', '.'));
  date.dateTime = project.date;
  bottom.append(tags, date);

  copy.append(titleRow, element('p', 'project-description', project.description), bottom);
  link.append(preview, copy);
  card.append(link);
  cards.set(project.id, { card, preview, project });
  return card;
}

function updateFilters(instantPill = false) {
  for (const button of filterButtons) {
    const selected = button.dataset.category === state.category;
    button.classList.toggle('is-active', selected);
    button.setAttribute('aria-pressed', String(selected));
  }
  for (const link of document.querySelectorAll('[data-nav-category], [data-footer-category]')) {
    const category = link.dataset.navCategory || link.dataset.footerCategory;
    const selected = category === state.category;
    link.classList.toggle('is-active', selected);
    if (selected) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
  filterPill.sync(instantPill);
}

function updateURL() {
  const url = new URL(location.href);
  for (const key of ['q', 'category', 'sort']) url.searchParams.delete(key);
  if (state.query.trim()) url.searchParams.set('q', state.query.trim());
  if (state.category !== 'all') url.searchParams.set('category', state.category);
  if (state.sort !== 'newest') url.searchParams.set('sort', state.sort);
  try { history.replaceState(null, '', url); } catch {}
}

function render({ instantPill = false, flip = false } = {}) {
  updateFilters(instantPill);
  updateURL();
  if (state.status !== 'ready') return;

  const beforeRects = flip ? captureCardRects(cards) : null;
  const projects = selectProjects(state.projects, state);
  const visible = new Set(projects.map(project => project.id));

  for (const [id, { card }] of cards) card.hidden = !visible.has(id);
  const ordered = selectProjects(state.projects, { sort: state.sort });
  ordered.forEach((project, index) => {
    const card = cards.get(project.id).card;
    if (grid.children[index] !== card) grid.insertBefore(card, grid.children[index] || null);
  });

  if (beforeRects) animateGridFlip(cards, beforeRects);
  emptyState.hidden = projects.length > 0;
  resultsCount.textContent = state.query.trim()
    ? `${projects.length} 个匹配项目 · 共 ${state.projects.length} 个作品`
    : state.category !== 'all'
      ? `${CATEGORY_LABELS[state.category]} · ${projects.length} 个项目（共 ${state.projects.length} 个作品）`
      : `${projects.length} 个项目 · 点击卡片，在这里体验`;
}

function openProjectById(projectId, trigger) {
  const target = state.projects.find(item => item.id === projectId);
  if (!target) return false;
  return projectViewer.open(target, trigger);
}

function openRandomProject(trigger) {
  const pool = selectProjects(state.projects, state);
  const list = pool.length ? pool : state.projects;
  if (!list.length) return;
  const pick = list[Math.floor(Math.random() * list.length)];
  projectViewer.open(pick, trigger);
}

async function loadProjects() {
  projectViewer.close();
  const retry = document.querySelector('#retry-load');
  state.status = 'loading';
  retry.disabled = true;
  grid.setAttribute('aria-busy', 'true');
  errorState.hidden = true;
  emptyState.hidden = true;
  resultsCount.textContent = '正在整理项目…';
  previewObserver?.disconnect();
  cards.clear();
  grid.replaceChildren(element('div', 'state-panel', '正在加载作品…'));

  try {
    const response = await fetch('./data/projects.json', { cache: 'no-cache', signal: AbortSignal.timeout(10000) });
    if (!response.ok) throw new Error(`项目配置读取失败（HTTP ${response.status}）。`);
    state.projects = normalizeProjects(await response.json(), document.baseURI);
    const cardNodes = state.projects.map(createCard);
    grid.replaceChildren(...cardNodes);
    for (const { preview, project } of cards.values()) {
      if (!project.preview) mountLivePreview(preview, project);
    }
    const counts = countByCategory(state.projects);
    for (const count of document.querySelectorAll('[data-count]')) {
      const key = count.dataset.count;
      count.textContent = Object.hasOwn(counts, key) ? counts[key] : 0;
    }
    if (heroCount) heroCount.textContent = `${state.projects.length} 件 HTML 交互作品`;
    state.status = 'ready';
    render({ instantPill: true, flip: false });
    revealCardsWithDoubleRAF(grid, cardNodes);
  } catch (error) {
    grid.replaceChildren();
    state.projects = [];
    state.status = 'error';
    for (const count of document.querySelectorAll('[data-count]')) count.textContent = '0';
    resultsCount.textContent = '项目列表未加载';
    errorState.hidden = false;
    document.querySelector('#error-message').textContent = location.protocol === 'file:'
      ? '请通过本地 HTTP 服务打开本站，项目列表需要读取 JSON 文件。'
      : error instanceof SyntaxError
        ? '项目配置不是有效 JSON，请检查 data/projects.json。'
        : (error.message || '读取失败，请稍后重试。');
  } finally {
    retry.disabled = false;
    grid.setAttribute('aria-busy', 'false');
  }
}

/* Gallery event wiring */
search.value = state.query;
sort.value = state.sort;
updateFilters(true);

for (const button of filterButtons) {
  button.addEventListener('click', () => {
    state.category = button.dataset.category;
    render({ flip: true });
  });
}
search.addEventListener('input', () => {
  state.query = search.value;
  render({ flip: false });
});
sort.addEventListener('change', () => {
  state.sort = sort.value;
  render({ flip: true });
});
document.querySelector('#reset-filters').addEventListener('click', () => {
  state.category = 'all';
  state.query = '';
  state.sort = 'newest';
  search.value = '';
  sort.value = 'newest';
  render({ flip: true });
  search.focus();
});
document.querySelector('#retry-load').addEventListener('click', loadProjects);

for (const trigger of document.querySelectorAll('[data-open-random]')) {
  trigger.addEventListener('click', event => openRandomProject(event.currentTarget));
}
for (const link of document.querySelectorAll('[data-open-project]')) {
  link.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (openProjectById(link.dataset.openProject, link)) event.preventDefault();
  });
}

document.addEventListener('keydown', event => {
  if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey || aboutDialog?.open || projectDialog.open) return;
  if (event.target instanceof Element && event.target.closest('input, textarea, select, [contenteditable="true"]')) return;
  event.preventDefault();
  search.focus();
});

if (!previewObserver) {
  window.addEventListener('resize', () => {
    for (const { preview } of cards.values()) {
      preview.style.setProperty('--preview-scale', preview.clientWidth / 1200);
    }
  });
}

document.querySelector('#copyright-year').textContent = new Date().getFullYear();

const footerThemePill = createClipPill(
  document.querySelector('#footer-theme-switch'),
  '.theme-switch-option',
  '[aria-pressed="true"]',
  { pillClass: 'theme-switch-on' },
);

const viewerDevices = document.querySelector('#project-dialog .viewer-devices');
const viewerDevicePill = createClipPill(
  viewerDevices,
  '.viewer-device',
  '[aria-pressed="true"]',
  { pillClass: 'viewer-devices-on' },
);
if (viewerDevices) {
  viewerDevices.addEventListener('click', () => viewerDevicePill.sync(false));
  const viewerObs = typeof MutationObserver === 'function'
    ? new MutationObserver(() => {
        if (projectDialog.open) viewerDevicePill.sync(true);
      })
    : null;
  viewerObs?.observe(projectDialog, { attributes: true, attributeFilter: ['open'] });
}

initNavShell(document, {
  onSelectCategory: category => {
    if (category === 'all' || Object.hasOwn(CATEGORY_LABELS, category)) {
      state.category = category;
      render({ flip: true });
    }
  },
});
initThemeSync(document, {
  onThemeChange: (_mode, instant) => footerThemePill.sync(instant),
});
initOffscreenScenes(document);
initDisclosures(document);
initAboutDialog(document);
initHeroChips(document);
initBentoReveal(document);
initScrollSpotlight(document, {
  onLaunchProject: (id, trigger) => openProjectById(id, trigger),
});
loadProjects();
