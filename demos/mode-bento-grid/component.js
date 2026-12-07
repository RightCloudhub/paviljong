(function (root) {
  'use strict';
  const kit = (root.UIKit = root.UIKit || {});

  const DEFAULT_MODES = [
    {
      id: 'code',
      name: '工程研发',
      code: 'CODE',
      tagline: '面向源码修改与构建验证',
      body: '读取并修改代码、执行终端命令、运行单元测试；每次编辑按轮次留存检查点，可随时一键回滚。',
      iconClass: 'ui-mode-ico--code',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path class="a" pathLength="1" d="M4.8 3.5h4.4a1.3 1.3 0 0 1 1.3 1.3v4.4a1.3 1.3 0 0 1-1.3 1.3H4.8a1.3 1.3 0 0 1-1.3-1.3V4.8a1.3 1.3 0 0 1 1.3-1.3Z"/><path class="b" pathLength="1" d="M14.8 13.5h4.4a1.3 1.3 0 0 1 1.3 1.3v4.4a1.3 1.3 0 0 1-1.3 1.3h-4.4a1.3 1.3 0 0 1-1.3-1.3v-4.4a1.3 1.3 0 0 1 1.3-1.3Z"/><path pathLength="1" d="M10.5 7h6.5v6.5m-3.5 3.5H7v-6.5"/></svg>',
      mates: [
        { name: '实现节点', color: '#8b5cf6' },
        { name: '校验节点', color: '#10b981' },
      ],
      tools: ['read_file', 'patch_diff', 'shell_exec', 'test_runner'],
    },
    {
      id: 'research',
      name: '深度调研',
      code: 'RESEARCH',
      tagline: '多源信息检索与交叉核验',
      body: '并行抓取网页与长文档、提炼关键事实与引用来源，先交叉比对可信度，再输出结构化研究报告。',
      iconClass: 'ui-mode-ico--research',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle pathLength="1" cx="12" cy="12" r="7.5"/><circle pathLength="1" cx="12" cy="12" r="2.5"/><circle class="dot" cx="12" cy="4.5" r="1.4" fill="currentColor" stroke="none"/></svg>',
      mates: [
        { name: '检索节点', color: '#0ea5e9' },
        { name: '核验节点', color: '#f59e0b' },
      ],
      tools: ['web_search', 'fetch_doc', 'cite_check', 'report_md'],
    },
    {
      id: 'office',
      name: '文档协作',
      code: 'OFFICE',
      tagline: '表格、文稿与演示材料生成',
      body: '直接读写本地表格、文稿与幻灯片结构，保留既有版式与样式规范，支持批量审阅与修订摘要。',
      iconClass: 'ui-mode-ico--doc',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect pathLength="1" x="4.5" y="3.5" width="15" height="17" rx="2.5"/><path class="ln" pathLength="1" d="M8.5 9h7"/><path class="ln" pathLength="1" d="M8.5 13h5"/><path pathLength="1" d="M8.5 16.5h3.5"/></svg>',
      mates: [
        { name: '撰稿节点', color: '#ec4899' },
        { name: '排版节点', color: '#3b82f6' },
      ],
      tools: ['sheet_eval', 'doc_patch', 'slide_layout', 'export_pdf'],
    },
    {
      id: 'general',
      name: '通用编排',
      code: 'GENERAL',
      tagline: '跨领域任务的灵活自适应起点',
      body: '按任务意图动态装配所需工具和协作角色，在文件整理、脚本自动化与日常问答间平滑切换。',
      iconClass: 'ui-mode-ico--general',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><g class="g-rot"><rect pathLength="1" x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect pathLength="1" x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect pathLength="1" x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><circle pathLength="1" cx="16.75" cy="16.75" r="3.25"/></g></svg>',
      mates: [
        { name: '调度核心', color: '#2563eb' },
        { name: '执行助手', color: '#64748b' },
      ],
      tools: ['planner', 'file_ops', 'browser_view', 'cron_task'],
    },
  ];

  /**
   * Mounts the 4-Mode Bento Grid component.
   */
  function mountModeBentoGrid(container, options = {}) {
    const modes = options.modes || DEFAULT_MODES;
    let activeId = options.initialMode || modes[0].id;
    const onModeChange = typeof options.onModeChange === 'function' ? options.onModeChange : null;

    const rootEl = document.createElement('section');
    rootEl.className = 'ui-modes-wrap';
    rootEl.setAttribute('aria-label', '四象限工作模式卡片');

    rootEl.innerHTML = `
      <div class="ui-modes-head">
        <span class="ui-modes-kicker">01 · 工作模式矩阵</span>
        <h2 class="ui-modes-title">按场景切换的模块化工作台</h2>
        <p class="ui-modes-sub">不同模式决定初始挂载的工具集与协作角色。悬停卡片可触发 SVG 路径描边与微循环动效，点击切换当前激活模式。</p>
      </div>
      <div class="ui-modes-grid" role="group" aria-label="选择工作模式"></div>
      <div class="ui-modes-detail" aria-live="polite"></div>
    `;

    const grid = rootEl.querySelector('.ui-modes-grid');
    const detail = rootEl.querySelector('.ui-modes-detail');

    function render() {
      grid.innerHTML = '';
      modes.forEach(mode => {
        const isActive = mode.id === activeId;
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'ui-mode-card';
        card.setAttribute('aria-pressed', String(isActive));
        card.innerHTML = `
          <span class="ui-mode-ico ${mode.iconClass}" aria-hidden="true">${mode.svg}</span>
          <h3 class="ui-mode-name">${mode.name}<span>${mode.code}</span></h3>
          <p class="ui-mode-tag">${mode.tagline}</p>
          <p class="ui-mode-body">${mode.body}</p>
          <div class="ui-mode-mates">
            ${mode.mates.map(m => `<span class="ui-mode-mate"><i style="background:${m.color}"></i>${m.name}</span>`).join('')}
          </div>
        `;
        card.addEventListener('click', () => setMode(mode.id));
        grid.append(card);
      });

      const current = modes.find(m => m.id === activeId) || modes[0];
      detail.innerHTML = `
        <div class="ui-modes-detail__info">
          <b>当前模式：${current.name} (${current.code})</b>
          <p>${current.tagline} · 已装配 ${current.tools.length} 项默认能力</p>
        </div>
        <div class="ui-modes-tools">
          ${current.tools.map(t => `<span class="ui-modes-tool">${t}</span>`).join('')}
        </div>
      `;
    }

    function setMode(id) {
      if (!modes.some(m => m.id === id)) return;
      activeId = id;
      render();
      onModeChange?.(modes.find(m => m.id === id));
    }

    render();
    container.replaceChildren(rootEl);

    return {
      element: rootEl,
      setMode,
      getMode: () => activeId,
      destroy() {
        rootEl.remove();
      },
    };
  }

  function defineModeBentoGridElement(tagName = 'ui-mode-bento-grid') {
    if (typeof customElements === 'undefined' || customElements.get(tagName)) return;
    customElements.define(tagName, class extends HTMLElement {
      connectedCallback() {
        if (this._instance) return;
        this._instance = mountModeBentoGrid(this, {
          initialMode: this.getAttribute('mode') || undefined,
        });
      }
      disconnectedCallback() {
        this._instance?.destroy();
        this._instance = null;
      }
    });
  }

  kit.mountModeBentoGrid = mountModeBentoGrid;
  kit.defineModeBentoGridElement = defineModeBentoGridElement;
})(typeof globalThis !== 'undefined' ? globalThis : window);
