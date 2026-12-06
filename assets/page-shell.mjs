/**
 * Comma Tactile UI — Page Shell Controller
 * Handles sticky frosted nav, hover-bridged dropdowns, mobile drawer with inert,
 * offscreen scene pausing, flicker-free theme switching, interruptible WAAPI
 * disclosures, and multi-step .txd modal transitions.
 */

const THEME_STORAGE_KEY = 'paviljong-theme';
const NAV_SCROLL_THRESHOLD = 4;
const DROPDOWN_CLOSE_DELAY_MS = 120;

export function isReducedMotion(win = window) {
  return Boolean(win.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
}

/**
 * Compute normalized edge inset (0 while pinned, 1 outside runway) for a scroll stage.
 */
export function computeStageEdge(rectTop, maxScroll, viewportHeight) {
  const fadeDist = Math.max(1, viewportHeight * 0.48);
  const clamp01 = value => Math.min(1, Math.max(0, value));
  if (maxScroll <= 0) return clamp01(Math.abs(rectTop) / fadeDist);
  const enterEdge = clamp01(rectTop / fadeDist);
  const exitEdge = clamp01((-rectTop - maxScroll) / fadeDist);
  return Math.max(enterEdge, exitEdge);
}

/**
 * Compute normalized reading progress [0, 1] for the sticky nav progress hairline.
 */
export function computeScrollProgress(scrollY, scrollHeight, viewportHeight) {
  const maxScroll = scrollHeight - viewportHeight;
  if (!Number.isFinite(maxScroll) || maxScroll <= 0) return 0;
  return Math.min(1, Math.max(0, scrollY / maxScroll));
}

/**
 * Resolve indices and slide direction (+1 forward, -1 backward, 0 same) between modal steps.
 */
export function resolveDialogStep(stepKeys, currentKey, targetKey) {
  const nextIndex = stepKeys.indexOf(targetKey);
  if (nextIndex < 0) return null;
  const prevIndex = stepKeys.indexOf(currentKey);
  const direction = prevIndex < 0 || prevIndex === nextIndex
    ? 0
    : nextIndex > prevIndex ? 1 : -1;
  return { prevIndex, nextIndex, direction };
}

export function initNavShell(doc = document, { onSelectCategory } = {}) {
  const nav = doc.querySelector('[data-nav]');
  if (!nav) return () => {};
  const cleanups = [];
  const progressBar = nav.querySelector('#nav-progress');
  let scrollRaf = 0;

  const updateScrollChrome = () => {
    scrollRaf = 0;
    const y = window.scrollY;
    nav.classList.toggle('is-scrolled', y > NAV_SCROLL_THRESHOLD);
    if (progressBar) {
      const ratio = computeScrollProgress(y, doc.documentElement.scrollHeight, window.innerHeight);
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
      progressBar.style.opacity = y > NAV_SCROLL_THRESHOLD ? '1' : '0';
    }
  };
  const onScroll = () => {
    if (!scrollRaf) scrollRaf = requestAnimationFrame(updateScrollChrome);
  };
  updateScrollChrome();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  cleanups.push(() => {
    if (scrollRaf) cancelAnimationFrame(scrollRaf);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
  });

  const navMovesRaf = requestAnimationFrame(() => {
    getComputedStyle(nav).boxShadow;
    nav.setAttribute('data-moves', '');
  });
  cleanups.push(() => cancelAnimationFrame(navMovesRaf));

  const closers = [];
  for (const group of nav.querySelectorAll('[data-nav-group]')) {
    const trigger = group.querySelector('.nav-group-trigger');
    const menuItems = [...group.querySelectorAll('.nav-group-menu a, .nav-group-menu button')];
    if (!trigger) continue;
    let closeTimer = 0;

    const setOpen = open => {
      window.clearTimeout(closeTimer);
      if (open) closers.forEach(closeOther => closeOther(group));
      group.toggleAttribute('data-open', open);
      trigger.setAttribute('aria-expanded', String(open));
    };

    closers.push((except, restoreFocus = false) => {
      if (except !== group && group.hasAttribute('data-open')) {
        const hadFocus = group.contains(doc.activeElement);
        setOpen(false);
        if (restoreFocus && hadFocus) trigger.focus({ preventScroll: true });
      }
    });

    const onEnter = event => {
      if (event.pointerType === 'mouse') setOpen(true);
    };
    const onLeave = event => {
      if (event.pointerType === 'mouse') {
        closeTimer = window.setTimeout(() => setOpen(false), DROPDOWN_CLOSE_DELAY_MS);
      }
    };
    const onTriggerClick = event => {
      event.preventDefault();
      setOpen(!group.hasAttribute('data-open'));
    };
    const onFocusOut = event => {
      if (group.hasAttribute('data-open') && !group.contains(event.relatedTarget)) {
        setOpen(false);
      }
    };
    const onGroupKeydown = event => {
      if (!menuItems.length) return;
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        if (!group.hasAttribute('data-open')) {
          setOpen(true);
          menuItems[0]?.focus();
          return;
        }
        const idx = menuItems.indexOf(doc.activeElement);
        menuItems[(idx + 1) % menuItems.length]?.focus();
      } else if (event.key === 'ArrowUp' && group.hasAttribute('data-open')) {
        event.preventDefault();
        const idx = menuItems.indexOf(doc.activeElement);
        menuItems[(idx <= 0 ? menuItems.length : idx) - 1]?.focus();
      } else if (event.key === 'Home' && group.hasAttribute('data-open')) {
        event.preventDefault();
        menuItems[0]?.focus();
      } else if (event.key === 'End' && group.hasAttribute('data-open')) {
        event.preventDefault();
        menuItems[menuItems.length - 1]?.focus();
      }
    };
    const onOutsidePointer = event => {
      if (group.hasAttribute('data-open') && !group.contains(event.target)) setOpen(false);
    };

    group.addEventListener('pointerenter', onEnter);
    group.addEventListener('pointerleave', onLeave);
    group.addEventListener('focusout', onFocusOut);
    group.addEventListener('keydown', onGroupKeydown);
    trigger.addEventListener('click', onTriggerClick);
    doc.addEventListener('pointerdown', onOutsidePointer);
    cleanups.push(() => {
      window.clearTimeout(closeTimer);
      group.removeEventListener('pointerenter', onEnter);
      group.removeEventListener('pointerleave', onLeave);
      group.removeEventListener('focusout', onFocusOut);
      group.removeEventListener('keydown', onGroupKeydown);
      trigger.removeEventListener('click', onTriggerClick);
      doc.removeEventListener('pointerdown', onOutsidePointer);
    });
  }

  const menuBtn = nav.querySelector('[data-nav-menu]');
  const navLinks = nav.querySelector('#site-nav-links');
  let setMenuOpen = () => {};

  if (menuBtn && navLinks) {
    let inertSiblings = [];
    setMenuOpen = open => {
      const currentlyOpen = nav.hasAttribute('data-menu-open');
      if (open === currentlyOpen) return;
      nav.toggleAttribute('data-menu-open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      if (open) {
        inertSiblings = [...doc.body.children].filter(
          el => el !== nav && !el.contains(nav) && el.tagName?.toUpperCase() !== 'DIALOG',
        );
      }
      for (const sibling of inertSiblings) sibling.toggleAttribute('inert', open);
      if (!open) inertSiblings = [];
    };

    const onMenuToggle = () => setMenuOpen(!nav.hasAttribute('data-menu-open'));
    const onNavCaptureClick = event => {
      if (!nav.hasAttribute('data-menu-open')) return;
      if (event.target?.closest?.('a, [data-open-about], [data-open-random]')) {
        setMenuOpen(false);
      }
    };
    const onResize = () => {
      if (window.innerWidth > 860 && nav.hasAttribute('data-menu-open')) setMenuOpen(false);
    };

    menuBtn.addEventListener('click', onMenuToggle);
    nav.addEventListener('click', onNavCaptureClick, true);
    window.addEventListener('resize', onResize, { passive: true });
    cleanups.push(() => {
      setMenuOpen(false);
      menuBtn.removeEventListener('click', onMenuToggle);
      nav.removeEventListener('click', onNavCaptureClick, true);
      window.removeEventListener('resize', onResize);
    });
  }

  const onEscape = event => {
    if (event.key !== 'Escape') return;
    closers.forEach(close => close(null, true));
    if (nav.hasAttribute('data-menu-open')) {
      setMenuOpen(false);
      menuBtn?.focus({ preventScroll: true });
    }
  };
  doc.addEventListener('keydown', onEscape);
  cleanups.push(() => doc.removeEventListener('keydown', onEscape));

  for (const catLink of doc.querySelectorAll('[data-nav-category], [data-footer-category]')) {
    const onCatClick = () => {
      const category = catLink.dataset.navCategory || catLink.dataset.footerCategory;
      if (category && onSelectCategory) onSelectCategory(category);
      closers.forEach(close => close(null));
      setMenuOpen(false);
    };
    catLink.addEventListener('click', onCatClick);
    cleanups.push(() => catLink.removeEventListener('click', onCatClick));
  }

  /* Scroll-spy for top-level section nav links */
  const spyLinks = [...nav.querySelectorAll('.nav-links > a[href^="#"]')];
  const spyTargets = spyLinks
    .map(link => ({ link, section: doc.querySelector(link.getAttribute('href')) }))
    .filter(item => item.section);

  if (spyTargets.length && typeof IntersectionObserver === 'function') {
    const visibleMap = new Map();
    const setActiveLink = activeLink => {
      for (const { link } of spyTargets) {
        const isCurrent = link === activeLink;
        link.classList.toggle('is-current', isCurrent);
        if (isCurrent) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
      }
    };
    const spyObs = new IntersectionObserver(entries => {
      for (const entry of entries) {
        visibleMap.set(entry.target, entry.isIntersecting ? entry.intersectionRatio : 0);
      }
      let best = null;
      let bestRatio = 0;
      for (const item of spyTargets) {
        const ratio = visibleMap.get(item.section) || 0;
        if (ratio > bestRatio) {
          bestRatio = ratio;
          best = item.link;
        }
      }
      if (best) setActiveLink(best);
    }, { rootMargin: '-20% 0px -55% 0px', threshold: [0, 0.15, 0.4, 0.7] });

    for (const { section } of spyTargets) spyObs.observe(section);
    cleanups.push(() => spyObs.disconnect());
  }

  return () => {
    for (const fn of cleanups) fn();
  };
}

