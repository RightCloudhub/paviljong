(function (root) {
  'use strict';
  const kit = (root.UIKit = root.UIKit || {});

  const SCREENS = {
    chat: {
      label: '对话审批流',
      staticHtml: `
        <div class="ui-cmp-banner ui-cmp-banner--warn">
          <span>静态外观版 · 缺少确认闸门与错误兜底</span>
          <code>status: unknown</code>
        </div>
        <div class="ui-cmp-row">
          已执行退款操作：<code>{"refund_id": "rf_8841", "amount": 29900}</code>（直接输出原始返回，未询问用户确认）
        </div>
        <div class="ui-cmp-row" style="color:var(--sd-mute)">
          加载中…（无超时提示、无重试入口、无取消令牌）
        </div>
      `,
      statefulHtml: `
        <div class="ui-cmp-banner ui-cmp-banner--ok">
          <span>完整状态机 · 审批拦截 + 幂等重试 + 可取消</span>
          <code>awaiting_approval</code>
        </div>
        <div class="ui-cmp-row">
          <strong>高敏感操作待确认 · 发起全额退款 ¥299.00</strong>
          <div style="font-size:12.5px;color:var(--sd-mute);margin-top:4px">订单 #90214 · 资金操作已暂停，等待显式授权后执行</div>
          <div class="ui-cmp-actions">
            <button type="button" class="ui-cmp-btn" data-approve>确认执行退款</button>
            <button type="button" class="ui-cmp-btn ui-cmp-btn--ghost" data-cancel>取消操作</button>
          </div>
        </div>
      `,
      notes: ['退款前强制停在人工确认态', '工具调用失败自动提供单步重试', '流式输出过程中支持随时中止'],
    },
    inbox: {
      label: '工单收件箱',
      staticHtml: `
        <div class="ui-cmp-banner ui-cmp-banner--warn">
          <span>静态外观版 · 仅展示理想单条数据</span>
          <code>mock_only</code>
        </div>
        <div class="ui-cmp-row">
          工单 #402 · 账单发票抬头修改（长标题未做截断，多附件直接溢出容器）
        </div>
        <div class="ui-cmp-row" style="color:var(--sd-mute)">
          筛选条件清空后页面一片空白，无引导文案或重置按钮。
        </div>
      `,
      statefulHtml: `
        <div class="ui-cmp-banner ui-cmp-banner--ok">
          <span>完整状态机 · 批量队列 + 草稿保留 + 一键重置</span>
          <code>3 pending</code>
        </div>
        <div class="ui-cmp-row">
          <strong>工单 #402 · 已自动起草回复并校验发票税号格式</strong>
          <div style="font-size:12.5px;color:var(--sd-mute);margin-top:4px">切换筛选条件不会丢失已编辑的回复草稿</div>
          <div class="ui-cmp-actions">
            <button type="button" class="ui-cmp-btn" data-approve>采纳并发送</button>
            <button type="button" class="ui-cmp-btn ui-cmp-btn--ghost" data-cancel>保留为草稿</button>
          </div>
        </div>
      `,
      notes: ['筛选切换时自动保留未发送草稿', '空列表附带一键清除筛选条件', '多附件状态徽章与超长文本安全截断'],
    },
    evals: {
      label: '评测流水线',
      staticHtml: `
        <div class="ui-cmp-banner ui-cmp-banner--warn">
          <span>静态外观版 · 固定百分比数字</span>
          <code>98%</code>
        </div>
        <div class="ui-cmp-row">
          只画了一个静态通过率数字，无法追溯哪一条用例失败，也不能只重跑失败项。
        </div>
      `,
      statefulHtml: `
        <div class="ui-cmp-banner ui-cmp-banner--ok">
          <span>完整状态机 · 逐条差异追踪 + 失败项定向重跑</span>
          <code>47/48 passed</code>
        </div>
        <div class="ui-cmp-row">
          <strong>Case #19 · 边界超长输入截断校验未通过</strong>
          <div style="font-size:12.5px;color:var(--sd-mute);margin-top:4px">预期保留末尾摘要，实际输出丢失了最后 2 个字段</div>
          <div class="ui-cmp-actions">
            <button type="button" class="ui-cmp-btn" data-approve>仅重跑失败用例</button>
            <button type="button" class="ui-cmp-btn ui-cmp-btn--ghost" data-cancel>查看差异详情</button>
          </div>
        </div>
      `,
      notes: ['失败用例直接定位差异字段', '支持只重跑失败集而非全量重测', '长任务支持进度流式更新与中断恢复'],
    },
  };

  /**
   * Mounts the Stateful Diff Comparator component.
   */
  function mountStatefulDiffComparator(container, options = {}) {
    let screenKey = options.initialScreen && SCREENS[options.initialScreen] ? options.initialScreen : 'chat';
    let mode = options.initialMode === 'static' ? 'static' : 'stateful';
    let approved = false;

    const rootEl = document.createElement('section');
    rootEl.className = 'ui-cmp-wrap';
    rootEl.dataset.mode = mode;
    rootEl.setAttribute('aria-label', '双态效果对比器');

    rootEl.innerHTML = `
      <div class="ui-cmp-head">
        <h2>静态外观容易复制<span>真实状态机才是分水岭</span></h2>
        <p>切换下方视图与构建版本，感受模糊缩放交叉淡入过渡，以及「仅静态样式」与「完整状态机」在真实交互中的差异。</p>
      </div>
      <div class="ui-cmp-controls">
        <div class="ui-cmp-tabs" role="tablist" aria-label="对比场景"></div>
        <div class="ui-cmp-radios" role="radiogroup" aria-label="对比版本" data-mode="${mode}">
          <span class="ui-cmp-pill-bg" aria-hidden="true"></span>
          <button type="button" class="ui-cmp-radio" role="radio" data-mode="static" aria-checked="${mode === 'static'}">仅静态外观</button>
          <button type="button" class="ui-cmp-radio" role="radio" data-mode="stateful" aria-checked="${mode === 'stateful'}">完整状态机</button>
        </div>
      </div>
      <div class="ui-cmp-frame">
        <div class="ui-cmp-viewport">
          <div class="ui-cmp-pane" data-pane="static" aria-hidden="${mode !== 'static'}"></div>
          <div class="ui-cmp-pane" data-pane="stateful" aria-hidden="${mode !== 'stateful'}"></div>
        </div>
      </div>
      <div class="ui-cmp-notes"></div>
    `;

    const tabsHost = rootEl.querySelector('.ui-cmp-tabs');
    const radiosBox = rootEl.querySelector('.ui-cmp-radios');
    const staticPane = rootEl.querySelector('[data-pane="static"]');
    const statefulPane = rootEl.querySelector('[data-pane="stateful"]');
    const notesHost = rootEl.querySelector('.ui-cmp-notes');

    function render() {
      rootEl.dataset.mode = mode;
      radiosBox.dataset.mode = mode;
      rootEl.querySelectorAll('.ui-cmp-radio').forEach(r => {
        r.setAttribute('aria-checked', String(r.dataset.mode === mode));
      });

      tabsHost.innerHTML = '';
      Object.entries(SCREENS).forEach(([k, v]) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ui-cmp-tab';
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', String(k === screenKey));
        btn.textContent = v.label;
        btn.addEventListener('click', () => setScreen(k));
        tabsHost.append(btn);
      });

      const sc = SCREENS[screenKey];
      staticPane.innerHTML = sc.staticHtml;
      statefulPane.innerHTML = sc.statefulHtml;
      staticPane.setAttribute('aria-hidden', String(mode !== 'static'));
      statefulPane.setAttribute('aria-hidden', String(mode !== 'stateful'));

      const appBtn = statefulPane.querySelector('[data-approve]');
      if (appBtn && approved) appBtn.textContent = '✓ 状态已更新';
      appBtn?.addEventListener('click', () => {
        approved = !approved;
        appBtn.textContent = approved ? '✓ 状态已更新' : '确认执行';
      });
      statefulPane.querySelector('[data-cancel]')?.addEventListener('click', () => {
        approved = false;
        render();
      });

      notesHost.innerHTML = sc.notes.map(n => `<div class="ui-cmp-note">${n}</div>`).join('');
    }

    rootEl.querySelectorAll('.ui-cmp-radio').forEach(btn => {
      btn.addEventListener('click', () => setMode(btn.dataset.mode));
    });

    function setMode(next) {
      if (next !== 'static' && next !== 'stateful') return;
      mode = next;
      render();
    }

    function setScreen(next) {
      if (!SCREENS[next]) return;
      screenKey = next;
      approved = false;
      render();
    }

    render();
    container.replaceChildren(rootEl);

    return {
      element: rootEl,
      setMode,
      setScreen,
      destroy() {
        rootEl.remove();
      },
    };
  }

  function defineStatefulDiffComparatorElement(tagName = 'ui-stateful-comparator') {
    if (typeof customElements === 'undefined' || customElements.get(tagName)) return;
    customElements.define(tagName, class extends HTMLElement {
      connectedCallback() {
        if (this._instance) return;
        this._instance = mountStatefulDiffComparator(this);
      }
      disconnectedCallback() {
        this._instance?.destroy();
        this._instance = null;
      }
    });
  }

  kit.mountStatefulDiffComparator = mountStatefulDiffComparator;
  kit.defineStatefulDiffComparatorElement = defineStatefulDiffComparatorElement;
})(typeof globalThis !== 'undefined' ? globalThis : window);
