(function (root) {
  'use strict';
  const kit = (root.CommaKit = root.CommaKit || {});
  const _scriptUrl = (typeof document !== 'undefined' && document.currentScript && document.currentScript.src) || (typeof location !== 'undefined' ? location.href : '');
const FAQ_TEMPLATE = "<section class=\"section container\" id=\"faq\" aria-labelledby=\"faq-title\">\n        <div class=\"faq\">\n          <h2 id=\"faq-title\" class=\"section-title\">常见问题</h2>\n          <div class=\"faq-list\">\n            <details class=\"faq-item\" data-disclosure>\n              <summary>\n                这个工作台展示了什么？<svg aria-hidden=\"true\">\n                  <use href=\"#i-plus\" />\n                </svg>\n              </summary>\n              <div class=\"faq-body\" data-disclosure-body>\n                <p>\n                  你可以在这里看一项任务从收到请求、整理资料到交付结果的过程。点开每个场景，看看进度、确认和权限如何<span class=\"nowrap\">呈现。</span>\n                </p>\n              </div>\n            </details>\n            <details class=\"faq-item\" data-disclosure>\n              <summary>\n                示例里的数字从哪里来？<svg aria-hidden=\"true\">\n                  <use href=\"#i-plus\" />\n                </svg>\n              </summary>\n              <div class=\"faq-body\" data-disclosure-body>\n                <p>\n                  任务量、时间和价格都是演示数据。比如每周小票用一组固定数字展示计数和出纸，重复播放也能看到<span class=\"nowrap\">同一份统计。</span>\n                </p>\n              </div>\n            </details>\n            <details class=\"faq-item\" data-disclosure>\n              <summary>\n                哪些内容可以换成自己的？<svg\n                  aria-hidden=\"true\"\n                >\n                  <use href=\"#i-plus\" />\n                </svg>\n              </summary>\n              <div class=\"faq-body\" data-disclosure-body>\n                <p>\n                  标题、问答、统计数字和部分卡片内容都能替换。打开页面上的「复用代码」，可以看到这个组件<span class=\"nowrap\">接受哪些参数。</span>\n                </p>\n              </div>\n            </details>\n            <details class=\"faq-item\" data-disclosure>\n              <summary id=\"faq-device-preview\">\n                切换设备时，任务进度会变化吗？<svg aria-hidden=\"true\">\n                  <use href=\"#i-plus\" />\n                </svg>\n              </summary>\n              <div class=\"faq-body\" data-disclosure-body>\n                <p>\n                  切换设备会换一种排版。同一条预订在手表、手机、平板和电脑上<span class=\"nowrap\">沿用同一个状态。</span>\n                </p>\n              </div>\n            </details>\n            <details class=\"faq-item\" data-disclosure>\n              <summary>\n                演示会读取我的文件吗？<svg aria-hidden=\"true\">\n                  <use href=\"#i-plus\" />\n                </svg>\n              </summary>\n              <div class=\"faq-body\" data-disclosure-body>\n                <p>\n                  文件名、文档内容和权限选项都是样例。切换「只读」或「完整」时，变化的是界面显示的<span class=\"nowrap\">权限状态。</span>\n                </p>\n              </div>\n            </details>\n            <details class=\"faq-item\" data-disclosure>\n              <summary>\n                可以试哪些日常任务？<svg aria-hidden=\"true\">\n                  <use href=\"#i-plus\" />\n                </svg>\n              </summary>\n              <div class=\"faq-body\" data-disclosure-body>\n                <p>\n                  可以对比两个商品报价、勾选晨间待办，或从一段会议记录里确认行动项。每张卡片用一个小场景展示 <span class=\"nowrap\">一种交互。</span>\n                </p>\n              </div>\n            </details>\n            <details class=\"faq-item\" data-disclosure>\n              <summary>\n                哪些操作需要我确认？<svg aria-hidden=\"true\">\n                  <use href=\"#i-plus\" />\n                </svg>\n              </summary>\n              <div class=\"faq-body\" data-disclosure-body>\n                <p>\n                  付款、预订和发出消息等场景会把确认动作单独列出。比如跨设备演示会先停在「待确认」，你点过按钮之后才<span class=\"nowrap\">推进进度。</span>\n                </p>\n              </div>\n            </details>\n            <details class=\"faq-item\" data-disclosure>\n              <summary>\n                怎么查看一天里不同时间的任务？<svg aria-hidden=\"true\">\n                  <use href=\"#i-plus\" />\n                </svg>\n              </summary>\n              <div class=\"faq-body\" data-disclosure-body>\n                <p>\n                  拖动时间轴，或者聚焦时间滑块后按方向键。天空颜色、时钟和任务卡会随时间一起变化。\n                </p>\n              </div>\n            </details>\n            <details class=\"faq-item\" data-disclosure>\n              <summary>\n                在手机上也能操作这些示例吗？<svg aria-hidden=\"true\">\n                  <use href=\"#i-plus\" />\n                </svg>\n              </summary>\n              <div class=\"faq-body\" data-disclosure-body>\n                <p>\n                  可以。轮播支持横向滑动，标签和按钮也能直接点按。同一项任务也能在不同尺寸下预览。\n                  <a href=\"#faq-device-preview\">跳到设备切换问题</a>\n                </p>\n              </div>\n            </details>\n            <details class=\"faq-item\" data-disclosure>\n              <summary>\n                怎么恢复初始状态？<svg aria-hidden=\"true\">\n                  <use href=\"#i-plus\" />\n                </svg>\n              </summary>\n              <div class=\"faq-body\" data-disclosure-body>\n                <p>\n                  部分页面可以重置状态或重播动效。需要恢复整个页面的初始状态时，<span class=\"nowrap\">刷新页面即可。</span>\n                </p>\n              </div>\n            </details>\n            <details class=\"faq-item\" data-disclosure>\n              <summary>\n                键盘如何操作这些组件？<svg\n                  aria-hidden=\"true\"\n                >\n                  <use href=\"#i-plus\" />\n                </svg>\n              </summary>\n              <div class=\"faq-body\" data-disclosure-body>\n                <p>\n                  用 Tab 键在可操作控件之间移动。聚焦问答、按钮或短语时，可以按回车或空格触发操作；在分段标签和时间滑块上，也可以 <span class=\"nowrap\">用方向键切换。</span>\n                </p>\n              </div>\n            </details>\n          </div>\n        </div>\n      </section>";

const EASE_OPEN = { duration: 300, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' };
const EASE_CLOSE = { duration: 200, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' };
const EASE_TEXT_IN = { duration: 240, delay: 40, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' };
const EASE_TEXT_OUT = { duration: 120, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' };

function renderCustomItems(listEl, items) {
  listEl.innerHTML = items.map(item => `
    <details class="faq-item" data-disclosure${item.open ? ' open data-state="open"' : ''}>
      <summary>
        <span>${item.q}</span>
        <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-plus" /></svg>
      </summary>
      <div class="faq-body" data-disclosure-body>
        <div><p>${item.a}</p></div>
      </div>
    </details>
  `).join('');
}

/**
 * Mounts the Editorial FAQ Accordion component.
 */
function mountCommaFaq(container, options = {}) {
  const {
    title,
    items = null, // optional custom array of { q, a, open? }
    allowMultiple = true,
  } = options;

  kit.ensureCommaSymbols(container.ownerDocument || document, ['i-plus']);
  container.classList.add('home-toc');
  container.innerHTML = FAQ_TEMPLATE;

  const section = container.querySelector('#faq');
  if (title !== undefined) {
    const h2 = section.querySelector('#faq-title');
    if (h2) h2.textContent = title;
  }
  if (Array.isArray(items) && items.length > 0) {
    const listEl = section.querySelector('.faq-list');
    if (listEl) renderCustomItems(listEl, items);
  }

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cleanups = [];
  const disclosures = [...section.querySelectorAll('details[data-disclosure]')];

  disclosures.forEach(details => {
    const summary = details.querySelector('summary');
    const body = details.querySelector('[data-disclosure-body]');
    const inner = body?.firstElementChild;
    if (!summary || !body || !inner) return;

    let heightAnim;
    let textAnim;
    let isOpen = details.open;
    if (isOpen) details.dataset.state = 'open';

    const onToggle = () => {
      if (reducedMotion) details.dataset.state = details.open ? 'open' : 'closed';
    };
    details.addEventListener('toggle', onToggle);

    const setOpen = next => {
      if (isOpen === next) return;
      isOpen = next;
      details.dataset.state = isOpen ? 'open' : 'closed';
      if (reducedMotion || typeof body.animate !== 'function') {
        details.open = isOpen;
        return;
      }
      const curH = details.open ? body.getBoundingClientRect().height : 0;
      const cs = getComputedStyle(inner);
      const fromStyle = textAnim
        ? { opacity: cs.opacity, transform: cs.transform }
        : curH === 0
          ? { opacity: '0', transform: 'translateY(-4px)' }
          : { opacity: '1', transform: 'none' };
      heightAnim?.cancel();
      textAnim?.cancel();

      if (isOpen) {
        details.open = true;
        heightAnim = body.animate([{ height: `${curH}px` }, { height: `${body.scrollHeight}px` }], EASE_OPEN);
        textAnim = inner.animate([fromStyle, { opacity: 1, transform: 'none' }], {
          ...EASE_TEXT_IN,
          delay: curH === 0 ? EASE_TEXT_IN.delay : 0,
          fill: 'backwards',
        });
      } else {
        heightAnim = body.animate([{ height: `${curH}px` }, { height: '0px' }], { ...EASE_CLOSE, fill: 'forwards' });
        textAnim = inner.animate([fromStyle, { opacity: 0, transform: 'translateY(-4px)' }], { ...EASE_TEXT_OUT, fill: 'forwards' });
      }
      const aH = heightAnim;
      const aT = textAnim;
      aH.onfinish = () => {
        if (!isOpen) details.open = false;
        aH.cancel();
        aT.cancel();
        if (heightAnim === aH) heightAnim = undefined;
        if (textAnim === aT) textAnim = undefined;
      };
    };

    const onClick = e => {
      if (reducedMotion) return;
      e.preventDefault();
      const target = !isOpen;
      if (target && !allowMultiple) {
        for (const other of disclosures) {
          if (other !== details && other._closeDisclosure) other._closeDisclosure();
        }
      }
      setOpen(target);
    };

    details._closeDisclosure = () => setOpen(false);
    details._openDisclosure = () => setOpen(true);
    summary.addEventListener('click', onClick);

    cleanups.push(() => {
      heightAnim?.cancel();
      textAnim?.cancel();
      details.removeEventListener('toggle', onToggle);
      summary.removeEventListener('click', onClick);
    });
  });

  return {
    element: section,
    openAll() {
      disclosures.forEach(d => d._openDisclosure?.());
    },
    closeAll() {
      disclosures.forEach(d => d._closeDisclosure?.());
    },
    destroy() {
      cleanups.forEach(fn => fn());
    },
  };
}

function defineCommaFaqElement(tagName = 'comma-faq') {
  if (typeof customElements === 'undefined' || customElements.get(tagName)) return;
  class CommaFaqElement extends HTMLElement {
    connectedCallback() {
      if (this._instance) return;
      const allowMultiple = this.getAttribute('allow-multiple') !== 'false';
      this._instance = mountCommaFaq(this, { allowMultiple });
    }
    disconnectedCallback() {
      this._instance?.destroy();
      this._instance = null;
    }
  }
  customElements.define(tagName, CommaFaqElement);
}

  kit.mountCommaFaq = mountCommaFaq;
  kit.defineCommaFaqElement = defineCommaFaqElement;
})(typeof globalThis !== 'undefined' ? globalThis : window);
