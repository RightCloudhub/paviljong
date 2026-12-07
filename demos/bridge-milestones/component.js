(function (root) {
  'use strict';
  const kit = (root.BridgeKit = root.BridgeKit || {});

  const MILESTONES = [
    {
      key: 'perceptron',
      labelLineOne: 'Perceptron',
      labelLineTwo: '1957',
      palette: ['#2b2316', '#725004', '#f5d27a'],
      motion: {
        perspective: 950,
        enter: { rotateX: 18, rotateY: -12, rotateZ: -7 },
        active: { rotateX: 0, rotateY: 0, rotateZ: -1 },
        exit: { rotateX: -16, rotateY: 10, rotateZ: 8 },
      },
      art: 'grid',
    },
    {
      key: 'deepblue',
      labelLineOne: 'Deepblue',
      labelLineTwo: '1997',
      palette: ['#101c34', '#1d4ed8', '#93c5fd'],
      motion: {
        perspective: 1000,
        enter: { rotateX: 14, rotateY: 26, rotateZ: 8 },
        active: { rotateX: 0, rotateY: 0, rotateZ: 1 },
        exit: { rotateX: -18, rotateY: -10, rotateZ: -8 },
      },
      art: 'chess',
    },
    {
      key: 'transformer',
      labelLineOne: 'Transformer',
      labelLineTwo: '2017',
      palette: ['#1e1535', '#6d28d9', '#ddd6fe'],
      motion: {
        perspective: 920,
        enter: { rotateX: 26, rotateY: -24, rotateZ: -5 },
        active: { rotateX: 0, rotateY: 0, rotateZ: 0 },
        exit: { rotateX: -12, rotateY: 14, rotateZ: 7 },
      },
      art: 'attention',
    },
    {
      key: 'chatgpt',
      labelLineOne: 'ChatGPT',
      labelLineTwo: '2022',
      palette: ['#0c2720', '#0f766e', '#99f6e4'],
      motion: {
        perspective: 980,
        enter: { rotateX: 16, rotateY: 10, rotateZ: 5 },
        active: { rotateX: 0, rotateY: 0, rotateZ: -1 },
        exit: { rotateX: -20, rotateY: -12, rotateZ: -7 },
      },
      art: 'spiral',
    },
    {
      key: 'agentic',
      labelLineOne: 'Personal Agentic AI',
      labelLineTwo: 'Today',
      palette: ['#061b3a', '#006fe6', '#dbeafe'],
      motion: {
        perspective: 1050,
        enter: { rotateX: 18, rotateY: -14, rotateZ: -6 },
        active: { rotateX: 0, rotateY: 0, rotateZ: 0 },
        exit: { rotateX: -14, rotateY: 12, rotateZ: 6 },
      },
      art: 'bridge',
    },
  ];

  function drawRoundedRect(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  }

  function drawCardArtwork(ctx, item, w, h) {
    const [c0, c1, c2] = item.palette;
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, c0);
    grad.addColorStop(0.58, c1);
    grad.addColorStop(1, c0);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    const cx = w / 2;
    const cy = h / 2;
    ctx.strokeStyle = c2;
    ctx.fillStyle = c2;

    if (item.art === 'grid') {
      ctx.globalAlpha = 0.72;
      for (let r = -2; r <= 2; r += 1) {
        for (let c = -2; c <= 2; c += 1) {
          ctx.beginPath();
          ctx.arc(cx + c * 26, cy + r * 26, 4.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 0.35;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cx - 52, cy - 52);
      ctx.lineTo(cx + 52, cy + 52);
      ctx.moveTo(cx - 52, cy + 52);
      ctx.lineTo(cx + 52, cy - 52);
      ctx.stroke();
    } else if (item.art === 'chess') {
      ctx.globalAlpha = 0.25;
      const cell = 28;
      for (let r = 0; r < 4; r += 1) {
        for (let c = 0; c < 4; c += 1) {
          if ((r + c) % 2 === 0) ctx.fillRect(cx - 2 * cell + c * cell, cy - 2 * cell + r * cell, cell, cell);
        }
      }
      ctx.globalAlpha = 0.9;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(cx, cy - 18, 16, 0, Math.PI * 2);
      ctx.moveTo(cx - 24, cy + 36);
      ctx.lineTo(cx + 24, cy + 36);
      ctx.lineTo(cx + 12, cy - 2);
      ctx.lineTo(cx - 12, cy - 2);
      ctx.closePath();
      ctx.stroke();
    } else if (item.art === 'attention') {
      ctx.lineWidth = 1.8;
      const pts = [];
      for (let i = 0; i < 6; i += 1) {
        const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
        pts.push([cx + Math.cos(a) * 54, cy + Math.sin(a) * 54]);
      }
      ctx.globalAlpha = 0.42;
      for (let i = 0; i < pts.length; i += 1) {
        for (let j = i + 1; j < pts.length; j += 1) {
          ctx.beginPath();
          ctx.moveTo(pts[i][0], pts[i][1]);
          ctx.lineTo(pts[j][0], pts[j][1]);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 0.95;
      for (const [px, py] of pts) {
        ctx.beginPath();
        ctx.arc(px, py, 6, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (item.art === 'spiral') {
      ctx.lineWidth = 2.4;
      for (let i = 0; i < 6; i += 1) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate((i * Math.PI) / 3);
        ctx.globalAlpha = 0.72;
        ctx.beginPath();
        ctx.ellipse(22, 0, 32, 16, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    } else {
      ctx.globalAlpha = 0.96;
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx - 56, cy + 28);
      ctx.quadraticCurveTo(cx, cy - 72, cx + 56, cy + 28);
      ctx.moveTo(cx - 64, cy + 28);
      ctx.lineTo(cx + 64, cy + 28);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy - 22, 10, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Glass specular rim highlight
    const sheen = ctx.createLinearGradient(0, 0, 0, h * 0.28);
    sheen.addColorStop(0, 'rgba(255, 255, 255, 0.28)');
    sheen.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, w, h * 0.28);
  }

  /**
   * Mounts Bridge Sections 5 & 6:
   * - Dark/Light Theme Transition Scope
   * - 3D-Tilted Milestone Canvas Timeline (drag, click, scrub)
   * - Patterned Privacy Vault Banner
   */
  function mountBridgeMilestones(container, options = {}) {
    const {
      initialThemeMode = 'dark',
      initialIndex = 4,
      milestones = MILESTONES,
      onMilestoneChange = null,
    } = options;

    const esc = kit.escapeHtml;
    const list = Array.isArray(milestones) && milestones.length > 0 ? milestones : MILESTONES;
    const maxStep = Math.max(0, list.length - 1);
    const startIdx = kit.clamp(initialIndex, 0, maxStep);
    const startLabel = list[0]?.labelLineTwo || '';
    const endLabel = list[list.length - 1]?.labelLineTwo || '';
    const scope = document.createElement('div');
    scope.className = 'bmile-scope';
    scope.setAttribute('data-bridge-theme-scope', '');
    scope.setAttribute('data-bridge-theme-mode', initialThemeMode);

    scope.innerHTML = `
      <section class="bmile-s5">
        <div class="bridge-container">
          <div class="bmile-layout">
            <div class="bmile-heading">
              <h2>Bridge you to the future</h2>
              <p>Make your agent more human — and more yours.</p>
            </div>

            <div class="bmile-stage-col">
              <div class="bmile-stage-shell" data-stage-shell>
                <canvas class="bmile-canvas" data-canvas role="img" aria-label="AI milestone card timeline"></canvas>
              </div>
              <div class="bmile-range-wrap">
                <span>${esc(startLabel)}</span>
                <input type="range" min="0" max="${maxStep * 100}" value="${startIdx * 100}" aria-label="拖动浏览 AI 里程碑时间轴" data-timeline-range />
                <span>${esc(endLabel)}</span>
              </div>
              <div class="bmile-controls" role="group" aria-label="AI 里程碑快捷切换">
                ${list
                  .map(
                    (m, idx) =>
                      `<button type="button" class="bmile-dot-btn" data-step="${idx}" aria-current="${idx === startIdx ? 'true' : 'false'}">${esc(m.labelLineTwo)}</button>`,
                  )
                  .join('')}
              </div>
            </div>

            <p class="bmile-closing">
              Over time, your agent becomes more personal, more capable, and more aligned with how you think, work, and live.
            </p>
          </div>
        </div>
      </section>

      <section class="bmile-s6">
        <div class="bmile-s6-pattern" aria-hidden="true"></div>
        <div class="bridge-container bmile-s6-inner">
          <div class="bridge-section-header">
            <h2 class="bridge-section-title">Private by default, not by fine print.</h2>
            <p class="bridge-section-desc">Bridge should only work with what you choose to hand over. It should not roam through your machine, and it should not keep more than it needs.</p>
          </div>

          <div class="bmile-s6-art">
            <svg class="bmile-s6-shield bmile-s6-invert" viewBox="0 0 120 144" fill="none" aria-hidden="true">
              <path d="M60 6L110 26V66C110 101 88.5 126.5 60 138C31.5 126.5 10 101 10 66V26L60 6Z" fill="#0B0B0F" stroke="white" stroke-opacity="0.72" stroke-width="2.5"/>
              <path d="M60 22L96 36.5V65C96 91 80 111 60 121C40 111 24 91 24 65V36.5L60 22Z" fill="white" fill-opacity="0.06"/>
              <path d="M44 72L55 83L78 58" stroke="#60A5FA" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>

            <div class="bmile-vault-node">
              <span>01 · Permission Boundary</span>
              <strong>Scoped Access Only</strong>
              <p>Explicit folder &amp; app grants with per-action confirmation before irreversible mutations.</p>
            </div>
            <div class="bmile-vault-node">
              <span>02 · Local Isolation</span>
              <strong>Protected VM Sandbox</strong>
              <p>File operations and scripts execute inside an isolated local workspace with instant snapshot rollback.</p>
            </div>
            <div class="bmile-vault-node">
              <span>03 · Minimal Retention</span>
              <strong>Zero Background Roaming</strong>
              <p>Bridge stays within the active task boundary and retains only the memory you explicitly approve.</p>
            </div>
          </div>
        </div>
      </section>
    `;

    container.replaceChildren(scope);

    const shell = scope.querySelector('[data-stage-shell]');
    const canvas = scope.querySelector('[data-canvas]');
    const ctx = canvas.getContext('2d');
    const rangeInput = scope.querySelector('[data-timeline-range]');
    const stepBtns = [...scope.querySelectorAll('[data-step]')];

    let targetPos = startIdx;
    let currentPos = targetPos;
    let rafId = 0;
    let dragging = false;
    let dragStartY = 0;
    let dragStartPos = 0;
    const reducedMq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const isReduced = () => Boolean(reducedMq?.matches);

    const syncButtons = () => {
      const nearest = Math.round(targetPos);
      stepBtns.forEach((btn) => {
        btn.setAttribute('aria-current', String(Number(btn.dataset.step) === nearest));
      });
      rangeInput.value = String(Math.round(targetPos * 100));
    };

    const renderFrame = () => {
      rafId = 0;
      if (!ctx) return;

      const reduced = isReduced();
      const diff = targetPos - currentPos;
      if (reduced || Math.abs(diff) < 0.002) {
        currentPos = targetPos;
      } else {
        currentPos += diff * 0.14;
        rafId = requestAnimationFrame(renderFrame);
      }

      const w = shell.clientWidth || 340;
      const h = shell.clientHeight || 520;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = Math.round(w * dpr);
      const ch = Math.round(h * dpr);
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const fg = scope.getAttribute('data-bridge-theme-mode') === 'light' ? '#0a0a0a' : '#ffffff';
      const muted = scope.getAttribute('data-bridge-theme-mode') === 'light' ? 'rgba(0,0,0,0.62)' : 'rgba(255,255,255,0.68)';
      const cardW = Math.min(220, w - 64);
      const cardH = Math.round(cardW * 1.28);
      const stride = cardH + 92;

      const ordered = list
        .map((item, idx) => ({ item, idx, dist: idx - currentPos }))
        .sort((a, b) => Math.abs(b.dist) - Math.abs(a.dist));

      for (const { item, dist } of ordered) {
        if (Math.abs(dist) > 1.65) continue;
        const centerX = w / 2;
        const centerY = h / 2 - 22 + dist * stride;
        const xf = kit.computeMilestoneCardTransform(dist, item.motion, { reducedMotion: reduced });

        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(xf.affine.rotateZ);
        ctx.transform(xf.affine.scaleX, xf.affine.skewY, xf.affine.skewX, xf.affine.scaleY, 0, 0);

        // Multi-layer depth shadow
        const shadows = [
          { alpha: 0.06, scale: 1.4, spread: 16 },
          { alpha: 0.1, scale: 0.85, spread: 9 },
          { alpha: 0.16, scale: 0.35, spread: 4 },
        ];
        for (const sh of shadows) {
          ctx.fillStyle = `rgba(0, 0, 0, ${sh.alpha})`;
          drawRoundedRect(
            ctx,
            -cardW / 2 + xf.shadow.offsetX * sh.scale - sh.spread / 2,
            -cardH / 2 + xf.shadow.offsetY * sh.scale - sh.spread / 2,
            cardW + sh.spread,
            cardH + sh.spread,
            22 + sh.spread / 2,
          );
          ctx.fill();
        }

        // Clipped artwork card
        ctx.save();
        drawRoundedRect(ctx, -cardW / 2, -cardH / 2, cardW, cardH, 22);
        ctx.clip();
        ctx.translate(-cardW / 2, -cardH / 2);
        drawCardArtwork(ctx, item, cardW, cardH);
        ctx.restore();

        // Glass bevel rim
        const rimGrad = ctx.createLinearGradient(-cardW / 2, -cardH / 2, cardW / 2, cardH / 2);
        rimGrad.addColorStop(0, 'rgba(255,255,255,0.62)');
        rimGrad.addColorStop(0.5, 'rgba(255,255,255,0.12)');
        rimGrad.addColorStop(1, 'rgba(0,0,0,0.35)');
        ctx.lineWidth = 3;
        ctx.strokeStyle = rimGrad;
        drawRoundedRect(ctx, -cardW / 2 + 1.5, -cardH / 2 + 1.5, cardW - 3, cardH - 3, 20.5);
        ctx.stroke();
        ctx.restore();

        // Caption below card
        const captionAlpha = kit.clamp(1 - Math.abs(dist) * 0.6, 0.15, 1);
        ctx.save();
        ctx.globalAlpha = captionAlpha;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillStyle = fg;
        ctx.font = '500 18px Inter, system-ui, sans-serif';
        ctx.fillText(item.labelLineOne, centerX, centerY + cardH / 2 + 18);
        ctx.fillStyle = muted;
        ctx.font = '500 14px Inter, system-ui, sans-serif';
        ctx.fillText(item.labelLineTwo, centerX, centerY + cardH / 2 + 44);
        ctx.restore();
      }
    };

    const requestDraw = () => {
      if (!rafId) rafId = requestAnimationFrame(renderFrame);
    };

    const setPosition = (pos) => {
      targetPos = kit.clamp(pos, 0, maxStep);
      syncButtons();
      requestDraw();
      if (typeof onMilestoneChange === 'function') {
        const idx = Math.round(targetPos);
        onMilestoneChange(list[idx], idx);
      }
    };

    const onRangeInput = () => setPosition(Number(rangeInput.value) / 100);
    const onStepClick = (e) => {
      const btn = e.target.closest('[data-step]');
      if (!btn) return;
      setPosition(Number(btn.dataset.step));
    };

    const onPointerDown = (e) => {
      dragging = true;
      dragStartY = e.clientY;
      dragStartPos = targetPos;
      shell.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e) => {
      if (!dragging) return;
      const dy = dragStartY - e.clientY;
      setPosition(dragStartPos + dy / 220);
    };

    const onPointerUp = () => {
      if (!dragging) return;
      dragging = false;
      setPosition(Math.round(targetPos));
    };

    const controlsEl = scope.querySelector('.bmile-controls');
    rangeInput.addEventListener('input', onRangeInput);
    controlsEl.addEventListener('click', onStepClick);
    shell.addEventListener('pointerdown', onPointerDown);
    shell.addEventListener('pointermove', onPointerMove);
    shell.addEventListener('pointerup', onPointerUp);
    shell.addEventListener('pointercancel', onPointerUp);

    let ro = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(requestDraw);
      ro.observe(shell);
    }

    syncButtons();
    requestDraw();

    const setThemeMode = (mode) => {
      scope.setAttribute('data-bridge-theme-mode', mode === 'light' ? 'light' : 'dark');
      requestDraw();
    };

    return {
      element: scope,
      setPosition,
      setThemeMode,
      toggleThemeMode() {
        const next = scope.getAttribute('data-bridge-theme-mode') === 'dark' ? 'light' : 'dark';
        setThemeMode(next);
        return next;
      },
      destroy() {
        if (rafId) cancelAnimationFrame(rafId);
        ro?.disconnect();
        rangeInput.removeEventListener('input', onRangeInput);
        controlsEl.removeEventListener('click', onStepClick);
        shell.removeEventListener('pointerdown', onPointerDown);
        shell.removeEventListener('pointermove', onPointerMove);
        shell.removeEventListener('pointerup', onPointerUp);
        shell.removeEventListener('pointercancel', onPointerUp);
      },
    };
  }

  function defineBridgeMilestonesElement(tagName = 'bridge-milestones') {
    if (typeof customElements === 'undefined' || customElements.get(tagName)) return;
    class BridgeMilestonesElement extends HTMLElement {
      connectedCallback() {
        if (this._instance) return;
        this._instance = mountBridgeMilestones(this, {
          initialThemeMode: this.getAttribute('theme-mode') || 'dark',
        });
      }
      disconnectedCallback() {
        this._instance?.destroy();
        this._instance = null;
      }
    }
    customElements.define(tagName, BridgeMilestonesElement);
  }

  kit.mountBridgeMilestones = mountBridgeMilestones;
  kit.defineBridgeMilestonesElement = defineBridgeMilestonesElement;
})(typeof globalThis !== 'undefined' ? globalThis : window);
