import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import {
  computeScrollProgress,
  computeStageEdge,
  initAboutDialog,
  initNavShell,
  initThemeSync,
  resolveDialogStep,
} from '../assets/page-shell.mjs';
import { formatHeroChipLabel, nextDeviceState, SPOTLIGHT_ITEMS } from '../assets/motion-scenes.mjs';

function stripCssCommentsAndStrings(css) {
  return css.replace(/\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g, '');
}

class MiniElement extends EventTarget {
  constructor(tagName = 'DIV') {
    super();
    this.tagName = tagName.toUpperCase();
    this.dataset = {};
    this.style = {};
    this.attributes = new Map();
    this.children = [];
    this.classNames = new Set();
    this.isConnected = true;
    this.open = false;
    this.inert = false;
    this.offsetHeight = 120;
    this.offsetWidth = 300;
    this.classList = {
      add: (...names) => names.forEach(n => this.classNames.add(n)),
      remove: (...names) => names.forEach(n => this.classNames.delete(n)),
      toggle: (name, force) => {
        const has = force === undefined ? !this.classNames.has(name) : Boolean(force);
        if (has) this.classNames.add(name);
        else this.classNames.delete(name);
        return has;
      },
      contains: name => this.classNames.has(name),
    };
  }
  setAttribute(k, v) { this.attributes.set(k, String(v)); }
  getAttribute(k) { return this.attributes.get(k) ?? null; }
  hasAttribute(k) { return this.attributes.has(k); }
  removeAttribute(k) { this.attributes.delete(k); }
  toggleAttribute(k, force) {
    const on = force === undefined ? !this.attributes.has(k) : Boolean(force);
    if (on) this.attributes.set(k, '');
    else this.attributes.delete(k);
    return on;
  }
  contains(node) { return node === this || this.children.some(child => child.contains?.(node)); }
  closest() { return null; }
  querySelector() { return null; }
  querySelectorAll() { return []; }
  focus() {}
  getBoundingClientRect() { return { left: 0, top: 0, right: 300, bottom: 200, width: 300, height: 200 }; }
}

function withStubGlobals(fn) {
  const prev = {
    window: globalThis.window,
    requestAnimationFrame: globalThis.requestAnimationFrame,
    cancelAnimationFrame: globalThis.cancelAnimationFrame,
    getComputedStyle: globalThis.getComputedStyle,
    localStorage: globalThis.localStorage,
  };
  let nextRaf = 0;
  let nextTimer = 0;
  const rafs = new Map();
  const timers = new Map();
  const win = new EventTarget();
  win.scrollY = 0;
  win.innerHeight = 900;
  win.innerWidth = 600;
  win.matchMedia = () => ({ matches: false });
  win.setTimeout = cb => { const id = ++nextTimer; timers.set(id, cb); return id; };
  win.clearTimeout = id => timers.delete(id);

  globalThis.window = win;
  globalThis.requestAnimationFrame = cb => { const id = ++nextRaf; rafs.set(id, cb); return id; };
  globalThis.cancelAnimationFrame = id => rafs.delete(id);
  globalThis.getComputedStyle = () => ({ boxShadow: 'none' });
  globalThis.localStorage = { setItem() {}, getItem() { return null; } };

  const flushOneRaf = () => {
    const entries = [...rafs.entries()];
    rafs.clear();
    for (const [, cb] of entries) cb();
  };
  const flushTimers = () => {
    const entries = [...timers.entries()];
    timers.clear();
    for (const [, cb] of entries) cb();
  };

  try {
    return fn({ win, rafs, timers, flushOneRaf, flushTimers });
  } finally {
    Object.assign(globalThis, prev);
  }
}

test('computeStageEdge returns 0 while pinned inside runway and clamps to [0, 1]', () => {
  assert.equal(computeStageEdge(0, 300, 900), 0);
  assert.equal(computeStageEdge(-150, 300, 900), 0);
  assert.equal(computeStageEdge(-300, 300, 900), 0);
  assert.equal(computeStageEdge(600, 300, 900), 1);
  assert.equal(computeStageEdge(-900, 300, 900), 1);

  const midEnter = computeStageEdge(216, 300, 900);
  assert.ok(midEnter > 0.45 && midEnter < 0.55, `expected ~0.5, got ${midEnter}`);

  const midExit = computeStageEdge(-516, 300, 900);
  assert.ok(midExit > 0.45 && midExit < 0.55, `expected ~0.5, got ${midExit}`);
});

