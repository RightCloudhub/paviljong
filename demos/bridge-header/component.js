(function (root) {
  'use strict';
  const kit = (root.BridgeKit = root.BridgeKit || {});

  const DEFAULT_LINKS = [
    { label: 'Blog', href: '#blog', active: false },
    { label: 'Pricing', href: '#pricing', active: false },
  ];

  function createBurgerSvg(open) {
    if (open) {
      return `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        <path d="M6 18L18 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 7H20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <path d="M4 12H20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <path d="M4 17H20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    </svg>`;
  }

  /**
   * Mounts Bridge's Adaptive Mix-Blend Header with 3-layer progressive blur mask
   * and floating mobile glass sheet.
   */
  function mountBridgeHeader(container, options = {}) {
    const {
      brandName = 'Bridge',
      links = DEFAULT_LINKS,
      ctaLabel = 'Join Waitlist',
      ctaHref = '#waitlist',
      position = 'sticky',
      hideOnSelector = null,
      hideThreshold = 0.35,
      forceMobile = false,
      onNavigate = null,
      onCtaClick = null,
    } = options;

    const esc = kit.escapeHtml;
    const safeUrl = kit.safeHref || ((u) => u);
    const sheetId = kit.nextUid ? kit.nextUid('bridge-mobile-sheet') : 'bridge-mobile-sheet';
    const safeCtaHref = safeUrl(ctaHref, '#waitlist');
    const navItemsHtml = links
      .map(
        (item, idx) =>
          `<a class="bh-nav-link" href="${esc(safeUrl(item.href))}" data-nav-index="${idx}"${
            item.active ? ' aria-current="page"' : ''
          }>${esc(item.label)}</a>`,
      )
      .join('');

    const sheetItemsHtml = links
      .map(
        (item, idx) =>
          `<a class="bh-sheet-link" href="${esc(safeUrl(item.href))}" data-nav-index="${idx}"${
            item.active ? ' aria-current="page"' : ''
          }>${esc(item.label)}</a>`,
      )
      .join('');

    const rootEl = document.createElement('div');
    rootEl.className = `bh-root bh-root--${position}`;
    rootEl.dataset.menuOpen = 'false';
    rootEl.dataset.hidden = 'false';
    if (forceMobile) rootEl.dataset.forceMobile = 'true';

    rootEl.innerHTML = `
      <div class="bh-mask" aria-hidden="true">
        <div class="bh-mask-layer bh-mask-layer--1"></div>
        <div class="bh-mask-layer bh-mask-layer--2"></div>
        <div class="bh-mask-layer bh-mask-layer--3"></div>
      </div>

      <div class="bh-layer bh-layer--blend" role="banner">
        <div class="bh-inner">
          <a class="bh-logo" href="#top" aria-label="${esc(brandName)} Home">
            ${kit.BRIDGE_BRAND_MARK_SVG}
            <span class="bh-logo-text">${esc(brandName)}</span>
          </a>
          <nav class="bh-nav" aria-label="主导航">${navItemsHtml}</nav>
          <div class="bh-actions">
            <button type="button" class="bh-menu-btn" data-menu-toggle="open" aria-label="打开菜单" aria-expanded="false" aria-controls="${esc(sheetId)}">
              ${createBurgerSvg(false)}
            </button>
          </div>
        </div>
      </div>

      <div class="bh-layer bh-layer--overlay">
        <div class="bh-inner">
          <div aria-hidden="true"></div>
          <div aria-hidden="true"></div>
          <div class="bh-actions">
            <a class="bh-cta bh-cta-desktop" href="${esc(safeCtaHref)}" data-cta>${esc(ctaLabel)}</a>
            <button type="button" class="bh-menu-btn bh-menu-btn--open-state" data-menu-toggle="close" aria-label="关闭菜单" aria-expanded="false" aria-controls="${esc(sheetId)}" hidden>
              ${createBurgerSvg(true)}
            </button>
          </div>
        </div>
      </div>

      <div class="bh-scrim" data-scrim aria-hidden="true"></div>
      <div class="bh-sheet" id="${esc(sheetId)}" role="dialog" aria-modal="true" aria-label="移动端导航" aria-hidden="true" inert>
        <nav class="bh-sheet-nav" aria-label="主导航">${sheetItemsHtml}</nav>
        <div class="bh-sheet-cta-wrap">
          <a class="bh-cta bh-sheet-cta" href="${esc(safeCtaHref)}" data-cta>${esc(ctaLabel)}</a>
        </div>
      </div>
    `;

    container.replaceChildren(rootEl);

    const openBtn = rootEl.querySelector('[data-menu-toggle="open"]');
    const closeBtn = rootEl.querySelector('[data-menu-toggle="close"]');
    const scrim = rootEl.querySelector('[data-scrim]');
    const sheet = rootEl.querySelector('.bh-sheet');

    let isOpen = false;
    let isHiddenByFinal = false;

    const syncVisibility = () => {
      rootEl.dataset.hidden = String(isHiddenByFinal && !isOpen);
    };

    const setMenuOpen = (next) => {
      isOpen = Boolean(next);
      rootEl.dataset.menuOpen = String(isOpen);
      openBtn.setAttribute('aria-expanded', String(isOpen));
      closeBtn.setAttribute('aria-expanded', String(isOpen));
      openBtn.hidden = isOpen;
      closeBtn.hidden = !isOpen;
      sheet.setAttribute('aria-hidden', String(!isOpen));
      sheet.inert = !isOpen;
      syncVisibility();
      if (isOpen) {
        sheet.querySelector('a, button')?.focus();
      }
    };

    const onOpenClick = () => setMenuOpen(true);
    const onCloseClick = () => {
      setMenuOpen(false);
      openBtn.focus();
    };
    const onKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') {
        onCloseClick();
        return;
      }
      if (e.key === 'Tab') {
        const focusables = [closeBtn, ...sheet.querySelectorAll('a, button')].filter((el) => !el.hidden);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    openBtn.addEventListener('click', onOpenClick);
    closeBtn.addEventListener('click', onCloseClick);
    scrim.addEventListener('click', onCloseClick);
    document.addEventListener('keydown', onKeyDown);

    const onLinkClick = (e) => {
      const link = e.target.closest('[data-nav-index]');
      if (!link) return;
      const idx = Number(link.dataset.navIndex);
      rootEl.querySelectorAll('[data-nav-index]').forEach((el) => {
        if (Number(el.dataset.navIndex) === idx) el.setAttribute('aria-current', 'page');
        else el.removeAttribute('aria-current');
      });
      if (isOpen) setMenuOpen(false);
      if (typeof onNavigate === 'function') {
        e.preventDefault();
        onNavigate(links[idx], idx);
      }
    };

    const onCta = (e) => {
      const cta = e.target.closest('[data-cta]');
      if (!cta) return;
      if (isOpen) setMenuOpen(false);
      if (typeof onCtaClick === 'function') {
        e.preventDefault();
        onCtaClick();
      }
    };

    rootEl.addEventListener('click', onLinkClick);
    rootEl.addEventListener('click', onCta);

    let observer = null;
    if (hideOnSelector && typeof IntersectionObserver !== 'undefined') {
      let target = null;
      try {
        target = document.querySelector(hideOnSelector);
      } catch {
        target = null;
      }
      if (target) {
        observer = new IntersectionObserver(
          ([entry]) => {
            isHiddenByFinal = Boolean(entry && entry.isIntersecting && entry.intersectionRatio > hideThreshold);
            syncVisibility();
          },
          { threshold: [0, hideThreshold, 0.6] },
        );
        observer.observe(target);
      }
    }

    return {
      element: rootEl,
      setMenuOpen,
      toggleMenu: () => setMenuOpen(!isOpen),
      setForceMobile(enabled) {
        if (enabled) rootEl.dataset.forceMobile = 'true';
        else delete rootEl.dataset.forceMobile;
      },
      setHidden(hidden) {
        isHiddenByFinal = Boolean(hidden);
        syncVisibility();
      },
      destroy() {
        openBtn.removeEventListener('click', onOpenClick);
        closeBtn.removeEventListener('click', onCloseClick);
        scrim.removeEventListener('click', onCloseClick);
        document.removeEventListener('keydown', onKeyDown);
        rootEl.removeEventListener('click', onLinkClick);
        rootEl.removeEventListener('click', onCta);
        observer?.disconnect();
      },
    };
  }

  function defineBridgeHeaderElement(tagName = 'bridge-header') {
    if (typeof customElements === 'undefined' || customElements.get(tagName)) return;
    class BridgeHeaderElement extends HTMLElement {
      connectedCallback() {
        if (this._instance) return;
        this._instance = mountBridgeHeader(this, {
          brandName: this.getAttribute('brand-name') || 'Bridge',
          ctaLabel: this.getAttribute('cta-label') || 'Join Waitlist',
          position: this.getAttribute('position') || 'sticky',
          forceMobile: this.hasAttribute('force-mobile'),
        });
      }
      disconnectedCallback() {
        this._instance?.destroy();
        this._instance = null;
      }
    }
    customElements.define(tagName, BridgeHeaderElement);
  }

  kit.mountBridgeHeader = mountBridgeHeader;
  kit.defineBridgeHeaderElement = defineBridgeHeaderElement;
})(typeof globalThis !== 'undefined' ? globalThis : window);
