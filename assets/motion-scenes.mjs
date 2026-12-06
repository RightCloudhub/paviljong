/**
 * Comma Tactile UI — Motion & Interactive Choreography
 * Provides clip-path sliding pills, hero inline width-morph & vertical text roll,
 * scroll-linked --edge clip-path spotlight stage with device shell morphing,
 * and FLIP + double-rAF card transitions.
 */

import { computeStageEdge, isReducedMotion } from './page-shell.mjs';

const HERO_PHRASES = Object.freeze({
  a: ['网页设计', '排版实验', '比例画布'],
  b: ['交互实验', '物理手势', '昼夜时间轴'],
  c: ['日常工具', '热敏小票', '专注时钟'],
});

const HERO_STATES = Object.freeze({
  a: ['done', 'done', 'review'],
  b: ['review', 'done', 'work'],
  c: ['work', 'review', 'done'],
});

const DEVICE_STATE_SEQUENCE = Object.freeze(['review', 'work', 'done']);

const DEVICE_STATE_BADGES = Object.freeze({
  review: '待确认',
  work: '执行中',
  done: '已完成',
});

const DEVICE_ACTION_LABELS = Object.freeze({
  review: '确认交付',
  work: '同步中…',
  done: '已确认',
});

export function nextDeviceState(current) {
  const index = DEVICE_STATE_SEQUENCE.indexOf(current);
  if (index < 0) return DEVICE_STATE_SEQUENCE[0];
  return DEVICE_STATE_SEQUENCE[(index + 1) % DEVICE_STATE_SEQUENCE.length];
}

export function formatHeroChipLabel(current, next) {
  return `当前：${current}，点击切换为：${next}`;
}

export const SPOTLIGHT_ITEMS = Object.freeze([
  {
    id: 'focus',
    device: 'watch',
    label: '腕表 · 专注时钟',
    tag: '25:00 番茄节律',
    title: '专注时钟',
    summary: '在腕表般紧凑的圆润表壳中，保留清晰的数字倒计时与呼吸感节奏。',
    state: 'work',
    badge: '进行中',
  },
  {
    id: 'tactile-handoff',
    device: 'phone',
    label: '手机 · 跨设备接力',
    tag: '审批状态机',
    title: '跨设备接力审批',
    summary: '单一容器平滑形变，在手表、手机、平板与电脑之间连续完成确认与交付。',
    state: 'review',
    badge: '待确认',
  },
  {
    id: 'studio',
    device: 'pad',
    label: '平板 · 空间工作室',
    tag: '编辑式留白',
    title: '空间工作室',
    summary: '关于空间、材料与网格节奏的静谧网页排版，在宽画布中舒展呼吸。',
    state: 'done',
    badge: '已就绪',
  },
  {
    id: 'palette',
    device: 'mac',
    label: '桌面 · 配色工坊',
    tag: '色彩系统生成',
    title: '配色工坊',
    summary: '一键组合高对比度色板并复制色值，为下一件网页实验提供起点。',
    state: 'done',
    badge: '可交互',
  },
]);

/**
 * Duplicate a tab row into an inverse-contrast overlay clipped with inset(...).
 */
