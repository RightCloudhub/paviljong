(function (root) {
  'use strict';
  const kit = (root.BridgeKit = root.BridgeKit || {});

  const DEFAULT_FAQ_ITEMS = [
    {
      question: 'What is Bridge?',
      answer:
        'Bridge is a personal AI agent that can work across your apps, browser, desktop, cloud tools, and messages. You tell it what you want; it figures out the tools, steps, and follow-ups needed to get the work done.',
    },
    {
      question: 'What can I actually ask Bridge to do?',
      answer:
        'You can ask Bridge to build and ship small apps, operate internal tools, check dashboards, summarize progress in Slack, monitor tasks, prepare reports, run approved workflows, or recreate a tool you saw elsewhere.',
    },
    {
      question: 'Do I need to configure API keys, tokens, servers, or deployments?',
      answer:
        'No. Bridge hides that complexity. Its agent team can handle environment setup, credentials, storage, AI providers, deployment, and validation, so non-technical users can use advanced AI workflows without becoming engineers.',
    },
    {
      question: 'Can Bridge work with tools that do not have APIs?',
      answer:
        'Yes. Bridge can use software through the interface, like a human: reading screens, clicking buttons, filling forms, checking results, and adapting when the tool is old, custom, or API-less.',
    },
    {
      question: 'How do I know Bridge will not break my computer or delete important things?',
      answer:
        'Bridge is designed with permission boundaries, safeguards, and rollback in mind. Sensitive or irreversible actions can require approval, and local operations can run in a protected local VM/sandbox with backup and recovery.',
    },
    {
      question: 'Why does Bridge use multiple agents and models instead of one model?',
      answer:
        'Different tasks need different tradeoffs: speed, reasoning depth, safety review, UI understanding, coding, and validation. Bridge coordinates specialized agents so work can happen faster, in parallel, and with better checks.',
    },
  ];

  const DEFAULT_FOOTER_COLUMNS = [
    {
      heading: 'Resources',
      links: [
        { label: 'Download', href: '#download' },
        { label: 'Blog', href: '#blog' },
        { label: 'Pricing', href: '#pricing' },
      ],
    },
    {
      heading: 'Social',
      links: [
        { label: 'Twitter', href: '#twitter' },
        { label: 'Discord', href: '#discord' },
      ],
    },
    {
      heading: 'Legal',
      links: [
        { label: 'Terms of Service', href: '#terms' },
        { label: 'Privacy Policy', href: '#privacy' },
        { label: 'Security', href: '#security' },
        { label: 'Data Use Policy', href: '#data-use' },
      ],
    },
  ];

  /**
   * Mounts Bridge FAQ Accordion (split / stacked) + Section 7 Cobalt CTA Panel & Wordmark Footer.
   */
  function mountBridgeFooter(container, options = {}) {
    const {
      faqTitle = 'Frequently Asked Questions',
      faqLayout = 'split',
      items = DEFAULT_FAQ_ITEMS,
      ctaLines = ['Bridge Intent', 'and Done.'],
      footerColumns = DEFAULT_FOOTER_COLUMNS,
      showFaq = true,
      onWaitlistSubmit = null,
    } = options;

    const esc = kit.escapeHtml;
    const safeUrl = kit.safeHref || ((u) => u);
    const faqHeadingId = kit.nextUid ? kit.nextUid('bfoot-faq-heading') : 'bfoot-faq-heading';
    const waitlistId = kit.nextUid ? kit.nextUid('bridge-final-waitlist') : 'bridge-final-waitlist';
    const answerPrefix = kit.nextUid ? kit.nextUid('bfoot-answer') : 'bfoot-answer';
    const rootEl = document.createElement('div');
    rootEl.className = 'bfoot-root';

    const faqHtml = showFaq
      ? `
        <section class="bfoot-faq" data-faq data-layout="${esc(faqLayout)}" aria-labelledby="${esc(faqHeadingId)}">
          <div class="bfoot-faq-inner">
            <h2 id="${esc(faqHeadingId)}" class="bfoot-faq-title">${esc(faqTitle)}</h2>
            <div class="bfoot-faq-list">
              ${items
                .map(
                  (item, idx) => `
                    <div class="bfoot-faq-item" data-faq-item="${idx}" data-open="${idx === 0 ? 'true' : 'false'}">
                      <button type="button" class="bfoot-faq-trigger" data-faq-btn="${idx}" aria-expanded="${idx === 0 ? 'true' : 'false'}" aria-controls="${esc(answerPrefix)}-${idx}">
                        <span class="bfoot-faq-q">${esc(item.question)}</span>
                        <svg class="bfoot-faq-plus" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true">
                          <line x1="12" y1="6" x2="12" y2="18"/>
                          <line x1="6" y1="12" x2="18" y2="12"/>
                        </svg>
                      </button>
                      <div class="bfoot-faq-answer-grid" id="${esc(answerPrefix)}-${idx}"${idx === 0 ? '' : ' inert'}>
                        <div class="bfoot-faq-answer-clip">
                          <p class="bfoot-faq-answer">${esc(item.answer)}</p>
                        </div>
                      </div>
                    </div>
                  `,
                )
                .join('')}
            </div>
          </div>
        </section>
      `
      : '';

    rootEl.innerHTML = `
      ${faqHtml}
      <section class="bfoot-s7-wrap" aria-label="加入候补与页脚">
        <div class="bfoot-s7-panel">
          <div class="bfoot-s7-cta">
            <h2 class="bfoot-s7-heading">
              ${ctaLines.map((line) => `<span>${esc(line)}</span>`).join('')}
            </h2>
            <div class="bfoot-s7-form">
              ${kit.createWaitlistFormHtml({ id: waitlistId, inverted: true })}
            </div>
          </div>

          <footer class="bfoot-s7-footer">
            <a href="#top" class="bfoot-s7-logo" aria-label="Bridge Home">
              ${kit.BRIDGE_BRAND_MARK_SVG}
              <span>Bridge</span>
            </a>

            <nav class="bfoot-s7-nav" aria-label="Footer">
              ${footerColumns
                .map(
                  (col) => `
                    <div class="bfoot-s7-col">
                      <h3>${esc(col.heading)}</h3>
                      <ul>
                        ${(Array.isArray(col.links) ? col.links : []).map((l) => `<li><a href="${esc(safeUrl(l.href))}">${esc(l.label)}</a></li>`).join('')}
                      </ul>
                    </div>
                  `,
                )
                .join('')}
            </nav>
          </footer>

          <div class="bfoot-wordmark" aria-hidden="true">
            ${kit.BRIDGE_WORDMARK_SVG}
          </div>
        </div>
      </section>
    `;

    container.replaceChildren(rootEl);

    const faqSection = rootEl.querySelector('[data-faq]');
    const faqItems = [...rootEl.querySelectorAll('[data-faq-item]')];
    let openIndex = faqItems.length > 0 ? 0 : null;

    const setOpenIndex = (nextIdx) => {
      openIndex = nextIdx;
      faqItems.forEach((el, idx) => {
        const isOpen = idx === openIndex;
        el.dataset.open = String(isOpen);
        el.querySelector('[data-faq-btn]')?.setAttribute('aria-expanded', String(isOpen));
        const panel = el.querySelector('.bfoot-faq-answer-grid');
        if (panel) panel.inert = !isOpen;
      });
    };

    const onFaqClick = (e) => {
      const btn = e.target.closest('[data-faq-btn]');
      if (!btn) return;
      const idx = Number(btn.dataset.faqBtn);
      setOpenIndex(openIndex === idx ? null : idx);
    };

    faqSection?.addEventListener('click', onFaqClick);

    const unbindForm = kit.bindWaitlistForm(
      rootEl.querySelector('[data-bridge-waitlist]'),
      onWaitlistSubmit,
    );

    const setLayout = (layout) => {
      if (faqSection) faqSection.dataset.layout = layout === 'stacked' ? 'stacked' : 'split';
    };

    return {
      element: rootEl,
      setOpenIndex,
      setLayout,
      toggleLayout() {
        const next = faqSection?.dataset.layout === 'split' ? 'stacked' : 'split';
        setLayout(next);
        return next;
      },
      destroy() {
        faqSection?.removeEventListener('click', onFaqClick);
        unbindForm();
      },
    };
  }

  function defineBridgeFooterElement(tagName = 'bridge-footer') {
    if (typeof customElements === 'undefined' || customElements.get(tagName)) return;
    class BridgeFooterElement extends HTMLElement {
      connectedCallback() {
        if (this._instance) return;
        this._instance = mountBridgeFooter(this, {
          faqLayout: this.getAttribute('faq-layout') || 'split',
          showFaq: this.getAttribute('show-faq') !== 'false',
        });
      }
      disconnectedCallback() {
        this._instance?.destroy();
        this._instance = null;
      }
    }
    customElements.define(tagName, BridgeFooterElement);
  }

  kit.mountBridgeFooter = mountBridgeFooter;
  kit.defineBridgeFooterElement = defineBridgeFooterElement;
})(typeof globalThis !== 'undefined' ? globalThis : window);
