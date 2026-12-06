(function (root) {
  'use strict';
  const kit = (root.UIKit = root.UIKit || {});

  const DEFAULT_PILLS_TOP = [
    { name: '毛玻璃吸顶导航', meta: '52px · blur(20px)', color: '#2563eb', code: 'NAV' },
    { name: '非对称 Bento 网格', meta: 'grid-auto-flow', color: '#0ea5e9', code: 'GRD' },
    { name: '胶囊分段控制器', meta: 'clip-path FLIP', color: '#7c3aed', code: 'SEG' },
    { name: '滚轮数字计数', meta: 'cubic-bezier', color: '#059669', code: 'NUM' },
    { name: '命令行一键复制', meta: 'npm / pnpm / bun', color: '#ea580c', code: 'CLI' },
    { name: '双向主题无闪切换', meta: 'double-rAF', color: '#db2777', code: 'THM' },
  ];

  const DEFAULT_PILLS_BOTTOM = [
    { name: '微光流式状态条', meta: 'background-clip', color: '#4f46e5', code: 'SHM' },
    { name: '蜂窝能力矩阵', meta: 'polygon clip-path', color: '#0d9488', code: 'HEX' },
    { name: '基准对比折线图', meta: 'SVG pointer-scrub', color: '#d97706', code: 'SVG' },
    { name: '多端接力状态机', meta: ':has(:checked)', color: '#dc2626', code: 'FSM' },
    { name: '手风琴平滑动效', meta: 'WAAPI height', color: '#2563eb', code: 'ACC' },
    { name: '横向吸附卡组', meta: 'scroll-snap-type', color: '#475569', code: 'SNP' },
  ];

  const DEFAULT_STORIES = [
    {
      tag: '设计系统团队',
      quote: '“把通用交互模式拆成带完整状态机的独立组件后，新页面从原型到上线的时间缩短了一半。”',
      author: '林岚',
      role: '产品设计负责人 · 消费级效率工具',
      initials: '林',
      color: 'linear-gradient(135deg, #2563eb, #4f46e5)',
    },
    {
      tag: '前端架构小组',
      quote: '“零外部依赖和纯 CSS 动画曲线让我们能直接放进微前端与沙盒预览中，体积和帧率都很理想。”',
      author: '陈墨',
      role: '资深前端工程师 · 云原生控制台',
      initials: '陈',
      color: 'linear-gradient(135deg, #059669, #0d9488)',
    },
    {
      tag: '独立产品工作室',
      quote: '“每个组件都预设了亮暗主题、键盘焦点与减弱动效降级，拿来就能直接组装成完整网站。”',
      author: '苏言',
      role: '全栈开发者 · 个人创作平台',
      initials: '苏',
      color: 'linear-gradient(135deg, #ea580c, #d97706)',
    },
    {
      tag: '增长实验团队',
      quote: '“横向吸附卡片配合指示点同步，在移动端触控滑动和桌面端鼠标点击下都有非常顺滑的手感。”',
      author: '周行',
      role: '交互设计师 · 内容订阅产品',
      initials: '周',
      color: 'linear-gradient(135deg, #db2777, #9333ea)',
    },
    {
      tag: '数据可视化小组',
      quote: '“统一的设计令牌让我们可以在不改动组件逻辑的前提下，一键把整套组件切换成品牌色系。”',
      author: '何清',
      role: 'UI 工程师 · 分析平台',
      initials: '何',
      color: 'linear-gradient(135deg, #0284c7, #2563eb)',
    },
  ];

  function renderPillTrack(items) {
    const copy = () => items.map(item => `
      <div class="ui-pattern-pill">
        <span class="ui-pattern-swatch" style="background:${item.color}">${item.code}</span>
        <span>${item.name}</span>
        <small>${item.meta}</small>
      </div>
    `).join('');
    return `<div class="ui-ticker-track"><div class="ui-ticker-copy">${copy()}</div><div class="ui-ticker-copy" aria-hidden="true">${copy()}</div></div>`;
  }

  /**
   * Mounts the Dual-Track Marquee & Scroll-Snap Story Deck component.
   */
  function mountStoryMarqueeDeck(container, options = {}) {
    const pillsTop = options.pillsTop || DEFAULT_PILLS_TOP;
    const pillsBottom = options.pillsBottom || DEFAULT_PILLS_BOTTOM;
    const stories = options.stories || DEFAULT_STORIES;
    let paused = Boolean(options.paused);
    let activeIdx = 0;

    const rootEl = document.createElement('section');
    rootEl.className = `ui-marquee-deck${paused ? ' is-paused' : ''}`;
    rootEl.setAttribute('aria-label', '双轨无缝跑马灯与故事卡组');

    rootEl.innerHTML = `
      <div class="ui-marquee-head">
        <div>
          <h2>持续滚动的模式索引与案例卡组</h2>
          <p>双轨反向无限跑马灯支持悬停暂停与边缘渐隐；下方卡片组支持横向 Scroll-Snap 吸附与分页圆点联动。</p>
        </div>
        <button type="button" class="ui-marquee-toggle" data-action="pause" aria-pressed="${paused}">${paused ? '恢复滚动' : '暂停跑马灯'}</button>
      </div>
      <div class="ui-ticker-band" aria-label="组件模式标签双轨跑马灯">
        <div class="ui-ticker-row">${renderPillTrack(pillsTop)}</div>
        <div class="ui-ticker-row ui-ticker-row--reverse">${renderPillTrack(pillsBottom)}</div>
      </div>
      <div class="ui-story-section">
        <div class="ui-story-scroller" role="region" aria-label="团队使用反馈卡片" tabindex="0"></div>
        <div class="ui-story-controls">
          <div class="ui-story-dots" role="tablist" aria-label="切换卡片页"></div>
          <div class="ui-story-nav">
            <button type="button" class="ui-story-nav-btn" data-dir="prev" aria-label="上一张卡片">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3.5 5.5 8 10 12.5"/></svg>
            </button>
            <button type="button" class="ui-story-nav-btn" data-dir="next" aria-label="下一张卡片">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5 10.5 8 6 12.5"/></svg>
            </button>
          </div>
        </div>
      </div>
    `;

    const pauseBtn = rootEl.querySelector('[data-action="pause"]');
    const scroller = rootEl.querySelector('.ui-story-scroller');
    const dotsHost = rootEl.querySelector('.ui-story-dots');

    const cards = [];
    const dots = [];

    stories.forEach((story, idx) => {
      const card = document.createElement('article');
      card.className = `ui-story-card${idx === 0 ? ' is-active' : ''}`;
      card.innerHTML = `
        <div>
          <span class="ui-story-tag">${story.tag}</span>
          <blockquote class="ui-story-quote" style="margin-top:14px">${story.quote}</blockquote>
        </div>
        <div class="ui-story-author">
          <span class="ui-story-avatar" style="background:${story.color}" aria-hidden="true">${story.initials}</span>
          <div class="ui-story-meta">
            <b>${story.author}</b>
            <span>${story.role}</span>
          </div>
        </div>
      `;
      card.addEventListener('click', () => goTo(idx));
      scroller.append(card);
      cards.push(card);

      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'ui-story-dot';
      dot.setAttribute('aria-label', `第 ${idx + 1} 张卡片`);
      dot.setAttribute('aria-current', String(idx === 0));
      dot.addEventListener('click', () => goTo(idx));
      dotsHost.append(dot);
      dots.push(dot);
    });

    function syncActive(idx) {
      activeIdx = Math.max(0, Math.min(cards.length - 1, idx));
      cards.forEach((c, i) => c.classList.toggle('is-active', i === activeIdx));
      dots.forEach((d, i) => d.setAttribute('aria-current', String(i === activeIdx)));
    }

    function goTo(idx) {
      const clamped = Math.max(0, Math.min(cards.length - 1, idx));
      syncActive(clamped);
      const target = cards[clamped];
      if (!target) return;
      const offset = target.offsetLeft - scroller.offsetLeft - parseFloat(getComputedStyle(scroller).paddingLeft || '0');
      scroller.scrollTo({ left: Math.max(0, offset), behavior: 'smooth' });
    }

    let scrollRaf = 0;
    const onScroll = () => {
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0;
        const padLeft = parseFloat(getComputedStyle(scroller).paddingLeft || '0');
        const targetLeft = scroller.scrollLeft + padLeft;
        let closest = 0;
        let bestDist = Infinity;
        cards.forEach((card, i) => {
          const dist = Math.abs((card.offsetLeft - scroller.offsetLeft) - targetLeft);
          if (dist < bestDist) {
            bestDist = dist;
            closest = i;
          }
        });
        syncActive(closest);
      });
    };
    scroller.addEventListener('scroll', onScroll, { passive: true });

    pauseBtn.addEventListener('click', () => {
      setPaused(!paused);
    });

    rootEl.querySelector('[data-dir="prev"]').addEventListener('click', () => goTo(activeIdx - 1));
    rootEl.querySelector('[data-dir="next"]').addEventListener('click', () => goTo(activeIdx + 1));

    function setPaused(next) {
      paused = Boolean(next);
      rootEl.classList.toggle('is-paused', paused);
      pauseBtn.setAttribute('aria-pressed', String(paused));
      pauseBtn.textContent = paused ? '恢复滚动' : '暂停跑马灯';
    }

    container.replaceChildren(rootEl);

    return {
      element: rootEl,
      goTo,
      setPaused,
      destroy() {
        if (scrollRaf) cancelAnimationFrame(scrollRaf);
        scroller.removeEventListener('scroll', onScroll);
        rootEl.remove();
      },
    };
  }

  function defineStoryMarqueeDeckElement(tagName = 'ui-story-marquee-deck') {
    if (typeof customElements === 'undefined' || customElements.get(tagName)) return;
    customElements.define(tagName, class extends HTMLElement {
      connectedCallback() {
        if (this._instance) return;
        this._instance = mountStoryMarqueeDeck(this);
      }
      disconnectedCallback() {
        this._instance?.destroy();
        this._instance = null;
      }
    });
  }

  kit.mountStoryMarqueeDeck = mountStoryMarqueeDeck;
  kit.defineStoryMarqueeDeckElement = defineStoryMarqueeDeckElement;
})(typeof globalThis !== 'undefined' ? globalThis : window);