export function createClipPill(
  container,
  itemSelector = '.filter-button',
  activeSelector = '.is-active',
  { pillClass = 'pv-tabs-on', enableArrows = true } = {},
) {
  if (!container || typeof container.cloneNode !== 'function') return { sync: () => {}, destroy: () => {} };
  const buttons = [...container.querySelectorAll(`:scope > ${itemSelector}`)];
  if (!buttons.length) return { sync: () => {}, destroy: () => {} };

  container.classList.add('has-pill');
  const overlay = container.cloneNode(true);
  overlay.removeAttribute('id');
  overlay.removeAttribute('role');
  overlay.removeAttribute('aria-label');
  overlay.className = `${container.className} ${pillClass} jump`;
  overlay.setAttribute('aria-hidden', 'true');
  for (const btn of overlay.querySelectorAll('button')) {
    btn.tabIndex = -1;
    btn.classList.remove('is-active');
    btn.removeAttribute('id');
    btn.removeAttribute('aria-pressed');
    btn.removeAttribute('data-category');
    btn.removeAttribute('data-spotlight');
    btn.removeAttribute('data-theme-choice');
    btn.removeAttribute('data-viewer-device');
  }

  container.append(overlay);
  let destroyed = false;

  const syncMirroredText = () => {
    const srcNodes = container.querySelectorAll(`:scope > ${itemSelector} [data-count]`);
    const dstNodes = overlay.querySelectorAll('[data-count]');
    srcNodes.forEach((node, idx) => {
      if (dstNodes[idx]) dstNodes[idx].textContent = node.textContent;
    });
  };

  const place = (instant = false) => {
    if (destroyed) return;
    syncMirroredText();
    const active = container.querySelector(`:scope > ${itemSelector}${activeSelector}`) || buttons[0];
    if (!active) return;

    const shouldJump = instant || isReducedMotion();
    if (shouldJump) overlay.classList.add('jump');

    const w = container.clientWidth;
    const h = container.clientHeight;
    if (w > 0 && h > 0) {
      const top = active.offsetTop;
      const left = active.offsetLeft;
      const right = Math.max(0, w - (left + active.offsetWidth));
      const bottom = Math.max(0, h - (top + active.offsetHeight));
      overlay.style.clipPath = `inset(${top}px ${right}px ${bottom}px ${left}px round 999px)`;
    }

    if (shouldJump) {
      overlay.offsetWidth;
      overlay.classList.remove('jump');
    }
  };

  const onKeydown = event => {
    if (!enableArrows) return;
    const idx = buttons.indexOf(event.target);
    if (idx < 0) return;
    let nextIdx = -1;
    if (event.key === 'ArrowRight') nextIdx = (idx + 1) % buttons.length;
    else if (event.key === 'ArrowLeft') nextIdx = (idx - 1 + buttons.length) % buttons.length;
    else if (event.key === 'Home') nextIdx = 0;
    else if (event.key === 'End') nextIdx = buttons.length - 1;
    if (nextIdx < 0 || nextIdx === idx) return;
    event.preventDefault();
    buttons[nextIdx].focus();
    buttons[nextIdx].click();
  };

  if (enableArrows) container.addEventListener('keydown', onKeydown);
  place(true);
  const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(() => place(true)) : null;
  observer?.observe(container);
  document.fonts?.ready.then(() => place(true));

  return {
    sync: (instant = false) => place(instant),
    destroy: () => {
      destroyed = true;
      observer?.disconnect();
      if (enableArrows) container.removeEventListener('keydown', onKeydown);
      overlay.remove();
      container.classList.remove('has-pill');
    },
  };
}

/**
 * Hero inline width-morph & vertical clip-path text roll with status icon states.
 */
