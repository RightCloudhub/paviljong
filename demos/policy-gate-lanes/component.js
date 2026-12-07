(function (root) {
  'use strict';
  const kit = (root.UIKit = root.UIKit || {});

  /**
   * Mounts the Policy Gate & Resilience Lanes 4-panel micro-animation showcase.
   */
  function mountPolicyGateLanes(container, options = {}) {
    let policy = options.initialPolicy === 'deny' ? 'deny' : 'allow';

    const rootEl = document.createElement('section');
    rootEl.className = 'ui-resilience-wrap';
    rootEl.setAttribute('aria-label', '权限闸门、故障自愈与版本轨道动效');

    rootEl.innerHTML = `
      <div class="ui-res-head">
        <h2>系统韧性与权限闸门动效集</h2>
        <p>四个纯 CSS 驱动的系统状态微交互面板，分别演示原子阶段提交、多版本并行轨道、隔离进程自愈与请求放行/拦截闸门。</p>
      </div>
      <div class="ui-res-grid">
        <article class="ui-res-card">
          <div class="ui-res-top">
            <h3>原子阶段提交</h3>
            <span style="font-family:var(--font-mono);font-size:11px;color:var(--pg-sage)">STAGE 1 → 3</span>
          </div>
          <div class="ui-res-stage">
            <div class="ui-atomic"><i></i><i></i><i></i></div>
          </div>
          <p class="ui-res-desc">三个阶段依次以描边态进入验证，全部通过后同步锁定为实心提交态，任一失败即整体回滚。</p>
        </article>

        <article class="ui-res-card">
          <div class="ui-res-top">
            <h3>双版本并行轨道</h3>
            <span style="font-family:var(--font-mono);font-size:11px;color:var(--pg-mute)">v1 · v2</span>
          </div>
          <div class="ui-res-stage">
            <div class="ui-lanes">
              <div class="ui-lane" data-v="v1"><i></i></div>
              <div class="ui-lane is-v2" data-v="v2"><i></i><i></i></div>
            </div>
          </div>
          <p class="ui-res-desc">旧版长任务沿原轨道平滑收尾，新请求自动切入新版轨道并行执行，互不阻塞。</p>
        </article>

        <article class="ui-res-card">
          <div class="ui-res-top">
            <h3>进程隔离与故障自愈</h3>
            <button type="button" class="ui-res-btn" data-replay-crash>重播故障</button>
          </div>
          <div class="ui-res-stage">
            <div class="ui-procs">
              <div class="ui-proc-node" title="正常节点 1"></div>
              <div class="ui-proc-node is-crash" data-crash-node title="异常隔离与重启节点"></div>
              <div class="ui-proc-node" title="正常节点 3"></div>
            </div>
          </div>
          <p class="ui-res-desc">异常进程在独立沙盒内抖动报错、缩容重启并恢复健康，相邻工作进程全程保持绿灯。</p>
        </article>

        <article class="ui-res-card">
          <div class="ui-res-top">
            <h3>请求与授权闸门</h3>
            <div style="display:flex;gap:4px">
              <button type="button" class="ui-res-btn" data-policy="allow" aria-pressed="${policy === 'allow'}">放行</button>
              <button type="button" class="ui-res-btn" data-policy="deny" aria-pressed="${policy === 'deny'}">拦截</button>
            </div>
          </div>
          <div class="ui-res-stage" data-gate-stage data-policy="${policy}">
            <div class="ui-gate-stage">
              <div class="ui-gate-track">
                <div class="ui-gate-packet"></div>
                <div class="ui-gate-barrier" data-gate-label>${policy === 'allow' ? 'ALLOW' : 'DENY'}</div>
                <div class="ui-gate-spark"></div>
              </div>
            </div>
          </div>
          <p class="ui-res-desc">申报需求不等于自动授权。切换「放行 / 拦截」实时观察请求包穿过策略闸门或触发拦截火花。</p>
        </article>
      </div>
    `;

    const gateStage = rootEl.querySelector('[data-gate-stage]');
    const gateLabel = rootEl.querySelector('[data-gate-label]');
    const crashNode = rootEl.querySelector('[data-crash-node]');

    function setPolicy(next) {
      policy = next === 'deny' ? 'deny' : 'allow';
      gateStage.dataset.policy = policy;
      gateLabel.textContent = policy === 'allow' ? 'ALLOW' : 'DENY';
      rootEl.querySelectorAll('[data-policy]').forEach(btn => {
        if (btn.classList.contains('ui-res-btn')) {
          btn.setAttribute('aria-pressed', String(btn.dataset.policy === policy));
        }
      });
    }

    function replayCrash() {
      crashNode.classList.remove('is-crash');
      crashNode.offsetWidth;
      crashNode.classList.add('is-crash');
    }

    rootEl.querySelectorAll('.ui-res-btn[data-policy]').forEach(btn => {
      btn.addEventListener('click', () => setPolicy(btn.dataset.policy));
    });
    rootEl.querySelector('[data-replay-crash]').addEventListener('click', replayCrash);

    container.replaceChildren(rootEl);

    return {
      element: rootEl,
      setPolicy,
      replayCrash,
      destroy() {
        rootEl.remove();
      },
    };
  }

  function definePolicyGateLanesElement(tagName = 'ui-policy-gate-lanes') {
    if (typeof customElements === 'undefined' || customElements.get(tagName)) return;
    customElements.define(tagName, class extends HTMLElement {
      connectedCallback() {
        if (this._instance) return;
        this._instance = mountPolicyGateLanes(this);
      }
      disconnectedCallback() {
        this._instance?.destroy();
        this._instance = null;
      }
    });
  }

  kit.mountPolicyGateLanes = mountPolicyGateLanes;
  kit.definePolicyGateLanesElement = definePolicyGateLanesElement;
})(typeof globalThis !== 'undefined' ? globalThis : window);
