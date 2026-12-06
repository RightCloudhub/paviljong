(function (root) {
  'use strict';
  const kit = (root.UIKit = root.UIKit || {});

  const DISCS = [
    { dx: '0px', dy: '-48px', c: '#ff4b5c' },
    { dx: '42px', dy: '-24px', c: '#ff9f1c' },
    { dx: '42px', dy: '24px', c: '#2ec4b6' },
    { dx: '0px', dy: '48px', c: '#3b82f6' },
    { dx: '-42px', dy: '24px', c: '#8b5cf6' },
    { dx: '-42px', dy: '-24px', c: '#ec4899' },
  ];

  const COLLAGE = [
    { x: '24%', y: '38%', sz: '68px', z: 68, rot: '-14deg', bg: 'linear-gradient(135deg, #0ea5e9, #2563eb)', label: '导航模块', svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h10M4 17h14"/></svg>' },
    { x: '39%', y: '62%', sz: '78px', z: 78, rot: '8deg', bg: 'linear-gradient(135deg, #10b981, #059669)', label: '状态胶囊', svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="7"/><path d="m9.5 12 2 2 3.5-4"/></svg>' },
    { x: '54%', y: '42%', sz: '90px', z: 90, rot: '-5deg', bg: 'linear-gradient(135deg, #6366f1, #4f46e5)', label: '设计令牌', svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/><path d="M11 7.5h5.5V13"/></svg>' },
    { x: '69%', y: '64%', sz: '74px', z: 74, rot: '13deg', bg: 'linear-gradient(135deg, #f59e0b, #ea580c)', label: '曲线缓动', svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 18c4 0 4-12 8-12s4 12 8 12"/></svg>' },
    { x: '78%', y: '34%', sz: '64px', z: 64, rot: '-11deg', bg: 'linear-gradient(135deg, #ec4899, #be185d)', label: '数据图表', svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 17V9m7 8V5m7 12v-6"/></svg>' },
  ];

  /**
   * Mounts the Orbital Color Burst & Layered Depth Collage component.
   */
  function mountOrbitalColorBurst(container, options = {}) {
    let phase = options.initialPhase || 'cycle';
    let blend = options.initialBlend || 'screen';
    let frontIdx = 2;

    const rootEl = document.createElement('section');
    rootEl.className = 'ui-orbital-wrap';
    rootEl.setAttribute('aria-label', '轨道图标聚散与色彩混合动效');

    rootEl.innerHTML = `
      <div class="ui-orbital-panel">
        <div class="ui-orbital-head">
          <div>
            <h3>色彩混合聚散集群</h3>
            <p>支持加色 (Screen) 与减色 (Multiply) 混合及聚散状态控制</p>
          </div>
          <div class="ui-ob-controls" role="group" aria-label="混合模式">
            <button type="button" class="ui-ob-btn" data-blend="screen" aria-pressed="${blend === 'screen'}">Screen</button>
            <button type="button" class="ui-ob-btn" data-blend="multiply" aria-pressed="${blend === 'multiply'}">Multiply</button>
          </div>
        </div>
        <div class="ui-burst-stage" data-phase="${phase}" data-blend="${blend}">
          <div class="ui-burst-spin">
            <div class="ui-burst-layer">
              ${DISCS.map(d => `<span class="ui-burst-disc" style="--dx:${d.dx};--dy:${d.dy};background:${d.c}"></span>`).join('')}
            </div>
          </div>
        </div>
        <div class="ui-orbital-foot">
          <div class="ui-ob-controls" role="group" aria-label="聚散状态">
            <button type="button" class="ui-ob-btn" data-phase="cycle" aria-pressed="${phase === 'cycle'}">自动聚散</button>
            <button type="button" class="ui-ob-btn" data-phase="burst" aria-pressed="${phase === 'burst'}">展开</button>
            <button type="button" class="ui-ob-btn" data-phase="gather" aria-pressed="${phase === 'gather'}">聚拢</button>
          </div>
          <code>isolation: isolate</code>
        </div>
      </div>

      <div class="ui-orbital-panel">
        <div class="ui-orbital-head">
          <div>
            <h3>局部层叠景深拼贴</h3>
            <p>点击任意圆角徽章将其置顶，层叠上下文严格隔离在容器内部</p>
          </div>
        </div>
        <div class="ui-depth-stage">
          ${COLLAGE.map((item, idx) => `
            <button type="button" class="ui-depth-token${idx === frontIdx ? ' is-front' : ''}" data-idx="${idx}" aria-label="${item.label}" style="--x:${item.x};--y:${item.y};--sz:${item.sz};--z:${item.z};--rot:${item.rot};background:${item.bg}">
              ${item.svg}
            </button>
          `).join('')}
        </div>
        <div class="ui-orbital-foot">
          <span data-collage-label>当前置顶：${COLLAGE[frontIdx].label}</span>
          <code>z-index: 64..90</code>
        </div>
      </div>
    `;

    const burstStage = rootEl.querySelector('.ui-burst-stage');
    const collageLabel = rootEl.querySelector('[data-collage-label]');
    const depthTokens = [...rootEl.querySelectorAll('.ui-depth-token')];

    function setBlend(next) {
      blend = next === 'multiply' ? 'multiply' : 'screen';
      burstStage.dataset.blend = blend;
      rootEl.querySelectorAll('[data-blend]').forEach(btn => {
        if (btn.classList.contains('ui-ob-btn')) {
          btn.setAttribute('aria-pressed', String(btn.dataset.blend === blend));
        }
      });
    }

    function setPhase(next) {
      if (!['cycle', 'burst', 'gather'].includes(next)) return;
      phase = next;
      burstStage.dataset.phase = phase;
      rootEl.querySelectorAll('[data-phase]').forEach(btn => {
        if (btn.classList.contains('ui-ob-btn')) {
          btn.setAttribute('aria-pressed', String(btn.dataset.phase === phase));
        }
      });
    }

    rootEl.querySelectorAll('.ui-ob-btn[data-blend]').forEach(btn => {
      btn.addEventListener('click', () => setBlend(btn.dataset.blend));
    });
    rootEl.querySelectorAll('.ui-ob-btn[data-phase]').forEach(btn => {
      btn.addEventListener('click', () => setPhase(btn.dataset.phase));
    });

    depthTokens.forEach(btn => {
      btn.addEventListener('click', () => {
        frontIdx = Number(btn.dataset.idx);
        depthTokens.forEach((t, i) => t.classList.toggle('is-front', i === frontIdx));
        collageLabel.textContent = `当前置顶：${COLLAGE[frontIdx].label}`;
      });
    });

    container.replaceChildren(rootEl);

    return {
      element: rootEl,
      setBlend,
      setPhase,
      destroy() {
        rootEl.remove();
      },
    };
  }

  function defineOrbitalColorBurstElement(tagName = 'ui-orbital-color-burst') {
    if (typeof customElements === 'undefined' || customElements.get(tagName)) return;
    customElements.define(tagName, class extends HTMLElement {
      connectedCallback() {
        if (this._instance) return;
        this._instance = mountOrbitalColorBurst(this);
      }
      disconnectedCallback() {
        this._instance?.destroy();
        this._instance = null;
      }
    });
  }

  kit.mountOrbitalColorBurst = mountOrbitalColorBurst;
  kit.defineOrbitalColorBurstElement = defineOrbitalColorBurstElement;
})(typeof globalThis !== 'undefined' ? globalThis : window);
