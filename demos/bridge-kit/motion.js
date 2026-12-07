(function (root) {
  'use strict';
  const kit = (root.BridgeKit = root.BridgeKit || {});

  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function clamp(value, min, max) {
    if (!Number.isFinite(value)) return min;
    return Math.min(max, Math.max(min, value));
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function easeInOutCubic(t) {
    const x = clamp(t, 0, 1);
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  function validateWaitlistEmail(value) {
    const email = String(value ?? '').trim();
    if (!email) return { valid: false, email: '', reason: 'empty' };
    if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
      return { valid: false, email, reason: 'invalid' };
    }
    return { valid: true, email, reason: null };
  }

  /**
   * Computes Bridge's TopSinkItem scroll-pinch visual frame for an element
   * approaching the top edge of the viewport. Pure function for deterministic testing.
   */
  function computeTopSinkFrame(rect, options = {}) {
    const {
      motion = 'normal',
      motionGain = 1,
      shape = 'top-pinch',
      shapeGain = 1,
      zoneTopPx = 8,
      zoneHeightPx = 108,
      zoneRangeMultiplier = 2,
      filterCeiling = 8,
      filterRamp = 1,
      filterStartProgress = 0.34,
      reducedMotion = false,
    } = options;

    if (reducedMotion || !rect) {
      return { progress: 0, opacity: 1, transform: 'none', filterLevel: 0, filter: 'none' };
    }

    const motionPreset =
      motion === 'subtle'
        ? { opacityLoss: 0.05, scaleLoss: 0.022, skewXDeg: -1.2, translateYPx: 10 }
        : { opacityLoss: 0.1, scaleLoss: 0.045, skewXDeg: -2.5, translateYPx: 18 };

    const top = rect.top;
    const height = Math.max(1, rect.height);
    let progress = 0;

    if (!(top + height <= -60 || top >= zoneTopPx + zoneHeightPx * zoneRangeMultiplier)) {
      const range = zoneHeightPx + Math.min(height, 1.2 * zoneHeightPx);
      progress = clamp((zoneTopPx + zoneHeightPx - top) / range, 0, 1);
    }

    if (progress <= 0) {
      return { progress: 0, opacity: 1, transform: 'none', filterLevel: 0, filter: 'none' };
    }

    const gM = Math.max(0.5, motionGain);
    const gS = Math.max(0.5, shapeGain);
    const opacity = Number((1 - progress * motionPreset.opacityLoss * gM).toFixed(4));
    const scale = Number((1 - progress * motionPreset.scaleLoss * gM).toFixed(4));
    const skewX = Number((progress * motionPreset.skewXDeg * gM).toFixed(3));
    const translateY = Number((-progress * motionPreset.translateYPx * gM).toFixed(2));

    const parts = [`translate3d(0, ${translateY}px, 0)`];
    if (shape === 'top-pinch') {
      const sp = clamp(progress * gS, 0, 1.35);
      const rotX = Number(Math.min(76, sp * 52).toFixed(2));
      const scaleX = Number((1 - Math.min(0.24, sp * 0.14)).toFixed(4));
      parts.push(`perspective(960px) rotateX(${rotX}deg) scaleX(${scaleX})`);
    }
    parts.push(`scale(${scale})`, `skewX(${skewX}deg)`);

    const maxLevel = clamp(Math.round(filterCeiling), 0, 8);
    let filterLevel = 0;
    if (maxLevel > 0 && progress > filterStartProgress) {
      const ramped = clamp(((progress - filterStartProgress) / (1 - filterStartProgress)) * filterRamp, 0, 1);
      filterLevel = clamp(Math.round(ramped * maxLevel), 0, maxLevel);
    }

    return {
      progress: Number(progress.toFixed(4)),
      opacity,
      transform: parts.join(' '),
      filterLevel,
      filter: filterLevel === 0 ? 'none' : `url(#bridge-top-sink-filter-${filterLevel})`,
    };
  }

  /**
   * Ensures the 8 progressive SVG turbulence/displacement filters for TopSinkItem exist once.
   */
  function ensureTopSinkFilters(doc = typeof document !== 'undefined' ? document : null) {
    if (!doc || !doc.body || doc.getElementById('bridge-top-sink-defs')) return;
    const svg = doc.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.id = 'bridge-top-sink-defs';
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    svg.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none';

    const defs = doc.createElementNS('http://www.w3.org/2000/svg', 'defs');
    for (let i = 1; i <= 8; i += 1) {
      const filter = doc.createElementNS('http://www.w3.org/2000/svg', 'filter');
      filter.id = `bridge-top-sink-filter-${i}`;
      filter.setAttribute('x', '-20%');
      filter.setAttribute('y', '-32%');
      filter.setAttribute('width', '140%');
      filter.setAttribute('height', '180%');
      filter.setAttribute('color-interpolation-filters', 'sRGB');

      const blur1 = doc.createElementNS('http://www.w3.org/2000/svg', 'feGaussianBlur');
      blur1.setAttribute('in', 'SourceGraphic');
      blur1.setAttribute('stdDeviation', (0.11 * i).toFixed(2));
      blur1.setAttribute('edgeMode', 'duplicate');
      blur1.setAttribute('result', 'softened');

      const turb = doc.createElementNS('http://www.w3.org/2000/svg', 'feTurbulence');
      turb.setAttribute('type', 'fractalNoise');
      turb.setAttribute('baseFrequency', `${(0.0035 + 0.0002 * i).toFixed(4)} ${(0.02 + 0.0012 * i).toFixed(4)}`);
      turb.setAttribute('numOctaves', '2');
      turb.setAttribute('seed', '17');
      turb.setAttribute('result', 'noise');

      const disp = doc.createElementNS('http://www.w3.org/2000/svg', 'feDisplacementMap');
      disp.setAttribute('in', 'softened');
      disp.setAttribute('in2', 'noise');
      disp.setAttribute('scale', (2.75 * i).toFixed(2));
      disp.setAttribute('xChannelSelector', 'R');
      disp.setAttribute('yChannelSelector', 'G');
      disp.setAttribute('result', 'warped');

      const blur2 = doc.createElementNS('http://www.w3.org/2000/svg', 'feGaussianBlur');
      blur2.setAttribute('in', 'warped');
      blur2.setAttribute('stdDeviation', (0.045 * i).toFixed(2));
      blur2.setAttribute('edgeMode', 'duplicate');

      filter.append(blur1, turb, disp, blur2);
      defs.append(filter);
    }
    svg.append(defs);
    doc.body.prepend(svg);
  }

  /**
   * Attaches scroll-driven TopSink perspective + displacement animation to one or more elements.
   */
  function attachTopSink(elements, options = {}) {
    if (typeof window === 'undefined') return () => {};
    ensureTopSinkFilters(document);
    const list = Array.isArray(elements) ? elements.filter(Boolean) : [elements].filter(Boolean);
    if (!list.length) return () => {};

    const reducedMq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const reduced = Boolean(reducedMq?.matches);
      for (const el of list) {
        const inner = el.querySelector('.bridge-top-sink-inner') || el;
        const frame = computeTopSinkFrame(el.getBoundingClientRect(), {
          ...options,
          reducedMotion: reduced,
        });
        inner.style.opacity = String(frame.opacity);
        inner.style.transform = frame.transform;
        inner.style.filter = frame.filter;
      }
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    reducedMq?.addEventListener?.('change', schedule);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      reducedMq?.removeEventListener?.('change', schedule);
      for (const el of list) {
        const inner = el.querySelector('.bridge-top-sink-inner') || el;
        inner.style.opacity = '';
        inner.style.transform = '';
        inner.style.filter = '';
      }
    };
  }

  /**
   * Computes the Section 2 compute-stage state (browser -> phone -> desktop)
   * from normalized scroll/scrubber progress [0, 1].
   */
  function computeSectionTwoStageState(progress) {
    const p = clamp(progress, 0, 1);
    let activeKey = 'browser';
    if (p >= 0.72) activeKey = 'desktop';
    else if (p >= 0.34) activeKey = 'phone';

    // Crossfade/genie morph weights for the 3 device views
    const browserWeight = p <= 0.28 ? 1 : p >= 0.44 ? 0 : 1 - easeInOutCubic((p - 0.28) / 0.16);
    const phoneIn = p <= 0.28 ? 0 : p >= 0.44 ? 1 : easeInOutCubic((p - 0.28) / 0.16);
    const phoneOut = p <= 0.62 ? 1 : p >= 0.78 ? 0 : 1 - easeInOutCubic((p - 0.62) / 0.16);
    const phoneWeight = Math.min(phoneIn, phoneOut);
    const desktopWeight = p <= 0.62 ? 0 : p >= 0.78 ? 1 : easeInOutCubic((p - 0.62) / 0.16);

    const wallpaperScale = Number(lerp(1.22, 1.0, p).toFixed(4));
    const wallpaperTranslateY = Number(lerp(0, -6, p).toFixed(3));
    const notchReady = p >= 0.76;

    return {
      progress: Number(p.toFixed(4)),
      activeKey,
      weights: {
        browser: Number(browserWeight.toFixed(4)),
        phone: Number(phoneWeight.toFixed(4)),
        desktop: Number(desktopWeight.toFixed(4)),
      },
      wallpaperScale,
      wallpaperTranslateY,
      notchReady,
    };
  }

  /**
   * Computes the 3D-projected affine transform & dynamic shadow offset
   * for a Section 5 AI milestone card given its signed distance from active focus.
   */
  function computeMilestoneCardTransform(distance, motion, options = {}) {
    const { activeSnapDistance = 0.0115, perspectiveSkewGain = 0.45, reducedMotion = false } = options;
    const absDist = clamp(Math.abs(distance), 0, 1);
    const phase = distance < 0 ? 'exit' : distance > 0 ? 'enter' : 'active';

    const rot =
      reducedMotion || absDist < activeSnapDistance
        ? { ...motion.active }
        : {
            rotateX: lerp(motion.active.rotateX, motion[phase].rotateX, absDist),
            rotateY: lerp(motion.active.rotateY, motion[phase].rotateY, absDist),
            rotateZ: lerp(motion.active.rotateZ, motion[phase].rotateZ, absDist),
          };

    const radX = (rot.rotateX * Math.PI) / 180;
    const radY = (rot.rotateY * Math.PI) / 180;
    const radZ = (rot.rotateZ * Math.PI) / 180;
    const skewFactor = perspectiveSkewGain * (950 / (motion.perspective || 950));

    const scaleX = clamp(Math.cos(radY), 0.84, 1);
    const scaleY = clamp(Math.cos(radX), 0.84, 1);
    const skewX = Math.sin(radY) * skewFactor;
    const skewY = -Math.sin(radX) * skewFactor;
    const shadowOffsetX = clamp(-9 * Math.sin(radY), -9, 9);
    const shadowOffsetY = clamp(11 + 6 * -Math.sin(radX), 6, 18);

    return {
      phase,
      rotation: {
        rotateX: Number(rot.rotateX.toFixed(2)),
        rotateY: Number(rot.rotateY.toFixed(2)),
        rotateZ: Number(rot.rotateZ.toFixed(2)),
      },
      affine: {
        rotateZ: radZ,
        scaleX: Number(scaleX.toFixed(4)),
        scaleY: Number(scaleY.toFixed(4)),
        skewX: Number(skewX.toFixed(4)),
        skewY: Number(skewY.toFixed(4)),
      },
      shadow: {
        offsetX: Number(shadowOffsetX.toFixed(2)),
        offsetY: Number(shadowOffsetY.toFixed(2)),
      },
    };
  }

  /**
   * Reusable Bridge geometric brand emblem (arch + crossing node, uses currentColor).
   */
  const BRIDGE_BRAND_MARK_SVG = `
    <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="2" y="2" width="28" height="28" rx="8" fill="currentColor" fill-opacity="0.08"/>
      <path d="M6.5 21.5C8.2 13.8 11.8 10 16 10C20.2 10 23.8 13.8 25.5 21.5" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M5.5 21.5H26.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="16" cy="10" r="2.6" fill="currentColor"/>
    </svg>
  `.trim();

  /**
   * Oversized geometric footer wordmark (styled in #0066DA on the #006FE6 Section 7 panel).
   */
  const BRIDGE_WORDMARK_SVG = `
    <svg viewBox="0 0 1380 340" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g fill="currentColor">
        <path d="M24 276C48 148 108 82 178 82C248 82 308 148 332 276H278C260 182 222 136 178 136C134 136 96 182 78 276H24Z"/>
        <rect x="16" y="246" width="324" height="32" rx="16"/>
        <circle cx="178" cy="96" r="32"/>
      </g>
      <text x="382" y="274" fill="currentColor" font-family="Inter, -apple-system, BlinkMacSystemFont, sans-serif" font-size="296" font-weight="600" letter-spacing="-14">Bridge</text>
    </svg>
  `.trim();

  function createWaitlistFormHtml({ id = 'bridge-waitlist', inverted = false, placeholder = 'Enter Email Address', buttonLabel = 'Join Waitlist' } = {}) {
    return `
      <form class="bridge-waitlist-form${inverted ? ' bridge-waitlist-form--inverted' : ''}" data-bridge-waitlist id="${escapeHtml(id)}" novalidate>
        <div class="bridge-waitlist-bar">
          <div class="bridge-waitlist-field">
            <input
              type="email"
              inputmode="email"
              name="email"
              autocomplete="email"
              aria-label="Email address"
              placeholder="${escapeHtml(placeholder)}"
              class="bridge-waitlist-input"
              required
            />
          </div>
          <button type="submit" class="bridge-waitlist-submit">${escapeHtml(buttonLabel)}</button>
        </div>
        <p class="bridge-waitlist-feedback" role="status" aria-live="polite"></p>
      </form>
    `;
  }

  let uidCounter = 0;

  function nextUid(prefix = 'bridge') {
    uidCounter += 1;
    return `${prefix}-${uidCounter}`;
  }

  function safeHref(value, fallback = '#') {
    const raw = String(value ?? '').trim();
    if (!raw) return fallback;
    if (raw.startsWith('#') || raw.startsWith('./') || raw.startsWith('../')) return raw;
    try {
      const parsed = new URL(raw, 'https://bridge.local/');
      if (parsed.protocol === 'http:' || parsed.protocol === 'https:' || parsed.protocol === 'mailto:') {
        return raw;
      }
    } catch {
      return fallback;
    }
    return fallback;
  }

  function bindWaitlistForm(form, onSubmit) {
    if (!form) return () => {};
    const input = form.querySelector('.bridge-waitlist-input');
    const feedback = form.querySelector('.bridge-waitlist-feedback');
    const submitBtn = form.querySelector('.bridge-waitlist-submit');
    const defaultLabel = submitBtn?.textContent || 'Join Waitlist';
    let resetTimer = 0;

    const handler = (event) => {
      event.preventDefault();
      const result = validateWaitlistEmail(input?.value || '');
      if (!result.valid) {
        if (feedback) {
          feedback.dataset.state = 'error';
          feedback.textContent = result.reason === 'empty'
            ? '请输入邮箱地址后再加入候补名单。'
            : '邮箱格式看起来不太对，请检查后再试。';
        }
        input?.focus();
        return;
      }

      if (feedback) {
        feedback.dataset.state = 'ok';
        feedback.textContent = `已登记 ${result.email}（演示模式，不会发送到外部服务器）。`;
      }
      if (submitBtn) {
        submitBtn.textContent = '✓ Joined';
        window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(() => {
          submitBtn.textContent = defaultLabel;
          resetTimer = 0;
        }, 2000);
      }
      if (typeof onSubmit === 'function') onSubmit(result.email);
    };

    form.addEventListener('submit', handler);
    return () => {
      window.clearTimeout(resetTimer);
      form.removeEventListener('submit', handler);
    };
  }

  Object.assign(kit, {
    clamp,
    lerp,
    easeInOutCubic,
    escapeHtml,
    nextUid,
    safeHref,
    validateWaitlistEmail,
    computeTopSinkFrame,
    ensureTopSinkFilters,
    attachTopSink,
    computeSectionTwoStageState,
    computeMilestoneCardTransform,
    BRIDGE_BRAND_MARK_SVG,
    BRIDGE_WORDMARK_SVG,
    createWaitlistFormHtml,
    bindWaitlistForm,
  });
})(typeof globalThis !== 'undefined' ? globalThis : window);
