(function (root) {
  'use strict';
  const kit = (root.CommaKit = root.CommaKit || {});
  const _scriptUrl = (typeof document !== 'undefined' && document.currentScript && document.currentScript.src) || (typeof location !== 'undefined' ? location.href : '');
const DEFAULT_PARIS_IMG = _scriptUrl ? new URL('../tactile-kit/assets/paris.jpg', _scriptUrl).href : '../tactile-kit/assets/paris.jpg';

const iconSvg = name => `<svg class="ws" viewBox="0 0 16 16">${kit.LIVE_ICONS[name] || ''}</svg>`;
const iconBadge = (name, cls = 'f') => `<span class="wi ${cls}">${iconSvg(name)}</span>`;
const ringGauge = (inner, accent = false) =>
  `<span class="rg"${accent ? ' style="--rc:var(--ac)"' : ''}><svg class="o" viewBox="0 0 48 48"><circle class="t" cx="24" cy="24" r="22"/><circle class="v" cx="24" cy="24" r="22" pathLength="100"/></svg>${inner}</span>`;
const valSlot = idx => `<span data-v="${idx}"></span>`;
const repeat = (count, fn) => Array.from({ length: count }, (_, i) => fn(i)).join('');
const pseudoRand = seed => Math.abs(Math.sin(seed * 12.9898) * 43758.5453) % 1;
const CHECK_SVG = '<svg viewBox="0 0 16 16"><path d="m3.500 8.500 3 3 6-7"/></svg>';
const PARCEL_SVG = '<svg viewBox="0 0 48 48"><path fill="#F1F1F3" d="M0 0h48v48H0z"/><path d="M10 17 24 10l14 7v15l-14 7-14-7z" fill="#C98F4A"/><path d="m10 17 14 7 14-7-14-7z" fill="#E0AC6B"/><path d="m17 13.500 14 7v5" fill="none" stroke="#fff" stroke-width="2.500"/></svg>';

const lerpInt = (a, b, p) => Math.round(a + (b - a) * p);
function stepValue(p, stops) {
  let out = stops[0]?.[1] ?? '';
  for (const [at, val] of stops) {
    if (p >= at) out = val;
  }
  return out;
}

const statsRows = rows => `<div class="st">${rows.map(([k, v]) => `<p><span>${k}</span><b>${v}</b></p>`).join('')}</div>`;
const waveBars = n => `<div class="wv">${repeat(n, i => `<i style="--a:${(.12 + .88 * pseudoRand(i + 4) * (.3 + .7 * Math.abs(Math.sin(i / 4 + .4)))).toFixed(2)};--k:${(i * 3) % 5}"></i>`)}</div>`;

const cardBoard = (eyebrow, from, t1, to, t2) =>
  `<p class="d">${eyebrow}</p><p class="y">${valSlot(0)}</p><div class="sp"></div><div class="row e"><p><span class="d">${t1}</span><br><b class="y">${from}</b></p>${iconSvg('plane')}<p style="text-align:right"><span class="d">${t2}</span><br><b class="y">${to}</b></p></div><div style="height:.75em"></div></div><i class="fl"></i><div hidden>`;

const cardBook = (label, title, icon) =>
  `<p class="d">${label}</p><p class="y">${title}</p><p class="a">${valSlot(0)}</p><div class="sp"></div><div class="row"><span></span>${ringGauge(iconSvg(icon), true)}</div>`;

const cardSeat = (big, title, sub) =>
  `</div><div class="wb pn" style="inset:0"></div><div class="wb" style="inset:2em 1.6em 1.7em"><svg class="ws" style="position:absolute;right:-.1em;top:-.35em;width:2em;height:2em;stroke-width:1.2" viewBox="0 0 16 16"><path d="M4 12 12 4M5.500 4H12v6.500"/></svg><div class="sp"></div><p class="x">${big}</p><div class="sp" style="flex:.55"></div><b>${title}</b><p class="d">${sub}</p>`;

const cardCall = (title, sub) =>
  `<div class="row"><p><b>${title}</b><br><span class="d">${sub}</span></p></div><div class="sp"></div>${waveBars(34)}<div class="sp"></div><div class="row m"><span class="y">${valSlot(0)}</span><span class="wi f" style="width:2.4em;height:2.4em"><svg class="ws" viewBox="0 0 16 16"><path d="M6 5v6M10 5v6" stroke-width="2"/></svg></span></div>`;

const cardParty = (icon, total, sub) =>
  `<div class="row m" style="justify-content:center;gap:.4em"><span class="a" style="display:grid">${iconSvg(icon)}</span><span class="x">${valSlot(0)}</span></div><div class="sp"></div><div class="bt" style="--m:${total}">${repeat(total, i => `<i style="--i:${i}"></i>`)}</div><div class="sp"></div><p class="d" style="text-align:center">${sub}</p>`;

const cardTimezone = (title, sub, ap, hm, pill) =>
  `<b style="line-height:1.2">${title}</b><p class="d" style="line-height:1.2">${sub}</p><div class="sp"></div><div class="sl"><i></i></div><div class="sp"></div><span class="d" style="line-height:1.1">${ap}</span><div class="row m"><span class="x" style="font-size:1.85em">${hm}</span><span class="pl">${pill}</span></div>`;

const cardMeter = (icon, label, stops, to = 1) =>
  `<div class="row m" style="justify-content:flex-start"><span class="a" style="display:grid">${iconSvg(icon)}</span><span class="d">${label}</span></div><b style="margin-top:.2em">${valSlot(0)}</b><div class="sp"></div><div class="row d" style="margin-bottom:.35em">${stops.map(s => `<span>${s}</span>`).join('')}</div><div class="mt" style="--to:${to}"><i></i></div>`;

const cardClock = () =>
  `</div><div class="ck"><svg viewBox="0 0 100 100">${repeat(12, i => (i % 3 ? `<path class="tk" d="M50 8v5" transform="rotate(${i * 30} 50 50)"/>` : ''))}<text x="50" y="16">12</text><text x="88" y="53.500">3</text><text x="50" y="91">6</text><text x="12.500" y="53.500">9</text><g class="hh"><path d="M50 50V29" stroke-width="3.600"/></g><g class="hm"><path d="M50 50V17" stroke-width="2.400"/></g><circle cx="50" cy="50" r="2.600" style="fill:var(--ac);stroke:none"/></svg></div><div hidden>`;

const cardRingSummary = (suffix, line1, line2, rows) =>
  `<div class="row m"><p class="x" style="font-size:2.9em">${valSlot(0)}<small>${suffix}</small></p>${ringGauge(`<span>${line1}<br>${line2}</span>`)}</div><div class="sp"></div><div class="sep"></div><div class="sp"></div>${statsRows(rows)}`;

const cardThumbStats = (thumb, title, sub, pill, rows) =>
  `<div class="row m" style="gap:1em"><span class="th">${thumb}</span><p style="flex:1"><b class="y">${title}</b><br><span class="d">${sub}</span></p><span class="pl">${pill}</span></div><div class="sp"></div><div class="sep"></div><div class="sp"></div>${statsRows(rows)}`;

const cardAudioPlayer = (thumb, title, sub, badgeIcon) =>
  `<div class="row m" style="gap:1em"><span class="th" style="display:grid;place-items:center">${thumb}</span><p style="flex:1"><b class="y">${title}</b><br><span class="d">${sub}</span></p>${iconBadge(badgeIcon)}</div><div class="sp"></div><div class="row d" style="margin-bottom:.3em">${valSlot(0)}${valSlot(1)}</div><div class="sl" style="--sc:var(--fg)"><i></i></div><div class="sp"></div><div class="ct"><svg class="s" viewBox="0 0 16 16"><path d="M3 3h1.800v10H3zM13 3v10L5.500 8z"/></svg><svg class="s" viewBox="0 0 16 16"><path d="M4.500 3h2.200v10H4.500zM9.300 3h2.200v10H9.300z"/></svg><svg class="s" viewBox="0 0 16 16"><path d="M11.200 3H13v10h-1.800zM3 3l7.500 5L3 13z"/></svg></div>`;

const cardPages = (icon, title, sub, total) =>
  `<div class="row m" style="gap:1em">${iconBadge(icon)}<p style="flex:1"><b class="y">${title}</b><br><span class="d">${sub}</span></p><span class="y">${valSlot(0)}</span></div><div class="sp"></div><div class="pg" style="--m:${total}">${repeat(total, i => `<i style="--i:${i}"><b>${i + 1}</b></i>`)}</div>`;

const cardActionBill = (icon, title, sub, amount, yes, no) =>
  `<div class="row m" style="gap:1em">${iconBadge(icon, 'q')}<p style="flex:1"><b class="y">${title}</b><br><span class="d">${sub}</span></p><span class="x">${amount}</span></div><div class="sp"></div><div class="bn"><span>${yes}</span><span>${no}</span></div>`;

const cardSpark = (title, sub, pts) => {
  let d = `M0 ${pts[0]}`;
  pts.slice(1).forEach((val, idx) => { d += `H${(((idx + 1) / pts.length) * 100).toFixed(1)}V${val}`; });
  return `<div class="row"><p><b>${title}</b><br><span class="d">${sub}</span></p><p class="x">${valSlot(0)}</p></div></div><svg class="cv" viewBox="0 0 100 100" preserveAspectRatio="none"><path class="ar" d="${d}H100V100H0z"/><path d="${d}H100" vector-effect="non-scaling-stroke"/></svg><div hidden>`;
};

const cardCalendar = (l1, l2, month) => {
  const highlights = [6, 12, 14];
  return `<div class="row m"><p class="y" style="font-size:1.75em;line-height:1.12">${l1}<br>${l2}</p><p class="row m"><span class="wi" style="width:2.6em;height:2.6em">${iconSvg('cal')}</span><span class="pl q" style="padding:.62em 1em .5em">${month}</span></p></div><div class="sp"></div><div class="cal"><span class="o">30</span>${repeat(31, i => `<span class="${i === 2 ? 't' : highlights.includes(i + 1) ? 'y' : ''}">${i + 1}</span>`)}${repeat(3, i => `<span class="o">${i + 1}</span>`)}</div>`;
};

const cardChecklist = (heading, sub, items) =>
  `<p class="y" style="font-size:1.75em;line-height:1.12">${heading}</p><p class="d" style="margin-top:.25em">${sub}</p><div class="sp"></div><div class="ls">${items.map(([k, v], i) => `<p data-s="${((i + .6) / items.length).toFixed(2)}"><i>${CHECK_SVG}</i><span>${k}</span><span>${v}</span></p>`).join('')}</div>`;

const cardExpenses = (title, bars, rows) =>
  `<div class="row"><p class="d" style="font-size:1em">${title}</p><span class="pl">${valSlot(1)}</span></div><p class="x" style="font-size:3em">${valSlot(0)}</p><div class="hb">${bars.map((a, i) => `<i class="${i === bars.length - 1 ? 'on' : ''}" style="--a:${a}"></i>`).join('')}</div><div class="sep" style="margin-bottom:.9em"></div>${statsRows(rows)}`;

function createDefaultLiveTasks(parisImg = DEFAULT_PARIS_IMG) {
  const parisThumb = `<img class="th-img" src="${parisImg}" alt="巴黎街景"><svg class="th-wf" viewBox="0 0 48 48"><path d="M24 8 21.5 21 15 39M24 8 26.5 21 33 39M18.5 24h11M16.5 31h15M12 39h24"/><path d="M20 39a4 4 0 0 1 8 0"/></svg>`;
  const notNow = '暂不';
  return [
    { col: 0, row: 0, w: 2, h: 2, look: 'ww ab', body: cardChecklist('夜间<br>任务单', '这四项已经归档', [['邮件已归类', '120'], ['订阅已汇总', '31'], ['机票报价', '$684'], ['日程已确认', '2']]) },
    { col: 0, row: 2, w: 1, h: 1, look: 'wk ab', body: cardMeter('mail', '邮件归类中', ['0', '60', '120']), progress: p => [`${lerpInt(0, 120, p)} / 120`] },
    { col: 1, row: 2, w: 1, h: 1, look: 'ww an', body: cardBook('正在摘录', '评审材料', 'book'), progress: p => { const left = lerpInt(40, 0, p); return [left ? `还剩 ${left} 页` : '摘要已就绪']; } },
    { col: 2, row: 0, w: 2, h: 1, look: 'wk aw', body: cardAudioPlayer(iconSvg('note'), '会议纪要', '回听录音', 'call'), progress: p => [`0:${String(lerpInt(0, 41, p)).padStart(2, '0')}`, `-0:${String(41 - lerpInt(0, 41, p)).padStart(2, '0')}`] },
    { col: 2, row: 1, w: 1, h: 1, look: 'ww ab', body: cardClock() },
    { col: 3, row: 1, w: 1, h: 1, look: 'wk aw', body: cardTimezone('里斯本时间', '12 月 3 日 WET', 'AM', '8:40', '上午') },
    { col: 2, row: 2, w: 2, h: 1, look: 'ww ab', body: cardRingSummary('条记录', '纪', '要', [['发言', '四组'], ['议题', '九项'], ['摘要', '一页']]), progress: p => [lerpInt(0, 42, p)] },
    { col: 4, row: 0, w: 1, h: 1, look: 'wk aw', body: cardBoard('距登机', 'JFK', '7:45', 'BOS', '9:02'), progress: p => { const m = lerpInt(52, 0, p); return [m ? `${m} 分钟` : '现在']; } },
    { col: 5, row: 0, w: 1, h: 1, look: 'ww an', body: cardSeat('14C', '已值机', '14 排靠走道') },
    { col: 4, row: 1, w: 2, h: 1, look: 'wk ab', body: cardRingSummary('延误', '航班', '变更', [['原定', '7:05'], ['改签', '7:45'], ['座位', '14C，靠走道']]), progress: p => [stepValue(p, [[0, '2 小时'], [.5, '1 小时'], [.75, '40 分']])] },
    { col: 4, row: 2, w: 2, h: 1, look: 'ww ab', body: cardSpark('东京航线报价', '本月最低', [14, 30, 24, 52, 46, 78]), progress: p => [stepValue(p, [[0, '$912'], [.17, '$864'], [.33, '$880'], [.5, '$791'], [.67, '$806'], [.83, '$684']])] },
    { col: 6, row: 0, w: 2, h: 1, look: 'ww ab', body: cardActionBill('bill', '燃气费', '12 月 8 日到期', '$42.10', '确认', notNow) },
    { col: 6, row: 1, w: 2, h: 2, look: 'wk ab', body: cardCalendar('十二月', '日程', '十二月') },
    { col: 8, row: 0, w: 1, h: 1, look: 'wk ar', body: cardCall('项目通话', '录音中'), progress: p => [`00:${String(lerpInt(0, 42, p)).padStart(2, '0')}:10`] },
    { col: 9, row: 0, w: 1, h: 1, look: 'ww an', body: cardParty('cake', 6, '/ 18 人已确认'), progress: p => [lerpInt(0, 14, p)] },
    { col: 8, row: 1, w: 2, h: 1, look: 'ww ab', body: cardThumbStats(parisThumb, '巴黎，两晚', '12 月 4 日 周五 至 12 月 6 日 周日', '已预订', [['机票', '$211.60'], ['房间', '$268.00'], ['合计', '$479.60']]) },
    { col: 8, row: 2, w: 2, h: 1, look: 'ww an', body: cardPages('deck', '评审演示稿', '正在校对', 9), progress: p => [`${Math.min(9, Math.floor(p * 9.4))} / 9`] },
    { col: 10, row: 0, w: 2, h: 1, look: 'wk aw', body: cardRingSummary('/ 4 已填', '12 月', '14', [['表格', '场地借用'], ['签名', '待确认'], ['收件人', '活动组']]), progress: p => [lerpInt(0, 4, p)] },
    { col: 10, row: 1, w: 2, h: 2, look: 'ww an', body: cardExpenses('季度报销汇总', [.46, .6, .52, .74, .58, .92], [['火车', '$216.80'], ['餐饮', '$142.50'], ['其余的', '$123.00']]), progress: p => [`$${(482.3 * Math.min(1, p / .92)).toFixed(2)}`, p < .92 ? '正在核对' : '已就绪'] },
    { col: 12, row: 0, w: 2, h: 2, look: 'wk aw', body: cardChecklist('下周<br>菜单', '按日列出晚餐', [['周一', '炖菜'], ['周二', '烤鱼'], ['周三', '意面'], ['周四', '外食']]) },
    { col: 12, row: 2, w: 2, h: 1, look: 'wk ab', body: cardActionBill('tix', '音乐会', 'F 排双座，保留至 21:00', '$96', '购票', notNow) },
    { col: 14, row: 0, w: 2, h: 1, look: 'ww ab', body: cardThumbStats(PARCEL_SVG, '包裹', '周二发货', '今天', [['海关', '已清关'], ['送达', '中午前'], ['交给', '邻居']]) },
    { col: 14, row: 1, w: 2, h: 1, look: 'ww ab', body: cardSpark('周末住宿报价', '优先安静街区', [10, 30, 52, 66, 78]), progress: p => [stepValue(p, [[0, '$168'], [.2, '$155'], [.4, '$147'], [.6, '$141'], [.8, '$134']])] },
    { col: 14, row: 2, w: 1, h: 1, look: 'wk aw', body: cardTimezone('朋友聚餐', '12 月 11 日 周五', 'PM', '7:30', '已确认') },
    { col: 15, row: 2, w: 1, h: 1, look: 'ww an', body: cardTimezone('上门照看', '周五晚', 'PM', '7–11', '已安排') },
  ];
}

const HOURS_PER_COL = 24 / 16;
const smoothstep = (a, b, x) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const wrapHourDelta = d => ((d + 12) % 24 + 24) % 24 - 12;
const setText = (el, txt) => { if (el.textContent !== txt) el.textContent = txt; };
const setOpacity = (el, v) => {
  if (!el) return;
  const s = v < .005 ? '0' : v > .995 ? '1' : v.toFixed(3);
  if (el.style.opacity !== s) el.style.opacity = s;
};

/**
 * Mounts the 24-hour Live Timeline component into a target container.
 */
function mountCommaLive(container, options = {}) {
  const {
    title = '一天的任务，随时间展开',
    subtitle = '拖动时间轴，从清晨的出行安排到傍晚的待办，看看任务怎样<span class="nowrap">依次推进。</span>',
    initialHour = 11.166666666666666,
    autoPlay = true,
    parisImg = DEFAULT_PARIS_IMG,
    tasks = createDefaultLiveTasks(parisImg),
    onTimeChange = null,
  } = options;

  container.classList.add('home-toc');
  container.innerHTML = `
    <section class="chapter" id="live">
      <div class="lv-sky" aria-hidden="true">
        <i class="k-dawn"></i><i class="k-dusk"></i><i class="k-blue"></i><i class="k-night"></i>
      </div>
      <h2></h2>
      <p class="sub"></p>
      <div class="lv-day" role="slider" tabindex="0" aria-label="选择一天中的时刻" aria-valuemin="0" aria-valuemax="1439">
        <p class="lv-now" aria-hidden="true"><b></b><span></span></p>
        <div class="lv-lanes" aria-hidden="true"></div>
        <div class="lv-hours" aria-hidden="true"></div>
        <i class="lv-line" aria-hidden="true"></i>
      </div>
    </section>
  `;

  const section = container.querySelector('#live');
  section.querySelector('h2').innerHTML = title;
  section.querySelector('.sub').innerHTML = subtitle;

  const day = section.querySelector('.lv-day');
  const lanesEl = day.querySelector('.lv-lanes');
  const hoursEl = day.querySelector('.lv-hours');
  const nowBold = day.querySelector('.lv-now b');
  const nowSuffix = day.querySelector('.lv-now span');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const makeStrip = cls => {
    const half = document.createElement('div');
    half.className = `lv-half ${cls}`;
    const strip = document.createElement('div');
    strip.className = 'lv-strip';
    half.append(strip);
    lanesEl.append(half);
    return strip;
  };
  const leftStrip = makeStrip('lv-l');
  const rightStrip = makeStrip('lv-r');

  const cards = tasks.map(task => {
    const makeCard = (parent, extraCls) => {
      const el = document.createElement('div');
      el.className = `wg ${task.look}`;
      el.style.cssText = `--r:${task.row};--w:${task.w};--h:${task.h};--p:0`;
      el.innerHTML = `<div class="wz${extraCls}"><div class="wb">${task.body}</div></div>`;
      parent.append(el);
      return el;
    };
    const el = makeCard(leftStrip, ' lit');
    const line = makeCard(rightStrip, '');
    const walker = document.createTreeWalker(line, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.data.trim() && !node.parentElement?.closest('svg,.cal,.pg')) textNodes.push(node);
    }
    for (const node of textNodes) {
      const span = document.createElement('span');
      span.className = 'wt';
      node.replaceWith(span);
      span.append(node);
    }
    for (const slot of line.querySelectorAll('[data-v]')) slot.classList.add('wt');
    if (task.progress) {
      const preview = task.progress(.5);
      for (const slot of line.querySelectorAll('[data-v]')) {
        slot.textContent = String(preview[Number(slot.dataset.v)] ?? '');
      }
    }
    return {
      el,
      line,
      col: task.col,
      w: task.w,
      s: task.col * HOURS_PER_COL,
      px: 0,
      p: null,
      at: null,
      vis: null,
      progress: task.progress,
      vs: [...el.querySelectorAll('[data-v]')],
      steps: [...el.querySelectorAll('[data-s]')],
      hh: [...el.querySelectorAll('.hh')],
      hm: [...el.querySelectorAll('.hm')],
    };
  });

  const hourMarks = Array.from({ length: 24 }, (_, h) => {
    const span = document.createElement('span');
    span.className = h % 2 ? 'odd' : '';
    span.textContent = h === 0 ? '凌晨 0 点' : h === 12 ? '中午 12 点' : String(h % 12);
    hoursEl.append(span);
    return { e: span, h, at: null, vis: null };
  });

  const timeChars = Array.from({ length: 5 }, () => {
    const node = document.createElement('i');
    nowBold.append(node);
    return node;
  });

  const [skyDawn, skyDusk, skyBlue, skyNight] = [...section.querySelectorAll('.lv-sky i')];
  const themeTargets = [
    section.querySelector('h2'),
    section.querySelector('.sub'),
    day.querySelector('.lv-now'),
    day.querySelector('.lv-line'),
    hoursEl,
  ].filter(Boolean);

  const varCache = {};
  const setVar = (name, val) => {
    const rounded = Math.round(val * 50) / 50;
    if (varCache[name] !== rounded) {
      varCache[name] = rounded;
      const str = String(rounded);
      for (const target of themeTargets) target.style.setProperty(name, str);
    }
  };

  let colStepPx = 148;
  let dayWidth = 0;
  let hour = ((initialHour % 24) + 24) % 24;
  let playing = Boolean(autoPlay);
  let lastRenderedHour = null;
  let lastText = '';
  let lastBucket = null;
  let skyClass = '';

  const updateSky = () => {
    const bucket = Math.round(((hour % 24) + 24) % 24 * 100) % 2400;
    if (bucket === lastBucket) return;
    lastBucket = bucket;
    const h = bucket / 100;
    const night = 1 - smoothstep(4.3, 5.3, h) + smoothstep(20, 21.4, h);
    const blue = 1 - smoothstep(5.35, 6, h) + smoothstep(18.9, 19.6, h);
    const dawn = smoothstep(4.6, 5.35, h) * (1 - smoothstep(6.6, 8.6, h));
    const dusk = smoothstep(16.3, 18.3, h) * (1 - smoothstep(19.6, 20.4, h));

    setOpacity(skyNight, night);
    setOpacity(skyBlue, blue);
    setOpacity(skyDawn, dawn);
    setOpacity(skyDusk, dusk);

    const darkness = 1 - (1 - .8 * blue) * (1 - night);
    const textDark = smoothstep(.43, .48, darkness);
    const tint = Math.min(1, Math.max(darkness * 2.5, dusk * .9, dawn * .6));
    setVar('--lv-n', darkness);
    setVar('--lv-t', textDark);
    setVar('--lv-k', tint);
    setVar('--lv-r', smoothstep(.57, .62, darkness));

    const nextClass = textDark > .5 ? 'lv-dark' : tint > .5 ? 'lv-dim' : '';
    if (nextClass !== skyClass) {
      if (skyClass) section.classList.remove(skyClass);
      if (nextClass) section.classList.add(nextClass);
      skyClass = nextClass;
    }
  };

  const render = () => {
    if (lastRenderedHour === hour) return;
    lastRenderedHour = hour;
    updateSky();

    const tx = `translate3d(${(-hour * colStepPx).toFixed(2)}px,0,0)`;
    leftStrip.style.transform = tx;
    rightStrip.style.transform = tx;
    hoursEl.style.transform = tx;

    for (const c of cards) {
      const dt = wrapHourDelta(c.s + (c.w * HOURS_PER_COL) / 2 - hour) - (c.w * HOURS_PER_COL) / 2;
      const x = dt * colStepPx;
      const prog = c.px > 0 ? Math.max(0, Math.min(1, -x / c.px)) : 0;
      const leftPx = Math.round((dt + hour) * colStepPx * 100) / 100;
      const visMask = prog > 0 && x + c.px > -dayWidth / 2 - 200
        ? (prog < 1 ? 3 : 1)
        : (prog < 1 && x < dayWidth / 2 + 200 ? 2 : 0);

      if (c.at === null || Math.abs(leftPx - c.at) > 1) {
        c.at = leftPx;
        c.el.style.left = `${leftPx}px`;
        c.line.style.left = `${leftPx}px`;
      }
      if (visMask !== c.vis) {
        c.vis = visMask;
        c.el.style.visibility = visMask & 1 ? '' : 'hidden';
        c.line.style.visibility = visMask & 2 ? '' : 'hidden';
      }
      if (c.hh.length && (visMask & 1)) {
        const rotH = `rotate(${(hour % 12) * 30}deg)`;
        const rotM = `rotate(${(hour % 1) * 360}deg)`;
        for (const el of c.hh) el.style.transform = rotH;
        for (const el of c.hm) el.style.transform = rotM;
      }
      if (prog !== c.p) {
        c.p = prog;
        c.el.style.setProperty('--p', prog.toFixed(3));
        c.el.classList.toggle('past', prog > .5);
        c.el.classList.toggle('go', prog > 0 && prog < 1);
        if (c.progress) {
          const vals = c.progress(prog);
          for (const slot of c.vs) setText(slot, String(vals[Number(slot.dataset.v)] ?? ''));
        }
        for (const step of c.steps) step.classList.toggle('on', prog >= Number(step.dataset.s));
      }
    }

    for (const m of hourMarks) {
      const dt = wrapHourDelta(m.h - hour);
      const leftPx = Math.round((dt + hour) * colStepPx * 100) / 100;
      const show = Math.abs(dt * colStepPx) < dayWidth / 2 + 60 && Math.abs(dt * colStepPx) > 30;
      if (m.at === null || Math.abs(leftPx - m.at) > 1) {
        m.at = leftPx;
        m.e.style.left = `${leftPx}px`;
      }
      if (show !== m.vis) {
        m.vis = show;
        m.e.style.opacity = show ? '1' : '0';
      }
    }

    const mins = ((Math.round(hour * 60) % 1440) + 1440) % 1440;
    const hh = Math.floor(mins / 60);
    const label = `${hh % 12 || 12}:${String(mins % 60).padStart(2, '0')}`;
    if (label === lastText) return;
    lastText = label;

    const padded = label.padStart(5);
    timeChars.forEach((node, idx) => {
      const ch = padded[idx] ?? ' ';
      setText(node, ch === ' ' ? '' : ch);
      node.className = ch === ':' ? 'c' : ch === ' ' ? 'n' : '';
    });
    const ampm = hh < 12 ? 'am' : 'pm';
    setText(nowSuffix, ampm);
    day.setAttribute('aria-valuenow', String(mins));
    day.setAttribute('aria-valuetext', `${label} ${ampm}`);
    if (typeof onTimeChange === 'function') onTimeChange(hour, `${label} ${ampm}`);
  };

  const measure = () => {
    dayWidth = day.clientWidth;
    const widthOf = w => cards.find(c => c.w === w)?.el.offsetWidth ?? 0;
    const step = (widthOf(2) - widthOf(1)) / HOURS_PER_COL;
    if (step > 0) colStepPx = step;
    hoursEl.style.setProperty('--px', `${colStepPx.toFixed(3)}px`);
    for (const c of cards) {
      c.px = c.el.offsetWidth;
      c.p = null;
      c.at = null;
      c.vis = null;
    }
    for (const m of hourMarks) {
      m.at = null;
      m.vis = null;
    }
    lastRenderedHour = null;
    render();
  };

  document.fonts?.ready?.then(measure);
  window.addEventListener('resize', measure);
  measure();

  let inView = true;
  let resumeAt = 0;
  let dragStartX = null;
  let dragStartHour = 0;
  let vel = 0;
  let prevX = 0;
  let prevT = 0;
  let lastRaf = 0;
  let rafId = 0;
  let tween = null;

  const easeInOutCubic = t => (t < .5 ? 4 * t * t * t : 1 - ((-2 * t + 2) ** 3) / 2);

  const tick = now => {
    const dt = Math.min(50, now - lastRaf) / 1000;
    lastRaf = now;
    if (dragStartX === null) {
      if (tween) {
        const p = Math.min(1, (now - tween.start) / tween.duration);
        hour = ((tween.from + tween.delta * easeInOutCubic(p)) % 24 + 24) % 24;
        if (p >= 1) tween = null;
      } else if (Math.abs(vel) > .02) {
        hour += vel * dt;
        vel *= .02 ** dt;
      } else if (playing && !reducedMotion && now > resumeAt) {
        hour += dt / 3.4;
      }
      hour = ((hour % 24) + 24) % 24;
    }
    render();
    const needsLoop = inView && !document.hidden && (tween !== null || dragStartX !== null || Math.abs(vel) > .02 || (playing && !reducedMotion));
    rafId = needsLoop ? requestAnimationFrame(tick) : 0;
  };

  const ensureLoop = () => {
    if (!rafId && inView && !document.hidden) {
      lastRaf = performance.now();
      rafId = requestAnimationFrame(tick);
    }
  };

  const io = new IntersectionObserver(entries => {
    inView = entries.at(-1)?.isIntersecting ?? true;
    day.classList.toggle('lv-run', inView);
    ensureLoop();
  }, { threshold: .15 });
  io.observe(day);

  const onVis = () => ensureLoop();
  document.addEventListener('visibilitychange', onVis);

  const onDown = e => {
    if (e.button) return;
    tween = null;
    dragStartX = e.clientX;
    prevX = e.clientX;
    dragStartHour = hour;
    vel = 0;
    prevT = performance.now();
    day.setPointerCapture(e.pointerId);
    day.classList.add('lv-drag');
    ensureLoop();
  };
  const onMove = e => {
    if (dragStartX === null) return;
    const now = performance.now();
    hour = (((dragStartHour - (e.clientX - dragStartX) / colStepPx) % 24) + 24) % 24;
    if (now > prevT) {
      vel = .6 * vel + .4 * (-(e.clientX - prevX) / colStepPx / ((now - prevT) / 1000));
    }
    prevX = e.clientX;
    prevT = now;
    render();
  };
  const onUp = () => {
    if (dragStartX === null) return;
    dragStartX = null;
    day.classList.remove('lv-drag');
    resumeAt = performance.now() + 3500;
    if (reducedMotion || performance.now() - prevT > 80) vel = 0;
    vel = Math.max(-14, Math.min(14, vel));
    ensureLoop();
  };
  const onKey = e => {
    const delta = { ArrowRight: .25, ArrowUp: .25, ArrowLeft: -.25, ArrowDown: -.25, PageUp: 1, PageDown: -1 }[e.key];
    if (!delta) return;
    e.preventDefault();
    tween = null;
    vel = 0;
    resumeAt = performance.now() + 6000;
    hour = ((hour + delta) % 24 + 24) % 24;
    render();
  };

  const onWheel = e => {
    const deltaPx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : (e.shiftKey ? e.deltaY : 0);
    if (!deltaPx) return;
    e.preventDefault();
    tween = null;
    vel = 0;
    resumeAt = performance.now() + 4000;
    hour = ((hour + deltaPx / colStepPx) % 24 + 24) % 24;
    render();
  };

  day.addEventListener('pointerdown', onDown);
  day.addEventListener('pointermove', onMove);
  day.addEventListener('pointerup', onUp);
  day.addEventListener('pointercancel', onUp);
  day.addEventListener('keydown', onKey);
  day.addEventListener('wheel', onWheel, { passive: false });

  return {
    element: section,
    setHour(nextHour, opts = {}) {
      const target = ((Number(nextHour) % 24) + 24) % 24;
      const shouldAnimate = opts.animate !== false && !reducedMotion;
      vel = 0;
      resumeAt = performance.now() + 4500;
      if (!shouldAnimate) {
        tween = null;
        hour = target;
        render();
        return;
      }
      const rawDelta = ((target - hour + 12) % 24 + 24) % 24 - 12;
      if (Math.abs(rawDelta) < .01) {
        tween = null;
        hour = target;
        render();
        return;
      }
      tween = {
        from: hour,
        delta: rawDelta,
        start: performance.now(),
        duration: Math.min(950, Math.max(420, Math.abs(rawDelta) * 85)),
      };
      ensureLoop();
    },
    getHour() {
      return hour;
    },
    setAutoPlay(next) {
      playing = Boolean(next);
      if (playing) resumeAt = 0;
      ensureLoop();
    },
    destroy() {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener('resize', measure);
      document.removeEventListener('visibilitychange', onVis);
      day.removeEventListener('pointerdown', onDown);
      day.removeEventListener('pointermove', onMove);
      day.removeEventListener('pointerup', onUp);
      day.removeEventListener('pointercancel', onUp);
      day.removeEventListener('keydown', onKey);
      day.removeEventListener('wheel', onWheel);
    },
  };
}

function defineCommaLiveElement(tagName = 'comma-live') {
  if (typeof customElements === 'undefined' || customElements.get(tagName)) return;
  class CommaLiveElement extends HTMLElement {
    connectedCallback() {
      if (this._instance) return;
      const initialHour = this.hasAttribute('initial-hour') ? Number(this.getAttribute('initial-hour')) : 11.166666666666666;
      const autoPlay = this.getAttribute('autoplay') !== 'false';
      this._instance = mountCommaLive(this, { initialHour, autoPlay });
    }
    disconnectedCallback() {
      this._instance?.destroy();
      this._instance = null;
    }
  }
  customElements.define(tagName, CommaLiveElement);
}

  kit.createDefaultLiveTasks = createDefaultLiveTasks;
  kit.mountCommaLive = mountCommaLive;
  kit.defineCommaLiveElement = defineCommaLiveElement;
})(typeof globalThis !== 'undefined' ? globalThis : window);
