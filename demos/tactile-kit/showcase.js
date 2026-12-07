(function (root) {
  'use strict';
  const kit = (root.CommaKit = root.CommaKit || {});

  function escapeHtml(str) {
    return String(str)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;');
  }

  function initShowcase({ id, name, description, apiSnippet, promptSnippet, extraControls = [] }) {
    const params = new URLSearchParams(location.search);
    const isPreview = params.get('preview') === '1';
    if (isPreview) document.documentElement.classList.add('preview');
    if (window.self !== window.top) document.documentElement.classList.add('embedded');

    const rootEl = document.documentElement;
    const savedTheme = (() => {
      try { return localStorage.getItem('comma-kit-theme'); } catch { return null; }
    })();
    if (savedTheme === 'dark') {
      rootEl.dataset.theme = 'Dark mode';
    } else if (savedTheme === 'light') {
      rootEl.dataset.theme = 'Light mode';
    }

    if (isPreview) return { isPreview: true };

    const resolvedPrompt = promptSnippet || kit.getComponentPrompt?.(id) || kit.COMPONENT_PROMPTS?.[id] || '';
    const hasPrompt = Boolean(resolvedPrompt);

    const shell = document.createElement('div');
    shell.className = 'comma-showcase-shell';

    const bar = document.createElement('header');
    bar.className = 'comma-showcase-bar';
    const isDarkInit = rootEl.dataset.theme === 'Dark mode';
    bar.innerHTML = `
      <div class="comma-showcase-left">
        <a class="comma-showcase-back" href="../../index.html" aria-label="返回 Paviljong 作品集">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 3.5 5.5 8 10 12.5"/></svg>
          <span>作品集</span>
        </a>
        <span class="comma-showcase-sep" aria-hidden="true"></span>
        <span class="comma-showcase-brand" aria-hidden="true">
          <svg viewBox="0 0 288 288" fill="currentColor"><path d="M143.907 0C223.385 0 287.814 64.4293 287.814 143.907C287.814 223.385 223.385 287.814 143.907 287.814C64.4293 287.814 0 223.385 0 143.907C0 64.4293 64.4293 0 143.907 0ZM127.097 229.406C169.855 213.382 183.02 180.793 183.02 126.952C183.02 99.6476 169.364 81.9195 144.324 81.9195C119.29 81.9195 103.541 97.6908 103.541 122.404C103.541 142.369 114.666 155.146 130.579 159.461C144.716 163.307 146.968 178.902 135.724 189.181C127.326 196.86 113.861 200.903 105.002 200.903L127.097 229.406Z"/></svg>
        </span>
        <span class="comma-showcase-title">
          <span class="comma-showcase-name">${escapeHtml(name)}</span>
          <span class="comma-showcase-id">${escapeHtml(id)}</span>
        </span>
      </div>
      <div class="comma-showcase-right">
        <div class="comma-showcase-group" role="group" aria-label="组件演示控制"></div>
        <button type="button" class="comma-showcase-btn comma-showcase-icon-btn" data-action="theme" aria-label="${isDarkInit ? '切换到浅色模式' : '切换到深色模式'}" aria-pressed="${isDarkInit}" title="切换浅色 / 深色模式">
          <svg class="ico-moon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16.5 11.8A7 7 0 0 1 8.2 3.5a7 7 0 1 0 8.3 8.3Z"/></svg>
          <svg class="ico-sun" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10" cy="10" r="3.4"/><path d="M10 2.3v1.6m0 12.2v1.6M2.3 10h1.6m12.2 0h1.6M4.6 4.6l1.1 1.1m8.6 8.6 1.1 1.1m0-10.8-1.1 1.1m-8.6 8.6-1.1 1.1"/></svg>
        </button>
        ${hasPrompt ? `
        <button type="button" class="comma-showcase-btn comma-showcase-prompt-btn" data-action="prompt" aria-expanded="false" aria-controls="comma-showcase-drawer">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.2 9.4 6l3.8 1.4L9.4 8.8 8 12.6 6.6 8.8 2.8 7.4 6.6 6Z"/></svg>
          <span>生成 Prompt</span>
        </button>` : ''}
        <button type="button" class="comma-showcase-btn comma-showcase-api-btn" data-action="usage" aria-expanded="false" aria-controls="comma-showcase-drawer">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.5 4.5 2 8l3.5 3.5M10.5 4.5 14 8l-3.5 3.5M9 3.5l-2 9"/></svg>
          <span>复用代码</span>
        </button>
      </div>
    `;

    const group = bar.querySelector('.comma-showcase-group');
    for (const ctrl of extraControls) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'comma-showcase-btn';
      btn.textContent = ctrl.label;
      if (ctrl.pressed !== undefined) btn.setAttribute('aria-pressed', String(ctrl.pressed));
      btn.addEventListener('click', () => ctrl.onClick(btn));
      group.append(btn);
    }

    const drawer = document.createElement('section');
    drawer.id = 'comma-showcase-drawer';
    drawer.className = 'comma-showcase-drawer';
    drawer.hidden = true;
    drawer.setAttribute('aria-label', '组件复用与生成 Prompt 说明');
    drawer.innerHTML = `
      <div class="comma-showcase-drawer-head">
        <div class="comma-showcase-drawer-desc"><strong data-drawer-heading>可复用组件说明</strong> · ${escapeHtml(description)}</div>
        <div class="comma-showcase-drawer-actions">
          ${hasPrompt ? `
          <div class="comma-showcase-drawer-tabs" role="tablist" aria-label="抽屉内容切换">
            <button type="button" class="comma-showcase-drawer-tab" role="tab" data-drawer-tab="code" aria-selected="true">复用代码</button>
            <button type="button" class="comma-showcase-drawer-tab" role="tab" data-drawer-tab="prompt" aria-selected="false">生成 Prompt</button>
          </div>` : ''}
          <button type="button" class="comma-showcase-btn comma-showcase-copy" data-action="copy">复制示例</button>
        </div>
      </div>
      <pre data-drawer-pre><code data-drawer-code></code></pre>
    `;

    shell.append(bar, drawer);
    document.body.prepend(shell);

    const reducedMotion = () => Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

    const themeBtn = bar.querySelector('[data-action="theme"]');
    let themeRaf1 = 0;
    let themeRaf2 = 0;
    themeBtn.addEventListener('click', () => {
      const nextDark = rootEl.dataset.theme !== 'Dark mode';
      if (themeRaf1) cancelAnimationFrame(themeRaf1);
      if (themeRaf2) cancelAnimationFrame(themeRaf2);
      themeRaf1 = 0;
      themeRaf2 = 0;

      rootEl.setAttribute('data-theme-switching', '');
      rootEl.dataset.theme = nextDark ? 'Dark mode' : 'Light mode';
      rootEl.offsetWidth;
      themeBtn.setAttribute('aria-pressed', String(nextDark));
      themeBtn.setAttribute('aria-label', nextDark ? '切换到浅色模式' : '切换到深色模式');
      try { localStorage.setItem('comma-kit-theme', nextDark ? 'dark' : 'light'); } catch {}
      themeRaf1 = requestAnimationFrame(() => {
        themeRaf1 = 0;
        themeRaf2 = requestAnimationFrame(() => {
          themeRaf2 = 0;
          rootEl.removeAttribute('data-theme-switching');
        });
      });
    });

    const usageBtn = bar.querySelector('[data-action="usage"]');
    const promptBtn = bar.querySelector('[data-action="prompt"]');
    const drawerHeading = drawer.querySelector('[data-drawer-heading]');
    const drawerPre = drawer.querySelector('[data-drawer-pre]');
    const drawerCode = drawer.querySelector('[data-drawer-code]');
    const copyBtn = drawer.querySelector('[data-action="copy"]');
    const drawerTabs = [...drawer.querySelectorAll('[data-drawer-tab]')];

    let drawerAnim;
    let drawerOpen = false;
    let activeMode = 'code';

    function syncDrawerMode(mode) {
      activeMode = mode === 'prompt' && hasPrompt ? 'prompt' : 'code';
      drawerHeading.textContent = activeMode === 'prompt' ? 'AI 生成提示词 (Prompt)' : '可复用组件说明';
      drawerCode.textContent = activeMode === 'prompt' ? resolvedPrompt : apiSnippet;
      drawerPre.classList.toggle('is-prompt', activeMode === 'prompt');
      copyBtn.textContent = activeMode === 'prompt' ? '复制 Prompt' : '复制示例';
      copyBtn.classList.remove('is-copied');

      drawerTabs.forEach(t => t.setAttribute('aria-selected', String(t.dataset.drawerTab === activeMode)));
      usageBtn.setAttribute('aria-expanded', String(drawerOpen && activeMode === 'code'));
      promptBtn?.setAttribute('aria-expanded', String(drawerOpen && activeMode === 'prompt'));
    }

    function setDrawerOpen(open, nextMode = activeMode) {
      drawerOpen = open;
      syncDrawerMode(nextMode);
      drawerAnim?.cancel();
      drawerAnim = undefined;

      if (reducedMotion() || typeof drawer.animate !== 'function') {
        drawer.hidden = !drawerOpen;
        return;
      }

      if (drawerOpen) {
        drawer.hidden = false;
        drawerAnim = drawer.animate(
          [
            { opacity: 0, transform: 'translateY(-8px) scale(.985)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 240, easing: 'cubic-bezier(.32, .72, 0, 1)' },
        );
      } else {
        const closing = drawer.animate(
          [
            { opacity: 1, transform: 'none' },
            { opacity: 0, transform: 'translateY(-6px) scale(.99)' },
          ],
          { duration: 160, easing: 'cubic-bezier(.23, 1, .32, 1)', fill: 'forwards' },
        );
        drawerAnim = closing;
        closing.onfinish = () => {
          if (!drawerOpen) drawer.hidden = true;
          closing.cancel();
          if (drawerAnim === closing) drawerAnim = undefined;
        };
      }
    }

    usageBtn.addEventListener('click', () => {
      if (drawerOpen && activeMode === 'code') setDrawerOpen(false, 'code');
      else setDrawerOpen(true, 'code');
    });

    promptBtn?.addEventListener('click', () => {
      if (drawerOpen && activeMode === 'prompt') setDrawerOpen(false, 'prompt');
      else setDrawerOpen(true, 'prompt');
    });

    drawerTabs.forEach(tab => {
      tab.addEventListener('click', () => syncDrawerMode(tab.dataset.drawerTab));
    });

    let copyTimer = 0;
    const setCopyFeedback = (label, ok) => {
      copyBtn.textContent = label;
      copyBtn.classList.toggle('is-copied', ok);
      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        copyBtn.textContent = activeMode === 'prompt' ? '复制 Prompt' : '复制示例';
        copyBtn.classList.remove('is-copied');
      }, 1500);
    };
    copyBtn.addEventListener('click', () => {
      const payload = activeMode === 'prompt' ? resolvedPrompt : apiSnippet;
      if (!navigator.clipboard?.writeText) {
        setCopyFeedback('复制不可用', false);
        return;
      }
      navigator.clipboard.writeText(payload).then(
        () => setCopyFeedback('✓ 已复制', true),
        () => setCopyFeedback('复制失败', false),
      );
    });

    syncDrawerMode('code');
    return { isPreview: false, shell, bar, drawer, openPrompt: () => setDrawerOpen(true, 'prompt') };
  }

  kit.initShowcase = initShowcase;
})(typeof globalThis !== 'undefined' ? globalThis : window);