export function initHeroChips(doc = document) {
  const hero = doc.querySelector('#hero');
  if (!hero) return () => {};

  const indices = { a: 0, b: 0, c: 0 };
  const timers = {};
  const cloneTimers = new Set();
  const slots = ['a', 'b', 'c'];
  let autoIdx = 0;
  let pointerPaused = false;
  let focusPaused = false;
  let userEngaged = false;
  let lineVisible = true;

  const updateAriaLabel = (chip, slot) => {
    const list = HERO_PHRASES[slot];
    if (!list) return;
    const currentText = list[indices[slot]];
    const nextText = list[(indices[slot] + 1) % list.length];
    chip.setAttribute('aria-label', formatHeroChipLabel(currentText, nextText));
  };

  const animateChipText = (chip, nextText) => {
    const wrap = chip.querySelector('.hero-cw');
    const current = wrap?.querySelector('.hero-w');
    if (!wrap || !current) return;

    const fromW = wrap.getBoundingClientRect().width;
    const clone = current.cloneNode(true);
    for (const old of wrap.querySelectorAll('.hero-old')) old.remove();
    for (const el of [wrap, current]) {
      for (const anim of el.getAnimations?.() ?? []) anim.cancel();
    }

    current.textContent = nextText;
    if (isReducedMotion() || typeof wrap.animate !== 'function') return;

    clone.classList.add('hero-old');
    clone.setAttribute('aria-hidden', 'true');
    wrap.append(clone);

    const timing = { duration: 420, easing: 'cubic-bezier(.3,.7,.1,1)' };
    const clip = 'inset(calc(50% - .645em) -.1em calc(50% - .555em) -.04em)';
    wrap.animate({ width: [`${fromW}px`, `${wrap.getBoundingClientRect().width}px`], clipPath: [clip, clip] }, timing);
    current.animate({ translate: ['0 1.02em', '0 0'] }, timing);
    clone.animate({ translate: ['0 0', '0 -1.02em'], opacity: [1, 1, 0] }, { ...timing, fill: 'forwards' });
    const tid = window.setTimeout(() => {
      cloneTimers.delete(tid);
      clone.remove();
    }, 440);
    cloneTimers.add(tid);
  };

  const advanceChip = chip => {
    const slot = chip.dataset.slot;
    if (!slot || !HERO_PHRASES[slot]) return;
    const list = HERO_PHRASES[slot];
    const nextIdx = (indices[slot] + 1) % list.length;
    indices[slot] = nextIdx;
    const targetState = HERO_STATES[slot][nextIdx];

    animateChipText(chip, list[nextIdx]);
    updateAriaLabel(chip, slot);
    window.clearTimeout(timers[slot]);
    if (isReducedMotion()) {
      chip.dataset.s = targetState;
    } else {
      chip.dataset.s = 'work';
      timers[slot] = window.setTimeout(() => {
        chip.dataset.s = targetState;
      }, 780);
    }
  };

  const cleanups = [];
  const chips = [...hero.querySelectorAll('.hero-chip')];
  for (const chip of chips) {
    if (chip.dataset.slot) updateAriaLabel(chip, chip.dataset.slot);
    const onChipClick = () => {
      userEngaged = true;
      advanceChip(chip);
    };
    chip.addEventListener('click', onChipClick);
    cleanups.push(() => chip.removeEventListener('click', onChipClick));
  }

  const heroLine = hero.querySelector('.hero-line');
  const visibilityObs = heroLine && typeof IntersectionObserver === 'function'
    ? new IntersectionObserver(entries => {
        lineVisible = entries.at(-1)?.isIntersecting ?? true;
      }, { threshold: 0.6 })
    : null;
  if (heroLine) visibilityObs?.observe(heroLine);

  const onPointerEnter = () => { pointerPaused = true; };
  const onPointerLeave = () => { pointerPaused = false; };
  const onFocusIn = () => { focusPaused = true; };
  const onFocusOut = event => {
    if (!hero.contains(event.relatedTarget)) focusPaused = false;
  };
  hero.addEventListener('pointerenter', onPointerEnter);
  hero.addEventListener('pointerleave', onPointerLeave);
  hero.addEventListener('focusin', onFocusIn);
  hero.addEventListener('focusout', onFocusOut);

  const intervalId = window.setInterval(() => {
    if (userEngaged || pointerPaused || focusPaused || !lineVisible || doc.hidden || isReducedMotion() || hero.hasAttribute('data-offscreen')) return;
    const targetSlot = slots[autoIdx % slots.length];
    autoIdx += 1;
    const chip = hero.querySelector(`.hero-chip[data-slot="${targetSlot}"]`);
    if (chip) advanceChip(chip);
  }, 3800);

  return () => {
    window.clearInterval(intervalId);
    visibilityObs?.disconnect();
    hero.removeEventListener('pointerenter', onPointerEnter);
    hero.removeEventListener('pointerleave', onPointerLeave);
    hero.removeEventListener('focusin', onFocusIn);
    hero.removeEventListener('focusout', onFocusOut);
    for (const fn of cleanups) fn();
    for (const id of Object.values(timers)) window.clearTimeout(id);
    for (const id of cloneTimers) window.clearTimeout(id);
    cloneTimers.clear();
  };
}

/**
 * Scroll-linked --edge clip-path stage + single-DOM hardware device shell morph spotlight.
 */
