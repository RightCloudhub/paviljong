(function (root) {
  'use strict';
  const kit = (root.UIKit = root.UIKit || {});

  const TOOLS = [
    {
      id: 'editor',
      name: '代码编辑器',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m8 9-3 3 3 3M16 9l3 3-3 3M13.5 6l-3 12"/></svg>',
    },
    {
      id: 'chat',
      name: '对话助手',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4.5 6.5a2.5 2.5 0 0 1 2.5-2.5h10a2.5 2.5 0 0 1 2.5 2.5v7A2.5 2.5 0 0 1 17 16H9.5L5 19.5V16H7a2.5 2.5 0 0 1-2.5-2.5z"/></svg>',
    },
    {
      id: 'canvas',
      name: '设计画布',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/><path d="M11 7.5h5.5V13M13 16.5H7.5V11"/></svg>',
    },
    {
      id: 'terminal',
      name: '命令行终端',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><path d="m7.5 10 2.5 2-2.5 2M12 14h4.5"/></svg>',
    },
    {
      id: 'flow',
      name: '工作流引擎',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="7" r="2.5"/><circle cx="18" cy="17" r="2.5"/><path d="M8.5 11.2 15.5 7.8M8.5 12.8l7 3.4"/></svg>',
    },
  ];

  const SCENARIOS = [
    {
      id: 'paywall',
      label: '订阅升级页',
      prompt: '展示高转化率的阶梯订阅弹窗与权益对比卡片设计。',
      screens: [
        { name: '阶梯定价卡', tag: 'Pricing · 3 Col', preview: 'TIER GRID', note: '采用年付高亮徽章与主推列边框描边，突出性价比。' },
        { name: '权益对比表', tag: 'Matrix · Sticky', preview: 'COMPARE', note: '表头吸顶对齐，支持按基础/团队/企业快速筛选差异项。' },
        { name: '升级确认抽屉', tag: 'Sheet · Step 2', preview: 'CHECKOUT', note: '左侧摘要固定，右侧保留优惠码与即时账单预估。' },
        { name: '限时折扣横幅', tag: 'Banner · Pill', preview: 'PROMO BAR', note: '轻量顶部提示条，支持单键关闭且不遮挡主导航。' },
        { name: '空态引导页', tag: 'Empty · CTA', preview: 'UPSELL', note: '在功能锁定态直接嵌入样例预览与一键试用按钮。' },
      ],
    },
    {
      id: 'onboarding',
      label: '新手引导流',
      prompt: '查找分步表单、工作区初始化以及权限确认的流畅交互范例。',
      screens: [
        { name: '三步向导页', tag: 'Wizard · 1/3', preview: 'STEPPER', note: '顶部细进度条配合键盘左右键切换步骤，保留草稿状态。' },
        { name: '团队邀请卡', tag: 'Invite · Chips', preview: 'TEAM TAGS', note: '批量输入邮箱自动转为可删除徽章，并实时校验格式。' },
        { name: '偏好多选墙', tag: 'Grid · Select', preview: 'INTERESTS', note: '弹性网格卡片支持多选按压缩放，底部悬浮统计已选数量。' },
        { name: '权限授权页', tag: 'Scope · Toggle', preview: 'PERMS', note: '明确区分只读与写入权限开关，附带安全说明折叠项。' },
        { name: '完成就绪态', tag: 'Done · Confetti', preview: 'READY', note: '平滑过渡至工作台首页，自动聚焦首个可执行任务。' },
      ],
    },
    {
      id: 'search',
      label: '全局命令面板',
      prompt: '设计支持快捷键唤起、模糊搜索与最近记录的通用命令面板。',
      screens: [
        { name: 'Cmd+K 浮层', tag: 'Modal · Blur', preview: 'COMMAND', note: '毛玻璃背景遮罩配合 160ms 缩放弹出，输入框自动聚焦。' },
        { name: '分类筛选条', tag: 'Tabs · Filter', preview: 'SCOPES', note: '支持 Tab 键在「全部 / 组件 / 文档 / 操作」间快速过滤。' },
        { name: '结果预览分栏', tag: 'Split · 40/60', preview: 'PREVIEW', note: '左侧列表上下键高亮移动，右侧即时渲染命中项细节。' },
        { name: '快捷键提示栏', tag: 'Footer · Kbd', preview: 'SHORTCUTS', note: '底部常驻语义化键帽提示，降低学习成本。' },
        { name: '无匹配兜底态', tag: 'Empty · Suggest', preview: 'NO MATCH', note: '提供近似关键词建议与一键清空筛选条件的快捷按钮。' },
      ],
    },
  ];

  /**
   * Mounts the Prompt Trace Showcase component.
   */
  function mountPromptTraceShowcase(container, options = {}) {
    let activeToolIdx = Number.isInteger(options.initialTool) ? options.initialTool : 0;
    let activeScenarioIdx = Number.isInteger(options.initialScenario) ? options.initialScenario : 0;
    let selectedScreenIdx = 0;
    const onSelectScreen = typeof options.onSelectScreen === 'function' ? options.onSelectScreen : null;

    const rootEl = document.createElement('section');
    rootEl.className = 'ui-trace-wrap';
    rootEl.setAttribute('aria-label', '智能体提示词与工具溯源展示');

    const reducedMotion = Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
    const timers = new Set();
    let destroyed = false;

    function clearTimers() {
      for (const t of timers) clearTimeout(t);
      timers.clear();
    }

    rootEl.innerHTML = `
      <div class="ui-trace-intro">
        <span class="ui-trace-kicker"><i></i>标准协议连接 · 实时上下文检索</span>
        <h2 class="ui-trace-title">将结构化设计模式<br>直接接入你的智能工作流。</h2>
        <p class="ui-trace-desc">点选左侧通用客户端图标或切换右侧预设提示词，观察工具选择状态、流式微光检索提示与结果卡片的联动过渡。</p>
        <div class="ui-tool-slots" role="group" aria-label="支持的工具类型"></div>
      </div>
      <div class="ui-trace-stage">
        <div class="ui-trace-presets" role="group" aria-label="预设提示词"></div>
        <div class="ui-trace-prompt">
          <div class="ui-trace-prompt__text">
            <span data-prompt-body></span><span class="ui-trace-caret" aria-hidden="true"></span>
          </div>
          <button type="button" class="ui-trace-run" aria-label="重新运行检索演示" title="重播检索流程">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 12.5V3.5M4 7.5 8 3.5l4 4"/></svg>
          </button>
        </div>
        <div class="ui-trace-status">
          <span class="ui-trace-shimmer" data-status-text></span>
          <span class="ui-trace-meta" data-status-meta></span>
        </div>
        <div class="ui-trace-screens" aria-label="检索结果视图列表">
          <div class="ui-trace-track" data-screen-track></div>
        </div>
        <div class="ui-trace-detail" data-detail-bar></div>
      </div>
    `;

    const slotsHost = rootEl.querySelector('.ui-tool-slots');
    const presetsHost = rootEl.querySelector('.ui-trace-presets');
    const promptBody = rootEl.querySelector('[data-prompt-body]');
    const runBtn = rootEl.querySelector('.ui-trace-run');
    const statusText = rootEl.querySelector('[data-status-text]');
    const statusMeta = rootEl.querySelector('[data-status-meta]');
    const track = rootEl.querySelector('[data-screen-track]');
    const detailBar = rootEl.querySelector('[data-detail-bar]');

    function renderTools() {
      slotsHost.innerHTML = '';
      TOOLS.forEach((tool, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ui-tool-slot';
        btn.dataset.active = String(idx === activeToolIdx);
        btn.setAttribute('aria-pressed', String(idx === activeToolIdx));
        btn.setAttribute('aria-label', tool.name);
        btn.innerHTML = `${tool.svg}<span class="ui-tool-slot__name">${tool.name}</span>`;
        btn.addEventListener('click', () => {
          activeToolIdx = idx;
          renderTools();
          runSequence();
        });
        slotsHost.append(btn);
      });
    }

    function renderPresets() {
      presetsHost.innerHTML = '';
      SCENARIOS.forEach((sc, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ui-trace-preset';
        btn.textContent = sc.label;
        btn.setAttribute('aria-pressed', String(idx === activeScenarioIdx));
        btn.addEventListener('click', () => {
          activeScenarioIdx = idx;
          selectedScreenIdx = 0;
          renderPresets();
          runSequence();
        });
        presetsHost.append(btn);
      });
    }

    function renderScreens(scenario) {
      track.innerHTML = '';
      scenario.screens.forEach((sc, idx) => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = `ui-trace-screen${idx === selectedScreenIdx ? ' is-selected' : ''}`;
        card.style.setProperty('--idx', String(idx));
        card.innerHTML = `
          <div class="ui-trace-wire">
            <div class="ui-wire-bar ui-wire-bar--accent" style="width:${58 + (idx * 9) % 32}%"></div>
            <div class="ui-wire-bar" style="width:${42 + (idx * 13) % 40}%"></div>
            <div class="ui-wire-block">${sc.preview}</div>
          </div>
          <div>
            <div class="ui-trace-screen__name">${sc.name}</div>
            <div class="ui-trace-screen__tag">${sc.tag}</div>
          </div>
        `;
        card.addEventListener('click', () => {
          selectedScreenIdx = idx;
          track.querySelectorAll('.ui-trace-screen').forEach((el, i) => {
            el.classList.toggle('is-selected', i === idx);
          });
          updateDetail(scenario.screens[idx]);
          onSelectScreen?.(scenario.screens[idx], idx);
        });
        track.append(card);
      });
      updateDetail(scenario.screens[selectedScreenIdx] || scenario.screens[0]);
    }

    function updateDetail(screen) {
      if (!screen) return;
      detailBar.innerHTML = `<span><strong>${screen.name}</strong> · ${screen.note}</span><span class="ui-trace-meta">${screen.tag}</span>`;
    }

    function runSequence() {
      if (destroyed) return;
      clearTimers();
      const scenario = SCENARIOS[activeScenarioIdx];
      const tool = TOOLS[activeToolIdx];
      const fullPrompt = `[${tool.name}] ${scenario.prompt}`;

      if (reducedMotion) {
        promptBody.textContent = fullPrompt;
        statusText.classList.remove('is-streaming');
        statusText.textContent = `已通过 ${tool.name} 匹配 ${scenario.screens.length} 个组件视图`;
        statusMeta.textContent = '128ms';
        renderScreens(scenario);
        return;
      }

      promptBody.textContent = '';
      track.innerHTML = '';
      detailBar.innerHTML = `<span>等待检索完成…</span><span class="ui-trace-meta">${tool.name}</span>`;
      statusText.classList.add('is-streaming');
      statusText.textContent = `正在经由 ${tool.name} 检索组件模式…`;
      statusMeta.textContent = 'step 1/2';

      let charIdx = 0;
      const typeNext = () => {
        if (destroyed) return;
        if (charIdx < fullPrompt.length) {
          charIdx += 2;
          promptBody.textContent = fullPrompt.slice(0, charIdx);
          timers.add(window.setTimeout(typeNext, 22));
        } else {
          statusText.textContent = '正在汇总状态与交互细节…';
          statusMeta.textContent = 'step 2/2';
          timers.add(window.setTimeout(() => {
            if (destroyed) return;
            statusText.classList.remove('is-streaming');
            statusText.textContent = `已完成 · 返回 ${scenario.screens.length} 个可复用视图`;
            statusMeta.textContent = '142ms';
            renderScreens(scenario);
          }, 420));
        }
      };
      typeNext();
    }

    runBtn.addEventListener('click', runSequence);
    renderTools();
    renderPresets();
    runSequence();
    container.replaceChildren(rootEl);

    return {
      element: rootEl,
      replay: runSequence,
      setScenario(idx) {
        if (SCENARIOS[idx]) {
          activeScenarioIdx = idx;
          selectedScreenIdx = 0;
          renderPresets();
          runSequence();
        }
      },
      destroy() {
        destroyed = true;
        clearTimers();
        rootEl.remove();
      },
    };
  }

  function definePromptTraceElement(tagName = 'ui-prompt-trace') {
    if (typeof customElements === 'undefined' || customElements.get(tagName)) return;
    customElements.define(tagName, class extends HTMLElement {
      connectedCallback() {
        if (this._instance) return;
        this._instance = mountPromptTraceShowcase(this);
      }
      disconnectedCallback() {
        this._instance?.destroy();
        this._instance = null;
      }
    });
  }

  kit.mountPromptTraceShowcase = mountPromptTraceShowcase;
  kit.definePromptTraceElement = definePromptTraceElement;
})(typeof globalThis !== 'undefined' ? globalThis : window);
