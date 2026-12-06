(function (root) {
  'use strict';
  const kit = (root.CommaKit = root.CommaKit || {});
  const _scriptUrl = (typeof document !== 'undefined' && document.currentScript && document.currentScript.src) || (typeof location !== 'undefined' ? location.href : '');
const CASES_TEMPLATE = "<section class=\"chapter\" id=\"cases\">\n        \n        <h2>智能助手的<span class=\"nowrap\">日常场景</span></h2>\n        <p class=\"sub\">\n          从记下用餐偏好到核对商品价格，常用信息一眼就能<span class=\"nowrap\">找到。</span>\n        </p>\n        <div class=\"bento\">\n          <div id=\"knows\">\n            <article class=\"cell b-usual t-soft\">\n              <p class=\"cap\">\n                <b>记下用餐偏好</b> 下次订座时，会带上常选的座位和同行人的<span class=\"nowrap\">饮食备注。</span>\n              </p>\n              <div class=\"tile\">\n                <div class=\"art kn-usual\">\n                  <p class=\"kn-say\">\n                    <svg class=\"kn-from\" viewBox=\"0 0 64 64\" aria-hidden=\"true\">\n                      <use href=\"#app-telegram\" /></svg\n                    >周五订一桌，照上次\n                  </p>\n                  <div class=\"kn-card\">\n                    <p class=\"kn-sub\">\n                      和小林吃晚饭<span class=\"kn-to\"\n                        ><svg\n                          class=\"kn-l\"\n                          viewBox=\"0 0 24 24\"\n                          fill=\"none\"\n                          aria-hidden=\"true\"\n                        >\n                          <path\n                            d=\"M9.21133 14.6139C8.85625 14.3748 8.61367 14.0267 8.47656 13.5627L9.29922 13.2252C9.37305 13.5099 9.50312 13.7279 9.68945 13.8861C9.87578 14.0408 10.1008 14.1182 10.3609 14.1182C10.6281 14.1182 10.8602 14.0373 11.0535 13.8721C11.2469 13.7068 11.3453 13.4994 11.3453 13.2463C11.3453 12.9896 11.2434 12.7787 11.0395 12.6135C10.8355 12.4517 10.5789 12.3674 10.273 12.3674H9.79844V11.5553H10.2238C10.4875 11.5553 10.709 11.4849 10.8883 11.3408C11.0676 11.2002 11.159 11.0033 11.159 10.7572C11.159 10.5357 11.0781 10.3599 10.9164 10.2299C10.7547 10.0998 10.5508 10.033 10.3047 10.033C10.0621 10.033 9.87227 10.0963 9.72813 10.2264C9.5875 10.3564 9.48203 10.5146 9.41875 10.701L8.60664 10.3635C8.71563 10.0576 8.9125 9.7869 9.20078 9.55487C9.49258 9.32284 9.86172 9.20331 10.3117 9.20331C10.6457 9.20331 10.9445 9.26659 11.2082 9.39667C11.4719 9.52675 11.6828 9.70604 11.834 9.93104C11.9852 10.1596 12.059 10.4162 12.059 10.701C12.059 10.9928 11.9887 11.2353 11.848 11.4392C11.7074 11.6396 11.5352 11.7943 11.3313 11.9033V11.9525C11.5984 12.065 11.8199 12.2373 11.9922 12.4693C12.1645 12.7014 12.2488 12.9756 12.2488 13.299C12.2488 13.6224 12.168 13.9072 12.0027 14.1603C11.841 14.4135 11.6125 14.6103 11.3277 14.7545C11.0395 14.8986 10.716 14.9724 10.3574 14.9724C9.94961 14.9724 9.56641 14.8529 9.21133 14.6139ZM14.2527 10.5357L13.3563 11.1896L12.9062 10.5041L14.5234 9.3369H15.1457V14.8459H14.2562V10.5357H14.2527Z\"\n                            fill=\"#1A73E8\"\n                          />\n                          <path\n                            d=\"M16.7383 20.9982L20.9992 16.7373L18.8688 15.7881L16.7383 16.7373L15.7891 18.8678L16.7383 20.9982Z\"\n                            fill=\"#EA4335\"\n                          />\n                          <path\n                            d=\"M6.3125 18.8678L7.2582 20.9982H16.7328V16.7373H7.2582L6.3125 18.8678Z\"\n                            fill=\"#34A853\"\n                          />\n                          <path\n                            d=\"M4.42383 2.99823C3.63633 2.99823 3 3.63456 3 4.42206V16.7373L5.13047 17.683L7.26094 16.7373V7.26268H16.7391L17.6848 5.13221L16.7391 2.99823H4.42383Z\"\n                            fill=\"#4285F4\"\n                          />\n                          <path\n                            d=\"M3 16.7373V19.5779C3 20.3619 3.63633 20.9982 4.42031 20.9982H7.26094V16.7373H3Z\"\n                            fill=\"#188038\"\n                          />\n                          <path\n                            d=\"M16.7422 7.26272V16.7373H21.0066V7.26272L18.8762 6.31702L16.7422 7.26272Z\"\n                            fill=\"#FBBC04\"\n                          />\n                          <path\n                            d=\"M21.0031 7.26271V4.42208C21.0031 3.6381 20.3668 3.00177 19.5828 3.00177H16.7422V7.26622H21.0031V7.26271Z\"\n                            fill=\"#1967D2\"\n                          /></svg\n                        ><svg class=\"kn-l\" viewBox=\"0 0 24 24\" aria-hidden=\"true\">\n                          <use href=\"#app-imessage\" /></svg\n                      ></span>\n                    </p>\n                    <p class=\"kn-big\">周五 7:30</p>\n                    <dl>\n                      <div>\n                        <dt>座位偏好</dt>\n                        <dd>靠窗</dd>\n                      </div>\n                      <div>\n                        <dt>小林</dt>\n                        <dd>花生过敏</dd>\n                      </div>\n                    </dl>\n                  </div>\n                </div>\n              </div>\n            </article>\n          </div>\n          <div id=\"ask\">\n            <article class=\"cell b-pay t-soft\">\n              <p class=\"cap\">\n                <b>先比价，再确认</b> 同款商品列出两家报价，确认后再<span class=\"nowrap\">下单。</span>\n              </p>\n              <div class=\"tile ask-pay\">\n                <div class=\"art\">\n                  <div class=\"ask-sheet\" aria-hidden=\"true\">\n                    <svg class=\"ask-app\" viewBox=\"0 0 64 64\" aria-hidden=\"true\">\n                      <use href=\"#app-telegram\" /></svg\n                    ><b>购物助手</b\n                    ><span class=\"ask-q\">两家报价相差 ¥200</span\n                    ><span class=\"ask-a\">最快周四送达</span><em>刚刚</em>\n                  </div>\n                  <div class=\"ask-card\">\n                    <span class=\"ask-lab\">无线吸尘器</span>\n                    <b class=\"ask-sum\">¥2,299</b>\n                    <p class=\"kv ask-best\">\n                      <svg class=\"ask-shop\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"></svg\n                      ><span\n                        >直营店</span\n                      ><em>低价</em><b>¥2,299</b>\n                    </p>\n                    <p class=\"kv\">\n                      <svg class=\"ask-shop\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"></svg\n                      ><span\n                        >家电商城</span\n                      ><b>¥2,499</b>\n                    </p>\n                    <button class=\"ask-ok\" type=\"button\">\n                      <span>确认下单</span><span>订单已确认</span>\n                    </button>\n                  </div>\n                </div>\n              </div>\n            </article>\n            <article class=\"cell b-list t-soft\">\n              <p class=\"cap\">\n                <b>早晨待办一览</b> 把消息、邮件和日历里的待办汇到一处，打开就知道<span class=\"nowrap\">先做什么。</span>\n              </p>\n              <div class=\"tile\">\n                <div class=\"art\">\n                  <div class=\"dl\">\n                    <p class=\"dl-hi\">\n                      早上好，小许。<span role=\"status\"\n                        ><b>7</b> 件待办</span\n                      >\n                    </p>\n                    <ul>\n                      <li>\n                        <button\n                          type=\"button\"\n                          class=\"dl-row\"\n                          data-s=\"done\"\n                          aria-pressed=\"true\"\n                          aria-label=\"确认评审时间\"\n                        >\n                          <i class=\"dl-ico\"\n                            ><svg class=\"is-todo\" viewBox=\"0 0 24 24\">\n                              <use href=\"#repeat-st-todo\" /></svg\n                            ><svg class=\"is-work\" viewBox=\"0 0 24 24\">\n                              <use href=\"#dl-work\" /></svg\n                            ><svg class=\"is-done\" viewBox=\"0 0 24 24\">\n                              <use href=\"#repeat-st-ok\" /></svg></i\n                          ><span><b>确认评审时间</b>下午 2 点方便吗？</span\n                          ><em\n                            ><svg class=\"dl-app\" viewBox=\"0 0 64 64\" aria-hidden=\"true\">\n                              <defs>\n                                <linearGradient id=\"dla-m\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n                                  <stop stop-color=\"#6CF57E\" />\n                                  <stop offset=\"1\" stop-color=\"#11C43B\" />\n                                </linearGradient>\n                              </defs>\n                              <path\n                                d=\"M32 0C10 0 0 10 0 32s10 32 32 32 32-10 32-32S54 0 32 0z\"\n                                fill=\"url(#dla-m)\"\n                              />\n                              <path\n                                d=\"M32 15c-10.5 0-19 6.900-19 15.400 0 4.900 2.800 9.200 7.200 12.100-.3 2.300-1.500 4.600-3.500 6.300 3.600.2 7-1 9.300-3 1.900.4 3.900.6 6 .6 10.500 0 19-6.900 19-15.400S42.500 15 32 15z\"\n                                fill=\"#fff\"\n                              /></svg\n                            ><span class=\"dl-app-n\">消息</span></em\n                          >\n                        </button>\n                      </li>\n                      <li>\n                        <button\n                          type=\"button\"\n                          class=\"dl-row\"\n                          data-s=\"todo\"\n                          aria-pressed=\"false\"\n                          aria-label=\"填活动报名表\"\n                        >\n                          <i class=\"dl-ico\"\n                            ><svg class=\"is-todo\" viewBox=\"0 0 24 24\">\n                              <use href=\"#repeat-st-todo\" /></svg\n                            ><svg class=\"is-work\" viewBox=\"0 0 24 24\">\n                              <use href=\"#dl-work\" /></svg\n                            ><svg class=\"is-done\" viewBox=\"0 0 24 24\">\n                              <use href=\"#repeat-st-ok\" /></svg></i\n                          ><span><b>填活动报名表</b>周五前提交</span\n                          ><em\n                            ><svg class=\"dl-app\" viewBox=\"0 0 64 64\" aria-hidden=\"true\">\n                              <defs>\n                                <linearGradient id=\"dla-a\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n                                  <stop stop-color=\"#3FB4FF\" />\n                                  <stop offset=\"1\" stop-color=\"#1667EA\" />\n                                </linearGradient>\n                              </defs>\n                              <path\n                                d=\"M32 0C10 0 0 10 0 32s10 32 32 32 32-10 32-32S54 0 32 0z\"\n                                fill=\"url(#dla-a)\"\n                              />\n                              <rect\n                                x=\"12\"\n                                y=\"19\"\n                                width=\"40\"\n                                height=\"27\"\n                                rx=\"4\"\n                                fill=\"#fff\"\n                              />\n                              <path\n                                d=\"M13.500 21.500 32 35l18.500-13.500\"\n                                fill=\"none\"\n                                stroke=\"#2F7BF6\"\n                                stroke-width=\"2.600\"\n                                stroke-linejoin=\"round\"\n                              /></svg\n                            ><span class=\"dl-app-n\">邮件</span></em\n                          >\n                        </button>\n                      </li>\n                      <li>\n                        <button\n                          type=\"button\"\n                          class=\"dl-row\"\n                          data-s=\"todo\"\n                          aria-pressed=\"false\"\n                          aria-label=\"把午饭改到 1:30\"\n                        >\n                          <i class=\"dl-ico\"\n                            ><svg class=\"is-todo\" viewBox=\"0 0 24 24\">\n                              <use href=\"#repeat-st-todo\" /></svg\n                            ><svg class=\"is-work\" viewBox=\"0 0 24 24\">\n                              <use href=\"#dl-work\" /></svg\n                            ><svg class=\"is-done\" viewBox=\"0 0 24 24\">\n                              <use href=\"#repeat-st-ok\" /></svg></i\n                          ><span><b>把午饭改到 1:30</b>和项目例会撞了</span\n                          ><em\n                            ><svg class=\"dl-app\" viewBox=\"0 0 64 64\" aria-hidden=\"true\">\n                              <defs></defs>\n                              <path\n                                d=\"M32 0C10 0 0 10 0 32s10 32 32 32 32-10 32-32S54 0 32 0z\"\n                                fill=\"#fff\"\n                                stroke=\"#E2E2E6\"\n                                stroke-width=\"1.500\"\n                              />\n                              <text\n                                x=\"32\"\n                                y=\"22\"\n                                text-anchor=\"middle\"\n                                font-size=\"11\"\n                                font-weight=\"700\"\n                                fill=\"#FF3B30\"\n                                font-family=\"-apple-system,Helvetica,Arial,sans-serif\"\n                                letter-spacing=\".5\"\n                              >\n                                DEC\n                              </text>\n                              <text\n                                x=\"32\"\n                                y=\"50\"\n                                text-anchor=\"middle\"\n                                font-size=\"27\"\n                                font-weight=\"400\"\n                                fill=\"#1C1C1E\"\n                                font-family=\"-apple-system,Helvetica,Arial,sans-serif\"\n                              >\n                                8\n                              </text></svg\n                            ><span class=\"dl-app-n\">日历</span></em\n                          >\n                        </button>\n                      </li>\n                      <li>\n                        <button\n                          type=\"button\"\n                          class=\"dl-row\"\n                          data-s=\"todo\"\n                          aria-pressed=\"false\"\n                          aria-label=\"预约牙科复查\"\n                        >\n                          <i class=\"dl-ico\"\n                            ><svg class=\"is-todo\" viewBox=\"0 0 24 24\">\n                              <use href=\"#repeat-st-todo\" /></svg\n                            ><svg class=\"is-work\" viewBox=\"0 0 24 24\">\n                              <use href=\"#dl-work\" /></svg\n                            ><svg class=\"is-done\" viewBox=\"0 0 24 24\">\n                              <use href=\"#repeat-st-ok\" /></svg></i\n                          ><span><b>预约牙科复查</b>距上次已半年</span\n                          ><em\n                            ><svg class=\"dl-app\" viewBox=\"0 0 64 64\" aria-hidden=\"true\">\n                              <defs></defs>\n                              <path\n                                d=\"M32 0C10 0 0 10 0 32s10 32 32 32 32-10 32-32S54 0 32 0z\"\n                                fill=\"#fff\"\n                                stroke=\"#E2E2E6\"\n                                stroke-width=\"1.500\"\n                              />\n                              <circle cx=\"18\" cy=\"20\" r=\"4.600\" fill=\"#0A84FF\" />\n                              <circle cx=\"18\" cy=\"32\" r=\"4.600\" fill=\"#FF3B30\" />\n                              <circle cx=\"18\" cy=\"44\" r=\"4.600\" fill=\"#FF9F0A\" />\n                              <rect\n                                x=\"27\"\n                                y=\"18.600\"\n                                width=\"22\"\n                                height=\"2.800\"\n                                rx=\"1.400\"\n                                fill=\"#D1D1D6\"\n                              />\n                              <rect\n                                x=\"27\"\n                                y=\"30.600\"\n                                width=\"22\"\n                                height=\"2.800\"\n                                rx=\"1.400\"\n                                fill=\"#D1D1D6\"\n                              />\n                              <rect\n                                x=\"27\"\n                                y=\"42.600\"\n                                width=\"22\"\n                                height=\"2.800\"\n                                rx=\"1.400\"\n                                fill=\"#D1D1D6\"\n                              /></svg\n                            ><span class=\"dl-app-n\">提醒事项</span></em\n                          >\n                        </button>\n                      </li>\n                      <li>\n                        <button\n                          type=\"button\"\n                          class=\"dl-row\"\n                          data-s=\"todo\"\n                          aria-pressed=\"false\"\n                          aria-label=\"暂停健身续费\"\n                        >\n                          <i class=\"dl-ico\"\n                            ><svg class=\"is-todo\" viewBox=\"0 0 24 24\">\n                              <use href=\"#repeat-st-todo\" /></svg\n                            ><svg class=\"is-work\" viewBox=\"0 0 24 24\">\n                              <use href=\"#dl-work\" /></svg\n                            ><svg class=\"is-done\" viewBox=\"0 0 24 24\">\n                              <use href=\"#repeat-st-ok\" /></svg></i\n                          ><span><b>暂停健身续费</b>下周自动续费</span\n                          ><em\n                            ><svg class=\"dl-app\" viewBox=\"0 0 64 64\" aria-hidden=\"true\">\n                              <defs>\n                                <linearGradient id=\"dla-a\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n                                  <stop stop-color=\"#3FB4FF\" />\n                                  <stop offset=\"1\" stop-color=\"#1667EA\" />\n                                </linearGradient>\n                              </defs>\n                              <path\n                                d=\"M32 0C10 0 0 10 0 32s10 32 32 32 32-10 32-32S54 0 32 0z\"\n                                fill=\"url(#dla-a)\"\n                              />\n                              <rect\n                                x=\"12\"\n                                y=\"19\"\n                                width=\"40\"\n                                height=\"27\"\n                                rx=\"4\"\n                                fill=\"#fff\"\n                              />\n                              <path\n                                d=\"M13.500 21.500 32 35l18.500-13.500\"\n                                fill=\"none\"\n                                stroke=\"#2F7BF6\"\n                                stroke-width=\"2.600\"\n                                stroke-linejoin=\"round\"\n                              /></svg\n                            ><span class=\"dl-app-n\">邮件</span></em\n                          >\n                        </button>\n                      </li>\n                      <li>\n                        <button\n                          type=\"button\"\n                          class=\"dl-row\"\n                          data-s=\"todo\"\n                          aria-pressed=\"false\"\n                          aria-label=\"检查证件有效期\"\n                        >\n                          <i class=\"dl-ico\"\n                            ><svg class=\"is-todo\" viewBox=\"0 0 24 24\">\n                              <use href=\"#repeat-st-todo\" /></svg\n                            ><svg class=\"is-work\" viewBox=\"0 0 24 24\">\n                              <use href=\"#dl-work\" /></svg\n                            ><svg class=\"is-done\" viewBox=\"0 0 24 24\">\n                              <use href=\"#repeat-st-ok\" /></svg></i\n                          ><span><b>检查证件有效期</b>还剩六周</span\n                          ><em\n                            ><svg class=\"dl-app\" viewBox=\"0 0 64 64\" aria-hidden=\"true\">\n                              <defs></defs>\n                              <path\n                                d=\"M32 0C10 0 0 10 0 32s10 32 32 32 32-10 32-32S54 0 32 0z\"\n                                fill=\"#fff\"\n                                stroke=\"#E2E2E6\"\n                                stroke-width=\"1.500\"\n                              />\n                              <circle cx=\"18\" cy=\"20\" r=\"4.600\" fill=\"#0A84FF\" />\n                              <circle cx=\"18\" cy=\"32\" r=\"4.600\" fill=\"#FF3B30\" />\n                              <circle cx=\"18\" cy=\"44\" r=\"4.600\" fill=\"#FF9F0A\" />\n                              <rect\n                                x=\"27\"\n                                y=\"18.600\"\n                                width=\"22\"\n                                height=\"2.800\"\n                                rx=\"1.400\"\n                                fill=\"#D1D1D6\"\n                              />\n                              <rect\n                                x=\"27\"\n                                y=\"30.600\"\n                                width=\"22\"\n                                height=\"2.800\"\n                                rx=\"1.400\"\n                                fill=\"#D1D1D6\"\n                              />\n                              <rect\n                                x=\"27\"\n                                y=\"42.600\"\n                                width=\"22\"\n                                height=\"2.800\"\n                                rx=\"1.400\"\n                                fill=\"#D1D1D6\"\n                              /></svg\n                            ><span class=\"dl-app-n\">核对水费账单</span></em\n                          >\n                        </button>\n                      </li>\n                      <li>\n                        <button\n                          type=\"button\"\n                          class=\"dl-row\"\n                          data-s=\"todo\"\n                          aria-pressed=\"false\"\n                          aria-label=\"核对水费账单\"\n                        >\n                          <i class=\"dl-ico\"\n                            ><svg class=\"is-todo\" viewBox=\"0 0 24 24\">\n                              <use href=\"#repeat-st-todo\" /></svg\n                            ><svg class=\"is-work\" viewBox=\"0 0 24 24\">\n                              <use href=\"#dl-work\" /></svg\n                            ><svg class=\"is-done\" viewBox=\"0 0 24 24\">\n                              <use href=\"#repeat-st-ok\" /></svg></i\n                          ><span><b>比上月多 0.40 美元</b>42.10 美元，和平时一样</span\n                          ><em\n                            ><svg class=\"dl-app\" viewBox=\"0 0 64 64\" aria-hidden=\"true\">\n                              <defs>\n                                <linearGradient id=\"dla-a\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n                                  <stop stop-color=\"#3FB4FF\" />\n                                  <stop offset=\"1\" stop-color=\"#1667EA\" />\n                                </linearGradient>\n                              </defs>\n                              <path\n                                d=\"M32 0C10 0 0 10 0 32s10 32 32 32 32-10 32-32S54 0 32 0z\"\n                                fill=\"url(#dla-a)\"\n                              />\n                              <rect\n                                x=\"12\"\n                                y=\"19\"\n                                width=\"40\"\n                                height=\"27\"\n                                rx=\"4\"\n                                fill=\"#fff\"\n                              />\n                              <path\n                                d=\"M13.500 21.500 32 35l18.500-13.500\"\n                                fill=\"none\"\n                                stroke=\"#2F7BF6\"\n                                stroke-width=\"2.600\"\n                                stroke-linejoin=\"round\"\n                              /></svg\n                            ><span class=\"dl-app-n\">邮件</span></em\n                          >\n                        </button>\n                      </li>\n                      <li>\n                        <button\n                          type=\"button\"\n                          class=\"dl-row\"\n                          data-s=\"todo\"\n                          aria-pressed=\"false\"\n                          aria-label=\"回复聚餐邀请\"\n                        >\n                          <i class=\"dl-ico\"\n                            ><svg class=\"is-todo\" viewBox=\"0 0 24 24\">\n                              <use href=\"#repeat-st-todo\" /></svg\n                            ><svg class=\"is-work\" viewBox=\"0 0 24 24\">\n                              <use href=\"#dl-work\" /></svg\n                            ><svg class=\"is-done\" viewBox=\"0 0 24 24\">\n                              <use href=\"#repeat-st-ok\" /></svg></i\n                          ><span><b>回复聚餐邀请</b>小陈等你确认</span\n                          ><em\n                            ><svg class=\"dl-app\" viewBox=\"0 0 64 64\" aria-hidden=\"true\">\n                              <defs>\n                                <linearGradient id=\"dla-m\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n                                  <stop stop-color=\"#6CF57E\" />\n                                  <stop offset=\"1\" stop-color=\"#11C43B\" />\n                                </linearGradient>\n                              </defs>\n                              <path\n                                d=\"M32 0C10 0 0 10 0 32s10 32 32 32 32-10 32-32S54 0 32 0z\"\n                                fill=\"url(#dla-m)\"\n                              />\n                              <path\n                                d=\"M32 15c-10.5 0-19 6.900-19 15.400 0 4.900 2.800 9.200 7.200 12.100-.3 2.300-1.500 4.600-3.500 6.300 3.600.2 7-1 9.300-3 1.900.4 3.900.6 6 .6 10.500 0 19-6.900 19-15.400S42.500 15 32 15z\"\n                                fill=\"#fff\"\n                              /></svg\n                            ><span class=\"dl-app-n\">消息</span></em\n                          >\n                        </button>\n                      </li>\n                    </ul>\n                  </div>\n                </div>\n              </div>\n            </article>\n          </div>\n          <div id=\"repeat\">\n            <article class=\"cell b-call t-soft\">\n              <p class=\"cap\">\n                <b>从通话摘出待办</b> 通话结束后整理纪要，把行动项和负责人<span class=\"nowrap\">列在一起。</span>\n              </p>\n              <div class=\"tile repeat-call\">\n                <div class=\"art\">\n                  <p class=\"repeat-label\">小周 · 通话第 42 分钟</p>\n                  <p\n                    class=\"repeat-said\"\n                   \n                  >我周五前 <br class=\"repeat-bn\" /><span\n                      class=\"repeat-nb\"\n                     \n                      ><button\n                        class=\"repeat-bit\"\n                        type=\"button\"\n                        aria-pressed=\"false\"\n                        style=\"--i: 3\"\n                      >\n                        <i aria-hidden=\"true\"\n                          ><svg><use href=\"#repeat-st-todo\" /></svg\n                          ><svg><use href=\"#repeat-st-ok\" /></svg></i\n                        >发演示稿<span class=\"repeat-in\"\n                          ><svg\n                            class=\"repeat-l\"\n                            viewBox=\"0 0 16 16\"\n                            fill=\"none\"\n                            aria-hidden=\"true\"\n                          >\n                            <path\n                              d=\"M2.375 5.9375V11.2812C2.375 11.9062 2.6875 12.2188 3.3125 12.2188H4.9375V5.9375\"\n                              fill=\"#4285F4\"\n                            />\n                            <path\n                              d=\"M11.0625 5.9375V12.2188H12.6875C13.3125 12.2188 13.625 11.9062 13.625 11.2812V5.9375\"\n                              fill=\"#34A853\"\n                            />\n                            <path\n                              d=\"M10.9375 7.96875V4.65625L11.8125 4C12.5625 3.4375 13.625 4.0625 13.625 4.9375V5.9375\"\n                              fill=\"#FBBC04\"\n                            />\n                            <path\n                              d=\"M4.8125 7.78125V4.46875L8 6.875L11.0625 4.5625V7.875L8 10.1875\"\n                              fill=\"#EA4335\"\n                            />\n                            <path\n                              d=\"M2.375 5.9375V4.9375C2.375 4.03125 3.4375 3.4375 4.1875 4L4.9375 4.5625V7.875\"\n                              fill=\"#C5221F\"\n                            /></svg\n                        ></span></button\n                    ></span>，你来<br\n                      class=\"repeat-bw\"\n                     \n                    /> <br class=\"repeat-bn\" /><span\n                      class=\"repeat-nb\"\n                     \n                      ><button\n                        class=\"repeat-bit repeat-yours\"\n                        type=\"button\"\n                        aria-pressed=\"false\"\n                        style=\"--i: 9\"\n                      >\n                        <i aria-hidden=\"true\"\n                          ><svg><use href=\"#repeat-st-todo\" /></svg\n                          ><svg><use href=\"#repeat-st-ok\" /></svg></i\n                        >确认场地<span class=\"repeat-in\"\n                          ><svg\n                            class=\"repeat-l\"\n                            viewBox=\"0 0 24 24\"\n                            fill=\"none\"\n                            aria-hidden=\"true\"\n                          >\n                            <path\n                              d=\"M9.21133 14.6139C8.85625 14.3748 8.61367 14.0267 8.47656 13.5627L9.29922 13.2252C9.37305 13.5099 9.50312 13.7279 9.68945 13.8861C9.87578 14.0408 10.1008 14.1182 10.3609 14.1182C10.6281 14.1182 10.8602 14.0373 11.0535 13.8721C11.2469 13.7068 11.3453 13.4994 11.3453 13.2463C11.3453 12.9896 11.2434 12.7787 11.0395 12.6135C10.8355 12.4517 10.5789 12.3674 10.273 12.3674H9.79844V11.5553H10.2238C10.4875 11.5553 10.709 11.4849 10.8883 11.3408C11.0676 11.2002 11.159 11.0033 11.159 10.7572C11.159 10.5357 11.0781 10.3599 10.9164 10.2299C10.7547 10.0998 10.5508 10.033 10.3047 10.033C10.0621 10.033 9.87227 10.0963 9.72813 10.2264C9.5875 10.3564 9.48203 10.5146 9.41875 10.701L8.60664 10.3635C8.71563 10.0576 8.9125 9.7869 9.20078 9.55487C9.49258 9.32284 9.86172 9.20331 10.3117 9.20331C10.6457 9.20331 10.9445 9.26659 11.2082 9.39667C11.4719 9.52675 11.6828 9.70604 11.834 9.93104C11.9852 10.1596 12.059 10.4162 12.059 10.701C12.059 10.9928 11.9887 11.2353 11.848 11.4392C11.7074 11.6396 11.5352 11.7943 11.3313 11.9033V11.9525C11.5984 12.065 11.8199 12.2373 11.9922 12.4693C12.1645 12.7014 12.2488 12.9756 12.2488 13.299C12.2488 13.6224 12.168 13.9072 12.0027 14.1603C11.841 14.4135 11.6125 14.6103 11.3277 14.7545C11.0395 14.8986 10.716 14.9724 10.3574 14.9724C9.94961 14.9724 9.56641 14.8529 9.21133 14.6139ZM14.2527 10.5357L13.3563 11.1896L12.9062 10.5041L14.5234 9.3369H15.1457V14.8459H14.2562V10.5357H14.2527Z\"\n                              fill=\"#1A73E8\"\n                            />\n                            <path\n                              d=\"M16.7383 20.9982L20.9992 16.7373L18.8688 15.7881L16.7383 16.7373L15.7891 18.8678L16.7383 20.9982Z\"\n                              fill=\"#EA4335\"\n                            />\n                            <path\n                              d=\"M6.3125 18.8678L7.2582 20.9982H16.7328V16.7373H7.2582L6.3125 18.8678Z\"\n                              fill=\"#34A853\"\n                            />\n                            <path\n                              d=\"M4.42383 2.99823C3.63633 2.99823 3 3.63456 3 4.42206V16.7373L5.13047 17.683L7.26094 16.7373V7.26268H16.7391L17.6848 5.13221L16.7391 2.99823H4.42383Z\"\n                              fill=\"#4285F4\"\n                            />\n                            <path\n                              d=\"M3 16.7373V19.5779C3 20.3619 3.63633 20.9982 4.42031 20.9982H7.26094V16.7373H3Z\"\n                              fill=\"#188038\"\n                            />\n                            <path\n                              d=\"M16.7422 7.26272V16.7373H21.0066V7.26272L18.8762 6.31702L16.7422 7.26272Z\"\n                              fill=\"#FBBC04\"\n                            />\n                            <path\n                              d=\"M21.0031 7.26271V4.42208C21.0031 3.6381 20.3668 3.00177 19.5828 3.00177H16.7422V7.26622H21.0031V7.26271Z\"\n                              fill=\"#1967D2\"\n                            /></svg\n                        ></span></button></span\n                    >，<br class=\"repeat-bn\" />小陈 <br\n                      class=\"repeat-bw\"\n                     \n                    />负责 <br class=\"repeat-bn\" /><span\n                      class=\"repeat-nb\"\n                     \n                      ><button\n                        class=\"repeat-bit\"\n                        type=\"button\"\n                        aria-pressed=\"false\"\n                        style=\"--i: 15\"\n                      >\n                        <i aria-hidden=\"true\"\n                          ><svg><use href=\"#repeat-st-todo\" /></svg\n                          ><svg><use href=\"#repeat-st-ok\" /></svg></i\n                        >汇总收据<span class=\"repeat-in\"\n                          ><svg\n                            class=\"repeat-l\"\n                            viewBox=\"0 0 13.9973 12.5025\"\n                            fill=\"none\"\n                            aria-hidden=\"true\"\n                          >\n                            <path\n                              d=\"M1.05782 10.7148L1.67556 11.7809C1.80403 12.005 1.98716 12.1827 2.20583 12.3111L4.40893 8.49535H0C0 8.74409 0.0628676 8.99282 0.191336 9.21696L1.05782 10.7148Z\"\n                              fill=\"#0066DA\"\n                            />\n                            <path\n                              d=\"M6.99744 4.00713L4.79434 0.191336C4.5784 0.319805 4.39253 0.494741 4.26406 0.721611L0.191336 7.77372C0.065601 7.99239 0 8.24112 0 8.49533H4.40893L6.99744 4.00713Z\"\n                              fill=\"#00AC47\"\n                            />\n                            <path\n                              d=\"M11.7914 12.3111C12.0074 12.1827 12.1932 12.0077 12.3217 11.7809L12.5786 11.3408L13.8059 9.21696C13.9344 8.99282 13.9973 8.74409 13.9973 8.49535H9.5856L10.5231 10.3376L11.7914 12.3111Z\"\n                              fill=\"#EA4335\"\n                            />\n                            <path\n                              d=\"M6.99675 4.00713L9.19985 0.191336C8.98392 0.0628676 8.73518 0 8.47824 0H5.51527C5.25833 0 5.00959 0.0710677 4.79365 0.191336L6.99675 4.00713Z\"\n                              fill=\"#00832D\"\n                            />\n                            <path\n                              d=\"M9.58663 8.49535H4.40962L2.20378 12.3111C2.41972 12.4396 2.66846 12.5025 2.92539 12.5025H11.0708C11.3278 12.5025 11.5765 12.4314 11.7925 12.3111L9.58663 8.49535Z\"\n                              fill=\"#2684FC\"\n                            />\n                            <path\n                              d=\"M11.7672 4.24766L9.73081 0.721611C9.60234 0.497474 9.41921 0.319805 9.20054 0.191336L6.99744 4.00713L9.58594 8.49533H13.9867C13.9867 8.24659 13.9238 7.99785 13.7953 7.77372L11.7672 4.24766Z\"\n                              fill=\"#FFBA00\"\n                            /></svg\n                        ></span></button></span\n                    >。</p>\n                </div>\n              </div>\n            </article>\n          </div>\n        </div>\n      </section>";
const TAOBAO_SVG = "<rect width=\"24\" height=\"24\" rx=\"5.5\" fill=\"#FF5000\"/><path transform=\"translate(4.20 4.20) scale(0.65)\" fill=\"#fff\" d=\"M21.3099 9.9008c.5285 0 .9584.4284.9584.9589 0 .5276-.4299.958-.9584.958-.5276 0-.9585-.4304-.9585-.958 0-.5305.4309-.959.9585-.959zm2.3899 3.0462h-10.408v-.9595h4.15V9.7591h-2.8869v-.768h2.8868v-.9234h-2.508v.2034h-1.6418V5.3733h1.6418v.3497c.4945-.0607 1.463-.1814 2.5175-.2956v-.8257h1.8522v.6408c.9249-.0807 1.753-.1312 2.211-.1112 1.489.0716 2.4449.2816 2.485 1.273.0356.989-1.4244 1.9043-1.4244 1.9043l-.4509-.4338v.1929h-2.8116v.9233h3.229v.768h-3.229v2.2285h4.3873v.9595zM21.5259 7.299l-.0115-.0115s1.3722-.7595.3427-1.272c-.8633-.43-5.5346.3056-6.9234.6257v.6578h6.5922zM1.8822 6.4166c.5515 0 .9985-.449.9985-1 0-.5531-.447-.9995-.9985-.9995a.9984.9984 0 00-1.001.9995c0 .551.4463 1 1.001 1zm3.4094-.8596c.252-.4364.3717-.7195.3717-.7195l-1.466-.4123S3.6068 6.3546 2.5527 7.253c0 0 1.0195.5897 1.0095.5732a9.6444 9.6444 0 00.782-.8793c.2345-.1017.4585-.198.6794-.2876-.2715.487-.7094 1.219-1.1478 1.6809l.6178.5385s.4198-.4033.8792-.8907h.5246v.8993H3.8557v.7204h2.0416v1.7235c-.025 0-.0521 0-.0782-.002-.224-.0106-.5751-.0476-.7124-.265-.1678-.2636-.044-.7496-.0346-1.0457H3.6608l-.0496.026s-.517 2.3142 1.489 2.2621c1.8793.0521 2.9544-.523 3.4725-.9178l.2064.7645 1.1583-.4825-.785-1.9183-.941.292.1764.6574c-.2415.1809-.518.3157-.8187.4134V9.6076h1.995v-.7204h-1.995v-.8993h2.003v-.72h-3.557c.2565-.3111.4589-.5982.5095-.78L5.9058 6.32c2.6603-.9519 4.1408-.7886 4.1278.773v4.1128s.1568 1.4124-1.461 1.3107l-.8757-.188-.207.8307s3.7822 1.0812 4.0913-1.8246c.3096-2.9058-.0767-4.7576-.0767-4.7576s-.3451-2.6824-6.213-1.02zM.0582 12.1534l1.5867.9905c1.0967-2.3813 1.0265-2.0657 1.302-2.92.2832-.8737.3453-1.54-.1362-2.023-.6172-.6197-.6844-.6773-1.6017-1.3582L.5487 7.8562l1.2164.7576s.8141.4153.4274 1.1903c-.3617.7375-2.1343 2.3493-2.1343 2.3493zm19.94 6.8484s-.0186.523-.6704.523c-.5892 0-.6363-.4113-.6363-.4113-.2485.2996-.6207.4549-1.0696.4549-.7606 0-1.2961-.5135-1.2961-1.2896 0-.786.5576-1.28 1.3983-1.28.3832 0 .725.1462.9258.4037.0066-.0706.0136-.1362.0136-.1968 0-.5622-.3092-.8127-1.01-.8127-.3382 0-.6659.0486-1.0136.1408.1107-.219.1924-.3793.2971-.4574.1202-.0972.4294-.1408.9419-.1408 1.269 0 1.742.4259 1.742 1.4279v1.2024c0 .3161.033.4359.3772.4359zm-1.3272-.745c0-.4815-.2555-.747-.6378-.747-.4043 0-.6668.2825-.6668.7595 0 .467.2775.7615.6533.7615.3882 0 .6513-.275.6513-.774zm5.2706-.501c0 1.1528-.6924 1.8271-1.7786 1.8271-1.0957 0-1.7766-.6743-1.7766-1.8271 0-1.1584.6809-1.8252 1.7766-1.8252 1.0862 0 1.7786.6719 1.7786 1.8252zm-1.0867 0c0-.8693-.237-1.2997-.692-1.2997-.4734 0-.6938.4304-.6938 1.2997 0 .8662.2204 1.299.6939 1.299.467 0 .6919-.4328.6919-1.299zm-7.1313-.0441c0 1.1703-.6534 1.8567-1.5767 1.8567-.4233 0-.8056-.1633-1.0466-.47 0 0-.1082.4264-.6618.4264-.6884 0-.6644-.523-.6644-.523.3868.0165.3758-.2145.3758-.436v-2.8862c0-.3552-.0742-.4795-.4269-.4865.0136-.1072.0777-.5376.6789-.5376.8156 0 .7615.9149.7615.9149v.786c.229-.268.5516-.3942.9905-.3942.9624 0 1.5697.6447 1.5697 1.7495zm-1.0937.0806c0-.8983-.2716-1.3557-.7616-1.3557-.4393 0-.74.3968-.74 1.1047v.3602c0 .7205.3152 1.1168.7631 1.1168.477 0 .7385-.4134.7385-1.226zm-3.2425-.0365c0 1.1528-.688 1.8271-1.7806 1.8271-1.0937 0-1.7726-.6743-1.7726-1.8271 0-1.1584.6789-1.8252 1.7726-1.8252 1.0927 0 1.7806.6719 1.7806 1.8252zm-1.0832 0c0-.8693-.236-1.2997-.6974-1.2997-.467 0-.6874.4304-.6874 1.2997 0 .8662.2205 1.299.6874 1.299.469 0 .6974-.4328.6974-1.299zm-5.9895-2.716c-.268.0782-.7901.0972-1.5516.0972-.925 0-1.5391-.039-1.8543-.039-.5195 0-.7254.1342-.9088.6592.3006-.1017.6729-.1087 1.1353-.1087.3512 0 .4108.0431.4108.2941V18.846c0 .2821.1178.6789.7255.6789.7104 0 .8346-.526.8346-.526-.3552-.007-.4248-.1313-.4248-.4865V15.952c0-.2675.1012-.2795.471-.2795.1252 0 .2094.007.2605.007.545 0 .6883-.1047.9018-.6398zm3.1303 3.962s-.018.523-.6664.523c-.556 0-.6403-.4113-.6403-.4113-.248.2996-.6207.4549-1.0656.4549-.7655 0-1.2996-.5135-1.2996-1.2896 0-.786.557-1.28 1.3993-1.28.3843 0 .7274.1462.9258.4037.0036-.0706.0106-.1362.0106-.1968 0-.5622-.3051-.8127-1.007-.8127-.3382 0-.6669.0486-1.015.1408.1131-.219.1923-.3793.2945-.4574.1293-.0972.4329-.1408.9469-.1408 1.265 0 1.746.4259 1.746 1.4279v1.2024c0 .3161.0276.4359.3708.4359zm-1.3262-.745c0-.4815-.2555-.747-.6378-.747-.4013 0-.6668.2825-.6668.7595 0 .467.279.7615.6513.7615.3893 0 .6533-.275.6533-.774z\"/>";

const SYMBOL_IDS = [
  'app-imessage',
  'app-telegram',
  'dl-work',
  'repeat-st-ok',
  'repeat-st-todo',
];

const DEFAULT_STORE_CONFIG = {
  stores: [
    ['直营店', '', '#CC5D33', 'A'],
    ['家电商城', '', '#3B658E', 'B'],
  ],
  best: '¥2,299',
  other: '¥2,499',
};

function splitWords(el) {
  let idx = 0;
  const out = [];
  for (const node of [...el.childNodes]) {
    if (node.nodeType === Node.TEXT_NODE) {
      for (const part of (node.textContent ?? '').split(/(\s+)/)) {
        if (!part) continue;
        if (/^\s+$/.test(part)) {
          out.push(document.createTextNode(' '));
        } else {
          const span = document.createElement('span');
          span.className = 'repeat-w';
          span.style.setProperty('--i', String(idx));
          span.textContent = part;
          out.push(span);
          idx += 1;
        }
      }
    } else if (node instanceof HTMLElement) {
      if (node.classList.contains('repeat-nb')) {
        const bit = node.querySelector('.repeat-bit');
        if (bit) {
          bit.style.setProperty('--i', String(idx + 1));
          idx += 2;
        }
        const word = node.querySelector('.repeat-w');
        if (word) {
          word.style.setProperty('--i', String(idx));
          idx += 1;
        }
      } else if (node.classList.contains('repeat-w')) {
        node.style.setProperty('--i', String(idx));
        idx += 1;
      }
      out.push(node);
    }
  }
  el.replaceChildren(...out);
}

function applyStoreConfig(card, config) {
  const rows = [...card.querySelectorAll('.kv')];
  config.stores.forEach(([label, iconKey, color, badge], idx) => {
    const row = rows[idx];
    if (!row) return;
    const svg = row.querySelector('.ask-shop');
    if (svg) {
      const ink = /^#FFE/i.test(color) ? '#2D3277' : '#fff';
      const fs = badge.length > 2 ? 8.5 : badge.length > 1 ? 10 : 13;
      svg.innerHTML = iconKey === 'taobao'
        ? TAOBAO_SVG
        : `<rect width="24" height="24" rx="5.5" fill="${color}"/><text x="12" y="16.2" text-anchor="middle" font-size="${fs}" font-weight="700" fill="${ink}" font-family="Helvetica,Arial,sans-serif">${badge}</text>`;
    }
    const nameEl = row.querySelector('span');
    const priceEl = row.querySelector('b');
    if (nameEl) nameEl.textContent = label;
    if (priceEl) priceEl.textContent = idx === 0 ? config.best : config.other;
  });
  const sum = card.querySelector('.ask-sum');
  if (sum) sum.textContent = config.best;
}

/**
 * Mounts the Bento Cases Grid component.
 */
function mountCommaCases(container, options = {}) {
  const {
    title,
    subtitle,
    storeConfig = DEFAULT_STORE_CONFIG,
  } = options;

  kit.ensureCommaSymbols(container.ownerDocument || document, SYMBOL_IDS);
  container.classList.add('home-toc');
  container.innerHTML = CASES_TEMPLATE;

  const section = container.querySelector('#cases');
  if (title !== undefined) section.querySelector('h2').innerHTML = title;
  if (subtitle !== undefined) section.querySelector('.sub').innerHTML = subtitle;

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const observers = [];
  const timers = [];

  const ask = section.querySelector('#ask');
  const mq = window.matchMedia('(max-width: 680px)');
  let updatePendingCount = () => {};

  if (ask) {
    const pay = ask.querySelector('.ask-pay');
    const okBtn = pay?.querySelector('.ask-ok');
    if (pay && okBtn) {
      okBtn.addEventListener('click', () => pay.classList.toggle('on'));
    }
    const card = ask.querySelector('.ask-card');
    if (card) applyStoreConfig(card, storeConfig);

    const countEl = ask.querySelector('.dl-hi b');
    const rows = [...ask.querySelectorAll('.dl-row')];
    const rowTimers = new WeakMap();
    updatePendingCount = () => {
      if (!countEl) return;
      const n = rows.filter(r => r.dataset.s === 'todo' && r.offsetParent !== null).length;
      countEl.textContent = n ? String(n) : '0';
    };
    mq.addEventListener('change', updatePendingCount);
    for (const row of rows) {
      row.addEventListener('click', () => {
        const prev = rowTimers.get(row);
        if (prev !== undefined) clearTimeout(prev);
        const isTodo = row.dataset.s === 'todo';
        const setState = s => {
          row.dataset.s = s;
          row.setAttribute('aria-pressed', String(s !== 'todo'));
          updatePendingCount();
        };
        if (!isTodo) {
          setState('todo');
          return;
        }
        if (reducedMotion) {
          setState('done');
          return;
        }
        setState('work');
        const id = window.setTimeout(() => setState('done'), 900);
        rowTimers.set(row, id);
        timers.push(id);
      });
    }
    updatePendingCount();
  }

  const playEntrance = (el, armClass) => {
    if (!el || reducedMotion) return;
    el.classList.add(armClass);
    el.offsetWidth;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        el.classList.remove(armClass);
      });
    });
  };

  const usual = section.querySelector('#knows .kn-usual');
  if (usual && !reducedMotion) {
    usual.classList.add('kn-arm');
    const io1 = new IntersectionObserver(entries => {
      if (entries.at(-1)?.isIntersecting) {
        io1.disconnect();
        playEntrance(usual, 'kn-arm');
      }
    }, { threshold: .2 });
    io1.observe(usual);
    observers.push(io1);
  }

  const repeatCall = section.querySelector('#repeat .repeat-call');
  if (repeatCall) {
    const said = repeatCall.querySelector('.repeat-said');
    if (said && !said.querySelector('.repeat-w')) splitWords(said);
    for (const bit of repeatCall.querySelectorAll('.repeat-bit')) {
      bit.addEventListener('click', () => {
        bit.setAttribute('aria-pressed', String(bit.getAttribute('aria-pressed') !== 'true'));
      });
    }
    if (!reducedMotion) {
      repeatCall.classList.add('repeat-arm');
      const io1 = new IntersectionObserver(entries => {
        if (entries.at(-1)?.isIntersecting) {
          io1.disconnect();
          playEntrance(repeatCall, 'repeat-arm');
        }
      }, { threshold: .2 });
      io1.observe(repeatCall);
      observers.push(io1);
    }
  }

  const askCard = ask?.querySelector('.ask-card');
  if (askCard) {
    const kvRows = [...askCard.querySelectorAll('.kv')];
    const sumEl = askCard.querySelector('.ask-sum');
    kvRows.forEach(row => {
      row.style.cursor = 'pointer';
      row.addEventListener('click', () => {
        const price = row.querySelector('b')?.textContent;
        if (sumEl && price) sumEl.textContent = price;
        kvRows.forEach(r => r.classList.toggle('is-picked', r === row));
      });
    });
  }

  return {
    element: section,
    replayAnimations() {
      playEntrance(usual, 'kn-arm');
      playEntrance(repeatCall, 'repeat-arm');
    },
    destroy() {
      mq.removeEventListener('change', updatePendingCount);
      for (const io of observers) io.disconnect();
      for (const id of timers) clearTimeout(id);
    },
  };
}

function defineCommaCasesElement(tagName = 'comma-cases') {
  if (typeof customElements === 'undefined' || customElements.get(tagName)) return;
  class CommaCasesElement extends HTMLElement {
    connectedCallback() {
      if (this._instance) return;
      this._instance = mountCommaCases(this);
    }
    disconnectedCallback() {
      this._instance?.destroy();
      this._instance = null;
    }
  }
  customElements.define(tagName, CommaCasesElement);
}

  kit.mountCommaCases = mountCommaCases;
  kit.defineCommaCasesElement = defineCommaCasesElement;
})(typeof globalThis !== 'undefined' ? globalThis : window);
