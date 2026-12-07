(function (root) {
  'use strict';
  const kit = (root.UIKit = root.UIKit || {});

  const STATES = [
    { id: 'active', label: '运行中' },
    { id: 'sleep', label: '休眠中' },
    { id: 'wake', label: '唤醒同步' },
  ];

  const TASKS = [
    { name: '日志异常聚类与摘要', delay: '0s', ask: false, labels: { active: '执行中', sleep: '已挂起', wake: '加速同步' } },
    { name: '每日构建依赖健康检查', delay: '-3.2s', ask: false, labels: { active: '执行中', sleep: '已挂起', wake: '加速同步' } },
    { name: '发布前配置差异人工确认', delay: '-5.6s', ask: true, labels: { active: '待审批', sleep: '等待唤醒', wake: '待确认' } },
  ];

  const MESSAGES = [
    { who: '协调节点', to: '实现节点', badge: '主', color: '#111214', text: '拆分分页查询重构任务：实现节点负责游标逻辑，校验节点补充边界用例。' },
    { who: '检索节点', to: '实现节点', badge: '研', color: '#0ea5e9', text: '已定位 3 处旧版偏移量调用，相关约束已同步至共享上下文。' },
    { who: '实现节点', to: '协调节点', badge: '工', color: '#7c3aed', text: '已完成游标分页与空集兜底补丁，等待自动化测试验证。' },
    { who: '校验节点', to: '全员', badge: '验', color: '#10b981', report: true, text: '18/18 项回归用例通过，响应耗时下降 34%，可合入主线。' },
  ];

  /**
   * Mounts the Agent State Console & Turn Timeline component.
   */
  function mountAgentStateConsole(container, options = {}) {
    let state = STATES.some(s => s.id === options.initialState) ? options.initialState : 'active';
    let autoCycle = options.autoCycle !== false;
    let activeTurn = 5;
    const onStateChange = typeof options.onStateChange === 'function' ? options.onStateChange : null;

    const rootEl = document.createElement('section');
    rootEl.className = 'ui-console-wrap';
    rootEl.dataset.state = state;
    rootEl.setAttribute('aria-label', '运行态切换与任务进度面板');

    rootEl.innerHTML = `
      <div class="ui-console-card">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
          <div class="ui-state-tabs" role="group" aria-label="节点运行状态">
            ${STATES.map(s => `<button type="button" class="ui-state-tab" data-val="${s.id}" aria-pressed="${s.id === state}"><i></i>${s.label}</button>`).join('')}
          </div>
          <span style="font-size:12px;color:var(--ac-mute)" data-state-note></span>
        </div>

        <div class="ui-bot-stage">
          <div class="ui-bot-meta">
            <span>角色<b>后台工作节点</b></span>
            <span>目录<b>~/workspace/service</b></span>
            <span>并发<b>3 个任务</b></span>
          </div>
          <ul class="ui-works">
            ${TASKS.map(t => `
              <li class="ui-work-row">
                <span>${t.name}</span>
                <span class="ui-work-status${t.ask ? ' is-ask' : ''}" data-task-status></span>
                <i class="ui-work-rail" style="--d:${t.delay}" aria-hidden="true"></i>
              </li>
            `).join('')}
          </ul>
        </div>

        <div class="ui-mem-chips">
          <span class="ui-mem-chip">工作区索引<em>已加载</em></span>
          <span class="ui-mem-chip">上下文窗口<em>12.4k tokens</em></span>
          <span class="ui-mem-chip">安全沙盒<em>只读隔离</em></span>
        </div>
      </div>

      <div class="ui-console-card">
        <div class="ui-collab-head">
          <div>
            <b>多节点协作与检查点回溯</b>
            <span>消息流转与按轮次文件快照</span>
          </div>
          <div class="ui-crew-stack" aria-hidden="true">
            ${MESSAGES.map(m => `<span class="ui-crew-dot" style="background:${m.color}">${m.badge}</span>`).join('')}
          </div>
        </div>

        <ul class="ui-collab-feed">
          ${MESSAGES.map((m, idx) => `
            <li class="ui-collab-msg${m.report ? ' is-report' : ''}" style="--idx:${idx}">
              <span class="ui-crew-dot" style="background:${m.color};margin:0;width:28px;height:28px">${m.badge}</span>
              <div>
                <div class="ui-collab-who"><b>${m.who}</b><i>→</i><span>${m.to}</span></div>
                <div class="ui-collab-bub">${m.text}</div>
              </div>
            </li>
          `).join('')}
        </ul>

        <div class="ui-checkpoint-box">
          <div class="ui-checkpoint-head">
            <span>检查点时间轴 · 点击任意轮次回溯</span>
            <b data-turn-label>Turn 5 / 7</b>
          </div>
          <div class="ui-timeline-bars" role="group" aria-label="轮次检查点">
            ${Array.from({ length: 7 }, (_, i) => `<button type="button" class="ui-turn-bar${i < activeTurn ? ' is-filled' : ''}" data-turn="${i + 1}" aria-label="回溯到第 ${i + 1} 轮"></button>`).join('')}
          </div>
          <div class="ui-relay-row" aria-label="多端状态同步">
            <span class="ui-relay-node">桌面端</span>
            <em class="ui-relay-wire"></em>
            <span class="ui-relay-node is-hub">中枢网关</span>
            <em class="ui-relay-wire is-rev"></em>
            <span class="ui-relay-node">移动端</span>
          </div>
        </div>
      </div>
    `;

    const stateNote = rootEl.querySelector('[data-state-note]');
    const taskStatuses = [...rootEl.querySelectorAll('[data-task-status]')];
    const turnBars = [...rootEl.querySelectorAll('.ui-turn-bar')];
    const turnLabel = rootEl.querySelector('[data-turn-label]');

    function syncUI() {
      rootEl.dataset.state = state;
      rootEl.querySelectorAll('.ui-state-tab').forEach(btn => {
        btn.setAttribute('aria-pressed', String(btn.dataset.val === state));
      });
      stateNote.textContent =
        state === 'active' ? '进度条正常推进' :
        state === 'sleep' ? '低功耗挂起，任务暂停' :
        '唤醒提速同步中 (2.2s)';

      taskStatuses.forEach((el, idx) => {
        el.textContent = TASKS[idx].labels[state];
      });
    }

    function setState(nextState) {
      if (!STATES.some(s => s.id === nextState)) return;
      state = nextState;
      syncUI();
      onStateChange?.(state);
    }

    function setTurn(turn) {
      activeTurn = Math.max(1, Math.min(7, turn));
      turnBars.forEach((bar, i) => bar.classList.toggle('is-filled', i < activeTurn));
      turnLabel.textContent = `Turn ${activeTurn} / 7`;
    }

    rootEl.querySelectorAll('.ui-state-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        autoCycle = false;
        stopCycle();
        setState(btn.dataset.val);
      });
    });

    turnBars.forEach(bar => {
      bar.addEventListener('click', () => setTurn(Number(bar.dataset.turn)));
    });

    const reducedMotion = Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
    let cycleTimer = 0;
    const sequence = [['active', 5000], ['sleep', 3800], ['wake', 2600]];
    let seqIdx = 0;

    function stopCycle() {
      if (cycleTimer) clearTimeout(cycleTimer);
      cycleTimer = 0;
    }

    function scheduleNext() {
      if (!autoCycle || reducedMotion) return;
      stopCycle();
      const [, dur] = sequence[seqIdx];
      cycleTimer = window.setTimeout(() => {
        seqIdx = (seqIdx + 1) % sequence.length;
        setState(sequence[seqIdx][0]);
        scheduleNext();
      }, dur);
    }

    syncUI();
    scheduleNext();
    container.replaceChildren(rootEl);

    return {
      element: rootEl,
      setState,
      setTurn,
      setAutoCycle(next) {
        autoCycle = Boolean(next);
        if (autoCycle) scheduleNext();
        else stopCycle();
      },
      destroy() {
        stopCycle();
        rootEl.remove();
      },
    };
  }

  function defineAgentStateConsoleElement(tagName = 'ui-agent-state-console') {
    if (typeof customElements === 'undefined' || customElements.get(tagName)) return;
    customElements.define(tagName, class extends HTMLElement {
      connectedCallback() {
        if (this._instance) return;
        this._instance = mountAgentStateConsole(this, {
          autoCycle: this.getAttribute('autoplay') !== 'false',
        });
      }
      disconnectedCallback() {
        this._instance?.destroy();
        this._instance = null;
      }
    });
  }

  kit.mountAgentStateConsole = mountAgentStateConsole;
  kit.defineAgentStateConsoleElement = defineAgentStateConsoleElement;
})(typeof globalThis !== 'undefined' ? globalThis : window);
