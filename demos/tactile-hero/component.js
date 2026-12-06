(function (root) {
  'use strict';
  const kit = (root.CommaKit = root.CommaKit || {});
  const _scriptUrl = (typeof document !== 'undefined' && document.currentScript && document.currentScript.src) || (typeof location !== 'undefined' ? location.href : '');
const HERO_TEMPLATE = "<section class=\"hero\" id=\"hero\" aria-labelledby=\"hero-title\">\n        \n        <h1\n          id=\"hero-title\"\n          class=\"hero-line\"\n         \n        >你的个人<br class=\"hero-m\" />工作台，<br /><span class=\"hero-ph\"\n            ><button class=\"hero-chip\" data-slot=\"a\" id=\"hero-first-task\" data-s=\"done\" type=\"button\">\n              <i class=\"hero-ico\" aria-hidden=\"true\"\n                ><svg class=\"is-work\" viewBox=\"0 0 24 24\"><use href=\"#hero-work\" /></svg\n                ><svg class=\"is-review\" viewBox=\"0 0 24 24\">\n                  <use href=\"#hero-review\" /></svg\n                ><svg class=\"is-done\" viewBox=\"0 0 24 24\">\n                  <use href=\"#hero-done\" /></svg></i\n              ><span class=\"hero-cw\"><span class=\"hero-w\">排好日程</span></span>\n            </button></span\n          >，<br class=\"hero-m\" /><span\n            class=\"hero-ph\"\n           \n            ><button class=\"hero-chip\" data-slot=\"b\" data-s=\"review\" type=\"button\">\n              <i class=\"hero-ico\" aria-hidden=\"true\"\n                ><svg class=\"is-work\" viewBox=\"0 0 24 24\"><use href=\"#hero-work\" /></svg\n                ><svg class=\"is-review\" viewBox=\"0 0 24 24\">\n                  <use href=\"#hero-review\" /></svg\n                ><svg class=\"is-done\" viewBox=\"0 0 24 24\">\n                  <use href=\"#hero-done\" /></svg></i\n              ><span class=\"hero-cw\"><span class=\"hero-w\">拟好回复</span></span>\n            </button></span\n          >，<br />再把<br class=\"hero-m\" /><span\n            class=\"hero-ph\"\n           \n            ><button class=\"hero-chip\" data-slot=\"c\" data-s=\"work\" type=\"button\">\n              <i class=\"hero-ico\" aria-hidden=\"true\"\n                ><svg class=\"is-work\" viewBox=\"0 0 24 24\"><use href=\"#hero-work\" /></svg\n                ><svg class=\"is-review\" viewBox=\"0 0 24 24\">\n                  <use href=\"#hero-review\" /></svg\n                ><svg class=\"is-done\" viewBox=\"0 0 24 24\">\n                  <use href=\"#hero-done\" /></svg></i\n              ><span class=\"hero-cw\"><span class=\"hero-w\">收据归档</span></span>\n            </button></span\n          ><b class=\"comma hero-comma\"\n            >。</b\n          ></h1>\n        <div class=\"cta cta-row\">\n          <button\n            class=\"btn dark tx-go\"\n            type=\"button\"\n            aria-label=\"切换标题中的任务短语\"\n          >\n            换一组任务<span\n              ><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\">\n                <use href=\"#hero-done\" /></svg\n              ><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\">\n                <use href=\"#hero-review\" /></svg\n              ><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\">\n                <use href=\"#hero-work\" /></svg\n            ></span></button\n          ><a class=\"btn dl home-download\" href=\"#hero-first-task\"\n            ><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n              <path d=\"M5 12h14m-6-6 6 6-6 6\" /></svg\n            >逐项查看</a\n          >\n        </div>\n      </section>";
const SYMBOL_IDS = [
  'hero-done',
  'hero-review',
  'hero-work',
];

const DEFAULT_STATES = {
  a: ['done', 'done', 'review'],
  b: ['review', 'done', 'work'],
  c: ['work', 'work', 'done'],
};

const DEFAULT_PHRASES = {
  a: ['排好日程', '整理行李', '安排周末'],
  b: ['拟好回复', '清点邮件', '确认会期'],
  c: ['收据归档', '账单核对好', '资料备齐'],
};

function animateChipText(chip, nextText, reducedMotion) {
  const wrap = chip.querySelector('.hero-cw');
  const current = wrap?.querySelector('.hero-w');
  if (!wrap || !current) return;
  const fromW = wrap.getBoundingClientRect().width;
  const clone = current.cloneNode(true);
  for (const old of wrap.querySelectorAll('.hero-old')) old.remove();
  for (const el of [wrap, current]) {
    for (const anim of el.getAnimations?.() ?? []) anim.cancel();
  }
  current.textContent = nextText;
  if (reducedMotion || typeof wrap.animate !== 'function') return;
  clone.classList.add('hero-old');
  clone.setAttribute('aria-hidden', 'true');
  wrap.append(clone);
  const timing = { duration: 420, easing: 'cubic-bezier(.3,.7,.1,1)' };
  const clip = 'inset(calc(50% - .645em) -.1em calc(50% - .555em) -.04em)';
  wrap.animate({ width: [`${fromW}px`, `${wrap.getBoundingClientRect().width}px`], clipPath: [clip, clip] }, timing);
  current.animate({ translate: ['0 1.02em', '0 0'] }, timing);
  clone.animate({ translate: ['0 0', '0 -1.02em'], opacity: [1, 1, 0] }, { ...timing, fill: 'forwards' });
  window.setTimeout(() => clone.remove(), 440);
}

/**
 * Mounts the Dynamic Phrase Hero component.
 */
function mountCommaHero(container, options = {}) {
  const {
    phrases = DEFAULT_PHRASES,
    states = DEFAULT_STATES,
    autoCycle = true,
    onSlotChange = null,
  } = options;

  kit.ensureCommaSymbols(container.ownerDocument || document, SYMBOL_IDS);
  container.classList.add('home-toc');
  container.innerHTML = HERO_TEMPLATE;

  const section = container.querySelector('#hero');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const indices = { a: 0, b: 0, c: 0 };
  const timers = {};
  const chips = [...section.querySelectorAll('.hero-chip')];

  const updateAria = (chip, slot) => {
    const list = phrases[slot] ?? [];
    const cur = list[indices[slot]] ?? '';
    const next = list[(indices[slot] + 1) % list.length] ?? '';
    chip.setAttribute('aria-label', `${cur}，切换为${next}`);
  };

  if (window.innerWidth <= 600) {
    indices.a = 2;
    indices.b = 1;
    indices.c = 1;
    for (const chip of chips) {
      const slot = chip.dataset.slot;
      if (!slot) continue;
      const w = chip.querySelector('.hero-w');
      if (w) w.textContent = phrases[slot]?.[indices[slot]] ?? '';
      chip.dataset.s = states[slot]?.[indices[slot]] ?? 'done';
    }
  }

  const stepFns = [];
  const stepBySlot = {};
  for (const chip of chips) {
    const slot = chip.dataset.slot;
    if (!slot) continue;
    updateAria(chip, slot);
    const step = () => {
      const list = phrases[slot] ?? [];
      if (!list.length) return;
      const nextIdx = (indices[slot] + 1) % list.length;
      indices[slot] = nextIdx;
      const targetState = states[slot]?.[nextIdx] ?? 'done';
      animateChipText(chip, list[nextIdx], reducedMotion);
      updateAria(chip, slot);
      clearTimeout(timers[slot]);
      if (reducedMotion) {
        chip.dataset.s = targetState;
      } else {
        chip.dataset.s = 'work';
        timers[slot] = window.setTimeout(() => {
          chip.dataset.s = targetState;
        }, 850);
      }
      if (typeof onSlotChange === 'function') onSlotChange(slot, list[nextIdx], targetState);
    };
    stepFns.push(step);
    stepBySlot[slot] = step;
    chip.addEventListener('click', step);
  }

  const cycleButton = section.querySelector('.tx-go');
  const cycleAll = () => {
    stepFns.forEach((fn, idx) => window.setTimeout(fn, idx * 140));
  };
  cycleButton?.addEventListener('click', cycleAll);

  const line = section.querySelector('.hero-line');
  let inView = true;
  const io = line ? new IntersectionObserver(entries => {
    inView = entries.at(-1)?.isIntersecting ?? true;
  }, { threshold: .6 }) : null;
  if (line && io) io.observe(line);

  let cycleIdx = 0;
  const intervalId = !autoCycle || reducedMotion || window.innerWidth <= 820
    ? 0
    : window.setInterval(() => {
        if (inView && !document.hidden && stepFns.length > 0) {
          stepFns[cycleIdx % stepFns.length]?.();
          cycleIdx += 1;
        }
      }, 3000);

  const stopAuto = () => clearInterval(intervalId);
  if (intervalId) {
    section.addEventListener('pointerdown', stopAuto, { once: true });
    section.addEventListener('keydown', stopAuto, { once: true });
  }

  return {
    element: section,
    cycleSlot(slot) {
      stepBySlot[slot]?.();
    },
    cycleAll,
    destroy() {
      clearInterval(intervalId);
      Object.values(timers).forEach(clearTimeout);
      io?.disconnect();
      cycleButton?.removeEventListener('click', cycleAll);
    },
  };
}

function defineCommaHeroElement(tagName = 'comma-hero') {
  if (typeof customElements === 'undefined' || customElements.get(tagName)) return;
  class CommaHeroElement extends HTMLElement {
    connectedCallback() {
      if (this._instance) return;
      const autoCycle = this.getAttribute('auto-cycle') !== 'false';
      this._instance = mountCommaHero(this, { autoCycle });
    }
    disconnectedCallback() {
      this._instance?.destroy();
      this._instance = null;
    }
  }
  customElements.define(tagName, CommaHeroElement);
}

  kit.mountCommaHero = mountCommaHero;
  kit.defineCommaHeroElement = defineCommaHeroElement;
})(typeof globalThis !== 'undefined' ? globalThis : window);
