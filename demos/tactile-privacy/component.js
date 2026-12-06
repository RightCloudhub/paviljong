(function (root) {
  'use strict';
  const kit = (root.CommaKit = root.CommaKit || {});
  const _scriptUrl = (typeof document !== 'undefined' && document.currentScript && document.currentScript.src) || (typeof location !== 'undefined' ? location.href : '');
// Reusable Privacy, Signature & Permissions component (chapter#yours)
const YOURS_TEMPLATE = "<section class=\"chapter\" id=\"yours\">\n        <h2 class=\"yo-h\">\n          把决定留在自己手里。<br /><span>签字、文件和应用权限。</span>\n        </h2>\n        <p class=\"sub\">\n          确认前先看清要签的文件，以及桌面助理<span class=\"nowrap\">能做什么。</span>\n        </p>\n        <div class=\"cols\">\n          <article>\n            <div class=\"tile t-white\">\n              <div class=\"art\">\n                <p class=\"yo-note\" role=\"status\">场地借用确认单 · 12 月 14 日</p>\n                <button\n                  class=\"yo-sign\"\n                  type=\"button\"\n                  aria-pressed=\"false\"\n                  aria-label=\"签署场地借用确认单\"\n                >\n                  <span>点击签名</span\n                  ><svg viewBox=\"0 0 312 112\" aria-hidden=\"true\">\n                    <path\n                      pathLength=\"1\"\n                      d=\"M2.0 96.0C4.2 95.0 10.6 93.6 15.5 89.7C20.4 85.8 26.4 79.3 31.7 72.5C37.0 65.7 42.6 56.8 47.2 49.0C51.8 41.2 56.1 32.3 59.1 25.5C62.1 18.7 64.1 12.2 65.0 8.3C65.9 4.4 65.5 2.0 64.5 2.0C63.5 2.0 61.1 4.4 58.7 8.3C56.3 12.2 53.0 18.7 50.2 25.5C47.5 32.3 44.2 41.2 42.2 49.0C40.2 56.8 38.5 65.7 38.1 72.5C37.7 79.3 38.1 85.8 39.8 89.7C41.4 93.6 45.4 95.3 48.0 96.0C50.6 96.7 52.7 95.2 55.2 93.9C57.7 92.6 60.6 90.3 63.0 88.0C65.4 85.7 67.8 82.7 69.7 80.0C71.6 77.3 73.2 74.3 74.3 72.0C75.4 69.7 76.0 67.4 76.2 66.1C76.4 64.8 76.0 64.0 75.4 64.0C74.9 64.0 73.8 64.8 72.9 66.1C72.0 67.4 70.7 69.7 69.8 72.0C68.9 74.3 68.0 77.3 67.7 80.0C67.4 82.7 67.3 85.7 67.8 88.0C68.3 90.3 69.2 92.6 70.6 93.9C72.0 95.2 74.0 96.0 76.0 96.0C78.0 96.0 80.3 95.3 82.5 94.1C84.7 92.9 87.1 91.0 89.3 89.0C91.5 87.0 93.7 84.3 95.4 82.0C97.1 79.7 98.5 77.0 99.5 75.0C100.5 73.0 101.1 71.1 101.3 69.9C101.5 68.7 101.2 68.0 100.8 68.0C100.3 68.0 99.4 68.7 98.6 69.9C97.8 71.1 96.8 73.0 96.1 75.0C95.4 77.0 94.7 79.7 94.4 82.0C94.1 84.3 94.0 87.0 94.5 89.0C95.0 91.0 95.8 92.9 97.1 94.1C98.3 95.3 100.0 96.0 102.0 96.0C104.0 96.0 106.7 95.2 109.2 93.9C111.7 92.6 114.6 90.3 117.0 88.0C119.4 85.7 121.8 82.7 123.7 80.0C125.6 77.3 127.2 74.3 128.3 72.0C129.4 69.7 130.0 67.4 130.2 66.1C130.4 64.8 129.9 64.0 129.4 64.0C128.9 64.0 127.8 64.8 126.9 66.1C126.0 67.4 124.7 69.7 123.8 72.0C122.9 74.3 122.0 77.3 121.7 80.0C121.4 82.7 121.3 85.7 121.8 88.0C122.3 90.3 123.2 92.6 124.6 93.9C126.0 95.2 127.3 96.4 130.0 96.0C132.7 95.6 136.7 94.2 140.6 91.3C144.5 88.4 149.1 83.5 153.2 78.5C157.3 73.5 161.7 66.8 165.2 61.0C168.7 55.2 171.9 48.5 174.2 43.5C176.5 38.5 178.1 33.6 178.8 30.7C179.5 27.8 179.2 26.0 178.4 26.0C177.6 26.0 175.8 27.8 174.1 30.7C172.3 33.6 169.9 38.5 167.9 43.5C165.9 48.5 163.6 55.2 162.2 61.0C160.8 66.8 159.7 73.5 159.5 78.5C159.3 83.5 159.9 88.4 161.3 91.3C162.7 94.2 165.9 95.5 168.0 96.0C170.1 96.5 171.7 95.4 173.7 94.3C175.7 93.2 178.0 91.4 180.1 89.5C182.2 87.6 184.3 85.2 186.0 83.0C187.7 80.8 189.3 78.4 190.5 76.5C191.7 74.6 192.6 72.8 193.2 71.7C193.8 70.6 193.9 70.0 193.9 70.0C193.9 70.0 193.5 70.6 193.2 71.7C192.9 72.8 192.3 74.6 191.9 76.5C191.5 78.4 191.1 80.8 191.0 83.0C190.9 85.2 191.0 87.6 191.4 89.5C191.8 91.4 192.6 93.4 193.7 94.3C194.8 95.2 193.3 96.4 198.0 95.0C202.7 93.6 212.3 88.2 222.0 86.0C231.7 83.8 243.3 82.2 256.0 82.0C268.7 81.8 291.0 84.5 298.0 85.0\"\n                    />\n                  </svg>\n                </button>\n              </div>\n            </div>\n            <p class=\"cap\"><b>先看，再签。</b> 文件备好后，由你签字确认。</p>\n          </article>\n          <article>\n            <div class=\"tile t-white\">\n              <div class=\"art yo-pc\" data-a=\"read\">\n                <div class=\"yo-scr\" aria-hidden=\"true\">\n                  <div class=\"yo-bar\"><i></i><span>本地文档</span></div>\n                  <div class=\"yo-rows\">\n                    <p>\n                      <svg class=\"yo-f\" viewBox=\"0 0 16 16\">\n                        <path\n                          d=\"M9 1.800H4.800A1.300 1.300 0 0 0 3.500 3.100v9.800a1.300 1.300 0 0 0 1.300 1.300h6.400a1.300 1.300 0 0 0 1.300-1.300V5.300zM9 1.800v3.500h3.500\"\n                        /></svg\n                      ><b>场地协议.pdf</b><em class=\"\">可读</em>\n                    </p>\n                    <p>\n                      <svg class=\"yo-f\" viewBox=\"0 0 16 16\">\n                        <path\n                          d=\"M1.800 12V4.300A1.300 1.300 0 0 1 3.100 3h2.700l1.400 1.600h5.700a1.300 1.300 0 0 1 1.300 1.300V12a1.300 1.300 0 0 1-1.300 1.300H3.100A1.300 1.300 0 0 1 1.800 12z\"\n                        /></svg\n                      ><b>报销单</b><em class=\"yo-full\">已修改</em>\n                    </p>\n                    <p>\n                      <svg class=\"yo-f\" viewBox=\"0 0 16 16\">\n                        <path\n                          d=\"M1.800 12V4.300A1.300 1.300 0 0 1 3.100 3h2.700l1.400 1.600h5.700a1.300 1.300 0 0 1 1.300 1.300V12a1.300 1.300 0 0 1-1.300 1.300H3.100A1.300 1.300 0 0 1 1.800 12z\"\n                        /></svg\n                      ><b>旅行照片</b><em class=\"\"></em>\n                    </p>\n                  </div>\n                </div>\n                <p class=\"yo-say\" role=\"status\">桌面助理只能读取文件</p>\n                <div class=\"yo-seg\" role=\"radiogroup\" aria-label=\"本地电脑访问权限\">\n                  <i aria-hidden=\"true\"></i\n                  ><button\n                    type=\"button\"\n                    role=\"radio\"\n                    aria-checked=\"false\"\n                    tabindex=\"-1\"\n                    data-v=\"off\"\n                  >\n                    关闭</button\n                  ><button\n                    type=\"button\"\n                    role=\"radio\"\n                    aria-checked=\"true\"\n                    tabindex=\"0\"\n                    data-v=\"read\"\n                  >\n                    只读</button\n                  ><button\n                    type=\"button\"\n                    role=\"radio\"\n                    aria-checked=\"false\"\n                    tabindex=\"-1\"\n                    data-v=\"full\"\n                  >\n                    完整\n                  </button>\n                </div>\n              </div>\n            </div>\n            <p class=\"cap\"><b>文件访问。</b>需要编辑时再<span class=\"nowrap\">开放权限。</span></p>\n          </article>\n          <article>\n            <div class=\"tile t-white\">\n              <div class=\"art\">\n                <div class=\"yo-apps\">\n                  <button data-app=\"Gmail\" type=\"button\" role=\"switch\" aria-checked=\"true\">\n                    <svg viewBox=\"0 0 16 16\" fill=\"none\">\n                      <path\n                        d=\"M2.375 5.9375V11.2812C2.375 11.9062 2.6875 12.2188 3.3125 12.2188H4.9375V5.9375\"\n                        fill=\"#4285F4\"\n                      />\n                      <path\n                        d=\"M11.0625 5.9375V12.2188H12.6875C13.3125 12.2188 13.625 11.9062 13.625 11.2812V5.9375\"\n                        fill=\"#34A853\"\n                      />\n                      <path\n                        d=\"M10.9375 7.96875V4.65625L11.8125 4C12.5625 3.4375 13.625 4.0625 13.625 4.9375V5.9375\"\n                        fill=\"#FBBC04\"\n                      />\n                      <path\n                        d=\"M4.8125 7.78125V4.46875L8 6.875L11.0625 4.5625V7.875L8 10.1875\"\n                        fill=\"#EA4335\"\n                      />\n                      <path\n                        d=\"M2.375 5.9375V4.9375C2.375 4.03125 3.4375 3.4375 4.1875 4L4.9375 4.5625V7.875\"\n                        fill=\"#C5221F\"\n                      /></svg\n                    ><b>邮件</b\n                    ><u></u></button\n                  ><button type=\"button\" role=\"switch\" aria-checked=\"true\">\n                    <svg viewBox=\"0 0 24 24\" fill=\"none\">\n                      <path\n                        d=\"M9.21133 14.6139C8.85625 14.3748 8.61367 14.0267 8.47656 13.5627L9.29922 13.2252C9.37305 13.5099 9.50312 13.7279 9.68945 13.8861C9.87578 14.0408 10.1008 14.1182 10.3609 14.1182C10.6281 14.1182 10.8602 14.0373 11.0535 13.8721C11.2469 13.7068 11.3453 13.4994 11.3453 13.2463C11.3453 12.9896 11.2434 12.7787 11.0395 12.6135C10.8355 12.4517 10.5789 12.3674 10.273 12.3674H9.79844V11.5553H10.2238C10.4875 11.5553 10.709 11.4849 10.8883 11.3408C11.0676 11.2002 11.159 11.0033 11.159 10.7572C11.159 10.5357 11.0781 10.3599 10.9164 10.2299C10.7547 10.0998 10.5508 10.033 10.3047 10.033C10.0621 10.033 9.87227 10.0963 9.72813 10.2264C9.5875 10.3564 9.48203 10.5146 9.41875 10.701L8.60664 10.3635C8.71563 10.0576 8.9125 9.7869 9.20078 9.55487C9.49258 9.32284 9.86172 9.20331 10.3117 9.20331C10.6457 9.20331 10.9445 9.26659 11.2082 9.39667C11.4719 9.52675 11.6828 9.70604 11.834 9.93104C11.9852 10.1596 12.059 10.4162 12.059 10.701C12.059 10.9928 11.9887 11.2353 11.848 11.4392C11.7074 11.6396 11.5352 11.7943 11.3313 11.9033V11.9525C11.5984 12.065 11.8199 12.2373 11.9922 12.4693C12.1645 12.7014 12.2488 12.9756 12.2488 13.299C12.2488 13.6224 12.168 13.9072 12.0027 14.1603C11.841 14.4135 11.6125 14.6103 11.3277 14.7545C11.0395 14.8986 10.716 14.9724 10.3574 14.9724C9.94961 14.9724 9.56641 14.8529 9.21133 14.6139ZM14.2527 10.5357L13.3563 11.1896L12.9062 10.5041L14.5234 9.3369H15.1457V14.8459H14.2562V10.5357H14.2527Z\"\n                        fill=\"#1A73E8\"\n                      />\n                      <path\n                        d=\"M16.7383 20.9982L20.9992 16.7373L18.8688 15.7881L16.7383 16.7373L15.7891 18.8678L16.7383 20.9982Z\"\n                        fill=\"#EA4335\"\n                      />\n                      <path\n                        d=\"M6.3125 18.8678L7.2582 20.9982H16.7328V16.7373H7.2582L6.3125 18.8678Z\"\n                        fill=\"#34A853\"\n                      />\n                      <path\n                        d=\"M4.42383 2.99823C3.63633 2.99823 3 3.63456 3 4.42206V16.7373L5.13047 17.683L7.26094 16.7373V7.26268H16.7391L17.6848 5.13221L16.7391 2.99823H4.42383Z\"\n                        fill=\"#4285F4\"\n                      />\n                      <path\n                        d=\"M3 16.7373V19.5779C3 20.3619 3.63633 20.9982 4.42031 20.9982H7.26094V16.7373H3Z\"\n                        fill=\"#188038\"\n                      />\n                      <path\n                        d=\"M16.7422 7.26272V16.7373H21.0066V7.26272L18.8762 6.31702L16.7422 7.26272Z\"\n                        fill=\"#FBBC04\"\n                      />\n                      <path\n                        d=\"M21.0031 7.26271V4.42208C21.0031 3.6381 20.3668 3.00177 19.5828 3.00177H16.7422V7.26622H21.0031V7.26271Z\"\n                        fill=\"#1967D2\"\n                      /></svg\n                    ><b>日历</b><u></u></button\n                  ><button type=\"button\" role=\"switch\" aria-checked=\"true\">\n                    <svg viewBox=\"0 0 13.9973 12.5025\" fill=\"none\">\n                      <path\n                        d=\"M1.05782 10.7148L1.67556 11.7809C1.80403 12.005 1.98716 12.1827 2.20583 12.3111L4.40893 8.49535H0C0 8.74409 0.0628676 8.99282 0.191336 9.21696L1.05782 10.7148Z\"\n                        fill=\"#0066DA\"\n                      />\n                      <path\n                        d=\"M6.99744 4.00713L4.79434 0.191336C4.5784 0.319805 4.39253 0.494741 4.26406 0.721611L0.191336 7.77372C0.065601 7.99239 0 8.24112 0 8.49533H4.40893L6.99744 4.00713Z\"\n                        fill=\"#00AC47\"\n                      />\n                      <path\n                        d=\"M11.7914 12.3111C12.0074 12.1827 12.1932 12.0077 12.3217 11.7809L12.5786 11.3408L13.8059 9.21696C13.9344 8.99282 13.9973 8.74409 13.9973 8.49535H9.5856L10.5231 10.3376L11.7914 12.3111Z\"\n                        fill=\"#EA4335\"\n                      />\n                      <path\n                        d=\"M6.99675 4.00713L9.19985 0.191336C8.98392 0.0628676 8.73518 0 8.47824 0H5.51527C5.25833 0 5.00959 0.0710677 4.79365 0.191336L6.99675 4.00713Z\"\n                        fill=\"#00832D\"\n                      />\n                      <path\n                        d=\"M9.58663 8.49535H4.40962L2.20378 12.3111C2.41972 12.4396 2.66846 12.5025 2.92539 12.5025H11.0708C11.3278 12.5025 11.5765 12.4314 11.7925 12.3111L9.58663 8.49535Z\"\n                        fill=\"#2684FC\"\n                      />\n                      <path\n                        d=\"M11.7672 4.24766L9.73081 0.721611C9.60234 0.497474 9.41921 0.319805 9.20054 0.191336L6.99744 4.00713L9.58594 8.49533H13.9867C13.9867 8.24659 13.9238 7.99785 13.7953 7.77372L11.7672 4.24766Z\"\n                        fill=\"#FFBA00\"\n                      /></svg\n                    ><b>云盘</b><u></u></button\n                  ><button data-app=\"Slack\" type=\"button\" role=\"switch\" aria-checked=\"true\">\n                    <svg viewBox=\"0 0 24 24\" fill=\"none\">\n                      <path\n                        d=\"M6.36125 14.5772C6.36125 15.7106 5.44597 16.6266 4.3135 16.6266C3.18104 16.6266 2.26576 15.7106 2.26576 14.5772C2.26576 13.4439 3.18104 12.5279 4.3135 12.5279H6.36125V14.5772ZM7.38512 14.5772C7.38512 13.4439 8.3004 12.5279 9.43286 12.5279C10.5653 12.5279 11.4806 13.4439 11.4806 14.5772V19.7006C11.4806 20.834 10.5653 21.75 9.43286 21.75C8.3004 21.75 7.38512 20.834 7.38512 19.7006V14.5772Z\"\n                        fill=\"#E01E5A\"\n                      />\n                      <path\n                        d=\"M9.43262 6.34872C8.30016 6.34872 7.38488 5.43272 7.38488 4.29936C7.38488 3.166 8.30016 2.25 9.43262 2.25C10.5651 2.25 11.4804 3.166 11.4804 4.29936V6.34872H9.43262ZM9.43262 7.38893C10.5651 7.38893 11.4804 8.30493 11.4804 9.43829C11.4804 10.5717 10.5651 11.4877 9.43262 11.4877H4.29775C3.16528 11.4877 2.25 10.5717 2.25 9.43829C2.25 8.30493 3.16528 7.38893 4.29775 7.38893H9.43262Z\"\n                        fill=\"#36C5F1\"\n                      />\n                      <path\n                        d=\"M17.639 9.43829C17.639 8.30493 18.5543 7.38893 19.6867 7.38893C20.8192 7.38893 21.7345 8.30493 21.7345 9.43829C21.7345 10.5717 20.8192 11.4877 19.6867 11.4877H17.639V9.43829ZM16.6151 9.43829C16.6151 10.5717 15.6998 11.4877 14.5674 11.4877C13.4349 11.4877 12.5196 10.5717 12.5196 9.43829V4.29936C12.5196 3.166 13.4349 2.25 14.5674 2.25C15.6998 2.25 16.6151 3.166 16.6151 4.29936V9.43829Z\"\n                        fill=\"#2FB67C\"\n                      />\n                      <path\n                        d=\"M14.5674 17.6513C15.6998 17.6513 16.6151 18.5673 16.6151 19.7006C16.6151 20.834 15.6998 21.75 14.5674 21.75C13.4349 21.75 12.5196 20.834 12.5196 19.7006V17.6513H14.5674ZM14.5674 16.6266C13.4349 16.6266 12.5196 15.7106 12.5196 14.5772C12.5196 13.4439 13.4349 12.5279 14.5674 12.5279H19.7023C20.8347 12.5279 21.75 13.4439 21.75 14.5772C21.75 15.7106 20.8347 16.6266 19.7023 16.6266H14.5674Z\"\n                        fill=\"#ECB22D\"\n                      /></svg\n                    ><b>团队消息</b\n                    ><u></u>\n                  </button>\n                </div>\n              </div>\n            </div>\n            <p class=\"cap\">\n              <b>连接管理。</b>按需启用应用连接，也可随时<span class=\"nowrap\">断开。</span>\n            </p>\n          </article>\n        </div>\n        <p class=\"yo-open\">\n          试着切换权限和连接，看看界面如何<span class=\"nowrap\">反馈变化。</span>\n        </p>\n      </section>";

const ACCESS_LABELS = {
  off: '桌面助理无法访问本机文件',
  read: '桌面助理只能读取文件',
  full: '桌面助理可修改文件并运行命令',
};

/**
 * Mounts the Privacy & Control (Yours) component.
 */
function mountCommaYours(container, options = {}) {
  const {
    title,
    subtitle,
    initialAccess = 'read', // 'off' | 'read' | 'full'
    onSign = null,
    onAccessChange = null,
    onAppToggle = null,
  } = options;

  container.classList.add('home-toc');
  container.innerHTML = YOURS_TEMPLATE;

  const section = container.querySelector('#yours');
  if (title !== undefined) section.querySelector('h2').innerHTML = title;
  if (subtitle !== undefined) section.querySelector('.sub').innerHTML = subtitle;

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const note = section.querySelector('.yo-note');
  const signBtn = section.querySelector('.yo-sign');
  let signTimer = 0;

  if (note && signBtn) {
    const defaultNote = note.textContent ?? '';
    signBtn.addEventListener('click', () => {
      const signed = signBtn.getAttribute('aria-pressed') !== 'true';
      signBtn.setAttribute('aria-pressed', String(signed));
      signBtn.setAttribute('aria-label', signed ? '已签署，点击清除签名' : '签署场地借用确认单');
      clearTimeout(signTimer);
      signTimer = window.setTimeout(() => {
        note.textContent = signed ? '场地借用确认单已签署' : defaultNote;
        if (!reducedMotion) note.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250, easing: 'ease-out' });
      }, signed && !reducedMotion ? 560 : 0);
      if (typeof onSign === 'function') onSign(signed);
    });
  }

  const pc = section.querySelector('.yo-pc');
  const say = section.querySelector('.yo-say');
  const segBtns = [...section.querySelectorAll('.yo-seg button')];

  const setAccess = (btn, focus = false) => {
    const v = btn?.dataset.v;
    if (!v || !pc || !say || pc.dataset.a === v) return;
    pc.dataset.a = v;
    say.textContent = ACCESS_LABELS[v] ?? '';
    if (focus) btn.focus();
    for (const b of segBtns) {
      const active = b === btn;
      b.setAttribute('aria-checked', String(active));
      b.tabIndex = active ? 0 : -1;
    }
    if (!reducedMotion) say.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250, easing: 'ease-out' });
    if (typeof onAccessChange === 'function') onAccessChange(v);
  };

  if (pc && say && segBtns.length === 3) {
    const initBtn = segBtns.find(b => b.dataset.v === initialAccess);
    if (initBtn) setAccess(initBtn, false);

    segBtns.forEach((btn, idx) => {
      btn.addEventListener('click', () => setAccess(btn, false));
      btn.addEventListener('keydown', e => {
        const dir = (e.key === 'ArrowRight' || e.key === 'ArrowDown') ? 1 : (e.key === 'ArrowLeft' || e.key === 'ArrowUp') ? -1 : 0;
        if (!dir) return;
        e.preventDefault();
        const next = segBtns[(idx + dir + segBtns.length) % segBtns.length];
        if (next) setAccess(next, true);
      });
    });
  }

  for (const appBtn of section.querySelectorAll('.yo-apps button')) {
    appBtn.addEventListener('click', () => {
      const checked = appBtn.getAttribute('aria-checked') !== 'true';
      appBtn.setAttribute('aria-checked', String(checked));
      if (typeof onAppToggle === 'function') onAppToggle(appBtn.dataset.app ?? appBtn.textContent?.trim(), checked);
    });
  }

  const defaultNote = note?.textContent ?? '';
  const defaultApps = [...section.querySelectorAll('.yo-apps button')].map(b => [b, b.getAttribute('aria-checked')]);

  return {
    element: section,
    setAccess(level) {
      const btn = segBtns.find(b => b.dataset.v === level);
      if (btn) setAccess(btn, false);
    },
    reset() {
      clearTimeout(signTimer);
      if (signBtn && note) {
        signBtn.setAttribute('aria-pressed', 'false');
        signBtn.setAttribute('aria-label', '签署场地借用确认单');
        note.textContent = defaultNote;
      }
      const initBtn = segBtns.find(b => b.dataset.v === initialAccess);
      if (initBtn) setAccess(initBtn, false);
      for (const [btn, state] of defaultApps) {
        if (state !== null) btn.setAttribute('aria-checked', state);
      }
    },
    destroy() {
      clearTimeout(signTimer);
    },
  };
}

function defineCommaYoursElement(tagName = 'comma-yours') {
  if (typeof customElements === 'undefined' || customElements.get(tagName)) return;
  class CommaYoursElement extends HTMLElement {
    connectedCallback() {
      if (this._instance) return;
      const initialAccess = this.getAttribute('access') || 'read';
      this._instance = mountCommaYours(this, { initialAccess });
    }
    disconnectedCallback() {
      this._instance?.destroy();
      this._instance = null;
    }
  }
  customElements.define(tagName, CommaYoursElement);
}

  kit.mountCommaYours = mountCommaYours;
  kit.defineCommaYoursElement = defineCommaYoursElement;
})(typeof globalThis !== 'undefined' ? globalThis : window);
