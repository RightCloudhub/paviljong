(function (root) {
  'use strict';
  const kit = (root.BridgeKit = root.BridgeKit || {});

  const CHANNEL_ICONS = {
    slack: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 14a2 2 0 1 1-2-2h2v2zm1 0a2 2 0 1 1 4 0v5a2 2 0 1 1-4 0v-5z"/><path d="M10 8a2 2 0 1 1 2-2v2h-2zm0 1a2 2 0 1 1 0 4H5a2 2 0 1 1 0-4h5z"/><path d="M16 10a2 2 0 1 1 2 2h-2v-2zm-1 0a2 2 0 1 1-4 0V5a2 2 0 1 1 4 0v5z"/><path d="M14 16a2 2 0 1 1-2 2v-2h2zm0-1a2 2 0 1 1 0-4h5a2 2 0 1 1 0 4h-5z"/></svg>',
    imessage: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.45L3 20.5l1.6-4.7A8.5 8.5 0 1 1 21 11.5Z"/></svg>',
    telegram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21 3-6.5 18-3.5-7-7-3.5L21 3Z"/><path d="M11 14 21 3"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21a9 9 0 1 0-7.7-4.3L3 21l4.4-1.2A9 9 0 0 0 12 21Z"/><path d="M9.5 9.5c.3 1.7 1.8 3.2 3.5 3.5l1.3-1 2 1.2-.5 1.8c-2.8.3-6.2-3.1-5.9-5.9l1.8-.5 1.2 2-1 1.3"/></svg>',
    discord: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11h.01M15 11h.01"/><path d="M7.5 7.5c2.8-1.2 6.2-1.2 9 0l1.5 9c-2 1.3-4.2 1.8-6 1.8s-4-.5-6-1.8l1.5-9Z"/></svg>',
    default: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8 12h8"/></svg>',
  };

  const DEFAULT_CHANNELS = [
    {
      key: 'slack',
      label: 'Slack',
      badge: 'Live',
      bg: 'linear-gradient(160deg, #3c123f 0%, #240c29 100%)',
      glow: 'rgba(224, 30, 90, 0.38)',
      caption: 'Mention @Bridge in any thread to summarize, assign, or ship.',
      messages: [
        { from: '#product-launch', time: '10:14', text: '@Bridge turn this thread into a release checklist & ping QA.' },
        { from: 'Bridge', time: '10:14', reply: true, text: 'Created 6 tasks in Linear, linked PR #412, and notified #qa-ready.' },
      ],
    },
    {
      key: 'imessage',
      label: 'iMessage',
      badge: 'Live',
      bg: 'linear-gradient(160deg, #169c46 0%, #0d662e 100%)',
      glow: 'rgba(74, 222, 128, 0.42)',
      caption: 'Text Bridge like a trusted assistant while you are away from your desk.',
      messages: [
        { from: 'You', time: '08:42', text: 'Send my flight PDF to Alex and push our 11am sync by 30m.' },
        { from: 'Bridge', time: '08:42', reply: true, text: 'Sent boarding pass to Alex and moved sync to 11:30am. Calendar updated.' },
      ],
    },
    {
      key: 'telegram',
      label: 'Telegram',
      badge: 'Live',
      bg: 'linear-gradient(160deg, #1782c6 0%, #0c4d7a 100%)',
      glow: 'rgba(56, 189, 248, 0.42)',
      caption: 'Drop voice notes, PDFs, or links and get structured outcomes back.',
      messages: [
        { from: 'Voice note · 0:28', time: '14:05', text: '“Compare these two vendor contracts and flag renewal clauses.”' },
        { from: 'Bridge', time: '14:06', reply: true, text: 'Flagged 2 auto-renewal clauses on p.7 & p.14. Redline draft attached.' },
      ],
    },
    {
      key: 'whatsapp',
      label: 'WhatsApp',
      badge: 'Beta',
      bg: 'linear-gradient(160deg, #0d7a5f 0%, #074c3b 100%)',
      glow: 'rgba(52, 211, 153, 0.36)',
      caption: 'Forward receipts, travel confirmations, or client updates directly.',
      messages: [
        { from: 'Photo · receipt.jpg', time: '19:18', text: 'Log this team dinner under Q4 Marketing.' },
        { from: 'Bridge', time: '19:18', reply: true, text: 'Logged $186.40 to Q4 Marketing · Reimbursements sheet synced.' },
      ],
    },
    {
      key: 'discord',
      label: 'Discord',
      badge: 'Coming soon',
      bg: 'linear-gradient(160deg, #4349c7 0%, #26297a 100%)',
      glow: 'rgba(129, 140, 248, 0.44)',
      caption: 'Coordinate community feedback, triage bug reports, and automate builds.',
      messages: [
        { from: '#bug-reports', time: '21:30', text: 'Cluster today’s 18 crash logs and open top 2 issues.' },
        { from: 'Bridge', time: '21:31', reply: true, text: 'Grouped 18 logs into 2 root causes. Drafted GitHub issues #89 & #90.' },
      ],
    },
  ];

  /**
   * Mounts Bridge Section 3: Omnichannel horizontal carousel with staggered entrance.
   */
  function mountBridgeChannels(container, options = {}) {
    const {
      title = 'Bridge all the intelligence',
      description = 'Bring best models, memory, tools, and even other agents into one evolving system.',
      cards = DEFAULT_CHANNELS,
      cardGapPx = 24,
    } = options;

    const esc = kit.escapeHtml;
    const section = document.createElement('section');
    section.className = 'bchan-section';

    section.innerHTML = `
      <div class="bridge-container">
        <div class="bridge-section-header bridge-section-header--split">
          <div>
            <h2 class="bridge-section-title">${esc(title)}</h2>
            <p class="bridge-section-desc">${esc(description)}</p>
          </div>
          <div class="bchan-controls">
            <button type="button" class="bchan-arrow" data-scroll-dir="-1" aria-label="向左滚动卡片" disabled>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
            </button>
            <button type="button" class="bchan-arrow" data-scroll-dir="1" aria-label="向右滚动卡片">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </button>
          </div>
        </div>
      </div>

      <div class="bchan-rail-wrap" data-rail-scroller>
        <div class="bchan-rail" data-rail data-entered="false">
          ${cards
            .map((card, i) => {
              const delaySec = (i * 0.05).toFixed(2);
              const enterScale = (1 + i * 0.1).toFixed(2);
              const enterX = (i + 1) * 100;
              return `
                <div class="bchan-card-slot" data-channel-card>
                  <article
                    class="bchan-card"
                    style="--bchan-enter-x:${enterX}px;--bchan-enter-scale:${enterScale};transition-delay:${delaySec}s"
                  >
                    <div class="bchan-card-glow" aria-hidden="true"></div>
                    <div class="bchan-card-top">
                      <span class="bchan-channel-id">
                        <span class="bchan-channel-icon" aria-hidden="true">${CHANNEL_ICONS[card.iconKey || card.key] || CHANNEL_ICONS.default}</span>
                        <span>${esc(card.label)}</span>
                      </span>
                    </div>
                    <div class="bchan-chat-preview">
                      ${(Array.isArray(card.messages) ? card.messages : [])
                        .map(
                          (m) => `
                            <div class="bchan-msg${m.reply ? ' bchan-msg--reply' : ''}">
                              <div class="bchan-msg-meta"><span>${esc(m.from)}</span><span>${esc(m.time)}</span></div>
                              <div>${esc(m.text)}</div>
                            </div>
                          `,
                        )
                        .join('')}
                    </div>
                    <div class="bchan-card-foot">
                      <p class="bchan-card-caption">${esc(card.caption)}</p>
                      ${card.badge ? `<span class="bchan-badge">${esc(card.badge)}</span>` : ''}
                    </div>
                  </article>
                </div>
              `;
            })
            .join('')}
        </div>
      </div>
    `;

    container.replaceChildren(section);

    // Apply bg/glow via CSSOM so caller strings cannot inject CSS declarations
    const cardEls = [...section.querySelectorAll('.bchan-card')];
    cardEls.forEach((el, idx) => {
      const c = cards[idx];
      if (typeof c?.bg === 'string') el.style.setProperty('--chan-bg', c.bg);
      if (typeof c?.glow === 'string') el.style.setProperty('--chan-glow', c.glow);
    });

    const scroller = section.querySelector('[data-rail-scroller]');
    const rail = section.querySelector('[data-rail]');
    const prevBtn = section.querySelector('[data-scroll-dir="-1"]');
    const nextBtn = section.querySelector('[data-scroll-dir="1"]');
    const reducedMq = window.matchMedia?.('(prefers-reduced-motion: reduce)');

    const updateButtons = () => {
      const maxScroll = Math.max(scroller.scrollWidth - scroller.clientWidth, 0);
      prevBtn.disabled = scroller.scrollLeft <= 1;
      nextBtn.disabled = scroller.scrollLeft >= maxScroll - 1;
    };

    const scrollStep = (dir) => {
      const firstCard = scroller.querySelector('[data-channel-card]');
      const step = firstCard ? firstCard.getBoundingClientRect().width + cardGapPx : scroller.clientWidth;
      const behavior = reducedMq?.matches ? 'auto' : 'smooth';
      scroller.scrollBy({ left: step * dir, behavior });
    };

    const onPrev = () => scrollStep(-1);
    const onNext = () => scrollStep(1);
    prevBtn.addEventListener('click', onPrev);
    nextBtn.addEventListener('click', onNext);
    scroller.addEventListener('scroll', updateButtons, { passive: true });
    window.addEventListener('resize', updateButtons);

    let resizeObs = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObs = new ResizeObserver(updateButtons);
      resizeObs.observe(scroller);
    }

    let io = null;
    let rafId = 0;
    const triggerEnter = () => {
      rafId = 0;
      rail.dataset.entered = 'true';
    };

    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        ([entry]) => {
          if (entry?.isIntersecting) {
            triggerEnter();
            io?.disconnect();
          }
        },
        { threshold: 0.2 },
      );
      io.observe(scroller);
    } else {
      rafId = requestAnimationFrame(triggerEnter);
    }

    updateButtons();

    const replayEntrance = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rail.dataset.entered = 'false';
      rail.offsetWidth;
      rafId = requestAnimationFrame(triggerEnter);
    };

    return {
      element: section,
      scrollNext: onNext,
      scrollPrev: onPrev,
      replayEntrance,
      destroy() {
        if (rafId) cancelAnimationFrame(rafId);
        prevBtn.removeEventListener('click', onPrev);
        nextBtn.removeEventListener('click', onNext);
        scroller.removeEventListener('scroll', updateButtons);
        window.removeEventListener('resize', updateButtons);
        resizeObs?.disconnect();
        io?.disconnect();
      },
    };
  }

  function defineBridgeChannelsElement(tagName = 'bridge-channels') {
    if (typeof customElements === 'undefined' || customElements.get(tagName)) return;
    class BridgeChannelsElement extends HTMLElement {
      connectedCallback() {
        if (this._instance) return;
        this._instance = mountBridgeChannels(this);
      }
      disconnectedCallback() {
        this._instance?.destroy();
        this._instance = null;
      }
    }
    customElements.define(tagName, BridgeChannelsElement);
  }

  kit.mountBridgeChannels = mountBridgeChannels;
  kit.defineBridgeChannelsElement = defineBridgeChannelsElement;
})(typeof globalThis !== 'undefined' ? globalThis : window);
