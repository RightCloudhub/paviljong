(function (root) {
  'use strict';
  const kit = (root.CommaKit = root.CommaKit || {});
  const _scriptUrl = (typeof document !== 'undefined' && document.currentScript && document.currentScript.src) || (typeof location !== 'undefined' ? location.href : '');
const clamp01 = v => Math.max(0, Math.min(1, v));
const easeOutCubic = t => 1 - (1 - t) ** 3;

/**
 * Mounts the Weekly Thermal Receipt component.
 */
function mountCommaWeek(container, options = {}) {
  const {
    title = '周报，打成小票',
    subtitle = '把一周的任务进出和节省的时间，打在<span class="nowrap">一张纸上。</span>',
    openLabel = '每周任务汇总',
    dateRange = '2026-11-30/2026-12-06',
    dateLabel = '11月30日 – 12月6日',
    stats = {
      received: 48210,
      perHour: 287,
      completed: 41876,
      perDay: 5982,
      slackCount: 0,
      savedHours: 9340,
      workWeeks: 234,
    },
    stampText = '已归档',
    codeText = '20261130 048210 041876 009340',
    mode = 'interactive', // 'interactive' | 'scroll'
    initialProgress = 1,
    autoPlay = false,
    controls = true,
  } = options;

  kit.ensureCommaSymbols(container.ownerDocument || document, ['logo']);
  container.classList.add('home-toc');

  container.innerHTML = `
    <section class="chapter${mode === 'interactive' ? ' rcp-static' : ''}" id="week" aria-labelledby="week-title">
      <div class="rcp-track">
        <div class="rcp-stage">
          <div class="rcp-head">
            <h2 id="week-title"></h2>
            <p class="sub"></p>
          </div>
          <i class="rcp-printer" aria-hidden="true"></i>
          <div class="rcp-feed">
            <div class="rcp-paper">
              <div class="rcp-top">
                <svg class="rcp-logo" viewBox="0 0 288 288" aria-hidden="true"><use href="#logo" /></svg>
                <p class="rcp-open"></p>
                <p class="rcp-dates"><span data-week-dates="${dateRange}"></span></p>
              </div>
              <div class="rcp-item">
                <p class="rcp-line"><span>收到任务</span> <b><span data-n="${stats.received}">${stats.received}</span></b></p>
                <p class="rcp-note">平均每小时约 <span><span data-n="${stats.perHour}">${stats.perHour}</span></span>件</p>
              </div>
              <div class="rcp-item">
                <i class="rcp-stamp" aria-hidden="true"></i>
                <p class="rcp-line"><span>完成任务</span> <b><span data-n="${stats.completed}">${stats.completed}</span></b></p>
                <p class="rcp-note">平均每天约 <span><span data-n="${stats.perDay}">${stats.perDay}</span></span>件</p>
              </div>
              <p class="rcp-zero"><span>中断次数</span> <i aria-hidden="true"></i> <b>${stats.slackCount}</b></p>
              <div class="rcp-total">
                <p class="rcp-saved">累计节省</p>
                <p class="rcp-big"><b><span data-n="${stats.savedHours}">${stats.savedHours}</span></b><span> 小时</span></p>
                <p class="rcp-note">相当于 <span><span data-n="${stats.workWeeks}">${stats.workWeeks}</span></span>个<span class="nowrap">工作周</span></p>
              </div>
              <p class="rcp-bye">本周统计<span class="nowrap">到此结束。</span></p>
              <div class="rcp-bar" aria-hidden="true"></div>
              <p class="rcp-code" aria-hidden="true"></p>
            </div>
          </div>
          <i class="rcp-face" aria-hidden="true">
            <svg viewBox="0 0 288 288"><use href="#logo" /></svg>
            <i class="rcp-led"></i>
          </i>
        </div>
      </div>
      ${mode === 'interactive' && controls ? `
        <div class="rcp-controls">
          <label for="rcp-range">打印进度</label>
          <input id="rcp-range" type="range" min="0" max="100" value="${Math.round(clamp01(initialProgress) * 100)}">
          <button type="button" data-replay>重印小票</button>
        </div>
      ` : ''}
    </section>
  `;

  const section = container.querySelector('#week');
  const stage = section.querySelector('.rcp-stage');
  const feed = section.querySelector('.rcp-feed');
  const range = section.querySelector('#rcp-range');
  const replayBtn = section.querySelector('[data-replay]');

  section.querySelector('#week-title').innerHTML = title;
  section.querySelector('.rcp-head .sub').innerHTML = subtitle;
  section.querySelector('.rcp-open').textContent = openLabel;
  section.querySelector('[data-week-dates]').textContent = dateLabel;
  section.querySelector('.rcp-stamp').textContent = stampText;
  section.querySelector('.rcp-code').textContent = codeText;

  const lang = document.documentElement.lang || 'zh-CN';
  const nf = new Intl.NumberFormat(lang);
  const renderNum = (el, val) => {
    el.replaceChildren(...nf.formatToParts(val).map(part => {
      if (part.type !== 'group' || part.value !== ',') return part.value;
      const s = document.createElement('span');
      s.className = 'comma';
      s.textContent = ',';
      return s;
    }));
  };

  const counters = [...section.querySelectorAll('.rcp-line [data-n], .rcp-big [data-n]')].map(el => ({
    el,
    to: Number(el.dataset.n),
    shown: -1,
    from: 0,
    till: 1,
  }));

  const [dStart, dEnd] = dateRange.split('/');
  const dayItems = [];
  if (dStart && dEnd) {
    const ol = document.createElement('ol');
    ol.className = 'rcp-days';
    ol.setAttribute('aria-hidden', 'true');
    const wd = new Intl.DateTimeFormat(lang, { weekday: 'short', timeZone: 'UTC' });
    const dn = new Intl.DateTimeFormat(lang, { day: 'numeric', timeZone: 'UTC' });
    const endMs = Date.parse(dEnd);
    for (let t = Date.parse(dStart); t <= endMs && dayItems.length < 7; t += 86400000) {
      const li = document.createElement('li');
      const s1 = document.createElement('span');
      s1.textContent = wd.format(t);
      const s2 = document.createElement('span');
      s2.textContent = dn.format(t);
      li.append(s1, s2);
      ol.append(li);
      dayItems.push(li);
    }
    stage.append(ol);
  }

  let progress = clamp01(initialProgress);
  let ledTimer = 0;
  let animRaf = 0;

  const applyProgress = p => {
    progress = clamp01(p);
    if (range) range.value = String(Math.round(progress * 100));

    const feedH = feed.offsetHeight || 620;
    const travel = Math.max(240, feedH * 0.72);
    const y = (1 - progress) * travel;
    feed.style.transform = `translate3d(0,${y.toFixed(1)}px,0)`;
    section.classList.toggle('rcp-cut', progress >= 0.96);
    section.classList.toggle('rcp-stamped', progress >= 0.82);

    const daysEl = stage.querySelector('.rcp-days');
    if (daysEl) daysEl.style.setProperty('--week', progress.toFixed(3));
    const dayIdx = Math.min(dayItems.length - 1, Math.floor(progress * dayItems.length));
    dayItems.forEach((li, idx) => li.classList.toggle('on', progress > 0.04 && idx <= dayIdx));

    counters.forEach((c, idx) => {
      const start = idx * 0.12;
      const end = Math.min(1, start + 0.55);
      const local = clamp01((progress - start) / Math.max(0.01, end - start));
      const val = Math.round(c.to * easeOutCubic(local));
      if (val !== c.shown) {
        c.shown = val;
        renderNum(c.el, val);
      }
    });

    if (progress > 0.02 && progress < 0.99) {
      section.classList.add('rcp-printing');
      clearTimeout(ledTimer);
      ledTimer = window.setTimeout(() => section.classList.remove('rcp-printing'), 240);
    } else {
      section.classList.remove('rcp-printing');
    }
  };

  const play = (durationMs = 2300) => {
    cancelAnimationFrame(animRaf);
    const start = performance.now();
    const easeFeed = t => 1 - (1 - t) ** 2.15;
    const step = now => {
      const raw = clamp01((now - start) / durationMs);
      applyProgress(easeFeed(raw));
      if (raw < 1) animRaf = requestAnimationFrame(step);
    };
    animRaf = requestAnimationFrame(step);
  };

  const face = section.querySelector('.rcp-face');
  if (face) {
    face.style.cursor = 'pointer';
    face.title = '点击重印小票';
    face.addEventListener('click', () => play());
  }

  range?.addEventListener('input', e => {
    cancelAnimationFrame(animRaf);
    applyProgress(Number(e.target.value) / 100);
  });
  replayBtn?.addEventListener('click', () => play());

  applyProgress(progress);
  if (autoPlay && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    play();
  }

  return {
    element: section,
    setProgress: applyProgress,
    replay: play,
    destroy() {
      cancelAnimationFrame(animRaf);
      clearTimeout(ledTimer);
    },
  };
}

function defineCommaWeekElement(tagName = 'comma-week') {
  if (typeof customElements === 'undefined' || customElements.get(tagName)) return;
  class CommaWeekElement extends HTMLElement {
    connectedCallback() {
      if (this._instance) return;
      const initialProgress = this.hasAttribute('progress') ? Number(this.getAttribute('progress')) : 1;
      const autoPlay = this.getAttribute('autoplay') === 'true';
      this._instance = mountCommaWeek(this, { initialProgress, autoPlay });
    }
    disconnectedCallback() {
      this._instance?.destroy();
      this._instance = null;
    }
  }
  customElements.define(tagName, CommaWeekElement);
}

  kit.mountCommaWeek = mountCommaWeek;
  kit.defineCommaWeekElement = defineCommaWeekElement;
})(typeof globalThis !== 'undefined' ? globalThis : window);
