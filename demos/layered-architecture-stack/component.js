(function (root) {
  'use strict';
  const kit = (root.UIKit = root.UIKit || {});

  const MANIFEST_LINES = [
    { text: '{', group: '' },
    { text: '  <span class="ui-tk-k">"schemaVersion"</span>: <span class="ui-tk-v">1</span>,', group: 'id' },
    { text: '  <span class="ui-tk-k">"id"</span>: <span class="ui-tk-s">"example.summary-panel"</span>,', group: 'id' },
    { text: '  <span class="ui-tk-k">"version"</span>: <span class="ui-tk-s">"1.0.0"</span>,', group: 'id' },
    { text: '  <span class="ui-tk-k">"entrypoints"</span>: {', group: 'entry' },
    { text: '    <span class="ui-tk-k">"host"</span>: { <span class="ui-tk-k">"file"</span>: <span class="ui-tk-s">"host.js"</span>, <span class="ui-tk-k">"mode"</span>: <span class="ui-tk-s">"brokered"</span> },', group: 'entry host' },
    { text: '    <span class="ui-tk-k">"surface"</span>: { <span class="ui-tk-k">"file"</span>: <span class="ui-tk-s">"surface.js"</span>, <span class="ui-tk-k">"supports"</span>: [<span class="ui-tk-s">"web"</span>, <span class="ui-tk-s">"desktop"</span>] }', group: 'entry surface' },
    { text: '  },', group: 'entry' },
    { text: '  <span class="ui-tk-k">"provides"</span>: {', group: 'svc' },
    { text: '    <span class="ui-tk-k">"tool"</span>: { <span class="ui-tk-k">"name"</span>: <span class="ui-tk-s">"text_metrics"</span>, <span class="ui-tk-k">"operation"</span>: <span class="ui-tk-s">"read"</span> }', group: 'svc' },
    { text: '  },', group: 'svc' },
    { text: '  <span class="ui-tk-k">"contributions"</span>: [{', group: 'contrib' },
    { text: '    <span class="ui-tk-k">"kind"</span>: <span class="ui-tk-s">"panel"</span>, <span class="ui-tk-k">"slot"</span>: <span class="ui-tk-s">"workbench.secondary"</span>, <span class="ui-tk-k">"order"</span>: <span class="ui-tk-v">20</span>', group: 'contrib' },
    { text: '  }]', group: 'contrib' },
    { text: '}', group: '' },
  ];

  const HOST_LINES = [
    { text: '<span class="ui-tk-k">import</span> { defineHostModule, registerTool } <span class="ui-tk-k">from</span> <span class="ui-tk-s">\'@kit/runtime-sdk\'</span>;', group: 'host' },
    { text: '<span class="ui-tk-k">import</span> manifest <span class="ui-tk-k">from</span> <span class="ui-tk-s">\'./extension.json\'</span>;', group: 'id' },
    { text: '', group: '' },
    { text: '<span class="ui-tk-k">export default</span> defineHostModule({', group: 'host' },
    { text: '  activate(ctx) {', group: 'host' },
    { text: '    <span class="ui-tk-c">// 复用清单中声明的同一契约，零重复配置</span>', group: 'svc' },
    { text: '    registerTool(ctx, manifest.provides.tool, <span class="ui-tk-k">async</span> (input, call) =&gt; {', group: 'svc' },
    { text: '      <span class="ui-tk-k">const</span> stats = <span class="ui-tk-k">await</span> call.workspace.measure(input.target);', group: 'svc' },
    { text: '      <span class="ui-tk-k">return</span> { words: stats.words, lines: stats.lines };', group: 'svc' },
    { text: '    });', group: 'svc' },
    { text: '  },', group: 'host' },
    { text: '});', group: 'host' },
  ];

  /**
   * Mounts the Layered Architecture Stack & Manifest Code Linkage component.
   */
  function mountLayeredArchitectureStack(container, options = {}) {
    let activeTab = options.initialTab === 'host' ? 'host' : 'manifest';
    let hlGroup = options.initialGroup || 'entry';

    const rootEl = document.createElement('section');
    rootEl.className = 'ui-arch-wrap';
    rootEl.setAttribute('aria-label', '三层架构拓扑与契约代码联动');

    rootEl.innerHTML = `
      <div class="ui-arch-head">
        <h2>三层解耦架构 · 清单与代码双向联动</h2>
        <p>界面层、宿主层与运行时层通过跨层脉冲通道解耦；点击或悬停下方目录项与字段标签，即可高亮右侧对应代码行。</p>
      </div>

      <div class="ui-realms-card">
        <div class="ui-realms-wire" aria-hidden="true"><i></i><i></i></div>
        <div class="ui-realm-row">
          <h4>界面层<small>INTERFACE</small></h4>
          <div>
            <p>负责面板、编辑器视图、状态栏与命令入口的声明式挂载，可运行于隔离容器或主渲染进程。</p>
            <div class="ui-realm-chips"><span>16 类视图插槽</span><span>主题变量继承</span><span>键盘导航</span></div>
          </div>
        </div>
        <div class="ui-realm-row">
          <h4>宿主层<small>HOST</small></h4>
          <div>
            <p>处理扩展激活、工具注册、上下文摘要策略与子进程代理通信，不直接触碰底层文件系统细节。</p>
            <div class="ui-realm-chips"><span>版本化契约</span><span>子进程隔离</span><span>按需唤醒</span></div>
          </div>
        </div>
        <div class="ui-realm-row">
          <h4>运行时层<small>RUNTIME</small></h4>
          <div>
            <p>提供沙盒文件读写、权限审批闸门、轮次快照与本地存储保障，所有高危操作在此统一拦截。</p>
            <div class="ui-realm-chips"><span>沙盒权限校验</span><span>轮次快照</span><span>持久化索引</span></div>
          </div>
        </div>
      </div>

      <div class="ui-anatomy-grid">
        <div class="ui-file-tree">
          <div class="ui-tree-root">extensions/summary-panel/</div>
          <div class="ui-tree-item" data-group="id">
            <svg viewBox="0 0 24 24"><path d="M14 3.5H7a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8.5z"/><path d="M14 3.5v5h5"/></svg>
            <div>
              <code>extension.json</code>
              <p>静态契约清单。发现、权限审查与工具 Schema 解析无需运行任何业务代码。</p>
              <div class="ui-key-chips">
                <button type="button" class="ui-key-chip" data-hl="id">Identity</button>
                <button type="button" class="ui-key-chip" data-hl="entry">Entry points</button>
                <button type="button" class="ui-key-chip" data-hl="svc">Services</button>
                <button type="button" class="ui-key-chip" data-hl="contrib">UI slots</button>
              </div>
            </div>
          </div>
          <div class="ui-tree-item" data-group="host">
            <svg viewBox="0 0 24 24"><path d="m8 9-3 3 3 3M16 9l3 3-3 3"/></svg>
            <div>
              <code>host.js</code>
              <p>宿主端逻辑：工具处理器、协议适配与上下文裁剪算法，在代理子进程中按需激活。</p>
            </div>
          </div>
          <div class="ui-tree-item" data-group="surface">
            <svg viewBox="0 0 24 24"><rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><path d="M9 4.5v15"/></svg>
            <div>
              <code>surface.js</code>
              <p>界面端视图：声明式卡片、交互表单与自定义面板，与宿主通过消息通道同步状态。</p>
            </div>
          </div>
        </div>

        <div class="ui-code-card">
          <div class="ui-code-tabs" role="tablist" aria-label="代码文件标签">
            <button type="button" class="ui-code-tab" role="tab" data-tab="manifest" aria-selected="${activeTab === 'manifest'}">extension.json</button>
            <button type="button" class="ui-code-tab" role="tab" data-tab="host" aria-selected="${activeTab === 'host'}">host.js</button>
          </div>
          <pre class="ui-code-pre" data-code-pre></pre>
        </div>
      </div>
    `;

    const pre = rootEl.querySelector('[data-code-pre]');
    const chips = [...rootEl.querySelectorAll('.ui-key-chip')];
    const treeItems = [...rootEl.querySelectorAll('.ui-tree-item')];
    const tabs = [...rootEl.querySelectorAll('.ui-code-tab')];

    function renderCode() {
      const lines = activeTab === 'host' ? HOST_LINES : MANIFEST_LINES;
      pre.innerHTML = lines.map(ln => {
        const groups = ln.group ? ln.group.split(' ') : [];
        const hl = hlGroup && groups.includes(hlGroup);
        return `<span class="ui-code-line${hl ? ' is-hl' : ''}">${ln.text || ' '}</span>`;
      }).join('');

      tabs.forEach(t => t.setAttribute('aria-selected', String(t.dataset.tab === activeTab)));
      chips.forEach(c => c.setAttribute('aria-pressed', String(c.dataset.hl === hlGroup)));
      treeItems.forEach(item => {
        item.classList.toggle('is-active', item.dataset.group === hlGroup);
      });
    }

    chips.forEach(chip => {
      chip.addEventListener('click', e => {
        e.stopPropagation();
        activeTab = 'manifest';
        hlGroup = chip.dataset.hl;
        renderCode();
      });
      chip.addEventListener('mouseenter', () => {
        hlGroup = chip.dataset.hl;
        renderCode();
      });
    });

    treeItems.forEach(item => {
      item.addEventListener('click', () => {
        const g = item.dataset.group;
        if (g === 'host') activeTab = 'host';
        else activeTab = 'manifest';
        hlGroup = g;
        renderCode();
      });
    });

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        activeTab = tab.dataset.tab;
        renderCode();
      });
    });

    renderCode();
    container.replaceChildren(rootEl);

    return {
      element: rootEl,
      setTab(tab) {
        if (tab === 'manifest' || tab === 'host') {
          activeTab = tab;
          renderCode();
        }
      },
      highlight(group) {
        hlGroup = group;
        renderCode();
      },
      destroy() {
        rootEl.remove();
      },
    };
  }

  function defineLayeredArchitectureStackElement(tagName = 'ui-layered-architecture') {
    if (typeof customElements === 'undefined' || customElements.get(tagName)) return;
    customElements.define(tagName, class extends HTMLElement {
      connectedCallback() {
        if (this._instance) return;
        this._instance = mountLayeredArchitectureStack(this);
      }
      disconnectedCallback() {
        this._instance?.destroy();
        this._instance = null;
      }
    });
  }

  kit.mountLayeredArchitectureStack = mountLayeredArchitectureStack;
  kit.defineLayeredArchitectureStackElement = defineLayeredArchitectureStackElement;
})(typeof globalThis !== 'undefined' ? globalThis : window);