export function initThemeSync(doc = document, { onThemeChange } = {}) {
  const html = doc.documentElement;
  const themeToggle = doc.querySelector('#theme-toggle');
  const themeButtons = [...doc.querySelectorAll('[data-theme-choice]')];
  const metaTheme = doc.querySelector('meta[name="theme-color"]');
  let switchRaf1 = 0;
  let switchRaf2 = 0;

  const syncUI = (instant = false) => {
    const isDark = html.dataset.theme === 'dark';
    const mode = isDark ? 'dark' : 'light';
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', String(isDark));
      themeToggle.setAttribute('aria-label', isDark ? '切换到浅色主题' : '切换到深色主题');
    }
    for (const button of themeButtons) {
      const selected = button.dataset.themeChoice === mode;
      button.classList.toggle('is-active', selected);
      button.setAttribute('aria-pressed', String(selected));
    }
    if (metaTheme) metaTheme.content = isDark ? '#000000' : '#ffffff';
    onThemeChange?.(mode, instant);
  };

  const applyTheme = theme => {
    const next = theme === 'dark' ? 'dark' : 'light';
    if (switchRaf1) cancelAnimationFrame(switchRaf1);
    if (switchRaf2) cancelAnimationFrame(switchRaf2);
    switchRaf1 = 0;
    switchRaf2 = 0;

    html.setAttribute('data-theme-switching', '');
    html.dataset.theme = next;
    html.offsetWidth;
    try { localStorage.setItem(THEME_STORAGE_KEY, next); } catch {}
    syncUI(false);
    switchRaf1 = requestAnimationFrame(() => {
      switchRaf1 = 0;
      switchRaf2 = requestAnimationFrame(() => {
        switchRaf2 = 0;
        html.removeAttribute('data-theme-switching');
      });
    });
  };

  themeToggle?.addEventListener('click', () => {
    applyTheme(html.dataset.theme === 'dark' ? 'light' : 'dark');
  });
  for (const button of themeButtons) {
    button.addEventListener('click', () => applyTheme(button.dataset.themeChoice));
  }
  syncUI(true);
  return { applyTheme, syncUI };
}

