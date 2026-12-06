(function (root) {
  'use strict';
  const kit = (root.UIKit = root.UIKit || {});

  const CYCLES = {
    monthly: { label: '按月订阅', period: '/ 月', proPrice: '199', teamPrice: '499' },
    yearly: { label: '按年优惠 -20%', period: '/ 月 (年付)', proPrice: '159', teamPrice: '399' },
    once: { label: '一次买断', period: '永久授权', proPrice: '699', teamPrice: '1499' },
  };

  const PMS = {
    npx: 'npx ui-kit@latest add baseline-chart',
    pnpm: 'pnpm dlx ui-kit@latest add baseline-chart',
    bunx: 'bunx ui-kit@latest add baseline-chart',
    yarn: 'yarn dlx ui-kit@latest add baseline-chart',
  };

  const FAQS = [
    { q: '所有组件都支持独立引入吗？', a: '支持。每个组件目录均只包含一个 CSS 与一个零依赖 JS 文件，也可通过统一的 ES Module 入口按需导出。' },
    { q: '亮暗色模式切换会造成闪烁吗？', a: '不会。切换主题时通过双层 requestAnimationFrame 临时禁用过渡属性，完成变量重绘后再恢复交互动效。' },
    { q: '数字滚轮在减少动效模式下如何表现？', a: '遵循 prefers-reduced-motion 媒体查询，自动关闭位移动画并直接定位到目标数字刻度。' },
  ];

  function createOdometerMarkup(numStr) {
    return String(numStr).split('').map(ch => `
      <span class="ui-odo-col" style="--digit:${Number(ch) || 0}" aria-hidden="true">
        ${Array.from({ length: 10 }, (_, d) => `<span>${d}</span>`).join('')}
      </span>
    `).join('');
  }

  /**
   * Mounts the Odometer Pricing, CLI Switcher & FAQ Accordion component.
   */
  function mountOdometerPricingFaq(container, options = {}) {
    let cycle = options.initialCycle && CYCLES[options.initialCycle] ? options.initialCycle : 'monthly';
    let pm = options.initialPm && PMS[options.initialPm] ? options.initialPm : 'npx';

    const rootEl = document.createElement('section');
    rootEl.className = 'ui-pricing-suite';
    rootEl.setAttribute('aria-label', '滚轮计价卡、命令行切换与问答手风琴');

    const checkSvg = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.5 6.5 11.5 12.5 5"/></svg>';

    rootEl.innerHTML = `
      <div class="ui-pricing-head">
        <h2>透明阶梯方案 · 数字滚轮过渡</h2>
        <div class="ui-billing-seg" role="group" aria-label="计费周期">
          ${Object.entries(CYCLES).map(([k, v]) => `<button type="button" class="ui-billing-btn" data-cycle="${k}" aria-pressed="${k === cycle}">${v.label}</button>`).join('')}
        </div>
      </div>

      <div class="ui-pricing-grid">
        <article class="ui-price-card">
          <div>
            <div class="ui-price-top">
              <span class="ui-price-tier">基础版</span>
              <span class="ui-price-tag">个人项目</span>
            </div>
            <div class="ui-odometer" data-odo="pro">
              <span class="ui-odo-currency">¥</span>
              <span class="ui-odo-digits" data-digits="pro"></span>
              <span class="ui-odo-period" data-period></span>
            </div>
            <ul class="ui-price-list" style="margin-top:18px">
              <li>${checkSvg}包含 24 个零依赖基础 UI 组件</li>
              <li>${checkSvg}完整亮色 / 深色模式令牌继承</li>
              <li>${checkSvg}Web Components 与命令式双 API</li>
            </ul>
          </div>
          <button type="button" class="ui-price-cta">选用基础版方案</button>
        </article>

        <article class="ui-price-card is-featured">
          <div>
            <div class="ui-price-top">
              <span class="ui-price-tier">专业工作台版</span>
              <span class="ui-price-tag">推荐</span>
            </div>
            <div class="ui-odometer" data-odo="team">
              <span class="ui-odo-currency">¥</span>
              <span class="ui-odo-digits" data-digits="team"></span>
              <span class="ui-odo-period" data-period></span>
            </div>
            <ul class="ui-price-list" style="margin-top:18px">
              <li>${checkSvg}全部 60+ 组件、区块与完整应用壳</li>
              <li>${checkSvg}内置流式、骨架、错误与空状态机</li>
              <li>${checkSvg}团队无限席位源码级自由二次修改</li>
            </ul>
          </div>
          <button type="button" class="ui-price-cta">升级专业工作台版</button>
        </article>
      </div>

      <div class="ui-cli-strip">
        <div class="ui-cli-label">
          <b>一行命令引入项目</b>
          <span>切换包管理器并复制安装指令</span>
        </div>
        <div class="ui-cli-box">
          <div class="ui-cli-pms" role="group" aria-label="包管理器">
            ${Object.keys(PMS).map(k => `<button type="button" class="ui-cli-pm" data-pm="${k}" aria-pressed="${k === pm}">${k}</button>`).join('')}
          </div>
          <code class="ui-cli-cmd" data-cli-cmd></code>
          <button type="button" class="ui-cli-copy" data-cli-copy>
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="5" width="8.5" height="8.5" rx="1.5"/><path d="M11 3H3.5A1.5 1.5 0 0 0 2 4.5V12"/></svg>
            <span>复制</span>
          </button>
        </div>
      </div>

      <div class="ui-faq-grid">
        <div class="ui-faq-head">
          <h3>常见问题</h3>
          <p>采用 WAAPI 平滑高度过渡与可中断展开状态。</p>
        </div>
        <div class="ui-faq-list">
          ${FAQS.map((item, i) => `
            <details class="ui-faq-item"${i === 0 ? ' open data-state="open"' : ''}>
              <summary>${item.q}<span class="ui-faq-plus" aria-hidden="true"></span></summary>
              <div class="ui-faq-body"><p>${item.a}</p></div>
            </details>
          `).join('')}
        </div>
      </div>
    `;

    const proDigits = rootEl.querySelector('[data-digits="pro"]');
    const teamDigits = rootEl.querySelector('[data-digits="team"]');
    const periods = [...rootEl.querySelectorAll('[data-period]')];
    const cliCmd = rootEl.querySelector('[data-cli-cmd]');
    const copyBtn = rootEl.querySelector('[data-cli-copy]');

    function updateDigits(host, targetStr) {
      const nextChars = String(targetStr).split('');
      const currentCols = [...host.querySelectorAll('.ui-odo-col')];
      if (currentCols.length !== nextChars.length) {
        host.innerHTML = createOdometerMarkup('0'.repeat(nextChars.length));
        host.offsetWidth;
      }
      const cols = [...host.querySelectorAll('.ui-odo-col')];
      cols.forEach((col, i) => {
        col.style.setProperty('--digit', String(Number(nextChars[i]) || 0));
      });
    }

    function syncPricing() {
      const c = CYCLES[cycle];
      rootEl.querySelectorAll('.ui-billing-btn').forEach(btn => {
        btn.setAttribute('aria-pressed', String(btn.dataset.cycle === cycle));
      });
      updateDigits(proDigits, c.proPrice);
      updateDigits(teamDigits, c.teamPrice);
      periods.forEach(p => { p.textContent = c.period; });
    }

    function syncCli() {
      rootEl.querySelectorAll('.ui-cli-pm').forEach(btn => {
        btn.setAttribute('aria-pressed', String(btn.dataset.pm === pm));
      });
      cliCmd.textContent = PMS[pm];
    }

    rootEl.querySelectorAll('.ui-billing-btn').forEach(btn => {
      btn.addEventListener('click', () => setCycle(btn.dataset.cycle));
    });
    rootEl.querySelectorAll('.ui-cli-pm').forEach(btn => {
      btn.addEventListener('click', () => setPm(btn.dataset.pm));
    });

    let copyTimer = 0;
    copyBtn.addEventListener('click', () => {
      const label = copyBtn.querySelector('span');
      const setOk = () => {
        copyBtn.classList.add('is-copied');
        if (label) label.textContent = '已复制';
        clearTimeout(copyTimer);
        copyTimer = setTimeout(() => {
          copyBtn.classList.remove('is-copied');
          if (label) label.textContent = '复制';
        }, 1400);
      };
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(PMS[pm]).then(setOk, setOk);
      } else {
        setOk();
      }
    });

    // Interruptible WAAPI FAQ disclosures
    const reducedMotion = () => Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
    rootEl.querySelectorAll('.ui-faq-item').forEach(item => {
      const summary = item.querySelector('summary');
      const body = item.querySelector('.ui-faq-body');
      let anim;
      summary.addEventListener('click', e => {
        e.preventDefault();
        const isOpen = item.open;
        anim?.cancel();
        if (reducedMotion() || typeof body.animate !== 'function') {
          item.open = !isOpen;
          item.dataset.state = item.open ? 'open' : 'closed';
          return;
        }
        if (!isOpen) {
          item.open = true;
          item.dataset.state = 'open';
          const h = body.scrollHeight;
          anim = body.animate([{ height: '0px', opacity: 0 }, { height: `${h}px`, opacity: 1 }], {
            duration: 240,
            easing: 'cubic-bezier(.32, .72, 0, 1)',
          });
        } else {
          item.dataset.state = 'closed';
          const h = body.scrollHeight;
          anim = body.animate([{ height: `${h}px`, opacity: 1 }, { height: '0px', opacity: 0 }], {
            duration: 200,
            easing: 'cubic-bezier(.32, .72, 0, 1)',
          });
          anim.onfinish = () => { item.open = false; };
        }
      });
    });

    function setCycle(nextCycle) {
      if (!CYCLES[nextCycle]) return;
      cycle = nextCycle;
      syncPricing();
    }

    function setPm(nextPm) {
      if (!PMS[nextPm]) return;
      pm = nextPm;
      syncCli();
    }

    syncPricing();
    syncCli();
    container.replaceChildren(rootEl);

    return {
      element: rootEl,
      setCycle,
      setPm,
      destroy() {
        clearTimeout(copyTimer);
        rootEl.remove();
      },
    };
  }

  function defineOdometerPricingFaqElement(tagName = 'ui-odometer-pricing-faq') {
    if (typeof customElements === 'undefined' || customElements.get(tagName)) return;
    customElements.define(tagName, class extends HTMLElement {
      connectedCallback() {
        if (this._instance) return;
        this._instance = mountOdometerPricingFaq(this);
      }
      disconnectedCallback() {
        this._instance?.destroy();
        this._instance = null;
      }
    });
  }

  kit.mountOdometerPricingFaq = mountOdometerPricingFaq;
  kit.defineOdometerPricingFaqElement = defineOdometerPricingFaqElement;
})(typeof globalThis !== 'undefined' ? globalThis : window);