export function initScrollSpotlight(doc = document, { onLaunchProject } = {}) {
  const track = doc.querySelector('#spotlight-track');
  const stage = doc.querySelector('#spotlight-stage');
  const tabsWrap = doc.querySelector('#spotlight-tabs');
  const devShell = doc.querySelector('#morph-dev');
  const devScreen = doc.querySelector('#morph-scr');
  const captionBox = doc.querySelector('#spotlight-caption');
  const captionTitle = doc.querySelector('#spotlight-title');
  const captionDesc = doc.querySelector('#spotlight-summary');
  const badgeEl = doc.querySelector('#spotlight-badge');
  const badgeText = badgeEl?.querySelector('.morph-badge-text') || badgeEl;
  const actionButtons = [...(devScreen?.querySelectorAll('[data-spotlight-action]') ?? [])];
  const phoneActionBtn = devScreen?.querySelector('.mv-action-btn');
  const launchBtn = doc.querySelector('#spotlight-launch');
  if (!track || !stage || !devShell || !devScreen) return () => {};

  const tabButtons = [...(tabsWrap?.querySelectorAll('.spotlight-tab') ?? [])];
  const views = [...(devScreen.querySelectorAll('.morph-view') ?? [])];
  const pill = createClipPill(tabsWrap, '.spotlight-tab', '.is-active');
  const cleanups = [];
  let activeItem = SPOTLIGHT_ITEMS[1];
  let rafId = 0;
  let autoTimer = 0;
  let stateTimer = 0;
  let autoStopped = false;

  const stopAutoDemo = () => {
    autoStopped = true;
    window.clearTimeout(autoTimer);
  };

  const applyDeviceState = (nextState, customBadge) => {
    devScreen.dataset.s = nextState;
    if (badgeEl) badgeEl.dataset.s = nextState;
    if (badgeText) badgeText.textContent = customBadge || DEVICE_STATE_BADGES[nextState] || nextState;
    if (phoneActionBtn) phoneActionBtn.textContent = DEVICE_ACTION_LABELS[nextState] || '确认交付';
  };

  const selectSpotlight = (deviceKey, instant = false, announce = false) => {
    const next = SPOTLIGHT_ITEMS.find(item => item.device === deviceKey) || SPOTLIGHT_ITEMS[0];
    const changed = next.device !== activeItem?.device;
    activeItem = next;
    window.clearTimeout(stateTimer);

    if (instant || isReducedMotion()) devShell.classList.add('morph-set');
    devShell.dataset.d = next.device;
    devScreen.dataset.d = next.device;
    applyDeviceState(next.state, next.badge);

    for (const view of views) {
      const isCurrentView = view.classList.contains(`morph-view--${next.device}`);
      view.inert = !isCurrentView;
    }

    for (const btn of tabButtons) {
      const selected = btn.dataset.spotlight === next.device;
      btn.classList.toggle('is-active', selected);
      btn.setAttribute('aria-pressed', String(selected));
    }

    if (captionBox) captionBox.setAttribute('aria-live', announce ? 'polite' : 'off');
    if (captionTitle) captionTitle.textContent = next.title;
    if (captionDesc) captionDesc.textContent = next.summary;
    if (changed && !instant && !isReducedMotion() && typeof captionBox?.animate === 'function') {
      for (const anim of captionBox.getAnimations?.() ?? []) anim.cancel();
      captionBox.animate(
        [{ opacity: 0.25, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }],
        { duration: 300, easing: 'cubic-bezier(.22, 1, .36, 1)' },
      );
    }
    if (launchBtn) {
      launchBtn.dataset.launchProject = next.id;
      launchBtn.setAttribute('aria-label', `在预览器中打开：${next.title}`);
    }

    pill.sync(instant);
    if (instant || isReducedMotion()) {
      devShell.offsetWidth;
      devShell.classList.remove('morph-set');
    }
  };

  for (const btn of tabButtons) {
    const onTabClick = () => {
      stopAutoDemo();
      selectSpotlight(btn.dataset.spotlight, false, true);
    };
    btn.addEventListener('click', onTabClick);
    cleanups.push(() => btn.removeEventListener('click', onTabClick));
  }
  for (const actionBtn of actionButtons) {
    const onActionClick = () => {
      stopAutoDemo();
      window.clearTimeout(stateTimer);
      const current = devScreen.dataset.s || 'review';
      const target = nextDeviceState(current);
      if (isReducedMotion()) {
        applyDeviceState(target);
        return;
      }
      applyDeviceState(target);
      if (target === 'work') {
        stateTimer = window.setTimeout(() => applyDeviceState('done'), 1100);
      }
    };
    actionBtn.addEventListener('click', onActionClick);
    cleanups.push(() => actionBtn.removeEventListener('click', onActionClick));
  }
  const onLaunchClick = () => {
    stopAutoDemo();
    if (onLaunchProject && activeItem) onLaunchProject(activeItem.id, launchBtn);
  };
  launchBtn?.addEventListener('click', onLaunchClick);
  if (launchBtn) cleanups.push(() => launchBtn.removeEventListener('click', onLaunchClick));

  selectSpotlight(isReducedMotion() ? 'phone' : 'watch', true, false);

  let introObserver = null;
  if (!isReducedMotion() && typeof IntersectionObserver === 'function') {
    introObserver = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      introObserver?.disconnect();
      if (autoStopped) return;
      const queue = ['phone', 'pad', 'mac', 'phone'];
      const runNext = () => {
        if (autoStopped || !queue.length) return;
        selectSpotlight(queue.shift(), false, false);
        if (queue.length) autoTimer = window.setTimeout(runNext, 1650);
      };
      autoTimer = window.setTimeout(runNext, 1100);
    }, { threshold: 0.35 });
    introObserver.observe(stage);
  }

  const updateEdge = () => {
    rafId = 0;
    if (isReducedMotion() || window.innerHeight < 440) {
      stage.style.setProperty('--edge', '1');
      return;
    }
    const navH = Number.parseFloat(getComputedStyle(doc.documentElement).getPropertyValue('--nav-h')) || 52;
    const rect = track.getBoundingClientRect();
    const stageHeight = stage.getBoundingClientRect().height || (window.innerHeight - navH);
    const maxScroll = Math.max(0, rect.height - stageHeight);
    const edge = computeStageEdge(rect.top - navH, maxScroll, window.innerHeight);
    stage.style.setProperty('--edge', edge.toFixed(3));
  };

  const scheduleEdge = () => {
    if (!rafId) rafId = requestAnimationFrame(updateEdge);
  };

  updateEdge();
  window.addEventListener('scroll', scheduleEdge, { passive: true });
  window.addEventListener('resize', scheduleEdge, { passive: true });

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    window.clearTimeout(autoTimer);
    window.clearTimeout(stateTimer);
    introObserver?.disconnect();
    window.removeEventListener('scroll', scheduleEdge);
    window.removeEventListener('resize', scheduleEdge);
    for (const fn of cleanups) fn();
    pill.destroy();
  };
}

