(function (root) {
  'use strict';
  const kit = (root.UIKit = root.UIKit || {});

  const ICONS = {
    trim: '<svg viewBox="0 0 24 24"><path d="M4 6h16M4 9.5h11"/><circle class="fill hc-a-dot" style="--di:0" cx="8" cy="13" r="1.1"/><circle class="fill hc-a-dot" style="--di:1" cx="12" cy="13" r="1.1"/><circle class="fill hc-a-dot" style="--di:2" cx="16" cy="13" r="1.1"/><path d="M4 16.5h13M4 20h8"/></svg>',
    prep: '<svg viewBox="0 0 24 24"><path d="M12 4.5a7.5 7.5 0 1 1 0 15a7.5 7.5 0 1 1 0-15" opacity=".28"/><path class="hc-a-ring sage" pathLength="1" d="M12 4.5a7.5 7.5 0 1 1 0 15a7.5 7.5 0 1 1 0-15"/><path d="M9.5 12h5"/></svg>',
    quota: '<svg viewBox="0 0 24 24"><rect class="fill hc-a-dot" style="--di:0" x="5" y="7" width="2" height="10" rx="1"/><rect class="fill hc-a-dot" style="--di:1" x="9.5" y="7" width="2" height="10" rx="1"/><rect class="fill hc-a-dot" style="--di:2" x="14" y="7" width="2" height="10" rx="1"/><path class="sage" d="M3.5 16 20.5 8"/></svg>',
    search: '<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="5.5"/><path class="sage" d="m14.8 14.8 4.7 4.7"/></svg>',
    sandbox: '<svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="14" rx="2.5"/><path class="hc-a-pulse sage" d="m9 10 2.5 2L9 14m4 0h3"/></svg>',
    retry: '<svg viewBox="0 0 24 24"><path class="hc-a-ring" pathLength="1" d="M19 12a7 7 0 1 1-2.2-5.1"/><path class="sage" d="M19 4.5v3.8h-3.8"/></svg>',
    queue: '<svg viewBox="0 0 24 24"><path d="M5 7h14M5 12h14M5 17h9"/><circle class="fill hc-a-pulse sage" cx="17.5" cy="17" r="2"/></svg>',
    plugin: '<svg viewBox="0 0 24 24"><path d="M8 7v3m8-3v3M6.5 10h11v3a5.5 5.5 0 0 1-11 0z"/><path class="sage" d="M12 18.5V21"/></svg>',
    snap: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7.5"/><path class="sage" d="M12 8v4l3 2"/></svg>',
    guard: '<svg viewBox="0 0 24 24"><path d="M12 3.5 19 6.5v5c0 4.5-3 7.6-7 9-4-1.4-7-4.5-7-9v-5z"/><path class="sage hc-a-ring" pathLength="1" d="m9.2 12.2 2 2 4-4"/></svg>',
    cache: '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="7" rx="7" ry="2.8"/><path d="M5 7v5c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V7"/><path class="sage" d="M5 12v5c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-5"/></svg>',
    core: '<svg viewBox="0 0 48 48"><polygon points="24,4 42,14 42,34 24,44 6,34 6,14" fill="none" stroke="currentColor" stroke-width="2.4"/><polygon points="24,13 33,18 33,30 24,35 15,30 15,18" fill="currentColor" opacity=".88"/></svg>',
  };

  const ROWS = [
    [
      { id: 'trim', ring: 2, title: '结构裁剪', sub: '按结构精简长输出', detail: '自动折叠冗长日志并保留原始数据索引，避免关键上下文被挤出窗口。', ico: 'trim' },
      { id: 'prep', ring: 2, title: '上下文预热', sub: '后台自动整理摘要', detail: '在空闲周期异步压缩历史对话和工具返回结果，保持下一轮响应敏捷。', ico: 'prep' },
      { id: 'quota', ring: 2, title: '配额守卫', sub: '预算与并发节流', detail: '按调用阶段设置令牌与步数预算，防止死循环导致的无效消耗。', ico: 'quota' },
    ],
    [
      { id: 'search', ring: 2, title: '混合检索', sub: '符号与语义双路匹配', detail: '同时结合文件路径、AST 符号与语义向量索引，毫秒级定位相关片段。', ico: 'search' },
      { id: 'sandbox', ring: 1, title: '沙盒执行', sub: '隔离目录与权限边界', detail: '所有文件读写与终端命令都在显式授权的隔离范围内运行。', ico: 'sandbox' },
      { id: 'guard', ring: 1, title: '契约校验', sub: '输入输出模式验证', detail: '在工具调用前后自动核验 Schema 类型与边界条件，拦截异常参数。', ico: 'guard' },
      { id: 'cache', ring: 2, title: '热缓存层', sub: '复用高频只读结果', detail: '对文件指纹未变的重复读取请求直接命中内存缓存。', ico: 'cache' },
    ],
    [
      { id: 'snap', ring: 2, title: '轮次快照', sub: '每步变更可一键回退', detail: '每次文件修改按轮次记录差异快照，支持单步撤销与恢复。', ico: 'snap' },
      { id: 'queue', ring: 1, title: '调度队列', sub: '多节点并行编排', detail: '把相互独立的调研、实现与校验子任务分发到并行执行轨道。', ico: 'queue' },
      { id: 'core', ring: 0, core: true, title: '核心引擎', sub: '推理与决策中枢', detail: '核心推理模块居中，周围两圈能力单元为其提供上下文、工具、沙盒与恢复保障。', ico: 'core' },
      { id: 'plugin', ring: 1, title: '扩展协议', sub: '统一工具注册规范', detail: '内置工作台与第三方扩展共用同一套清单契约，可按需热插拔。', ico: 'plugin' },
      { id: 'retry', ring: 2, title: '异常自愈', sub: '失败自动退避重试', detail: '识别瞬时网络错误或校验失败，附带诊断线索引导自我修正。', ico: 'retry' },
    ],
    [
      { id: 'trace', ring: 2, title: '全链路日志', sub: '操作耗时与状态追踪', detail: '记录每一次工具调用参数、返回状态与耗时分布，便于事后回放。', ico: 'trim' },
      { id: 'handoff', ring: 1, title: '差异交接', sub: '逐文件 diff 传阅', detail: '协作节点之间通过结构化补丁而非自然语言描述传递代码变更。', ico: 'sandbox' },
      { id: 'approve', ring: 1, title: '审批闸门', sub: '高风险动作显式确认', detail: '涉及外发请求或破坏性写入前暂停并请求人工确认授权。', ico: 'guard' },
      { id: 'sync', ring: 2, title: '多端同步', sub: '桌面与移动实时联动', detail: '状态机与任务进度通过加密通道实时同步到不同尺寸终端。', ico: 'prep' },
    ],
    [
      { id: 'offline', ring: 2, title: '断点续传', sub: '中断后恢复未完进度', detail: '任务流持久化存储，进程重启后从最近稳定检查点继续执行。', ico: 'snap' },
      { id: 'policy', ring: 2, title: '策略隔离', sub: '请求与授权解耦', detail: '扩展可声明所需能力范围，但实际授予权限由宿主按策略决定。', ico: 'quota' },
      { id: 'stream', ring: 2, title: '流式反馈', sub: '逐帧更新进度状态', detail: '支持无阻塞流式输出与实时取消令牌，随时中止当前步骤。', ico: 'queue' },
    ],
  ];

  /**
   * Mounts the Honeycomb Capability Matrix component.
   */
  function mountHoneycombMatrix(container, options = {}) {
    let selectedId = options.initialCell || 'core';
    const allCells = ROWS.flat();
    const onSelect = typeof options.onSelect === 'function' ? options.onSelect : null;

    const rootEl = document.createElement('section');
    rootEl.className = 'ui-honeycomb-wrap';
    rootEl.setAttribute('aria-label', '蜂窝能力矩阵架构图');

    rootEl.innerHTML = `
      <div class="ui-hc-head">
        <span class="ui-hc-kicker">02 · 外围能力矩阵</span>
        <h2 class="ui-hc-title">核心居中，能力单元环绕支撑</h2>
        <p class="ui-hc-desc">六边形蜂窝栅格随视口等比缩放，内圈与外圈单元按梯度波纹周期亮起；点击任意六边形即可查看对应职责说明。</p>
      </div>
      <div class="ui-comb" role="grid" aria-label="蜂窝架构图"></div>
      <div class="ui-hc-inspector" aria-live="polite"></div>
    `;

    const comb = rootEl.querySelector('.ui-comb');
    const inspector = rootEl.querySelector('.ui-hc-inspector');

    function render() {
      comb.innerHTML = '';
      ROWS.forEach(row => {
        const rowEl = document.createElement('div');
        rowEl.className = 'ui-comb-row';
        row.forEach(cell => {
          const hex = document.createElement('div');
          hex.className = `ui-hex${cell.core ? ' is-core' : ` is-ring${cell.ring}`}${cell.id === selectedId ? ' is-selected' : ''}`;
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'ui-hex-btn';
          btn.setAttribute('aria-pressed', String(cell.id === selectedId));
          btn.innerHTML = cell.core
            ? `<span class="ui-core-mark" aria-hidden="true">${ICONS.core}</span><b class="ui-hex-title">${cell.title}</b><span class="ui-hex-sub">${cell.sub}</span>`
            : `<span class="ui-hex-ico" aria-hidden="true">${ICONS[cell.ico]}</span><b class="ui-hex-title">${cell.title}</b><span class="ui-hex-sub">${cell.sub}</span>`;
          btn.addEventListener('click', () => selectCell(cell.id));
          hex.append(btn);
          rowEl.append(hex);
        });
        comb.append(rowEl);
      });

      const current = allCells.find(c => c.id === selectedId) || allCells[0];
      const ringLabel = current.core ? 'CORE · 中心核' : current.ring === 1 ? 'RING 1 · 核心支撑层' : 'RING 2 · 外围保障层';
      inspector.innerHTML = `
        <div>
          <span class="ui-hc-inspector__ring">${ringLabel}</span>
          <b>${current.title} — ${current.sub}</b>
          <p>${current.detail}</p>
        </div>
      `;
    }

    function selectCell(id) {
      if (!allCells.some(c => c.id === id)) return;
      selectedId = id;
      render();
      onSelect?.(allCells.find(c => c.id === id));
    }

    render();
    container.replaceChildren(rootEl);

    return {
      element: rootEl,
      selectCell,
      destroy() {
        rootEl.remove();
      },
    };
  }

  function defineHoneycombMatrixElement(tagName = 'ui-honeycomb-matrix') {
    if (typeof customElements === 'undefined' || customElements.get(tagName)) return;
    customElements.define(tagName, class extends HTMLElement {
      connectedCallback() {
        if (this._instance) return;
        this._instance = mountHoneycombMatrix(this);
      }
      disconnectedCallback() {
        this._instance?.destroy();
        this._instance = null;
      }
    });
  }

  kit.mountHoneycombMatrix = mountHoneycombMatrix;
  kit.defineHoneycombMatrixElement = defineHoneycombMatrixElement;
})(typeof globalThis !== 'undefined' ? globalThis : window);
