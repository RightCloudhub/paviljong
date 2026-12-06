(function (root) {
  'use strict';
  const kit = (root.UIKit = root.UIKit || {});

  const SCREENS = [
    { id: 'chat', label: '智能对话' },
    { id: 'merge', label: '变更审批' },
    { id: 'evals', label: '评估面板' },
    { id: 'table', label: '数据视图' },
    { id: 'voice', label: '语音交互' },
  ];

  const UI_STATES = [
    { id: 'ready', label: '就绪态' },
    { id: 'streaming', label: '流式输出' },
    { id: 'loading', label: '骨架加载' },
    { id: 'error', label: '异常恢复' },
    { id: 'empty', label: '空数据态' },
  ];

  function renderScreenReady(screenId, uiState, helpers) {
    if (uiState === 'loading') {
      return `
        <div class="ui-skel-row" style="width:42%"></div>
        <div class="ui-skel-card"></div>
        <div class="ui-skel-card"></div>
        <div class="ui-skel-row" style="width:68%"></div>
      `;
    }
    if (uiState === 'error') {
      return `
        <div class="ui-state-box ui-state-box--err">
          <b>连接超时：工作区上下文未能按预期返回</b>
          <p>已保留当前草稿与筛选条件。你可以立即重试请求，或切换回上一次成功的本地缓存视图。</p>
          <button type="button" class="ui-state-action" data-recover>重试并恢复就绪态</button>
        </div>
      `;
    }
    if (uiState === 'empty') {
      return `
        <div class="ui-state-box">
          <b>当前视图暂无记录</b>
          <p>还没有匹配的会话或变更条目。点击下方按钮加载示例数据，体验完整工作流状态。</p>
          <button type="button" class="ui-state-action" data-recover>载入示例状态</button>
        </div>
      `;
    }

    const streaming = uiState === 'streaming';

    if (screenId === 'chat') {
      return `
        <div class="ui-chat-bubble ui-chat-bubble--user">帮我检查这次分页接口改造是否有边界风险，并给出补丁摘要。</div>
        <div class="ui-chat-bubble">
          <strong>步骤 1 · 扫描接口契约</strong><br>
          已核对 4 个查询入口，<code>limit &lt;= 0</code> 时默认回退到 <code>20</code>。${streaming ? '正在生成性能对比说明与回归清单<span class="ui-stream-caret"></span>' : '所有边界条件均已覆盖，建议合并前复核游标编码格式。'}
        </div>
        <div class="ui-diff-row">
          <span>tool: diff_review(cursor_paging)</span>
          <span>${streaming ? '生成中…' : '耗时 184ms · 完成'}</span>
        </div>
      `;
    }

    if (screenId === 'merge') {
      return `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
          <div><strong style="font-size:15px">PR #142 · 统一游标分页器</strong><div style="font-size:12px;color:var(--ws-mute)">3 个文件待确认合并</div></div>
          <button type="button" class="ui-state-action" data-merge>${helpers.merged ? '✓ 已批准合并' : '确认并合并'}</button>
        </div>
        <div class="ui-diff-row"><span>src/query/paginator.ts</span><span><b class="ui-diff-add">+42</b> <b class="ui-diff-del">-18</b></span></div>
        <div class="ui-diff-row"><span>src/query/validator.ts</span><span><b class="ui-diff-add">+19</b> <b class="ui-diff-del">-4</b></span></div>
        <div class="ui-diff-row"><span>tests/paginator.test.ts</span><span><b class="ui-diff-add">+64</b> <b class="ui-diff-del">-0</b></span></div>
      `;
    }

    if (screenId === 'evals') {
      return `
        <div class="ui-eval-grid">
          <div class="ui-eval-cell"><small>通过率</small><strong>${streaming ? '94.2%' : '98.6%'}</strong></div>
          <div class="ui-eval-cell"><small>平均首字延迟</small><strong>${streaming ? '312ms' : '248ms'}</strong></div>
          <div class="ui-eval-cell"><small>结构校验通过</small><strong>120 / 120</strong></div>
        </div>
        <div class="ui-diff-row"><span>用例集 · 边界输入与空集处理</span><span>${streaming ? '运行中 (42/48)…' : '48 / 48 通过'}</span></div>
        <div class="ui-diff-row"><span>用例集 · 多轮工具调用顺序</span><span>${streaming ? '排队等待…' : '72 / 72 通过'}</span></div>
      `;
    }

    if (screenId === 'table') {
      return `
        <div class="ui-diff-row" style="font-weight:600;background:transparent;box-shadow:none;padding:4px 6px"><span>任务编号 · 模块</span><span>状态 / 耗时</span></div>
        <div class="ui-diff-row"><span>#904 · 表单异步校验器</span><span>已完成 · 1.2s</span></div>
        <div class="ui-diff-row"><span>#905 · 主题令牌双向同步</span><span>${streaming ? '流式更新中…' : '已完成 · 0.8s'}</span></div>
        <div class="ui-diff-row"><span>#906 · 键盘焦点陷阱修复</span><span>待复核 · 2.1s</span></div>
      `;
    }

    return `
      <div class="ui-voice-bars" aria-hidden="true">
        ${Array.from({ length: 12 }, (_, i) => `<i style="--vi:${i % 5}"></i>`).join('')}
      </div>
      <div class="ui-chat-bubble" style="text-align:center">
        ${streaming ? '正在实时转写语音输入：“将明天下午三点的评审会顺延半小时…”<span class="ui-stream-caret"></span>' : '语音指令已识别：已为「设计评审会」更新至明日 15:30，并同步通知参会人。'}
      </div>
    `;
  }

  /**
   * Mounts the Multi-State Workspace Screen Switcher component.
   */
  function mountWorkspaceScreenTabs(container, options = {}) {
    let activeScreen = options.initialScreen || 'chat';
    let uiState = options.initialState || 'ready';
    let merged = false;
    const onChange = typeof options.onChange === 'function' ? options.onChange : null;

    const rootEl = document.createElement('section');
    rootEl.className = 'ui-screens-leaf';
    rootEl.setAttribute('aria-label', '多态工作台屏幕切换器');

    rootEl.innerHTML = `
      <div class="ui-screens-head">
        <h2>多屏工作台切换器<span>每一屏都内建完整状态机</span></h2>
        <p>在真实产品中，界面不仅有静态成图，还包含流式生成、骨架加载、异常重试与空数据状态。点选下方屏幕与状态标签即时切换预览。</p>
      </div>
      <div class="ui-screens-controls">
        <div class="ui-pill-tablist" role="tablist" aria-label="工作台视图"></div>
        <div class="ui-state-pills" role="group" aria-label="界面运行状态"></div>
      </div>
      <div class="ui-screens-well">
        <div class="ui-app-window">
          <div class="ui-app-chrome">
            <div class="ui-app-dots"><i></i><i></i><i></i></div>
            <span data-win-title>Workspace Studio</span>
            <span class="ui-app-badge" data-win-state></span>
          </div>
          <div class="ui-app-body" data-win-body></div>
        </div>
      </div>
    `;

    const tablist = rootEl.querySelector('.ui-pill-tablist');
    const statePills = rootEl.querySelector('.ui-state-pills');
    const winTitle = rootEl.querySelector('[data-win-title]');
    const winState = rootEl.querySelector('[data-win-state]');

    function render() {
      tablist.innerHTML = '';
      SCREENS.forEach(sc => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ui-pill-tab';
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', String(sc.id === activeScreen));
        btn.textContent = sc.label;
        btn.addEventListener('click', () => setScreen(sc.id));
        tablist.append(btn);
      });

      statePills.innerHTML = '';
      UI_STATES.forEach(st => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ui-state-chip';
        btn.setAttribute('aria-pressed', String(st.id === uiState));
        btn.textContent = st.label;
        btn.addEventListener('click', () => setState(st.id));
        statePills.append(btn);
      });

      const scObj = SCREENS.find(s => s.id === activeScreen) || SCREENS[0];
      const stObj = UI_STATES.find(s => s.id === uiState) || UI_STATES[0];
      winTitle.textContent = `Workspace · ${scObj.label}`;
      winState.textContent = `${stObj.label} (${uiState})`;

      const host = rootEl.querySelector('.ui-app-body');
      const fresh = document.createElement('div');
      fresh.className = 'ui-app-body';
      fresh.innerHTML = renderScreenReady(activeScreen, uiState, { merged });
      host.replaceWith(fresh);
      fresh.querySelector('[data-recover]')?.addEventListener('click', () => setState('ready'));
      fresh.querySelector('[data-merge]')?.addEventListener('click', () => {
        merged = !merged;
        render();
      });
    }

    function setScreen(id) {
      if (!SCREENS.some(s => s.id === id)) return;
      activeScreen = id;
      render();
      onChange?.({ screen: activeScreen, state: uiState });
    }

    function setState(nextState) {
      if (!UI_STATES.some(s => s.id === nextState)) return;
      uiState = nextState;
      render();
      onChange?.({ screen: activeScreen, state: uiState });
    }

    render();
    container.replaceChildren(rootEl);

    return {
      element: rootEl,
      setScreen,
      setState,
      destroy() {
        rootEl.remove();
      },
    };
  }

  function defineWorkspaceScreenTabsElement(tagName = 'ui-workspace-screens') {
    if (typeof customElements === 'undefined' || customElements.get(tagName)) return;
    customElements.define(tagName, class extends HTMLElement {
      connectedCallback() {
        if (this._instance) return;
        this._instance = mountWorkspaceScreenTabs(this);
      }
      disconnectedCallback() {
        this._instance?.destroy();
        this._instance = null;
      }
    });
  }

  kit.mountWorkspaceScreenTabs = mountWorkspaceScreenTabs;
  kit.defineWorkspaceScreenTabsElement = defineWorkspaceScreenTabsElement;
})(typeof globalThis !== 'undefined' ? globalThis : window);