test('computeScrollProgress clamps scroll ratio cleanly across empty and tall documents', () => {
  assert.equal(computeScrollProgress(0, 1000, 1000), 0);
  assert.equal(computeScrollProgress(0, 800, 1000), 0);
  assert.equal(computeScrollProgress(0, 2000, 1000), 0);
  assert.equal(computeScrollProgress(500, 2000, 1000), 0.5);
  assert.equal(computeScrollProgress(1400, 2000, 1000), 1);
  assert.equal(computeScrollProgress(-50, 2000, 1000), 0);
});

test('resolveDialogStep computes step direction and bounds without mutating history', () => {
  const keys = ['intro', 'tips', 'arch'];
  assert.deepEqual(resolveDialogStep(keys, 'intro', 'tips'), { prevIndex: 0, nextIndex: 1, direction: 1 });
  assert.deepEqual(resolveDialogStep(keys, 'arch', 'intro'), { prevIndex: 2, nextIndex: 0, direction: -1 });
  assert.deepEqual(resolveDialogStep(keys, 'tips', 'tips'), { prevIndex: 1, nextIndex: 1, direction: 0 });
  assert.equal(resolveDialogStep(keys, 'intro', 'unknown'), null);
});

test('nextDeviceState cycles review -> work -> done -> review cleanly', () => {
  assert.equal(nextDeviceState('review'), 'work');
  assert.equal(nextDeviceState('work'), 'done');
  assert.equal(nextDeviceState('done'), 'review');
  assert.equal(nextDeviceState('other'), 'review');
});

test('formatHeroChipLabel announces current and next phrase cleanly', () => {
  assert.equal(formatHeroChipLabel('网页设计', '排版实验'), '当前：网页设计，点击切换为：排版实验');
});

test('all spotlight items map to real projects in data/projects.json with distinct devices', async () => {
  const projects = JSON.parse(await readFile(new URL('../data/projects.json', import.meta.url), 'utf8'));
  const ids = new Set(projects.map(p => p.id));
  const devices = new Set();

  assert.equal(SPOTLIGHT_ITEMS.length, 4);
  for (const item of SPOTLIGHT_ITEMS) {
    assert.ok(ids.has(item.id), `spotlight item "${item.id}" must exist in projects.json`);
    assert.ok(!devices.has(item.device), `duplicate device "${item.device}"`);
    devices.add(item.device);
  }
});

test('index.html includes Comma device hardware silhouettes and interactive spotlight action', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  for (const token of ['sh-strap', 'sh-crown', 'sh-side', 'sh-btn', 'sh-isl', 'sh-home', 'sh-cam', 'sh-base', 'data-spotlight-action']) {
    assert.match(html, new RegExp(token), `index.html should contain ${token}`);
  }
});