/**
 * Scroll-triggered double-rAF staggered reveal for asymmetric Bento cards.
 */
export function initBentoReveal(doc = document) {
  const bento = doc.querySelector('#bento .bento');
  if (!bento) return () => {};
  const cells = [...bento.querySelectorAll('.cell')];
  if (!cells.length) return () => {};

  if (isReducedMotion() || typeof IntersectionObserver !== 'function') {
    cells.forEach(cell => cell.classList.add('is-revealed'));
    return () => {};
  }

  cells.forEach((cell, index) => {
    cell.classList.add('cell-arm');
    cell.style.transitionDelay = `${index * 65}ms`;
  });

  let raf1 = 0;
  let raf2 = 0;
  let clearTimer = 0;

  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    bento.offsetWidth;
    raf1 = requestAnimationFrame(() => {
      raf1 = 0;
      raf2 = requestAnimationFrame(() => {
        raf2 = 0;
        cells.forEach(cell => {
          cell.classList.remove('cell-arm');
          cell.classList.add('is-revealed');
        });
        clearTimer = window.setTimeout(() => {
          clearTimer = 0;
          cells.forEach(cell => cell.style.removeProperty('transition-delay'));
        }, 720);
      });
    });
  }, { threshold: 0.14 });

  observer.observe(bento);
  return () => {
    observer.disconnect();
    if (raf1) cancelAnimationFrame(raf1);
    if (raf2) cancelAnimationFrame(raf2);
    if (clearTimer) window.clearTimeout(clearTimer);
    cells.forEach(cell => {
      cell.classList.remove('cell-arm');
      cell.classList.add('is-revealed');
      cell.style.removeProperty('transition-delay');
    });
  };
}

/**
 * Capture visible card bounds before a DOM reorder or filter update.
 */
export function captureCardRects(cardMap) {
  const rects = new Map();
  if (isReducedMotion()) return rects;
  for (const [id, { card }] of cardMap) {
    if (!card.hidden) rects.set(id, card.getBoundingClientRect());
  }
  return rects;
}

/**
 * Animate surviving cards from previous rects to their new layout positions via FLIP.
 */
export function animateGridFlip(cardMap, beforeRects) {
  if (isReducedMotion() || !beforeRects.size) return;
  for (const [id, { card }] of cardMap) {
    if (card.hidden || typeof card.animate !== 'function') continue;
    for (const anim of card.getAnimations?.() ?? []) anim.cancel();
    const prev = beforeRects.get(id);
    if (!prev) {
      card.animate(
        [{ opacity: 0, transform: 'translateY(12px) scale(.985)' }, { opacity: 1, transform: 'none' }],
        { duration: 360, easing: 'cubic-bezier(.22, 1, .36, 1)' },
      );
      continue;
    }
    const next = card.getBoundingClientRect();
    const dx = prev.left - next.left;
    const dy = prev.top - next.top;
    if (Math.abs(dx) < 1 && Math.abs(dy) < 1) continue;
    card.animate(
      [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }],
      { duration: 420, easing: 'cubic-bezier(.32, .72, 0, 1)' },
    );
  }
}

/**
 * Double-rAF entrance arming for initial card stagger reveal.
 */
export function revealCardsWithDoubleRAF(grid, cardNodes) {
  if (isReducedMotion() || !cardNodes.length) return;
  const capped = cardNodes.slice(0, 9);
  capped.forEach((card, index) => {
    card.classList.add('card-arm');
    card.style.transitionDelay = `${index * 36}ms`;
  });
  grid.offsetWidth;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      capped.forEach(card => card.classList.remove('card-arm'));
      window.setTimeout(() => {
        capped.forEach(card => card.style.removeProperty('transition-delay'));
      }, 540);
    });
  });
}
