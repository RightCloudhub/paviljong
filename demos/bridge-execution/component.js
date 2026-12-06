(function (root) {
  'use strict';
  const kit = (root.BridgeKit = root.BridgeKit || {});

  const FILE_SLOTS = [
    { x: 32.5, y: 67.125 },
    { x: 103.5, y: 67.125 },
    { x: 174.5, y: 67.125 },
    { x: 246, y: 67 },
    { x: 33, y: 150 },
    { x: 103.5, y: 150.125 },
    { x: 174.5, y: 150.125 },
    { x: 245.5, y: 150.125 },
  ];

  const RING_SLOT_ORDER = [0, 1, 2, 3, 7, 6, 5, 4];

  const FILE_ITEMS = [
    { id: 'f1', ext: 'PDF', bg: '#fee2e2', fg: '#b91c1c', slot: 0 },
    { id: 'f2', ext: 'FIG', bg: '#ede9fe', fg: '#6d28d9', slot: 1 },
    { id: 'f3', ext: 'CSV', bg: '#dcfce7', fg: '#15803d', slot: 2 },
    { id: 'f4', ext: 'DOC', bg: '#dbeafe', fg: '#1d4ed8', slot: 3 },
    { id: 'f5', ext: 'MD', bg: '#f4f4f5', fg: '#27272a', slot: 4 },
    { id: 'f6', ext: 'PNG', bg: '#ffedd5', fg: '#c2410c', slot: 5 },
    { id: 'f7', ext: 'XLS', bg: '#dcfce7', fg: '#166534', slot: 6 },
    { id: 'f8', ext: 'ZIP', bg: '#fef9c3', fg: '#a16207', slot: 7 },
  ];

  /**
   * Mounts Bridge Section 4: Adaptive 3-Card Execution Bento (Calendar, Files, Browser).
   */
  function mountBridgeExecution(container, options = {}) {
    const {
      title = 'Bridge chat with execution',
      description = 'From engineers to artists, designers to farmers — Bridge connects people to the tools they already use.',
      autoPlay = true,
    } = options;

    const esc = kit.escapeHtml;
    const section = document.createElement('section');
    section.className = 'bexec-section';

    const calCells = ['9 AM', '10 AM', '11 AM', '12 PM', '1 PM']
      .map((hour) => `<div class="bexec-cal-cell">${hour}</div><div class="bexec-cal-cell"></div><div class="bexec-cal-cell"></div><div class="bexec-cal-cell"></div><div class="bexec-cal-cell"></div>`)
      .join('');

    section.innerHTML = `
      <div class="bridge-container">
        <div class="bridge-section-header">
          <h2 class="bridge-section-title">${esc(title)}</h2>
          <p class="bridge-section-desc">${esc(description)}</p>
        </div>

        <div class="bexec-grid">
          <div class="bexec-card-host">
            <article class="bexec-card">
              <svg class="bexec-texture bexec-texture--swirl" viewBox="0 0 332 338" fill="none" aria-hidden="true">
                <path d="M-63 1.04C-29.51 -51.58 112.81 -103.93 206.10 -38.43C374.73 79.98 216.86 386.27 8.76 320.37C-134.76 262.96 -63.00 -6.14 324.5 187.61" stroke="currentColor" stroke-opacity="0.04" stroke-width="15" stroke-linecap="round"/>
              </svg>
              <div class="bexec-preview-frame" data-cal-stage>
                <div class="bexec-cal-bg">
                  <div class="bexec-cal-head"><span>December 2026</span><span style="color:#006fe6">Today</span></div>
                  <div class="bexec-cal-days"><span></span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span></div>
                  <div class="bexec-cal-grid">
                    ${calCells}
                    <div class="bexec-cal-existing bexec-cal-existing--a">Standup</div>
                    <div class="bexec-cal-existing bexec-cal-existing--b">Design</div>
                  </div>
                </div>
                <div class="bexec-cal-event-bar" data-cal-bar aria-hidden="true"></div>
                <div class="bexec-cal-cursor" data-cal-cursor aria-hidden="true">
                  <svg viewBox="0 0 26 26" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2.85 3.02C2.16 1.15 3.98 -0.67 5.85 0.02L20.31 5.37C22.59 6.22 22.22 9.55 19.82 9.87L15.31 10.48C14.27 10.62 13.45 11.44 13.31 12.48L12.7 16.99C12.38 19.39 9.05 19.76 8.2 17.48L2.85 3.02Z" stroke="white" fill="#006FE6" stroke-width="1.25"/>
                  </svg>
                  <div class="bexec-cal-badge">Creating the event</div>
                </div>
              </div>
              <p class="bexec-label">Calendar</p>
            </article>
          </div>

          <div class="bexec-card-host">
            <article class="bexec-card">
              <svg class="bexec-texture bexec-texture--arc" viewBox="0 0 384 262" fill="none" aria-hidden="true">
                <path d="M-116 104.55C-106.21 40.53 -52.69 -56.56 83.02 67.20C252.65 221.90 295.39 296.59 451 227.91" stroke="currentColor" stroke-opacity="0.04" stroke-width="15" stroke-linecap="round"/>
              </svg>
              <div class="bexec-preview-frame" data-files-stage>
                <div class="bexec-files-stage">
                  <div class="bexec-files-chrome">
                    <div class="bexec-files-toolbar"><span>Workspace / Projects</span><span>8 items · Auto-sorted</span></div>
                  </div>
                  <div class="bexec-files-canvas" data-files-canvas>
                    ${FILE_ITEMS.map(
                      (item) => `
                        <div class="bexec-file-icon" data-file-slot="${item.slot}" style="--file-bg:${item.bg};--file-fg:${item.fg}">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${item.fg}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></svg>
                          <span>${item.ext}</span>
                        </div>
                      `,
                    ).join('')}
                  </div>
                </div>
              </div>
              <p class="bexec-label">Files</p>
            </article>
          </div>

          <div class="bexec-card-host">
            <article class="bexec-card">
              <div class="bexec-preview-frame">
                <div class="bexec-browser-stage" data-browser-stage data-paused="false">
                  <div class="bexec-browser-top"><i></i><i></i><i></i><div class="bexec-browser-addr"></div></div>
                  <div class="bexec-browser-grid">
                    <div class="bexec-browser-col">
                      <div class="bexec-skel" style="flex:1.1"></div>
                      <div class="bexec-skel bexec-skel--soft" style="flex:0.8"></div>
                    </div>
                    <div class="bexec-browser-col">
                      <div class="bexec-skel bexec-skel--soft" style="flex:0.65"></div>
                      <div class="bexec-skel" style="flex:0.55"></div>
                      <div class="bexec-skel bexec-skel--soft" style="flex:0.9"></div>
                    </div>
                  </div>
                  <div class="bexec-browser-cursor" aria-hidden="true">
                    <svg viewBox="0 0 26 26" xmlns="http://www.w3.org/2000/svg">
                      <path d="M2.85 3.02C2.16 1.15 3.98 -0.67 5.85 0.02L20.31 5.37C22.59 6.22 22.22 9.55 19.82 9.87L15.31 10.48C14.27 10.62 13.45 11.44 13.31 12.48L12.7 16.99C12.38 19.39 9.05 19.76 8.2 17.48L2.85 3.02Z" stroke="white" fill="#006FE6" stroke-width="1.25"/>
                    </svg>
                  </div>
                </div>
              </div>
              <p class="bexec-label">Browser</p>
            </article>
          </div>
        </div>
      </div>
    `;

    container.replaceChildren(section);

    const calStage = section.querySelector('[data-cal-stage]');
    const calBar = section.querySelector('[data-cal-bar]');
    const calCursor = section.querySelector('[data-cal-cursor]');
    const filesStage = section.querySelector('[data-files-stage]');
    const filesCanvas = section.querySelector('[data-files-canvas]');
    const fileNodes = [...section.querySelectorAll('[data-file-slot]')];
    const browserStage = section.querySelector('[data-browser-stage]');

    const reducedMotion = Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
    let playing = autoPlay && !reducedMotion;
    let ringStep = 0;
    let calCursorAnim = null;
    let calBarAnim = null;
    let ringTimer = null;

    const layoutFiles = () => {
      const w = filesStage.clientWidth || 344;
      const h = filesStage.clientHeight || 260;
      const scale = Math.min(w / 344, h / 260);
      const tx = (w - 344 * scale) / 2;
      const ty = (h - 260 * scale) / 2;
      filesCanvas.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${scale})`;
    };

    const positionFileIcons = () => {
      fileNodes.forEach((node) => {
        const baseSlot = Number(node.dataset.fileSlot);
        const ringPos = RING_SLOT_ORDER.indexOf(baseSlot);
        const targetSlot = RING_SLOT_ORDER[(Math.max(ringPos, 0) + ringStep) % RING_SLOT_ORDER.length];
        const coords = FILE_SLOTS[targetSlot] || { x: 0, y: 0 };
        node.style.transform = `translate3d(${coords.x}px, ${coords.y}px, 0)`;
      });
    };

    const buildCalendarAnims = () => {
      const w = calStage.clientWidth;
      const h = calStage.clientHeight;
      if (!w || !h || typeof calCursor.animate !== 'function') return;
      calCursorAnim?.cancel();
      calBarAnim?.cancel();

      const idleX = 0.56 * w;
      const idleY = 0.66 * h;
      const startX = 0.45 * w;
      const startY = 0.44 * h;
      const endX = 0.45 * w;
      const endY = 0.63 * h;

      calCursorAnim = calCursor.animate(
        [
          { offset: 0, transform: `translate3d(${idleX}px, ${idleY}px, 0)`, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
          { offset: 0.143, transform: `translate3d(${startX}px, ${startY}px, 0)` },
          { offset: 0.189, transform: `translate3d(${startX}px, ${startY}px, 0)`, easing: 'cubic-bezier(0.65, 0, 0.35, 1)' },
          { offset: 0.372, transform: `translate3d(${endX}px, ${endY}px, 0)`, easing: 'cubic-bezier(0.65, 0, 0.35, 1)' },
          { offset: 0.49, transform: `translate3d(${idleX}px, ${idleY}px, 0)` },
          { offset: 1, transform: `translate3d(${idleX}px, ${idleY}px, 0)` },
        ],
        { duration: 3920, easing: 'linear', fill: 'both', iterations: Infinity },
      );

      calBarAnim = calBar.animate(
        [
          { offset: 0, opacity: 0, transform: 'scaleY(0)', easing: 'cubic-bezier(0.65, 0, 0.35, 1)' },
          { offset: 0.189, opacity: 0, transform: 'scaleY(0)', easing: 'cubic-bezier(0.65, 0, 0.35, 1)' },
          { offset: 0.372, opacity: 1, transform: 'scaleY(1)' },
          { offset: 0.61, opacity: 1, transform: 'scaleY(1)' },
          { offset: 0.69, opacity: 0, transform: 'scaleY(0)' },
          { offset: 1, opacity: 0, transform: 'scaleY(0)' },
        ],
        { duration: 3920, easing: 'linear', fill: 'both', iterations: Infinity },
      );

      if (!playing) {
        calCursorAnim.pause();
        calBarAnim.pause();
      }
    };

    const stepFilesRing = () => {
      ringStep = (ringStep + 1) % FILE_ITEMS.length;
      positionFileIcons();
    };

    const syncPlayback = () => {
      browserStage.dataset.paused = playing ? 'false' : 'true';
      if (playing) {
        calCursorAnim?.play();
        calBarAnim?.play();
        if (ringTimer === null) ringTimer = window.setInterval(stepFilesRing, 2400);
      } else {
        calCursorAnim?.pause();
        calBarAnim?.pause();
        if (ringTimer !== null) {
          window.clearInterval(ringTimer);
          ringTimer = null;
        }
      }
    };

    layoutFiles();
    positionFileIcons();
    buildCalendarAnims();
    syncPlayback();

    let ro = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => {
        layoutFiles();
        buildCalendarAnims();
      });
      ro.observe(calStage);
      ro.observe(filesStage);
    }

    return {
      element: section,
      stepFilesRing,
      isPlaying: () => playing,
      setPlaying(next) {
        playing = Boolean(next);
        syncPlayback();
      },
      togglePlaying() {
        playing = !playing;
        syncPlayback();
        return playing;
      },
      destroy() {
        ro?.disconnect();
        calCursorAnim?.cancel();
        calBarAnim?.cancel();
        if (ringTimer !== null) window.clearInterval(ringTimer);
      },
    };
  }

  function defineBridgeExecutionElement(tagName = 'bridge-execution') {
    if (typeof customElements === 'undefined' || customElements.get(tagName)) return;
    class BridgeExecutionElement extends HTMLElement {
      connectedCallback() {
        if (this._instance) return;
        this._instance = mountBridgeExecution(this);
      }
      disconnectedCallback() {
        this._instance?.destroy();
        this._instance = null;
      }
    }
    customElements.define(tagName, BridgeExecutionElement);
  }

  kit.mountBridgeExecution = mountBridgeExecution;
  kit.defineBridgeExecutionElement = defineBridgeExecutionElement;
})(typeof globalThis !== 'undefined' ? globalThis : window);