test('style.css and tactile-kit tokens.css have balanced braces, theme-switch guard, reduced-motion rules, and no root-relative URLs', async () => {
  for (const relPath of ['../style.css', '../demos/tactile-kit/tokens.css']) {
    const css = await readFile(new URL(relPath, import.meta.url), 'utf8');
    const stripped = stripCssCommentsAndStrings(css);
    let depth = 0;
    for (const ch of stripped) {
      if (ch === '{') depth += 1;
      else if (ch === '}') depth -= 1;
      assert.ok(depth >= 0, `unexpected closing brace in ${relPath}`);
    }
    assert.equal(depth, 0, `unclosed brace in ${relPath}`);
    assert.doesNotMatch(css, /url\(\s*['"]?\//i, `${relPath} must not contain root-relative URLs`);
    assert.match(css, /\[data-theme-switching\]/, `${relPath} must include flicker-free theme switching guard`);
    assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)/, `${relPath} must include reduced-motion guard`);
  }
  const mainCss = await readFile(new URL('../style.css', import.meta.url), 'utf8');
  assert.match(mainCss, /\.hero-ico \.is-work use/, 'style.css must disable hero spinner under reduced motion');
});

test('initAboutDialog survives ::backdrop animationend firing before dialog animationend and avoids InvalidStateError', () => {
  withStubGlobals(({ flushTimers }) => {
    const openBtn = new MiniElement('BUTTON');
    const closeBtn = new MiniElement('BUTTON');
    const txIn = new MiniElement('DIV');
    const step1 = new MiniElement('SECTION');
    step1.dataset.k = 'intro';
    const step2 = new MiniElement('SECTION');
    step2.dataset.k = 'tips';

    let showModalCalls = 0;
    const dialog = new MiniElement('DIALOG');
    dialog.showModal = () => {
      if (dialog.open) throw new Error('InvalidStateError');
      showModalCalls += 1;
      dialog.open = true;
    };
    dialog.close = () => { dialog.open = false; };
    dialog.querySelector = sel => (sel === '.tx-in' ? txIn : sel === 'section.on' ? [step1, step2].find(s => s.classList.contains('on')) : null);
    dialog.querySelectorAll = sel => (sel === 'section[data-k]' ? [step1, step2] : []);

    const doc = Object.assign(new EventTarget(), {
      activeElement: openBtn,
      querySelector: sel => (sel === '#about-dialog' ? dialog : sel === '#close-about' ? closeBtn : null),
      querySelectorAll: sel => (sel === '[data-open-about]' ? [openBtn] : []),
    });

    const destroy = initAboutDialog(doc);
    openBtn.dispatchEvent(new Event('click'));
    assert.equal(dialog.open, true);
    assert.equal(showModalCalls, 1);

    // Re-triggering open while already open must not throw InvalidStateError
    assert.doesNotThrow(() => openBtn.dispatchEvent(new Event('click')));
    assert.equal(showModalCalls, 1);

    // Closing: ::backdrop animationend fires first and must NOT remove listener or soft-lock
    closeBtn.dispatchEvent(new Event('click'));
    assert.equal(dialog.classList.contains('out'), true);
    const backdropEvent = Object.assign(new Event('animationend'), { pseudoElement: '::backdrop' });
    dialog.dispatchEvent(backdropEvent);
    assert.equal(dialog.open, true, '::backdrop animationend should not close prematurely');

    // Dialog's own animationend completes the close cleanly
    const dialogEvent = Object.assign(new Event('animationend'), { pseudoElement: '' });
    dialog.dispatchEvent(dialogEvent);
    assert.equal(dialog.open, false);
    assert.equal(dialog.classList.contains('out'), false);

    // Fallback timer closes even if animationend never fires
    openBtn.dispatchEvent(new Event('click'));
    closeBtn.dispatchEvent(new Event('click'));
    flushTimers();
    assert.equal(dialog.open, false);
    destroy();
  });
});

test('initNavShell mobile drawer excludes <dialog> siblings from inert', () => {
  withStubGlobals(() => {
    const nav = new MiniElement('HEADER');
    const menuBtn = new MiniElement('BUTTON');
    const navLinks = new MiniElement('DIV');
    const main = new MiniElement('MAIN');
    const footer = new MiniElement('FOOTER');
    const projectDialog = new MiniElement('DIALOG');
    const aboutDialog = new MiniElement('DIALOG');

    nav.querySelector = sel => (sel === '[data-nav-menu]' ? menuBtn : sel === '#site-nav-links' ? navLinks : null);
    nav.querySelectorAll = () => [];

    const doc = Object.assign(new EventTarget(), {
      documentElement: { scrollHeight: 2000 },
      body: { children: [nav, main, footer, projectDialog, aboutDialog] },
      querySelector: sel => (sel === '[data-nav]' ? nav : null),
      querySelectorAll: () => [],
    });

    const destroy = initNavShell(doc);
    menuBtn.dispatchEvent(new Event('click'));
    assert.equal(nav.hasAttribute('data-menu-open'), true);
    assert.equal(main.hasAttribute('inert'), true);
    assert.equal(footer.hasAttribute('inert'), true);
    assert.equal(projectDialog.hasAttribute('inert'), false, 'project dialog must remain interactive');
    assert.equal(aboutDialog.hasAttribute('inert'), false, 'about dialog must remain interactive');

    destroy();
    assert.equal(main.hasAttribute('inert'), false);
  });
});

test('initThemeSync cancels stale double-rAF callbacks on rapid toggling', () => {
  withStubGlobals(({ flushOneRaf }) => {
    const html = new MiniElement('HTML');
    const toggle = new MiniElement('BUTTON');
    const doc = {
      documentElement: html,
      querySelector: sel => (sel === '#theme-toggle' ? toggle : null),
      querySelectorAll: () => [],
    };
    const { applyTheme } = initThemeSync(doc);

    applyTheme('dark');
    assert.equal(html.hasAttribute('data-theme-switching'), true);
    flushOneRaf(); // first rAF ran, second rAF queued
    assert.equal(html.hasAttribute('data-theme-switching'), true);

    // Rapid second toggle must cancel the previous second rAF
    applyTheme('light');
    flushOneRaf(); // only the new first rAF should run, attribute must still be present
    assert.equal(html.hasAttribute('data-theme-switching'), true);
    flushOneRaf(); // now the new second rAF runs and clears the attribute
    assert.equal(html.hasAttribute('data-theme-switching'), false);
  });
});
