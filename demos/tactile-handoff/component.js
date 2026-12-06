(function (root) {
  'use strict';
  const kit = (root.CommaKit = root.CommaKit || {});
  const _scriptUrl = (typeof document !== 'undefined' && document.currentScript && document.currentScript.src) || (typeof location !== 'undefined' ? location.href : '');
const JARVIS_TEMPLATE = "<section class=\"chapter\" id=\"jarvis\">\n        \n        <h2>同一件事，换块屏幕接着做</h2>\n        <p class=\"sub\">\n          在手机上列计划，抬腕确认预订，回到电脑<span class=\"nowrap\">查看结果。</span>\n        </p>\n        <article class=\"cols jarvis-one\">\n          <div class=\"tile t-grey jarvis-tile\">\n            <div class=\"art\">\n              <div class=\"jarvis-dev\" data-d=\"mac\">\n                <div class=\"jarvis-shell\" aria-hidden=\"true\">\n                  <i class=\"sh-strap\"></i><i class=\"sh-strap\"></i\n                  ><i class=\"sh-crown\"></i><i class=\"sh-side\"></i><i class=\"sh-cam\"></i\n                  ><i class=\"sh-btn\"></i><i class=\"sh-btn\"></i><i class=\"sh-btn\"></i\n                  ><i class=\"sh-btn\"></i\n                  ><svg\n                    class=\"sh-base\"\n                    viewBox=\"0 0 1200 46\"\n                    preserveAspectRatio=\"none\"\n                  >\n                    <path\n                      d=\"M1 1h1198v5a39 39 0 0 1-39 39H40A39 39 0 0 1 1 6zM500 1a14 14 0 0 0 14 14h172a14 14 0 0 0 14-14\"\n                    />\n                  </svg>\n                </div>\n                <div class=\"sh-dock\" aria-hidden=\"true\">\n                  <i></i><i></i><i></i><i></i\n                  ><b\n                    ><svg viewBox=\"0 0 288 288\">\n                      <path\n                        fill=\"currentColor\"\n                        d=\"M143.907 0C223.385 0.000175924 287.813 64.4298 287.813 143.907C287.813 154.609 286.624 165.031 284.396 175.063C283.689 178.251 279.194 178.491 277.699 175.588C271.144 162.854 260.992 151.786 247.668 144.094C210.671 122.736 163.346 135.424 141.986 172.42C120.634 209.415 133.32 256.726 170.312 278.086C170.653 278.283 170.995 278.476 171.338 278.667C174.193 280.253 173.817 284.72 170.608 285.324C161.956 286.954 153.032 287.813 143.907 287.813C64.4305 287.813 0.00138314 223.384 0 143.907C0 64.4297 64.4297 0 143.907 0ZM169.068 184.737C183.324 160.046 214.898 151.585 239.59 165.841C263.27 179.513 272.021 209.112 260.124 233.294C260.153 233.323 260.183 233.351 260.212 233.38C259.804 234.135 259.34 234.936 258.82 235.776C258.711 235.972 258.599 236.168 258.486 236.363C255.817 240.987 252.54 245.041 248.815 248.483C236.786 261.1 216.844 275.118 189.21 279.016C188.135 279.167 187.527 277.864 188.331 277.136C193.368 272.579 199.279 267.179 205.128 261.459C199.245 260.46 193.435 258.417 187.964 255.259C163.272 241.003 154.813 209.429 169.068 184.737Z\"\n                      /></svg></b\n                  ><i></i>\n                </div>\n                <div class=\"jarvis-scr\" data-d=\"mac\" data-s=\"review\">\n                  <i class=\"sh-tl\" aria-hidden=\"true\"></i\n                  ><i class=\"sh-isl\" aria-hidden=\"true\"></i\n                  ><i class=\"sh-home\" aria-hidden=\"true\"></i>\n                  <div class=\"jarvis-thread\">\n                    <p class=\"jarvis-me\">安排一次<span class=\"nowrap\">周末短途游</span></p>\n                    <p class=\"jarvis-it\">\n                      行程草案\n                      <span class=\"jarvis-chip\"\n                        ><svg class=\"jarvis-ico\" aria-hidden=\"true\">\n                          <use class=\"jarvis-is-review\" href=\"#jarvis-review\" />\n                          <use class=\"jarvis-is-work\" href=\"#jarvis-work\" />\n                          <use class=\"jarvis-is-done\" href=\"#jarvis-done\" /></svg\n                        >里斯本</span\n                      >\n                    </p>\n                    <div class=\"jarvis-plan\">\n                      <ul>\n                        <li>\n                          <svg class=\"jarvis-ico\" aria-hidden=\"true\">\n                            <use href=\"#jarvis-done\" /></svg\n                          ><b>机票</b><span>周五 7:40 出发，周日返回</span>\n                        </li>\n                        <li>\n                          <svg class=\"jarvis-ico\" aria-hidden=\"true\">\n                            <use href=\"#jarvis-done\" /></svg\n                          ><b>晚餐</b><span>周六 20:30</span>\n                        </li>\n                        <li>\n                          <svg class=\"jarvis-ico\" aria-hidden=\"true\">\n                            <use href=\"#jarvis-done\" /></svg\n                          ><b>海洋馆</b><span>周日 10:00</span>\n                        </li>\n                      </ul>\n                    </div>\n                    <div class=\"jarvis-task\">\n                      <svg class=\"jarvis-ico\" aria-hidden=\"true\">\n                        <use class=\"jarvis-is-review\" href=\"#jarvis-review\" />\n                        <use class=\"jarvis-is-work\" href=\"#jarvis-work\" />\n                        <use class=\"jarvis-is-done\" href=\"#jarvis-done\" />\n                      </svg>\n                      <p class=\"jarvis-t\">里斯本</p>\n                      <p class=\"jarvis-q\" role=\"status\">\n                        <span class=\"jarvis-is-review\">确认这间安静的客房？</span\n                        ><span class=\"jarvis-is-work\">正在提交预订</span\n                        ><span class=\"jarvis-is-done\">已预订 · 12 月 4 日至 6 日</span>\n                      </p>\n                      <button class=\"jarvis-ok\" type=\"button\">确认预订</button>\n                      <p class=\"jarvis-f\">\n                        <span class=\"jarvis-is-review\">待确认</span\n                        ><span class=\"jarvis-is-work\">进行中</span\n                        ><span class=\"jarvis-is-done\">已完成</span>\n                      </p>\n                    </div>\n                  </div>\n                  <div class=\"jarvis-box\" aria-hidden=\"true\">\n                    <i\n                      ><svg viewBox=\"0 0 24 24\"><path d=\"M12 4V20M4 12H20\" /></svg></i\n                    ><span>给随行助手留言</span\n                    ><i\n                      ><svg viewBox=\"0 0 24 24\">\n                        <path d=\"M12 5V20M6 10L12 4L18 10\" /></svg\n                    ></i>\n                  </div>\n                </div>\n              </div>\n            </div>\n          </div>\n          <div class=\"jarvis-row\">\n            <div\n              class=\"jarvis-pick\"\n              role=\"group\"\n              aria-label=\"切换任务预览设备\"\n            >\n              <button type=\"button\" data-d=\"watch\" aria-pressed=\"false\">\n                手表</button\n              ><button type=\"button\" data-d=\"phone\" aria-pressed=\"false\">\n                手机</button\n              ><button type=\"button\" data-d=\"pad\" aria-pressed=\"false\">\n                平板</button\n              ><button type=\"button\" data-d=\"mac\" aria-pressed=\"true\">\n                电脑\n              </button>\n            </div>\n          </div>\n        </article>\n      </section>";
const SYMBOL_IDS = ['jarvis-review', 'jarvis-work', 'jarvis-done'];

/**
 * Mounts the Multi-Device Approval component.
 */
function mountCommaJarvis(container, options = {}) {
  const {
    title,
    subtitle,
    initialDevice = 'mac', // 'watch' | 'phone' | 'pad' | 'mac'
    autoCycle = true,
    onDeviceChange = null,
    onApprove = null,
  } = options;

  kit.ensureCommaSymbols(container.ownerDocument || document, SYMBOL_IDS);
  container.classList.add('home-toc');
  container.innerHTML = JARVIS_TEMPLATE;

  const section = container.querySelector('#jarvis');
  if (title !== undefined) section.querySelector('h2').innerHTML = title;
  if (subtitle !== undefined) section.querySelector('.sub').innerHTML = subtitle;

  const scr = section.querySelector('.jarvis-scr');
  const dev = section.querySelector('.jarvis-dev');
  const okBtn = section.querySelector('.jarvis-ok');
  const tile = section.querySelector('.jarvis-tile');
  const picks = [...section.querySelectorAll('.jarvis-pick button')];
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  let cycleTimer = 0;
  let approveTimer = 0;

  const setDevice = device => {
    scr.dataset.d = device;
    dev.dataset.d = device;
    for (const btn of picks) {
      btn.setAttribute('aria-pressed', String(btn.dataset.d === device));
    }
    if (typeof onDeviceChange === 'function') onDeviceChange(device);
  };

  const approve = (fromClick = false) => {
    clearTimeout(cycleTimer);
    clearTimeout(approveTimer);
    if (scr.dataset.s === 'done') {
      scr.dataset.s = 'review';
      return;
    }
    scr.dataset.s = reducedMotion ? 'done' : 'work';
    if (!reducedMotion) {
      approveTimer = window.setTimeout(() => {
        scr.dataset.s = 'done';
        if (typeof onApprove === 'function') onApprove('done');
      }, 1200);
    } else if (typeof onApprove === 'function') {
      onApprove('done');
    }
    if (fromClick) {
      section.querySelector('[aria-pressed=true]')?.focus();
    }
  };

  for (const btn of picks) {
    btn.addEventListener('click', () => {
      clearTimeout(cycleTimer);
      if (btn.dataset.d) setDevice(btn.dataset.d);
    });
  }

  okBtn.addEventListener('click', e => approve(e.detail === 0));

  let io = null;
  if (!reducedMotion && autoCycle) {
    dev.classList.add('jarvis-set');
    setDevice('watch');
    scr.offsetWidth;
    dev.classList.remove('jarvis-set');

    io = new IntersectionObserver(entries => {
      if (entries.at(-1)?.isIntersecting) {
        io.disconnect();
        const seq = ['phone', 'pad', initialDevice];
        const step = () => {
          const next = seq.shift();
          if (next) setDevice(next);
          if (seq.length > 0) cycleTimer = window.setTimeout(step, 1400);
        };
        cycleTimer = window.setTimeout(step, 1200);
      }
    }, { threshold: .35 });
    io.observe(tile);
  } else {
    setDevice(initialDevice);
  }

  const playSequence = (includeApprove = true) => {
    clearTimeout(cycleTimer);
    clearTimeout(approveTimer);
    scr.dataset.s = 'review';
    if (reducedMotion) {
      setDevice(initialDevice);
      if (includeApprove) scr.dataset.s = 'done';
      return;
    }
    dev.classList.add('jarvis-set');
    setDevice('watch');
    scr.offsetWidth;
    dev.classList.remove('jarvis-set');
    const seq = ['phone', 'pad', initialDevice];
    const step = () => {
      const next = seq.shift();
      if (next) setDevice(next);
      if (seq.length > 0) {
        cycleTimer = window.setTimeout(step, 1100);
      } else if (includeApprove) {
        cycleTimer = window.setTimeout(() => approve(false), 700);
      }
    };
    cycleTimer = window.setTimeout(step, 900);
  };

  return {
    element: section,
    setDevice,
    approve: () => approve(false),
    playSequence,
    reset() {
      clearTimeout(cycleTimer);
      clearTimeout(approveTimer);
      scr.dataset.s = 'review';
      setDevice(initialDevice);
    },
    destroy() {
      clearTimeout(cycleTimer);
      clearTimeout(approveTimer);
      io?.disconnect();
    },
  };
}

function defineCommaJarvisElement(tagName = 'comma-jarvis') {
  if (typeof customElements === 'undefined' || customElements.get(tagName)) return;
  class CommaJarvisElement extends HTMLElement {
    connectedCallback() {
      if (this._instance) return;
      const initialDevice = this.getAttribute('device') || 'mac';
      const autoCycle = this.getAttribute('auto-cycle') !== 'false';
      this._instance = mountCommaJarvis(this, { initialDevice, autoCycle });
    }
    disconnectedCallback() {
      this._instance?.destroy();
      this._instance = null;
    }
  }
  customElements.define(tagName, CommaJarvisElement);
}

  kit.mountCommaJarvis = mountCommaJarvis;
  kit.defineCommaJarvisElement = defineCommaJarvisElement;
})(typeof globalThis !== 'undefined' ? globalThis : window);
