(function (root) {
  'use strict';
  const kit = (root.UIKit = root.UIKit || {});

  const DATASETS = {
    retention: {
      id: 'retention',
      label: '七日留存率',
      unit: '%',
      invertGood: false,
      days: ['D1', 'D2', 'D3', 'D4', 'D5', 'D6', 'D7', 'D8', 'D9', 'D10', 'D11', 'D12'],
      values: [42.0, 44.5, 41.2, 46.8, 49.0, 47.4, 53.2, 56.8, 54.5, 59.1, 63.4, 61.8],
    },
    completion: {
      id: 'completion',
      label: '任务完成率',
      unit: '%',
      invertGood: false,
      days: ['D1', 'D2', 'D3', 'D4', 'D5', 'D6', 'D7', 'D8', 'D9', 'D10', 'D11', 'D12'],
      values: [71.0, 69.5, 73.2, 74.8, 72.1, 78.5, 81.0, 84.2, 83.6, 87.9, 86.4, 89.2],
    },
    latency: {
      id: 'latency',
      label: 'P95 响应耗时',
      unit: 'ms',
      invertGood: true,
      days: ['D1', 'D2', 'D3', 'D4', 'D5', 'D6', 'D7', 'D8', 'D9', 'D10', 'D11', 'D12'],
      values: [420, 405, 438, 390, 372, 360, 345, 318, 326, 295, 282, 274],
    },
  };

  function uid() {
    return Math.random().toString(36).slice(2, 8);
  }

  /**
   * Mounts the Narrative Baseline Comparison Chart component.
   */
  function mountNarrativeBaselineChart(container, options = {}) {
    let metricKey = options.initialMetric && DATASETS[options.initialMetric] ? options.initialMetric : 'retention';
    let baseIdx = Number.isInteger(options.initialBaseline) ? options.initialBaseline : 2;
    let hoverIdx = null;
    const clipId = `nb-clip-${uid()}`;
    const onBaselineChange = typeof options.onBaselineChange === 'function' ? options.onBaselineChange : null;

    const rootEl = document.createElement('section');
    rootEl.className = 'ui-chart-card';
    rootEl.setAttribute('aria-label', '叙事型基准对比折线图');

    rootEl.innerHTML = `
      <div class="ui-chart-story">
        <div>
          <div class="ui-chart-metrics" role="group" aria-label="切换指标"></div>
          <div style="margin-top:18px">
            <span class="ui-chart-delta-pill" data-delta-pill></span>
            <p class="ui-chart-sentence" data-narrative></p>
          </div>
        </div>
        <div class="ui-chart-kpis">
          <div class="ui-chart-kpi">
            <small data-base-label>基准日</small>
            <strong data-base-val>—</strong>
          </div>
          <div class="ui-chart-kpi">
            <small data-target-label>对比日</small>
            <strong data-target-val>—</strong>
          </div>
        </div>
      </div>

      <div class="ui-chart-plot">
        <div class="ui-chart-plot__top">
          <span>任意一天都可以是起点 · <b>拖动或点击曲线切换基准日</b></span>
          <span data-hover-readout></span>
        </div>
        <div class="ui-chart-svg-wrap" data-svg-wrap>
          <svg class="ui-chart-svg" viewBox="0 0 560 280" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <clipPath id="${clipId}-above">
                <rect x="0" y="0" width="560" height="140" data-clip-above></rect>
              </clipPath>
              <clipPath id="${clipId}-below">
                <rect x="0" y="140" width="560" height="140" data-clip-below></rect>
              </clipPath>
            </defs>
            <g data-grid></g>
            <path data-area-above clip-path="url(#${clipId}-above)"></path>
            <path data-area-below clip-path="url(#${clipId}-below)"></path>
            <line class="ui-chart-base-line" x1="16" x2="544" y1="140" y2="140" data-base-line></line>
            <line class="ui-chart-crosshair" x1="0" x2="0" y1="14" y2="256" data-crosshair hidden></line>
            <path class="ui-chart-line" data-line></path>
            <circle class="ui-chart-dot-base" r="5.5" data-base-dot></circle>
            <circle class="ui-chart-dot-hover" r="5" data-hover-dot hidden></circle>
          </svg>
        </div>
        <div class="ui-chart-days" role="group" aria-label="选择基准日"></div>
      </div>
    `;

    const metricsHost = rootEl.querySelector('.ui-chart-metrics');
    const deltaPill = rootEl.querySelector('[data-delta-pill]');
    const narrativeEl = rootEl.querySelector('[data-narrative]');
    const baseLabelEl = rootEl.querySelector('[data-base-label]');
    const baseValEl = rootEl.querySelector('[data-base-val]');
    const targetLabelEl = rootEl.querySelector('[data-target-label]');
    const targetValEl = rootEl.querySelector('[data-target-val]');
    const readoutEl = rootEl.querySelector('[data-hover-readout]');
    const svgWrap = rootEl.querySelector('[data-svg-wrap]');
    const gridG = rootEl.querySelector('[data-grid]');
    const clipAbove = rootEl.querySelector('[data-clip-above]');
    const clipBelow = rootEl.querySelector('[data-clip-below]');
    const areaAbove = rootEl.querySelector('[data-area-above]');
    const areaBelow = rootEl.querySelector('[data-area-below]');
    const baseLine = rootEl.querySelector('[data-base-line]');
    const crosshair = rootEl.querySelector('[data-crosshair]');
    const linePath = rootEl.querySelector('[data-line]');
    const baseDot = rootEl.querySelector('[data-base-dot]');
    const hoverDot = rootEl.querySelector('[data-hover-dot]');
    const daysHost = rootEl.querySelector('.ui-chart-days');

    const W = 560;
    const H = 280;
    const PAD_X = 20;
    const PAD_TOP = 20;
    const PAD_BOT = 24;

    function getCoords(ds) {
      const min = Math.min(...ds.values);
      const max = Math.max(...ds.values);
      const span = Math.max(1e-6, max - min);
      const pad = span * 0.18;
      const lo = min - pad;
      const hi = max + pad;
      return ds.values.map((val, i) => {
        const x = PAD_X + (i / (ds.values.length - 1)) * (W - PAD_X * 2);
        const y = PAD_TOP + (1 - (val - lo) / (hi - lo)) * (H - PAD_TOP - PAD_BOT);
        return { x, y, val, day: ds.days[i], idx: i };
      });
    }

    function renderMetrics() {
      metricsHost.innerHTML = '';
      Object.values(DATASETS).forEach(ds => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ui-chart-metric-btn';
        btn.textContent = ds.label;
        btn.setAttribute('aria-pressed', String(ds.id === metricKey));
        btn.addEventListener('click', () => setMetric(ds.id));
        metricsHost.append(btn);
      });
    }

    function render() {
      const ds = DATASETS[metricKey];
      const pts = getCoords(ds);
      baseIdx = Math.max(0, Math.min(pts.length - 1, baseIdx));
      const basePt = pts[baseIdx];
      const compareIdx = hoverIdx !== null ? hoverIdx : pts.length - 1;
      const cmpPt = pts[compareIdx];

      gridG.innerHTML = [0.22, 0.5, 0.78]
        .map(t => `<line class="ui-chart-grid-line" x1="${PAD_X}" x2="${W - PAD_X}" y1="${PAD_TOP + t * (H - PAD_TOP - PAD_BOT)}" y2="${PAD_TOP + t * (H - PAD_TOP - PAD_BOT)}"></line>`)
        .join('');

      const lineD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
      const areaD = `${lineD} L${pts[pts.length - 1].x.toFixed(1)},${basePt.y.toFixed(1)} L${pts[0].x.toFixed(1)},${basePt.y.toFixed(1)} Z`;

      linePath.setAttribute('d', lineD);
      areaAbove.setAttribute('d', areaD);
      areaBelow.setAttribute('d', areaD);

      const goodColor = 'rgba(22, 163, 74, .22)';
      const badColor = 'rgba(220, 38, 38, .2)';
      areaAbove.setAttribute('fill', ds.invertGood ? badColor : goodColor);
      areaBelow.setAttribute('fill', ds.invertGood ? goodColor : badColor);

      clipAbove.setAttribute('y', '0');
      clipAbove.setAttribute('height', String(Math.max(0, basePt.y)));
      clipBelow.setAttribute('y', String(basePt.y));
      clipBelow.setAttribute('height', String(Math.max(0, H - basePt.y)));

      baseLine.setAttribute('y1', basePt.y.toFixed(1));
      baseLine.setAttribute('y2', basePt.y.toFixed(1));
      baseDot.setAttribute('cx', basePt.x.toFixed(1));
      baseDot.setAttribute('cy', basePt.y.toFixed(1));

      if (hoverIdx !== null) {
        crosshair.hidden = false;
        hoverDot.hidden = false;
        crosshair.setAttribute('x1', cmpPt.x.toFixed(1));
        crosshair.setAttribute('x2', cmpPt.x.toFixed(1));
        hoverDot.setAttribute('cx', cmpPt.x.toFixed(1));
        hoverDot.setAttribute('cy', cmpPt.y.toFixed(1));
      } else {
        crosshair.hidden = true;
        hoverDot.hidden = true;
      }

      const diff = cmpPt.val - basePt.val;
      const pct = basePt.val !== 0 ? (diff / basePt.val) * 100 : 0;
      const isGood = Math.abs(diff) < 1e-6 ? null : ds.invertGood ? diff < 0 : diff > 0;
      const sign = diff > 0 ? '+' : '';

      deltaPill.className = `ui-chart-delta-pill ${isGood === null ? 'is-flat' : isGood ? 'is-up' : 'is-down'}`;
      deltaPill.textContent = `${sign}${diff.toFixed(ds.unit === 'ms' ? 0 : 1)}${ds.unit} (${sign}${pct.toFixed(1)}%)`;

      const verb = Math.abs(diff) < 1e-6
        ? '持平'
        : diff > 0
          ? (ds.invertGood ? '升高了' : '提升了')
          : (ds.invertGood ? '降低了' : '回落了');

      narrativeEl.innerHTML = `以 <em>${basePt.day}</em> 为起点，截至 <em>${cmpPt.day}</em>，${ds.label}${verb} <em>${Math.abs(pct).toFixed(1)}%</em>。`;

      baseLabelEl.textContent = `基准日 (${basePt.day})`;
      baseValEl.textContent = `${basePt.val}${ds.unit}`;
      targetLabelEl.textContent = `${hoverIdx !== null ? '悬停日' : '最新日'} (${cmpPt.day})`;
      targetValEl.textContent = `${cmpPt.val}${ds.unit}`;
      readoutEl.textContent = `${cmpPt.day}: ${cmpPt.val}${ds.unit}`;

      daysHost.innerHTML = '';
      pts.forEach((pt, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ui-chart-day-btn';
        btn.textContent = pt.day;
        btn.setAttribute('aria-pressed', String(idx === baseIdx));
        btn.addEventListener('click', () => setBaseline(idx));
        daysHost.append(btn);
      });
    }

    function pickIndexFromPointer(e) {
      const rect = svgWrap.getBoundingClientRect();
      const rel = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width)));
      const n = DATASETS[metricKey].values.length;
      return Math.round(rel * (n - 1));
    }

    let dragging = false;
    svgWrap.addEventListener('pointerdown', e => {
      dragging = true;
      svgWrap.setPointerCapture?.(e.pointerId);
      setBaseline(pickIndexFromPointer(e));
    });
    svgWrap.addEventListener('pointermove', e => {
      const idx = pickIndexFromPointer(e);
      if (dragging) {
        setBaseline(idx);
      } else if (hoverIdx !== idx) {
        hoverIdx = idx;
        render();
      }
    });
    svgWrap.addEventListener('pointerup', () => { dragging = false; });
    svgWrap.addEventListener('pointerleave', () => {
      dragging = false;
      hoverIdx = null;
      render();
    });

    function setBaseline(idx) {
      const len = DATASETS[metricKey].values.length;
      baseIdx = Math.max(0, Math.min(len - 1, idx));
      render();
      onBaselineChange?.(baseIdx, DATASETS[metricKey].days[baseIdx]);
    }

    function setMetric(key) {
      if (!DATASETS[key]) return;
      metricKey = key;
      renderMetrics();
      render();
    }

    renderMetrics();
    render();
    container.replaceChildren(rootEl);

    return {
      element: rootEl,
      setBaseline,
      setMetric,
      destroy() {
        rootEl.remove();
      },
    };
  }

  function defineNarrativeBaselineChartElement(tagName = 'ui-narrative-chart') {
    if (typeof customElements === 'undefined' || customElements.get(tagName)) return;
    customElements.define(tagName, class extends HTMLElement {
      connectedCallback() {
        if (this._instance) return;
        this._instance = mountNarrativeBaselineChart(this);
      }
      disconnectedCallback() {
        this._instance?.destroy();
        this._instance = null;
      }
    });
  }

  kit.mountNarrativeBaselineChart = mountNarrativeBaselineChart;
  kit.defineNarrativeBaselineChartElement = defineNarrativeBaselineChartElement;
})(typeof globalThis !== 'undefined' ? globalThis : window);