export function initOffscreenScenes(doc = document) {
  const scenes = [...doc.querySelectorAll('[data-scene]')];
  if (!scenes.length || typeof IntersectionObserver !== 'function') return () => {};

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      entry.target.toggleAttribute('data-offscreen', !entry.isIntersecting);
    }
  });
  for (const scene of scenes) observer.observe(scene);
  return () => observer.disconnect();
}

export function initDisclosures(doc = document) {
  const easeOpen = { duration: 300, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' };
  const easeClose = { duration: 200, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' };
  const easeTextIn = { duration: 240, delay: 40, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' };
  const easeTextOut = { duration: 120, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' };
  const cleanups = [];

  for (const details of doc.querySelectorAll('details[data-disclosure]')) {
    const summary = details.querySelector('summary');
    const body = details.querySelector('[data-disclosure-body]');
    const inner = body?.firstElementChild;
    if (!summary || !body || !inner) continue;

    let hAnim;
    let tAnim;
    let isOpen = details.open;
    details.dataset.state = isOpen ? 'open' : 'closed';

    const onToggle = () => {
      if (hAnim) return;
      isOpen = details.open;
      details.dataset.state = isOpen ? 'open' : 'closed';
    };

    const onClick = event => {
      if (isReducedMotion() || typeof body.animate !== 'function') return;
      event.preventDefault();
      isOpen = !isOpen;
      details.dataset.state = isOpen ? 'open' : 'closed';

      const curH = details.open ? body.getBoundingClientRect().height : 0;
      const computed = getComputedStyle(inner);
      const fromText = tAnim
        ? { opacity: computed.opacity, transform: computed.transform }
        : curH === 0
          ? { opacity: '0', transform: 'translateY(-4px)' }
          : { opacity: '1', transform: 'none' };

      hAnim?.cancel();
      tAnim?.cancel();

      if (isOpen) {
        details.open = true;
        hAnim = body.animate([{ height: `${curH}px` }, { height: `${body.scrollHeight}px` }], easeOpen);
        tAnim = inner.animate([fromText, { opacity: 1, transform: 'none' }], {
          ...easeTextIn,
          delay: curH === 0 ? easeTextIn.delay : 0,
          fill: 'backwards',
        });
      } else {
        hAnim = body.animate([{ height: `${curH}px` }, { height: '0px' }], { ...easeClose, fill: 'forwards' });
        tAnim = inner.animate([fromText, { opacity: 0, transform: 'translateY(-4px)' }], { ...easeTextOut, fill: 'forwards' });
      }

      const activeH = hAnim;
      const activeT = tAnim;
      activeH.onfinish = () => {
        if (!isOpen) details.open = false;
        activeH.cancel();
        activeT.cancel();
        if (hAnim === activeH) hAnim = undefined;
        if (tAnim === activeT) tAnim = undefined;
      };
    };

    details.addEventListener('toggle', onToggle);
    summary.addEventListener('click', onClick);
    cleanups.push(() => {
      hAnim?.cancel();
      tAnim?.cancel();
      details.removeEventListener('toggle', onToggle);
      summary.removeEventListener('click', onClick);
    });
  }

  return () => {
    for (const fn of cleanups) fn();
  };
}

export function initAboutDialog(doc = document) {
  const dialog = doc.querySelector('#about-dialog');
  if (!dialog) return () => {};
  const txIn = dialog.querySelector('.tx-in');
  const steps = [...dialog.querySelectorAll('section[data-k]')];
  const stepKeys = steps.map(step => step.dataset.k);
  const dots = [...dialog.querySelectorAll('[data-tx-dot]')];
  const openTriggers = [...doc.querySelectorAll('[data-open-about]')];
  const closeTopBtn = doc.querySelector('#close-about');
  const backBtn = dialog.querySelector('.tx-b');
  const nextButtons = [...dialog.querySelectorAll('[data-tx-next]')];
  const closeStepButtons = [...dialog.querySelectorAll('[data-tx-close]')];
  const cleanups = [];
  let historyStack = [];
  let opener = null;
  let closeFallbackTimer = 0;
  let activeCloseEnd = null;

  const cancelPendingClose = () => {
    if (closeFallbackTimer) {
      window.clearTimeout(closeFallbackTimer);
      closeFallbackTimer = 0;
    }
    if (activeCloseEnd) {
      dialog.removeEventListener('animationend', activeCloseEnd);
      activeCloseEnd = null;
    }
    dialog.classList.remove('out');
  };

  const syncHeight = () => {
    const active = dialog.querySelector('section.on');
    if (active && txIn) txIn.style.height = `${active.offsetHeight}px`;
  };

  const goStep = (key, isBack = false, moveFocus = false) => {
    const currentKey = steps.find(step => step.classList.contains('on'))?.dataset.k ?? '';
    const resolved = resolveDialogStep(stepKeys, currentKey, key);
    if (!resolved) return;

    const { nextIndex, direction } = resolved;
    steps.forEach((step, idx) => {
      step.classList.toggle('on', idx === nextIndex);
      step.classList.toggle('past', idx < nextIndex);
      step.inert = idx !== nextIndex;
    });
    dots.forEach(dot => {
      dot.classList.toggle('is-active', dot.dataset.txDot === key);
      dot.setAttribute('aria-current', dot.dataset.txDot === key ? 'step' : 'false');
    });

    if (!isBack && direction > 0 && currentKey) {
      historyStack = [...historyStack, currentKey];
    } else if (!isBack && direction < 0) {
      historyStack = stepKeys.slice(0, nextIndex);
    }
    dialog.dataset.k = key;
    syncHeight();

    if (moveFocus) {
      const targetStep = steps[nextIndex];
      const focusable = targetStep?.querySelector('button, a[href], [tabindex]:not([tabindex="-1"])') || closeTopBtn;
      focusable?.focus({ preventScroll: true });
    }
  };

  const openAbout = trigger => {
    if (typeof dialog.showModal !== 'function') return;
    cancelPendingClose();
    if (!dialog.open) opener = trigger || doc.activeElement;
    historyStack = [];
    steps.forEach(step => step.classList.remove('on', 'past'));
    if (txIn) txIn.style.transition = 'none';
    if (!dialog.open) dialog.showModal();
    goStep('intro', false, true);
    if (txIn) {
      txIn.offsetHeight;
      txIn.style.transition = '';
    }
  };

  const finishClose = () => {
    cancelPendingClose();
    if (dialog.open) dialog.close();
    if (opener?.isConnected) opener.focus({ preventScroll: true });
    opener = null;
  };

  const closeAbout = () => {
    if (!dialog.open || dialog.classList.contains('out')) return;
    if (isReducedMotion()) {
      finishClose();
      return;
    }
    dialog.classList.add('out');
    activeCloseEnd = event => {
      if (event.target === dialog && !event.pseudoElement) finishClose();
    };
    dialog.addEventListener('animationend', activeCloseEnd);
    closeFallbackTimer = window.setTimeout(finishClose, 280);
  };

  const listen = (target, type, handler, opts) => {
    if (!target) return;
    target.addEventListener(type, handler, opts);
    cleanups.push(() => target.removeEventListener(type, handler, opts));
  };

  for (const button of openTriggers) {
    listen(button, 'click', () => openAbout(button));
  }
  listen(closeTopBtn, 'click', closeAbout);
  listen(backBtn, 'click', () => {
    const prevKey = historyStack.at(-1) || stepKeys[Math.max(0, stepKeys.indexOf(dialog.dataset.k) - 1)] || 'intro';
    historyStack = historyStack.slice(0, -1);
    goStep(prevKey, true, true);
  });
  for (const nextBtn of nextButtons) {
    listen(nextBtn, 'click', () => goStep(nextBtn.dataset.txNext, false, true));
  }
  for (const dot of dots) {
    listen(dot, 'click', () => {
      const key = dot.dataset.txDot;
      if (key && key !== dialog.dataset.k) goStep(key, false, false);
    });
  }
  for (const closeBtn of closeStepButtons) {
    listen(closeBtn, 'click', closeAbout);
  }
  listen(dialog, 'keydown', event => {
    if (!dialog.open || (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft')) return;
    const currentIdx = stepKeys.indexOf(dialog.dataset.k);
    if (currentIdx < 0) return;
    const nextIdx = event.key === 'ArrowRight'
      ? Math.min(stepKeys.length - 1, currentIdx + 1)
      : Math.max(0, currentIdx - 1);
    if (nextIdx !== currentIdx) {
      event.preventDefault();
      goStep(stepKeys[nextIdx], nextIdx < currentIdx, true);
    }
  });
  listen(dialog, 'cancel', event => {
    event.preventDefault();
    closeAbout();
  });
  listen(dialog, 'click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    const outside = event.clientX < rect.left || event.clientX > rect.right
      || event.clientY < rect.top || event.clientY > rect.bottom;
    if (outside) closeAbout();
  });

  const onResize = () => {
    if (dialog.open) syncHeight();
  };
  listen(window, 'resize', onResize, { passive: true });
  return () => {
    cancelPendingClose();
    for (const fn of cleanups) fn();
  };
}
