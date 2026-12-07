(function (root) {
  'use strict';
  const kit = (root.BridgeKit = root.BridgeKit || {});

  const DEFAULT_PROMPTS = [
    'Clean up my messy desktop',
    'Find the PDF I saved yesterday',
    'Summarize this long PPT',
    'Draft a reply for me to approve',
    'Plan my day around deadlines',
    'Fill this invoice',
    'Make a checklist from chat',
    'Gather receipts for expenses',
    'Write a cleaner Slack update',
    'Pull action items from a call',
    'Remind me to follow up tomorrow',
  ];

  const DEFAULT_COLUMNS = [
    [
      {
        id: 'card-1',
        app: 'Desktop Organizer',
        accent: '#006FE6',
        status: 'Done',
        statusType: 'done',
        prompt: '“Clean up my messy desktop into folders by project.”',
        rows: [
          ['Design / Q4-Mocks', '18 files moved'],
          ['Finance / Invoices', '9 PDFs sorted'],
          ['Screenshots / Archive', '34 cleaned'],
        ],
        durationMs: 980,
        jitter: -1.4,
      },
      {
        id: 'card-4',
        app: 'Expense Ledger',
        accent: '#16A34A',
        status: 'Synced',
        statusType: 'done',
        prompt: '“Gather receipts from Gmail and fill the monthly sheet.”',
        metrics: [
          ['14', 'Receipts'],
          ['$1,284', 'Total'],
          ['0', 'Missing'],
        ],
        durationMs: 1060,
        jitter: 1.8,
      },
      {
        id: 'card-7',
        app: 'Meeting Brief',
        accent: '#7C3AED',
        status: 'Ready',
        statusType: 'live',
        prompt: '“Pull action items from our product sync.”',
        rows: [
          ['Lock hero timeline', 'Owner · Alex'],
          ['Ship v2 onboarding', 'Due Thu'],
        ],
        durationMs: 1100,
        jitter: -0.9,
      },
    ],
    [
      {
        id: 'card-2',
        app: 'Deck Summarizer',
        accent: '#006FE6',
        status: 'Running',
        statusType: 'live',
        prompt: '“Summarize this 48-slide board deck into 3 decisions.”',
        rows: [
          ['ARR trajectory +38% QoQ', 'Slide 12'],
          ['Enterprise pilot expands to 4 teams', 'Slide 27'],
          ['Approve Q1 infra budget', 'Action needed'],
        ],
        metrics: [
          ['48', 'Slides'],
          ['3', 'Decisions'],
          ['12s', 'Elapsed'],
        ],
        durationMs: 1120,
        jitter: 0.7,
      },
      {
        id: 'card-5',
        app: 'Calendar Planner',
        accent: '#EA580C',
        status: 'Scheduled',
        statusType: 'done',
        prompt: '“Protect deep work and move conflicting calls.”',
        rows: [
          ['09:30 – 12:00 Deep Focus', 'Blocked'],
          ['14:00 Design Review', 'Rescheduled'],
        ],
        durationMs: 1180,
        jitter: -1.2,
      },
      {
        id: 'card-8',
        app: 'Release Digest',
        accent: '#0891B2',
        status: 'Drafted',
        statusType: 'done',
        prompt: '“Summarize merged PRs for #product-updates.”',
        rows: [
          ['12 commits grouped', '3 highlights'],
        ],
        durationMs: 1040,
        jitter: 1.1,
      },
    ],
    [
      {
        id: 'card-3',
        app: 'Inbox Triage',
        accent: '#2563EB',
        status: '3 Drafts',
        statusType: 'live',
        prompt: '“List emails needing my reply and draft polite responses.”',
        rows: [
          ['Partner contract renewal', 'Draft ready'],
          ['Design candidate loop', 'Needs slot'],
          ['Invoice #1048 follow-up', 'Queued'],
        ],
        durationMs: 910,
        jitter: 1.5,
      },
      {
        id: 'card-6',
        app: 'Browser Automation',
        accent: '#006FE6',
        status: 'Active',
        statusType: 'live',
        prompt: '“Compare shipping quotes across 3 portals.”',
        metrics: [
          ['3', 'Portals'],
          ['$42', 'Best rate'],
          ['2d', 'Transit'],
        ],
        durationMs: 1020,
        jitter: -1.6,
      },
    ],
  ];

  function renderCardHtml(card, colIndex, rowIndex) {
    const esc = kit.escapeHtml;
    const seqIndex = colIndex + rowIndex * 3;
    const delayMs = seqIndex * 45;
    const interactive = rowIndex === 0 ? ' bhero-card--interactive' : '';
    const durationMs = Number.isFinite(Number(card.durationMs)) ? Number(card.durationMs) : 1000;
    const jitterDeg = Number.isFinite(Number(card.jitter)) ? Number(card.jitter) : 0;

    const rowsHtml = card.rows
      ? `<div class="bhero-card-rows">${card.rows
          .map(([left, right]) => `<div class="bhero-card-row"><strong>${esc(left)}</strong><span>${esc(right)}</span></div>`)
          .join('')}</div>`
      : '';

    const metricsHtml = card.metrics
      ? `<div class="bhero-card-metrics">${card.metrics
          .map(([val, label]) => `<div class="bhero-card-metric"><b>${esc(val)}</b><span>${esc(label)}</span></div>`)
          .join('')}</div>`
      : '';

    return `
      <article
        class="bhero-card bhero-card--col-${colIndex + 1}${interactive}"
        data-card-id="${esc(card.id || `${colIndex}-${rowIndex}`)}"
        style="animation-duration:${durationMs}ms;animation-delay:${delayMs}ms;--bhero-enter-jitter:${jitterDeg}deg"
      >
        <div class="bhero-card-ui">
          <div class="bhero-card-head">
            <span class="bhero-card-app"><span class="bhero-card-dot"></span>${esc(card.app)}</span>
            <span class="bhero-card-pill bhero-card-pill--${esc(card.statusType || 'done')}">${esc(card.status)}</span>
          </div>
          <div class="bhero-card-prompt">${esc(card.prompt)}</div>
          ${rowsHtml}
          ${metricsHtml}
        </div>
      </article>
    `;
  }

  /**
   * Mounts Bridge's Hero section with Rotating Speech-Bubble Prompt,
   * TopSink Display Headline, Waitlist Form, and 3-Column Fan-In Showcase Grid.
   */
  function mountBridgeHero(container, options = {}) {
    const {
      prompts = DEFAULT_PROMPTS,
      titleLines = ['Bridge Intent', 'and Done.'],
      subtitle = 'The everything agent that works everywhere. Build tools, control computers, automate workflows.',
      columns = DEFAULT_COLUMNS,
      cycleMs = 3600,
      autoCycle = true,
      enableTopSink = true,
      onPromptChange = null,
      onWaitlistSubmit = null,
    } = options;

    const esc = kit.escapeHtml;
    const titleId = kit.nextUid ? kit.nextUid('bhero-title') : 'bhero-display-title';
    const waitlistId = kit.nextUid ? kit.nextUid('bridge-hero-waitlist') : 'bridge-hero-waitlist';
    const section = document.createElement('section');
    section.className = 'bhero-section';
    section.setAttribute('aria-labelledby', titleId);

    const safePrompts = Array.isArray(prompts) && prompts.length ? prompts : DEFAULT_PROMPTS;

    section.innerHTML = `
      <div class="bridge-container">
        <div class="bhero-prompt-wrap" data-top-sink-prompt>
          <div class="bridge-top-sink-inner">
            <button type="button" class="bhero-prompt" title="点击切换示例任务短语">
              <span class="sr-only" data-prompt-sr>${esc(safePrompts[0])}（点击切换）</span>
              <span class="bhero-prompt-measure" aria-hidden="true">
                ${safePrompts.map((p, i) => `<span data-measure-idx="${i}">${esc(p)}</span>`).join('')}
              </span>
              <span class="bhero-prompt-track" aria-hidden="true">
                ${safePrompts
                  .map(
                    (p, i) =>
                      `<span class="bhero-prompt-item" data-item-idx="${i}" data-state="${i === 0 ? 'active' : 'hidden'}">${esc(p)}</span>`,
                  )
                  .join('')}
              </span>
              <svg class="bhero-prompt-tail" viewBox="0 0 23 19" fill="none" aria-hidden="true">
                <path d="M22.783 18.2906C11.4878 20.3442 2.88798 14.4399 0 11.231L0.320887 1.60444C3.4228 2.24621 10.14 2.82381 12.1937 0C11.8728 11.5519 20.5368 17.3279 22.783 18.2906Z" fill="currentColor"/>
              </svg>
            </button>
          </div>
        </div>

        <div class="bhero-title-wrap" data-top-sink-title>
          <div class="bridge-top-sink-inner">
            <h1 id="${esc(titleId)}" class="bhero-title">
              ${titleLines.map((line) => `<span>${esc(line)}</span>`).join('')}
            </h1>
          </div>
        </div>

        <p class="bhero-sub" style="margin-inline:auto">${esc(subtitle)}</p>

        <div class="bhero-form-wrap">
          ${kit.createWaitlistFormHtml({ id: waitlistId })}
          <div style="text-align:center">
            <a class="bhero-invite" href="#invite-demo" data-invite-link>
              <span>Have Invite Code?</span>
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8h9m-4-4 4 4-4 4"/></svg>
            </a>
          </div>
        </div>
      </div>

      <div class="bhero-gallery-wrap">
        <div class="bhero-gallery-mask">
          <div class="bhero-grid" data-gallery-grid>
            ${columns
              .map(
                (col, colIndex) =>
                  `<div class="bhero-col">${col.map((card, rowIndex) => renderCardHtml(card, colIndex, rowIndex)).join('')}</div>`,
              )
              .join('')}
          </div>
        </div>
      </div>
    `;

    container.replaceChildren(section);

    // Apply dynamic accent custom properties via CSSOM to avoid style-attribute injection
    const flatCards = columns.flat();
    const cardEls = [...section.querySelectorAll('.bhero-card')];
    cardEls.forEach((el, idx) => {
      const accent = flatCards[idx]?.accent;
      if (typeof accent === 'string') el.style.setProperty('--card-accent', accent);
    });

    const promptBtn = section.querySelector('.bhero-prompt');
    const srEl = section.querySelector('[data-prompt-sr]');
    const measureNodes = [...section.querySelectorAll('[data-measure-idx]')];
    const itemNodes = [...section.querySelectorAll('[data-item-idx]')];
    const galleryGrid = section.querySelector('[data-gallery-grid]');
    const waitlistForm = section.querySelector('[data-bridge-waitlist]');
    const inviteLink = section.querySelector('[data-invite-link]');

    let activeIndex = 0;
    let exitingIndex = null;
    let widths = [];
    let timer = null;
    let isAutoCycling = Boolean(autoCycle);

    const measureWidths = () => {
      widths = measureNodes.map((node) => Math.ceil(node.getBoundingClientRect().width));
      const w = widths[activeIndex] || 196;
      promptBtn.style.setProperty('--bhero-prompt-width', `${w}px`);
    };

    const renderPromptState = () => {
      itemNodes.forEach((node, idx) => {
        node.dataset.state = idx === activeIndex ? 'active' : idx === exitingIndex ? 'exiting' : 'hidden';
      });
      if (srEl) srEl.textContent = `${safePrompts[activeIndex]}（点击切换）`;
      const w = widths[activeIndex] || 196;
      promptBtn.style.setProperty('--bhero-prompt-width', `${w}px`);
    };

    const nextPrompt = () => {
      exitingIndex = activeIndex;
      activeIndex = (activeIndex + 1) % safePrompts.length;
      renderPromptState();
      if (typeof onPromptChange === 'function') onPromptChange(safePrompts[activeIndex], activeIndex);
    };

    const reducedMq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const isReduced = () => Boolean(reducedMq?.matches);

    measureWidths();
    let resizeObs = null;
    if (typeof ResizeObserver !== 'undefined') {
      const measureRoot = section.querySelector('.bhero-prompt-measure');
      resizeObs = new ResizeObserver(measureWidths);
      if (measureRoot) resizeObs.observe(measureRoot);
    }

    const stopCycle = () => {
      if (timer !== null) {
        window.clearInterval(timer);
        timer = null;
      }
    };

    const startCycle = () => {
      stopCycle();
      if (isReduced() || !isAutoCycling) return;
      timer = window.setInterval(nextPrompt, cycleMs);
    };

    const onReducedChange = () => {
      if (isReduced()) stopCycle();
      else startCycle();
    };
    reducedMq?.addEventListener?.('change', onReducedChange);

    const onPromptClick = () => {
      nextPrompt();
      if (isAutoCycling && !isReduced()) startCycle();
    };
    promptBtn.addEventListener('click', onPromptClick);

    const onInviteClick = (e) => {
      e.preventDefault();
      const feedback = waitlistForm?.querySelector('.bridge-waitlist-feedback');
      if (feedback) {
        feedback.dataset.state = 'ok';
        feedback.textContent = '演示模式：已有邀请码可直接前往工作台登录。';
      }
    };
    inviteLink?.addEventListener('click', onInviteClick);

    const unbindWaitlist = kit.bindWaitlistForm(waitlistForm, onWaitlistSubmit);

    let detachTopSink = () => {};
    if (enableTopSink) {
      const titleSink = section.querySelector('[data-top-sink-title]');
      const promptSink = section.querySelector('[data-top-sink-prompt]');
      detachTopSink = kit.attachTopSink([promptSink, titleSink], {
        filterCeiling: 8,
        filterRamp: 1.8,
        motionGain: 1.4,
        shapeGain: 1.4,
        zoneTopPx: 50,
      });
    }

    startCycle();

    const replayEntrance = () => {
      const cards = [...galleryGrid.querySelectorAll('.bhero-card')];
      for (const card of cards) {
        card.style.animation = 'none';
      }
      galleryGrid.offsetWidth;
      for (const card of cards) {
        card.style.animation = '';
      }
    };

    return {
      element: section,
      nextPrompt,
      replayEntrance,
      setAutoCycle(enabled) {
        isAutoCycling = Boolean(enabled);
        if (isAutoCycling) startCycle();
        else stopCycle();
      },
      destroy() {
        stopCycle();
        reducedMq?.removeEventListener?.('change', onReducedChange);
        resizeObs?.disconnect();
        promptBtn.removeEventListener('click', onPromptClick);
        inviteLink?.removeEventListener('click', onInviteClick);
        unbindWaitlist();
        detachTopSink();
      },
    };
  }

  function defineBridgeHeroElement(tagName = 'bridge-hero') {
    if (typeof customElements === 'undefined' || customElements.get(tagName)) return;
    class BridgeHeroElement extends HTMLElement {
      connectedCallback() {
        if (this._instance) return;
        const autoCycle = this.getAttribute('auto-cycle') !== 'false';
        this._instance = mountBridgeHero(this, { autoCycle });
      }
      disconnectedCallback() {
        this._instance?.destroy();
        this._instance = null;
      }
    }
    customElements.define(tagName, BridgeHeroElement);
  }

  kit.mountBridgeHero = mountBridgeHero;
  kit.defineBridgeHeroElement = defineBridgeHeroElement;
})(typeof globalThis !== 'undefined' ? globalThis : window);
