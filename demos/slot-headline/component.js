(function (root) {
  'use strict';
  const kit = (root.UIKit = root.UIKit || {});

  const SLOT_VARIANTS = [
    {
      label: '布局网格',
      bg: 'linear-gradient(135deg, #2563eb, #4f46e5)',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/></svg>',
    },
    {
      label: '动效曲线',
      bg: 'linear-gradient(135deg, #0ea5e9, #0284c7)',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 18c4 0 4-12 8-12s4 12 8 12"/><circle cx="12" cy="6" r="1.5" fill="currentColor"/></svg>',
    },
    {
      label: '组件状态',
      bg: 'linear-gradient(135deg, #10b981, #059669)',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5 9.5 17 19 7.5"/></svg>',
    },
    {
      label: '设计规范',
      bg: 'linear-gradient(135deg, #f59e0b, #ea580c)',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3.5 20 8v8l-8 4.5L4 16V8z"/><path d="M12 12v8.5M12 12l8-4.5M12 12 4 7.5"/></svg>',
    },
    {
      label: '主题令牌',
      bg: 'linear-gradient(135deg, #ec4899, #be185d)',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2.5" fill="currentColor"/></svg>',
    },
  ];

  const PRESETS = {
    design: {
      badge: 'Preset · 设计系统',
      lines: [
        [
          { text: '让团队与' },
          { slot: 0, variant: 0 },
          { slot: 1, variant: 1 },
          { text: '创作者' },
        ],
        [
          { text: '快速找到经得起验证的' },
          { slot: 2, variant: 2 },
          { text: '设计模式。' },
        ],
      ],
      subtitle: '行内图标插槽随文字序列依次撑开并聚合间距，支持点击切换图标状态与键盘无障碍操作。',
      primaryCta: '重播展开动效',
      secondaryCta: '切换图标变体',
      cards: [
        { title: '网格系统', desc: '自适应列宽与容器比例栅格', variant: 0 },
        { title: '物理缓动', desc: '弹簧曲线与微交互反馈节奏', variant: 1 },
        { title: '状态完整', desc: '加载、空态与错误恢复规范', variant: 2 },
      ],
    },
    engineering: {
      badge: 'Preset · 工程研发',
      lines: [
        [
          { text: '将复杂' },
          { slot: 0, variant: 3 },
          { text: '接口与' },
          { slot: 1, variant: 2 },
          { text: '工作流' },
        ],
        [
          { text: '拆分为可组合的' },
          { slot: 2, variant: 4 },
          { text: '基础模块。' },
        ],
      ],
      subtitle: '无外部框架依赖，使用纯 CSS 宽度与集群外边距动画实现自然的字符流推挤效果。',
      primaryCta: '重播展开动效',
      secondaryCta: '切换图标变体',
      cards: [
        { title: '标准契约', desc: '统一的生命周期与销毁接口', variant: 3 },
        { title: '即时校验', desc: '语义属性与键盘焦点管理', variant: 2 },
        { title: '主题继承', desc: '亮暗模式双通道无缝切换', variant: 4 },
      ],
    },
  };

  function createSlotButton(slotIndex, variantIdx, delayMs) {
    const v = SLOT_VARIANTS[variantIdx % SLOT_VARIANTS.length];
    const token = document.createElement('span');
    token.className = 'ui-slot-token';
    token.style.setProperty('--slot-delay', `${delayMs}ms`);
    token.dataset.slotIndex = String(slotIndex);
    token.dataset.variant = String(variantIdx % SLOT_VARIANTS.length);

    const inner = document.createElement('span');
    inner.className = 'ui-slot-token__inner';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ui-slot-btn';
    btn.setAttribute('aria-label', `插槽 ${slotIndex + 1}：${v.label}，点击切换`);

    const layer = document.createElement('span');
    layer.className = 'ui-slot-layer';
    layer.style.background = v.bg;
    layer.innerHTML = v.svg;

    btn.append(layer);
    inner.append(btn);
    token.append(inner);
    return token;
  }

  /**
   * Mounts the Inline Slot-Open Kinetic Headline component.
   */
  function mountSlotHeadline(container, options = {}) {
    let presetKey = options.preset && PRESETS[options.preset] ? options.preset : 'design';
    const onSlotChange = typeof options.onSlotChange === 'function' ? options.onSlotChange : null;

    const rootEl = document.createElement('section');
    rootEl.className = 'ui-slot-hero';
    rootEl.setAttribute('aria-label', '行内插槽展开标题');

    let destroyed = false;
    const timers = new Set();

    function render() {
      if (destroyed) return;
      const preset = PRESETS[presetKey];
      rootEl.innerHTML = '';

      const h1 = document.createElement('h1');
      h1.className = 'ui-slot-hero__title';

      let slotDelay = 240;
      preset.lines.forEach((segments, lineIdx) => {
        const lineEl = document.createElement('span');
        lineEl.className = 'ui-slot-hero__line';
        lineEl.style.setProperty('--line-idx', String(lineIdx));

        segments.forEach(seg => {
          if (seg.text !== undefined) {
            lineEl.append(document.createTextNode(seg.text));
          } else {
            const token = createSlotButton(seg.slot, seg.variant, slotDelay);
            slotDelay += 95;
            lineEl.append(token);
          }
        });
        h1.append(lineEl);
      });

      const sub = document.createElement('p');
      sub.className = 'ui-slot-hero__sub';
      sub.textContent = preset.subtitle;

      const actions = document.createElement('div');
      actions.className = 'ui-slot-hero__actions';
      const replayBtn = document.createElement('button');
      replayBtn.type = 'button';
      replayBtn.className = 'ui-slot-cta ui-slot-cta--primary';
      replayBtn.textContent = preset.primaryCta;
      replayBtn.addEventListener('click', () => replay());

      const cycleBtn = document.createElement('button');
      cycleBtn.type = 'button';
      cycleBtn.className = 'ui-slot-cta ui-slot-cta--secondary';
      cycleBtn.textContent = preset.secondaryCta;
      cycleBtn.addEventListener('click', () => cycleAll());

      actions.append(replayBtn, cycleBtn);

      const stage = document.createElement('div');
      stage.className = 'ui-slot-hero__stage';
      stage.innerHTML = `
        <div class="ui-slot-stage__bar">
          <div class="ui-slot-stage__dots"><i></i><i></i><i></i></div>
          <span class="ui-slot-stage__pill">${preset.badge}</span>
        </div>
        <div class="ui-slot-stage__grid"></div>
      `;

      const grid = stage.querySelector('.ui-slot-stage__grid');
      preset.cards.forEach((card, idx) => {
        const v = SLOT_VARIANTS[card.variant % SLOT_VARIANTS.length];
        const cardEl = document.createElement('div');
        cardEl.className = 'ui-slot-mini-card';
        cardEl.dataset.cardIdx = String(idx);
        cardEl.innerHTML = `
          <div class="ui-slot-mini-card__head">
            <span>${card.title}</span>
            <span class="ui-slot-mini-card__badge" style="background:${v.bg}">${v.svg}</span>
          </div>
          <p class="ui-slot-mini-card__meta">${card.desc}</p>
        `;
        grid.append(cardEl);
      });

      rootEl.append(h1, sub, actions, stage);

      rootEl.querySelectorAll('.ui-slot-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const token = btn.closest('.ui-slot-token');
          if (!token) return;
          const nextVariant = (Number(token.dataset.variant) + 1) % SLOT_VARIANTS.length;
          swapSlotVariant(token, nextVariant);
        });
      });
    }

    function swapSlotVariant(token, nextVariant) {
      const btn = token.querySelector('.ui-slot-btn');
      if (!btn) return;
      const v = SLOT_VARIANTS[nextVariant];
      token.dataset.variant = String(nextVariant);
      btn.setAttribute('aria-label', `插槽 ${Number(token.dataset.slotIndex) + 1}：${v.label}，点击切换`);

      const prevLayer = btn.querySelector('.ui-slot-layer:not(.is-leaving)');
      if (prevLayer) {
        prevLayer.classList.add('is-leaving');
        const t = window.setTimeout(() => prevLayer.remove(), 280);
        timers.add(t);
      }

      const nextLayer = document.createElement('span');
      nextLayer.className = 'ui-slot-layer is-entering';
      nextLayer.style.background = v.bg;
      nextLayer.innerHTML = v.svg;
      btn.append(nextLayer);

      const slotIdx = Number(token.dataset.slotIndex);
      const cards = rootEl.querySelectorAll('.ui-slot-mini-card');
      cards.forEach((c, i) => c.classList.toggle('is-highlighted', i === slotIdx));
      onSlotChange?.(slotIdx, v.label);
    }

    function cycleAll() {
      rootEl.querySelectorAll('.ui-slot-token').forEach((token, idx) => {
        const nextVariant = (Number(token.dataset.variant) + 1) % SLOT_VARIANTS.length;
        const t = window.setTimeout(() => swapSlotVariant(token, nextVariant), idx * 75);
        timers.add(t);
      });
    }

    function replay() {
      render();
    }

    function setPreset(nextPreset) {
      if (PRESETS[nextPreset]) {
        presetKey = nextPreset;
        render();
      }
    }

    render();
    container.replaceChildren(rootEl);

    return {
      element: rootEl,
      replay,
      cycleAll,
      setPreset,
      destroy() {
        destroyed = true;
        for (const t of timers) clearTimeout(t);
        timers.clear();
        rootEl.remove();
      },
    };
  }

  function defineSlotHeadlineElement(tagName = 'ui-slot-headline') {
    if (typeof customElements === 'undefined' || customElements.get(tagName)) return;
    customElements.define(tagName, class extends HTMLElement {
      connectedCallback() {
        if (this._instance) return;
        this._instance = mountSlotHeadline(this, {
          preset: this.getAttribute('preset') || 'design',
        });
      }
      disconnectedCallback() {
        this._instance?.destroy();
        this._instance = null;
      }
    });
  }

  kit.mountSlotHeadline = mountSlotHeadline;
  kit.defineSlotHeadlineElement = defineSlotHeadlineElement;
})(typeof globalThis !== 'undefined' ? globalThis : window);
