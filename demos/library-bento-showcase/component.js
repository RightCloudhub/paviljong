(function (root) {
  'use strict';
  const kit = (root.UIKit = root.UIKit || {});

  /**
   * Mounts the 6-Tile Interactive Resource Bento Grid component.
   */
  function mountLibraryBentoShowcase(container, options = {}) {
    let appOrder = [0, 1, 2];
    let switchOn = true;
    let segIdx = 0;

    const rootEl = document.createElement('section');
    rootEl.className = 'ui-lib-bento';
    rootEl.setAttribute('aria-label', '六格交互式资源画廊网格');

    const apps = [
      { bg: 'linear-gradient(135deg, #2563eb, #4f46e5)', svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/><circle cx="16.5" cy="7.5" r="3"/></svg>' },
      { bg: 'linear-gradient(135deg, #10b981, #0d9488)', svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14M12 5v14"/></svg>' },
      { bg: 'linear-gradient(135deg, #f97316, #db2777)', svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><polygon points="12 4 20 19 4 19"/></svg>' },
    ];

    rootEl.innerHTML = `
      <div class="ui-lib-head">
        <h2>一套画廊网格，装下六类设计资产</h2>
        <p>每个卡片单元内置独立的微交互或状态演示：点击应用叠卡轮换层级，悬停视图查看视差，直接操作开关与分段控件。</p>
      </div>
      <div class="ui-lib-grid">
        <article class="ui-lib-tile">
          <div class="ui-lib-tile__title">应用图标栈</div>
          <div class="ui-lib-tile__sub">点击扇形卡片轮换置顶</div>
          <div class="ui-lib-tile__stage">
            <div class="ui-apps-fan" role="button" tabindex="0" aria-label="轮换应用卡片顺序">
              ${apps.map((a, idx) => `<div class="ui-app-squircle" data-app="${idx}" data-pos="${idx}" style="background:${a.bg}">${a.svg}</div>`).join('')}
            </div>
          </div>
        </article>

        <article class="ui-lib-tile">
          <div class="ui-lib-tile__title">响应式网页</div>
          <div class="ui-lib-tile__sub">桌面与移动端双视口视差</div>
          <div class="ui-lib-tile__stage">
            <div class="ui-sites-pair">
              <div class="ui-site-desktop">
                <div class="ui-mini-line" style="width:45%"></div>
                <div class="ui-mini-hero"></div>
                <div class="ui-mini-line" style="width:72%"></div>
              </div>
              <div class="ui-site-mobile">
                <div class="ui-mini-line" style="width:65%"></div>
                <div class="ui-mini-hero"></div>
                <div class="ui-mini-line" style="width:80%"></div>
              </div>
            </div>
          </div>
        </article>

        <article class="ui-lib-tile">
          <div class="ui-lib-tile__title">界面瀑布流</div>
          <div class="ui-lib-tile__sub">三栏错落线框景深</div>
          <div class="ui-lib-tile__stage">
            <div class="ui-screens-cascade">
              <div class="ui-mini-screen"><div class="ui-mini-line" style="width:70%"></div><div class="ui-mini-hero"></div></div>
              <div class="ui-mini-screen"><div class="ui-mini-line" style="width:50%"></div><div class="ui-mini-hero"></div><div class="ui-mini-line" style="width:85%"></div></div>
              <div class="ui-mini-screen"><div class="ui-mini-line" style="width:60%"></div><div class="ui-mini-hero"></div></div>
            </div>
          </div>
        </article>

        <article class="ui-lib-tile">
          <div class="ui-lib-tile__title">任务流程图</div>
          <div class="ui-lib-tile__sub">虚线脉冲连接节点</div>
          <div class="ui-lib-tile__stage">
            <div class="ui-flow-diagram">
              <div class="ui-flow-row">
                <span class="ui-flow-node">入口</span>
                <span class="ui-flow-wire"></span>
                <span class="ui-flow-node">校验</span>
                <span class="ui-flow-wire"></span>
                <span class="ui-flow-node is-end">完成</span>
              </div>
              <div class="ui-flow-row" style="padding:0 18px">
                <span class="ui-flow-node">草稿</span>
                <span class="ui-flow-wire"></span>
                <span class="ui-flow-node">确认</span>
              </div>
            </div>
          </div>
        </article>

        <article class="ui-lib-tile">
          <div class="ui-lib-tile__title">弹性动效</div>
          <div class="ui-lib-tile__sub">过冲弹簧与形变反馈</div>
          <div class="ui-lib-tile__stage">
            <div class="ui-anim-track">
              <div class="ui-anim-rail"><div class="ui-anim-puck"></div></div>
              <div class="ui-anim-meta"><span>spring(.3, 1.35)</span><span>60fps</span></div>
            </div>
          </div>
        </article>

        <article class="ui-lib-tile">
          <div class="ui-lib-tile__title">微交互元素</div>
          <div class="ui-lib-tile__sub">可操作的开关与分段控件</div>
          <div class="ui-lib-tile__stage">
            <div class="ui-elem-cluster">
              <div class="ui-elem-row">
                <span data-switch-label>自动同步</span>
                <button type="button" class="ui-mini-switch" role="switch" aria-checked="true" aria-label="切换自动同步"><i></i></button>
              </div>
              <div class="ui-mini-seg" role="group" aria-label="视图密度">
                <button type="button" data-seg="0" aria-pressed="true">紧凑</button>
                <button type="button" data-seg="1" aria-pressed="false">标准</button>
                <button type="button" data-seg="2" aria-pressed="false">宽松</button>
              </div>
            </div>
          </div>
        </article>
      </div>
    `;

    const fan = rootEl.querySelector('.ui-apps-fan');
    const squircles = [...rootEl.querySelectorAll('.ui-app-squircle')];
    const sw = rootEl.querySelector('.ui-mini-switch');
    const swLabel = rootEl.querySelector('[data-switch-label]');
    const segBtns = [...rootEl.querySelectorAll('.ui-mini-seg button')];

    function rotateApps() {
      appOrder = [appOrder[2], appOrder[0], appOrder[1]];
      squircles.forEach((el, idx) => {
        el.dataset.pos = String(appOrder[idx]);
      });
    }

    fan.addEventListener('click', rotateApps);
    fan.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        rotateApps();
      }
    });

    sw.addEventListener('click', () => {
      switchOn = !switchOn;
      sw.setAttribute('aria-checked', String(switchOn));
      swLabel.textContent = switchOn ? '自动同步 · 开' : '自动同步 · 关';
    });

    segBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        segIdx = Number(btn.dataset.seg);
        segBtns.forEach((b, i) => b.setAttribute('aria-pressed', String(i === segIdx)));
      });
    });

    container.replaceChildren(rootEl);

    return {
      element: rootEl,
      rotateApps,
      destroy() {
        rootEl.remove();
      },
    };
  }

  function defineLibraryBentoShowcaseElement(tagName = 'ui-library-bento') {
    if (typeof customElements === 'undefined' || customElements.get(tagName)) return;
    customElements.define(tagName, class extends HTMLElement {
      connectedCallback() {
        if (this._instance) return;
        this._instance = mountLibraryBentoShowcase(this);
      }
      disconnectedCallback() {
        this._instance?.destroy();
        this._instance = null;
      }
    });
  }

  kit.mountLibraryBentoShowcase = mountLibraryBentoShowcase;
  kit.defineLibraryBentoShowcaseElement = defineLibraryBentoShowcaseElement;
})(typeof globalThis !== 'undefined' ? globalThis : window);
