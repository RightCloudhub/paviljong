(function (root) {
  'use strict';
  const kit = (root.BridgeKit = root.BridgeKit || {});

  const DEFAULT_TASKS = [
    {
      id: 'landing',
      title: 'Finalize the serious work landing page',
      subtitle: 'Sharpen the motion, hierarchy, and waitlist entry path.',
      badge: 'Review',
      badgeTone: 'review',
      todos: [
        { text: 'Lock the final section timeline', done: true },
        { text: 'Tune the dynamic notch motion timings', done: true },
        { text: 'Verify the waitlist interaction polish', done: false },
        { text: 'Ship the landing page branch', done: false },
      ],
    },
    {
      id: 'pdf',
      title: 'Unblock the PDF automation pipeline',
      subtitle: 'Stabilize the scrape, summarize, and export loop.',
      badge: 'Done',
      badgeTone: 'done',
      todos: [
        { text: 'Re-run the latest dependency snapshot', done: true },
        { text: 'Tighten the retry budget on failed exports', done: true },
        { text: 'Review the generated PDF layout', done: true },
        { text: 'Archive the verified output bundle', done: true },
      ],
    },
    {
      id: 'launch',
      title: 'Prepare the enterprise launch brief',
      subtitle: 'Collect positioning, risk notes, and customer proof points.',
      badge: 'Queued',
      badgeTone: 'queued',
      todos: [
        { text: 'Gather the top three deployment blockers', done: true },
        { text: 'Condense the product proof bullets', done: false },
        { text: 'Rewrite the pricing objection answers', done: false },
        { text: 'Send the final launch brief for sign-off', done: false },
      ],
    },
  ];

  const SURFACE_PROGRESS = {
    browser: 0.14,
    phone: 0.5,
    desktop: 0.92,
  };

  /**
   * Mounts Bridge Section 2: Multi-Surface Compute Stage (Browser / Phone / Desktop)
   * with 3D-flipping screen nav and interactive expanding Dynamic Notch.
   */
  function mountBridgeCompute(container, options = {}) {
    const {
      title = 'Bridge all the compute',
      description = 'Across phones, desktops, browsers, clouds, and every surface where work actually happens.',
      initialSurface = 'desktop',
      initialNotchExpanded = true,
      tasks = DEFAULT_TASKS,
      onSurfaceChange = null,
    } = options;

    const esc = kit.escapeHtml;
    const taskState = (Array.isArray(tasks) ? tasks : DEFAULT_TASKS).map((t) => ({
      ...t,
      todos: (Array.isArray(t.todos) ? t.todos : []).map((item) => ({ ...item })),
    }));
    const startExpanded = Boolean(initialNotchExpanded) && initialSurface === 'desktop';

    const section = document.createElement('section');
    section.className = 'bcomp-section';
    section.innerHTML = `
      <div class="bridge-container">
        <div class="bcomp-header">
          <h2 class="bridge-section-title">${esc(title)}</h2>
          <p class="bridge-section-desc">${esc(description)}</p>
        </div>

        <div class="bcomp-stage-frame" data-stage-frame>
          <div class="bcomp-wallpaper" aria-hidden="true"></div>

          <div class="bcomp-notch-anchor">
            <div class="bcomp-notch" data-notch data-expanded="${startExpanded ? 'true' : 'false'}" data-panel="tasks">
              <button type="button" class="bcomp-notch-bar" data-notch-toggle aria-expanded="${startExpanded ? 'true' : 'false'}">
                <span class="bcomp-notch-dot" aria-hidden="true"></span>
                <span class="bcomp-thinking-text">Bridge · Thinking…</span>
              </button>
              <div class="bcomp-notch-body" data-notch-body${startExpanded ? '' : ' inert'}>
                <div class="bcomp-notch-body-inner">
                  <div class="bcomp-notch-viewport">
                    <div class="bcomp-notch-slider">
                      <div class="bcomp-panel-pane" data-pane="tasks">
                        <div class="bcomp-panel-head">
                          <div>
                            <div class="bcomp-panel-title">Task activity</div>
                            <div class="bcomp-panel-sub">Open a card to inspect the full todo list.</div>
                          </div>
                          <button type="button" class="bcomp-close-pill" data-notch-collapse>收起</button>
                        </div>
                        <div class="bcomp-task-list" data-task-list></div>
                      </div>
                      <div class="bcomp-panel-pane" data-pane="todo" inert>
                        <div class="bcomp-panel-head">
                          <div>
                            <div class="bcomp-panel-title" data-todo-title></div>
                            <div class="bcomp-panel-sub" data-todo-sub></div>
                          </div>
                          <button type="button" class="bcomp-close-pill" data-todo-back>← 返回列表</button>
                        </div>
                        <div class="bcomp-todo-list" data-todo-list></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <nav class="bcomp-nav" aria-label="计算终端切换">
            <button type="button" class="bcomp-nav-btn" data-surface-btn="browser" data-active="false" aria-pressed="false">
              <span class="bcomp-nav-inner">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"/></svg>
                <span>Browser</span>
              </span>
            </button>
            <button type="button" class="bcomp-nav-btn" data-surface-btn="phone" data-active="false" aria-pressed="false">
              <span class="bcomp-nav-inner">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>
                <span>Phone</span>
              </span>
            </button>
            <button type="button" class="bcomp-nav-btn" data-surface-btn="desktop" data-active="false" aria-pressed="false">
              <span class="bcomp-nav-inner">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"/><path d="M20.054 15.987H3.946"/></svg>
                <span>Desktop</span>
              </span>
            </button>
          </nav>

          <div class="bcomp-surfaces">
            <div class="bcomp-surface" data-surface="browser" data-visible="false">
              <div class="bcomp-browser">
                <div class="bcomp-chrome">
                  <span class="bcomp-lights"><i></i><i></i><i></i></span>
                  <div class="bcomp-urlbar">app.bridge.surf / workflow / vendor-audit</div>
                </div>
                <div class="bcomp-browser-body">
                  <div class="bcomp-browser-col">
                    <span class="bcomp-mini-tag">LIVE BROWSER SESSION</span>
                    <strong style="font-size:15px">Comparing 4 supplier quotes across portals</strong>
                    <div class="bcomp-browser-row"><span>Acme Freight</span><strong>$1,420 · 2d</strong></div>
                    <div class="bcomp-browser-row"><span>Nordic Express</span><strong>$1,290 · 3d</strong></div>
                    <div class="bcomp-browser-row"><span>Pacific Direct</span><strong>$1,380 · 2d</strong></div>
                  </div>
                  <div class="bcomp-browser-col bcomp-browser-col--agent">
                    <span class="bcomp-mini-tag">BRIDGE AGENT</span>
                    <div style="font-size:13px;line-height:1.5;color:#334155">Extracted pricing tables, verified customs fees, and prepared approval email for CFO sign-off.</div>
                    <div class="bcomp-browser-row" style="background:#fff"><span>Status</span><strong style="color:#006fe6">Ready for review</strong></div>
                  </div>
                </div>
              </div>
            </div>

            <div class="bcomp-surface" data-surface="phone" data-visible="false">
              <div class="bcomp-phone">
                <div class="bcomp-phone-pill" aria-hidden="true"></div>
                <div style="text-align:center;font-size:12px;font-weight:600;color:#52525b">Bridge Mobile Companion</div>
                <div class="bcomp-phone-chat">
                  <div class="bcomp-bubble bcomp-bubble--out">Move my 2pm review and send the updated brief.</div>
                  <div class="bcomp-bubble bcomp-bubble--in">Done — moved Design Review to 3:30pm and shared the Q4 brief in #launch.</div>
                  <div class="bcomp-bubble bcomp-bubble--out">Approve the Nordic Express quote too.</div>
                  <div class="bcomp-bubble bcomp-bubble--in">Invoice #4092 submitted. Receipt saved to Finance / Q4.</div>
                </div>
              </div>
            </div>

            <div class="bcomp-surface" data-surface="desktop" data-visible="false">
              <div class="bcomp-desktop">
                <div class="bcomp-win">
                  <h4>Local Sandbox · Bridge Runtime</h4>
                  <div class="bcomp-code-line"><em>$</em> bridge run --task "pdf-export-pipeline"</div>
                  <div class="bcomp-code-line">✓ Snapshot verified · 4 artifacts exported</div>
                  <div class="bcomp-code-line">→ Click the top Dynamic Notch to inspect live tasks</div>
                </div>
                <div class="bcomp-win">
                  <h4>Active Workspace Signals</h4>
                  <div class="bcomp-code-line"><em>Browser</em> · 3 tabs monitored</div>
                  <div class="bcomp-code-line"><em>Desktop</em> · Local VM sandbox healthy</div>
                  <div class="bcomp-code-line"><em>Channels</em> · Slack &amp; iMessage synced</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="bcomp-scrubber-bar">
          <span>进度</span>
          <input type="range" min="0" max="100" value="92" aria-label="拖动切换计算终端舞台进度" data-scrubber />
          <span class="bcomp-scrubber-label" data-scrubber-label>Desktop</span>
        </div>
      </div>
    `;

    container.replaceChildren(section);

    const frame = section.querySelector('[data-stage-frame]');
    const notch = section.querySelector('[data-notch]');
    const notchBody = section.querySelector('[data-notch-body]');
    const tasksPane = section.querySelector('[data-pane="tasks"]');
    const todoPane = section.querySelector('[data-pane="todo"]');
    const notchToggle = section.querySelector('[data-notch-toggle]');
    const notchCollapse = section.querySelector('[data-notch-collapse]');
    const todoBack = section.querySelector('[data-todo-back]');
    const taskListEl = section.querySelector('[data-task-list]');
    const todoTitleEl = section.querySelector('[data-todo-title]');
    const todoSubEl = section.querySelector('[data-todo-sub]');
    const todoListEl = section.querySelector('[data-todo-list]');
    const scrubber = section.querySelector('[data-scrubber]');
    const scrubberLabel = section.querySelector('[data-scrubber-label]');
    const surfaceButtons = [...section.querySelectorAll('[data-surface-btn]')];
    const surfaces = [...section.querySelectorAll('[data-surface]')];

    let activeTaskIndex = 0;
    let currentSurface = initialSurface;

    const syncNotchPanels = (panel) => {
      notch.dataset.panel = panel;
      if (tasksPane) tasksPane.inert = panel !== 'tasks';
      if (todoPane) todoPane.inert = panel !== 'todo';
    };

    const renderTasks = () => {
      taskListEl.innerHTML = taskState
        .map((task, idx) => {
          const doneCount = task.todos.filter((t) => t.done).length;
          return `
            <button type="button" class="bcomp-task-card" data-open-task="${idx}">
              <div>
                <strong>${esc(task.title)}</strong>
                <small>${esc(task.subtitle)} · ${doneCount}/${task.todos.length}</small>
              </div>
              <span class="bcomp-status-badge bcomp-status-badge--${esc(task.badgeTone)}">${esc(task.badge)}</span>
            </button>
          `;
        })
        .join('');
    };

    const renderTodos = () => {
      const task = taskState[activeTaskIndex];
      if (!task) return;
      todoTitleEl.textContent = task.title;
      todoSubEl.textContent = task.subtitle;
      todoListEl.innerHTML = task.todos
        .map(
          (todo, idx) => `
            <button type="button" class="bcomp-todo-item" data-toggle-todo="${idx}" data-done="${todo.done ? 'true' : 'false'}">
              <span class="bcomp-todo-check" aria-hidden="true">${todo.done ? '✓' : ''}</span>
              <span>${esc(todo.text)}</span>
            </button>
          `,
        )
        .join('');
    };

    const applyProgress = (progress) => {
      const state = kit.computeSectionTwoStageState(progress);
      currentSurface = state.activeKey;
      frame.style.setProperty('--bcomp-wp-scale', String(state.wallpaperScale));
      frame.style.setProperty('--bcomp-wp-y', `${state.wallpaperTranslateY}%`);

      for (const btn of surfaceButtons) {
        const isActive = btn.dataset.surfaceBtn === state.activeKey;
        btn.dataset.active = String(isActive);
        btn.setAttribute('aria-pressed', String(isActive));
      }
      for (const s of surfaces) {
        s.dataset.visible = s.dataset.surface === state.activeKey ? 'true' : 'false';
      }
      if (scrubber) scrubber.value = String(Math.round(state.progress * 100));
      if (scrubberLabel) {
        scrubberLabel.textContent = state.activeKey[0].toUpperCase() + state.activeKey.slice(1);
      }
      if (typeof onSurfaceChange === 'function') onSurfaceChange(state.activeKey, state);
    };

    const setNotchExpanded = (expanded) => {
      const next = Boolean(expanded);
      notch.dataset.expanded = String(next);
      notchToggle.setAttribute('aria-expanded', String(next));
      if (notchBody) notchBody.inert = !next;
      if (!next) syncNotchPanels('tasks');
    };

    const setSurface = (key) => {
      const p = SURFACE_PROGRESS[key] ?? 0.92;
      applyProgress(p);
      if (key !== 'desktop') setNotchExpanded(false);
    };

    renderTasks();
    renderTodos();
    syncNotchPanels('tasks');
    applyProgress(SURFACE_PROGRESS[initialSurface] ?? 0.92);

    const onNotchToggle = () => setNotchExpanded(notch.dataset.expanded !== 'true');
    const onNotchCollapse = () => setNotchExpanded(false);
    const onTodoBack = () => syncNotchPanels('tasks');

    const onTaskClick = (e) => {
      const card = e.target.closest('[data-open-task]');
      if (!card) return;
      activeTaskIndex = Number(card.dataset.openTask);
      renderTodos();
      syncNotchPanels('todo');
    };

    const onTodoClick = (e) => {
      const item = e.target.closest('[data-toggle-todo]');
      if (!item) return;
      const idx = Number(item.dataset.toggleTodo);
      const task = taskState[activeTaskIndex];
      if (!task?.todos[idx]) return;
      task.todos[idx].done = !task.todos[idx].done;
      renderTodos();
      renderTasks();
    };

    const onScrub = () => applyProgress(Number(scrubber.value) / 100);
    const onNavClick = (e) => {
      const btn = e.target.closest('[data-surface-btn]');
      if (!btn) return;
      setSurface(btn.dataset.surfaceBtn);
    };

    const navEl = section.querySelector('.bcomp-nav');
    notchToggle.addEventListener('click', onNotchToggle);
    notchCollapse.addEventListener('click', onNotchCollapse);
    todoBack.addEventListener('click', onTodoBack);
    taskListEl.addEventListener('click', onTaskClick);
    todoListEl.addEventListener('click', onTodoClick);
    scrubber.addEventListener('input', onScrub);
    navEl.addEventListener('click', onNavClick);

    return {
      element: section,
      setSurface,
      setNotchExpanded,
      toggleNotch: onNotchToggle,
      getSurface: () => currentSurface,
      destroy() {
        notchToggle.removeEventListener('click', onNotchToggle);
        notchCollapse.removeEventListener('click', onNotchCollapse);
        todoBack.removeEventListener('click', onTodoBack);
        taskListEl.removeEventListener('click', onTaskClick);
        todoListEl.removeEventListener('click', onTodoClick);
        scrubber.removeEventListener('input', onScrub);
        navEl.removeEventListener('click', onNavClick);
      },
    };
  }

  function defineBridgeComputeElement(tagName = 'bridge-compute') {
    if (typeof customElements === 'undefined' || customElements.get(tagName)) return;
    class BridgeComputeElement extends HTMLElement {
      connectedCallback() {
        if (this._instance) return;
        this._instance = mountBridgeCompute(this, {
          initialSurface: this.getAttribute('surface') || 'desktop',
          initialNotchExpanded: this.getAttribute('notch-expanded') !== 'false',
        });
      }
      disconnectedCallback() {
        this._instance?.destroy();
        this._instance = null;
      }
    }
    customElements.define(tagName, BridgeComputeElement);
  }

  kit.mountBridgeCompute = mountBridgeCompute;
  kit.defineBridgeComputeElement = defineBridgeComputeElement;
})(typeof globalThis !== 'undefined' ? globalThis : window);
