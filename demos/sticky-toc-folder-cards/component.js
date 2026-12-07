(function (root) {
  'use strict';
  const kit = (root.UIKit = root.UIKit || {});

  const ITEMS = [
    { id: 'tokens', num: '01', title: '基础设计令牌', desc: '颜色、字体、圆角与暗黑模式变量集合。', tag: 'tokens.css' },
    { id: 'motion', num: '02', title: '物理动效曲线', desc: '统一弹簧回弹与抽屉减速缓动函数。', tag: 'motion.css' },
    { id: 'states', num: '03', title: '多态容器规范', desc: '涵盖就绪、流式、骨架、错误与空态兜底。', tag: 'states.ts' },
    { id: 'a11y', num: '04', title: '键盘与减弱动效', desc: '完整焦点环、ARIA 状态同步与降级规则。', tag: 'a11y.md' },
  ];

  /**
   * Mounts the Sticky TOC Marker & Tactile Folder Pocket Cards component.
   */
  function mountStickyTocFolderCards(container, options = {}) {
    const items = options.items || ITEMS;
    let activeIdx = Number.isInteger(options.initialIndex) ? options.initialIndex : 0;

    const rootEl = document.createElement('section');
    rootEl.className = 'ui-toc-folders';
    rootEl.setAttribute('aria-label', '吸顶目录标尺与文件夹抽屉卡片');

    rootEl.innerHTML = `
      <aside class="ui-toc-rail">
        <h3>规范目录索引</h3>
        <p>左侧蓝色标尺与缩进随激活条目平滑滑动</p>
        <div class="ui-toc-list" role="navigation" aria-label="章节目录">
          <span class="ui-toc-marker" aria-hidden="true"></span>
        </div>
      </aside>
      <div class="ui-folder-grid"></div>
    `;

    const tocList = rootEl.querySelector('.ui-toc-list');
    const folderGrid = rootEl.querySelector('.ui-folder-grid');

    function render() {
      tocList.style.setProperty('--toc-active', String(activeIdx));
      tocList.querySelectorAll('.ui-toc-entry').forEach(n => n.remove());
      folderGrid.innerHTML = '';

      items.forEach((item, idx) => {
        const entry = document.createElement('button');
        entry.type = 'button';
        entry.className = 'ui-toc-entry';
        entry.setAttribute('aria-current', String(idx === activeIdx));
        entry.innerHTML = `<span>${item.title}</span><small>${item.num}</small>`;
        entry.addEventListener('click', () => setActive(idx));
        tocList.append(entry);

        const card = document.createElement('button');
        card.type = 'button';
        card.className = `ui-folder-card${idx === activeIdx ? ' is-active' : ''}`;
        card.innerHTML = `
          <div class="ui-folder-pocket" aria-hidden="true">
            <div class="ui-folder-back"></div>
            <div class="ui-folder-sheet">
              <div class="ui-sheet-line ui-sheet-line--accent" style="width:58%"></div>
              <div class="ui-sheet-line" style="width:86%"></div>
              <div class="ui-sheet-line" style="width:72%"></div>
            </div>
            <div class="ui-folder-front">
              <span class="ui-folder-badge">${item.tag}</span>
              <span class="ui-bloom-dot"></span>
            </div>
          </div>
          <div class="ui-folder-meta">
            <b>${item.num} · ${item.title}</b>
            <p>${item.desc}</p>
          </div>
        `;
        card.addEventListener('click', () => setActive(idx));
        folderGrid.append(card);
      });
    }

    function setActive(idx) {
      activeIdx = Math.max(0, Math.min(items.length - 1, idx));
      tocList.style.setProperty('--toc-active', String(activeIdx));
      tocList.querySelectorAll('.ui-toc-entry').forEach((el, i) => {
        el.setAttribute('aria-current', String(i === activeIdx));
      });
      folderGrid.querySelectorAll('.ui-folder-card').forEach((el, i) => {
        el.classList.toggle('is-active', i === activeIdx);
      });
    }

    render();
    container.replaceChildren(rootEl);

    return {
      element: rootEl,
      setActive,
      destroy() {
        rootEl.remove();
      },
    };
  }

  function defineStickyTocFolderCardsElement(tagName = 'ui-sticky-toc-folders') {
    if (typeof customElements === 'undefined' || customElements.get(tagName)) return;
    customElements.define(tagName, class extends HTMLElement {
      connectedCallback() {
        if (this._instance) return;
        this._instance = mountStickyTocFolderCards(this);
      }
      disconnectedCallback() {
        this._instance?.destroy();
        this._instance = null;
      }
    });
  }

  kit.mountStickyTocFolderCards = mountStickyTocFolderCards;
  kit.defineStickyTocFolderCardsElement = defineStickyTocFolderCardsElement;
})(typeof globalThis !== 'undefined' ? globalThis : window);
