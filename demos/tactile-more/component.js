(function (root) {
  'use strict';
  const kit = (root.CommaKit = root.CommaKit || {});
  const _scriptUrl = (typeof document !== 'undefined' && document.currentScript && document.currentScript.src) || (typeof location !== 'undefined' ? location.href : '');
// Reusable More Carousel & Phone Stage component (chapter#more)
const MORE_TEMPLATE = "<section class=\"chapter\" id=\"more\">\n          <h2>日常杂事，<span class=\"nowrap\">一张一张看。</span></h2>\n          <p class=\"sub\">\n            从改签航班到整理收件箱，看看随行助手怎样把消息变成<span class=\"nowrap\">下一步。</span>\n          </p>\n          <div class=\"mc-tabs\" role=\"tablist\" aria-label=\"任务场景\">\n            <button\n              type=\"button\"\n              role=\"tab\"\n              id=\"mt-0\"\n              aria-controls=\"mp-0\"\n              aria-selected=\"true\"\n            >\n              出行</button\n            ><button\n              type=\"button\"\n              role=\"tab\"\n              id=\"mt-1\"\n              aria-controls=\"mp-1\"\n              aria-selected=\"false\"\n              tabindex=\"-1\"\n            >\n              居家</button\n            ><button\n              type=\"button\"\n              role=\"tab\"\n              id=\"mt-2\"\n              aria-controls=\"mp-2\"\n              aria-selected=\"false\"\n              tabindex=\"-1\"\n            >\n              账单</button\n            ><button\n              type=\"button\"\n              role=\"tab\"\n              id=\"mt-3\"\n              aria-controls=\"mp-3\"\n              aria-selected=\"false\"\n              tabindex=\"-1\"\n            >\n              联络</button\n            ><button\n              type=\"button\"\n              role=\"tab\"\n              id=\"mt-4\"\n              aria-controls=\"mp-4\"\n              aria-selected=\"false\"\n              tabindex=\"-1\"\n            >\n              收件箱\n            </button>\n          </div>\n          <div class=\"mc-panels\">\n            <div class=\"mc-phone\" aria-hidden=\"true\">\n              <i></i><i></i><i></i><i></i><u></u><s></s>\n            </div>\n            <button class=\"mc-nav\" type=\"button\" aria-label=\"上一张场景卡\"></button\n            ><button class=\"mc-nav\" type=\"button\" aria-label=\"下一张场景卡\"></button>\n            <div class=\"mc-panel on\" role=\"tabpanel\" id=\"mp-0\" aria-labelledby=\"mt-0\">\n              <article style=\"--i: 0\">\n                <p class=\"mc-ask\">航班延误，<span class=\"nowrap\">还有早一点的吗？</span></p>\n                <div class=\"mc-slot\">\n                  <div class=\"mc-fly\">\n                    <div class=\"mc-tile f-grey\">\n                      <div class=\"mc-art\" aria-hidden=\"true\">\n                        <div class=\"s\">\n                          <p class=\"h\">\n                            <span>波士顿，今天</span\n                            ><em><b class=\"tag red\">晚点 2 小时</b></em>\n                          </p>\n                          <p class=\"x2\"><s>7:05</s>9:05</p>\n                          <div class=\"sep\"></div>\n                          <div class=\"li sel\">\n                            <i class=\"ro on\"></i>\n                            <p><b>改乘 7:45</b><span>14C，9:02 落地</span></p>\n                            <em>免费</em>\n                          </div>\n                          <div class=\"li\">\n                            <i class=\"ro\"></i>\n                            <p><b>原航班不变</b><span>14C，10:22 落地</span></p>\n                            <em></em>\n                          </div>\n                          <div class=\"sp\"></div>\n                          <p class=\"b\">查看改签选项</p>\n                        </div>\n                      </div>\n                    </div>\n                  </div>\n                </div>\n                <h3>对比改签选项</h3>\n                <p>把起飞时间和落地时间摆在一起，方便<span class=\"nowrap\">当场选。</span></p>\n              </article>\n              <article style=\"--i: 1\">\n                <p class=\"mc-ask\">帮我值机去<span class=\"nowrap\">里斯本</span></p>\n                <div class=\"mc-slot\">\n                  <div class=\"mc-fly\">\n                    <div class=\"mc-tile f-blue\">\n                      <div class=\"mc-art\" aria-hidden=\"true\">\n                        <div class=\"s\">\n                          <p class=\"h\">\n                            <span>12 月 4 日 周五</span\n                            ><em><b class=\"tag grn\">已值机</b></em>\n                          </p>\n                          <div class=\"rt\">\n                            <p>\n                              <b>BER</b\n                              ><span>18:40</span>\n                            </p>\n                            <svg\n                              class=\"i\"\n                              viewBox=\"0 0 16 16\"\n                              fill=\"none\"\n                              stroke=\"currentColor\"\n                              stroke-width=\"1.5\"\n                              stroke-linecap=\"round\"\n                              stroke-linejoin=\"round\"\n                            >\n                              <path d=\"M2 8h11M9 4l4 4-4 4\" />\n                            </svg>\n                            <p>\n                              <b>LIS</b\n                              ><span>21:25</span>\n                            </p>\n                          </div>\n                          <div class=\"perf\"></div>\n                          <div class=\"g3\">\n                            <p>\n                              <span>登机口</span\n                              ><b\n                                >B42</b\n                              >\n                            </p>\n                            <p>\n                              <span>座位</span\n                              ><b\n                                >14C</b\n                              >\n                            </p>\n                            <p><span>登机顺序</span><b>2</b></p>\n                          </div>\n                          <div class=\"sp\"></div>\n                          <div class=\"bar\"></div>\n                        </div>\n                      </div>\n                    </div>\n                  </div>\n                </div>\n                <h3>留好靠走道的座位</h3>\n                <p>值机开放后，登机口和座位号一起<span class=\"nowrap\">记下来。</span></p>\n              </article>\n              <article style=\"--i: 2\">\n                <p class=\"mc-ask\">找间安静的房，150 <span class=\"nowrap\">美元一晚</span></p>\n                <div class=\"mc-slot\">\n                  <div class=\"mc-fly\">\n                    <div class=\"mc-tile f-map\">\n                      <div class=\"mc-art\" aria-hidden=\"true\">\n                        <svg\n                          class=\"mp\"\n                          viewBox=\"0 0 300 372\"\n                          preserveAspectRatio=\"xMidYMid slice\"\n                        >\n                          <path\n                            d=\"M-10 250C70 232 120 285 310 236V390H-10z\"\n                            fill=\"#DADFE6\"\n                          />\n                          <g stroke=\"#fff\" fill=\"none\">\n                            <path\n                              d=\"M-10 60 310 20M-10 140 310 112M-10 206C90 190 170 236 310 186M60-10 92 236M150-10 168 240M236-10 250 224\"\n                              stroke-width=\"7\"\n                            />\n                            <path\n                              d=\"M-10 100 310 66M-10 176 310 150M20-10 46 236M108-10 130 236M196-10 210 232M276-10 292 220\"\n                              stroke-width=\"3.500\"\n                            />\n                          </g>\n                          <path\n                            d=\"M170 128 236 120 241 148 172 156z\"\n                            fill=\"#DEE0DC\"\n                          /></svg\n                        ><span class=\"pn\" style=\"left: 23%; top: 13%\">$141</span\n                        ><span class=\"pn on\" style=\"left: 47%; top: 29%\">$134</span\n                        ><span class=\"pn\" style=\"left: 70%; top: 17%\">$148</span>\n                        <div class=\"s ft\">\n                          <div class=\"li\">\n                            <i class=\"th\"\n                              ><svg\n                                class=\"i\"\n                                viewBox=\"0 0 16 16\"\n                                fill=\"none\"\n                                stroke=\"currentColor\"\n                                stroke-width=\"1.5\"\n                                stroke-linecap=\"round\"\n                                stroke-linejoin=\"round\"\n                              >\n                                <path\n                                  d=\"M8 14s4.500-4.200 4.500-7.500a4.500 4.500 0 0 0-9 0C3.500 9.800 8 14 8 14z\"\n                                />\n                                <circle cx=\"8\" cy=\"6.500\" r=\"1.500\" /></svg\n                            ></i>\n                            <p>\n                              <b\n                                >河畔客舍</b\n                              ><span>安静小街，阿尔法玛</span>\n                            </p>\n                            <em></em>\n                          </div>\n                          <div class=\"sep\"></div>\n                          <p class=\"r\"><span>两晚</span><em>$268</em></p>\n                          <p class=\"r\"><span>步行到河边</span><em>6 分钟</em></p>\n                        </div>\n                      </div>\n                    </div>\n                  </div>\n                </div>\n                <h3>按预算筛房</h3>\n                <p>三处候选都在预算内，步行就能<span class=\"nowrap\">到河边。</span></p>\n              </article>\n              <article style=\"--i: 3\">\n                <p class=\"mc-ask\">周末出门带什么？</p>\n                <div class=\"mc-slot\">\n                  <div class=\"mc-fly\">\n                    <div class=\"mc-tile f-ink\">\n                      <div class=\"mc-art\" aria-hidden=\"true\">\n                        <div class=\"pd\">\n                          <p class=\"h\"><span>里斯本</span><em>两晚</em></p>\n                          <p class=\"x1\">14°</p>\n                          <div class=\"wx\">\n                            <p>\n                              周五<svg\n                                class=\"i\"\n                                viewBox=\"0 0 16 16\"\n                                fill=\"none\"\n                                stroke=\"currentColor\"\n                                stroke-width=\"1.5\"\n                                stroke-linecap=\"round\"\n                                stroke-linejoin=\"round\"\n                              >\n                                <path\n                                  d=\"M4.500 9.500a2.800 2.800 0 0 1 .2-5.600 3.500 3.500 0 0 1 6.600 1.200 2.300 2.300 0 0 1 .2 4.400zM5.500 12v1.500M8 12v2M10.500 12v1.500\"\n                                /></svg\n                              >14°\n                            </p>\n                            <p>\n                              周六<svg\n                                class=\"i\"\n                                viewBox=\"0 0 16 16\"\n                                fill=\"none\"\n                                stroke=\"currentColor\"\n                                stroke-width=\"1.5\"\n                                stroke-linecap=\"round\"\n                                stroke-linejoin=\"round\"\n                              >\n                                <path\n                                  d=\"M4.500 11.500a2.800 2.800 0 0 1 .2-5.600 3.500 3.500 0 0 1 6.600 1.200 2.300 2.300 0 0 1 .2 4.400z\"\n                                /></svg\n                              >16°\n                            </p>\n                            <p>\n                              周日<svg\n                                class=\"i\"\n                                viewBox=\"0 0 16 16\"\n                                fill=\"none\"\n                                stroke=\"currentColor\"\n                                stroke-width=\"1.5\"\n                                stroke-linecap=\"round\"\n                                stroke-linejoin=\"round\"\n                              >\n                                <circle cx=\"8\" cy=\"8\" r=\"2.800\" />\n                                <path\n                                  d=\"M8 1.500v1.200M8 13.300v1.200M1.500 8h1.200M13.300 8h1.200M3.400 3.400l.9.9M11.700 11.700l.9.9M12.600 3.400l-.9.9M4.300 11.700l-.9.9\"\n                                /></svg\n                              >17°\n                            </p>\n                          </div>\n                        </div>\n                        <div class=\"s ft\">\n                          <p class=\"tk on\">\n                            <i\n                              ><svg\n                                class=\"i\"\n                                viewBox=\"0 0 16 16\"\n                                fill=\"none\"\n                                stroke=\"currentColor\"\n                                stroke-width=\"1.5\"\n                                stroke-linecap=\"round\"\n                                stroke-linejoin=\"round\"\n                              >\n                                <path d=\"m3.500 8.500 3 3 6-7\" /></svg></i\n                            ><span>雨伞</span><em></em>\n                          </p>\n                          <p class=\"tk on\">\n                            <i\n                              ><svg\n                                class=\"i\"\n                                viewBox=\"0 0 16 16\"\n                                fill=\"none\"\n                                stroke=\"currentColor\"\n                                stroke-width=\"1.5\"\n                                stroke-linecap=\"round\"\n                                stroke-linejoin=\"round\"\n                              >\n                                <path d=\"m3.500 8.500 3 3 6-7\" /></svg></i\n                            ><span>薄外套</span><em></em>\n                          </p>\n                          <p class=\"tk\"><i></i><span>充电器</span><em></em></p>\n                          <p class=\"tk\"><i></i><span>防滑鞋</span><em></em></p>\n                        </div>\n                      </div>\n                    </div>\n                  </div>\n                </div>\n                <h3>出门前核对行李</h3>\n                <p>周末降温又有雨，先把外套和<span class=\"nowrap\">雨具带上。</span></p>\n              </article>\n            </div>\n            <div class=\"mc-panel\" role=\"tabpanel\" id=\"mp-1\" aria-labelledby=\"mt-1\">\n              <article style=\"--i: 0\">\n                <p class=\"mc-ask\">准备睡了</p>\n                <div class=\"mc-slot\">\n                  <div class=\"mc-fly\">\n                    <div class=\"mc-tile f-grey\">\n                      <div class=\"mc-art\" aria-hidden=\"true\">\n                        <div class=\"hm\">\n                          <div class=\"hm-l\">\n                            <u></u>\n                            <p><b>灯</b><span>30%</span></p>\n                            <svg\n                              class=\"i\"\n                              viewBox=\"0 0 16 16\"\n                              fill=\"none\"\n                              stroke=\"currentColor\"\n                              stroke-width=\"1.500\"\n                              stroke-linecap=\"round\"\n                              stroke-linejoin=\"round\"\n                            >\n                              <path\n                                d=\"M5.200 2.500h5.600l2.200 6H3zM8 8.500v5M5.500 13.500h5\"\n                              />\n                            </svg>\n                          </div>\n                          <div class=\"hm-t\">\n                            <svg\n                              class=\"i\"\n                              viewBox=\"0 0 16 16\"\n                              fill=\"none\"\n                              stroke=\"currentColor\"\n                              stroke-width=\"1.500\"\n                              stroke-linecap=\"round\"\n                              stroke-linejoin=\"round\"\n                            >\n                              <rect\n                                x=\"3.500\"\n                                y=\"7\"\n                                width=\"9\"\n                                height=\"6.500\"\n                                rx=\"1.800\"\n                              />\n                              <path d=\"M5.500 7V5a2.500 2.500 0 0 1 5 0v2\" />\n                            </svg>\n                            <p><b>大门</b><span>已上锁</span></p>\n                          </div>\n                          <div class=\"hm-t\">\n                            <svg\n                              class=\"i\"\n                              viewBox=\"0 0 16 16\"\n                              fill=\"none\"\n                              stroke=\"currentColor\"\n                              stroke-width=\"1.500\"\n                              stroke-linecap=\"round\"\n                              stroke-linejoin=\"round\"\n                            >\n                              <path\n                                d=\"M2.500 2.500h11M3.500 2.500v8.500h9V2.500M3.500 5.400h9M3.500 8.200h9M8 11v2.500\"\n                              />\n                            </svg>\n                            <p><b>百叶窗</b><span>已关闭</span></p>\n                          </div>\n                          <div class=\"hm-h\">\n                            <p class=\"h\"><span>暖气</span><em>到 7:00</em></p>\n                            <p class=\"x2\">18°</p>\n                            <div class=\"hm-d\">\n                              <i class=\"on\"></i><i class=\"on\"></i><i class=\"on\"></i\n                              ><i class=\"on\"></i><i class=\"on\"></i><i class=\"on\"></i\n                              ><i class=\"on\"></i><i class=\"on\"></i><i class=\"on\"></i\n                              ><i class=\"at\"></i><i></i><i></i><i></i><i></i><i></i\n                              ><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i\n                              ><i></i><i></i>\n                            </div>\n                          </div>\n                        </div>\n                      </div>\n                    </div>\n                  </div>\n                </div>\n                <h3>切换到<span class=\"nowrap\">夜间模式</span></h3>\n                <p>灯光调暗，门锁和暖气<span class=\"nowrap\">一并检查。</span></p>\n              </article>\n              <article style=\"--i: 1\">\n                <p class=\"mc-ask\">漏水维修归谁管？</p>\n                <div class=\"mc-slot\">\n                  <div class=\"mc-fly\">\n                    <div class=\"mc-tile f-tint\">\n                      <div class=\"mc-art\" aria-hidden=\"true\">\n                        <div class=\"s doc\">\n                          <p class=\"h fi\">\n                            <span\n                              ><svg\n                                class=\"i\"\n                                viewBox=\"0 0 16 16\"\n                                fill=\"none\"\n                                stroke=\"currentColor\"\n                                stroke-width=\"1.5\"\n                                stroke-linecap=\"round\"\n                                stroke-linejoin=\"round\"\n                              >\n                                <path\n                                  d=\"M9 1.800H4.800A1.300 1.300 0 0 0 3.500 3.100v9.800a1.300 1.300 0 0 0 1.300 1.300h6.400a1.300 1.300 0 0 0 1.300-1.300V5.300zM9 1.800v3.500h3.500\"\n                                /></svg\n                              >房屋租赁合同.pdf</span\n                            ><em>第 7 页</em>\n                          </p>\n                          <div class=\"dc\">\n                            <h6>12. 维修</h6>\n                            <p>\n                              租客应保持房间整洁，如有损坏应及时告知房东。\n                              <mark\n                                >房东负责维修所有固定设施、管道和下水道，</mark\n                              >租客无需承担费用，并在接到通知后十日<span class=\"nowrap\">内完成。</span>\n                            </p>\n                            <h6>13. 入户</h6>\n                            <p>\n                              房东需提前两天书面通知，方可在九点至六点<span class=\"nowrap\">之间进入。</span>\n                            </p>\n                            <h6>14. 宠物</h6>\n                            <p>\n                              经房东书面同意，可养一只猫或一只<span class=\"nowrap\">小型犬。</span>\n                            </p>\n                          </div>\n                        </div>\n                      </div>\n                    </div>\n                  </div>\n                </div>\n                <h3>定位维修条款</h3>\n                <p>从租赁合同里挑出责任和时限，直接<span class=\"nowrap\">标到原文。</span></p>\n              </article>\n              <article style=\"--i: 2\">\n                <p class=\"mc-ask\">补一下这周的食材</p>\n                <div class=\"mc-slot\">\n                  <div class=\"mc-fly\">\n                    <div class=\"mc-tile f-butter\">\n                      <div class=\"mc-art\" aria-hidden=\"true\">\n                        <div class=\"s\">\n                          <p class=\"h\"><span>周日</span><em>6 件中 4 件</em></p>\n                          <div class=\"pg\"><i style=\"width: 66.6%\"></i></div>\n                          <p class=\"tk on\">\n                            <i\n                              ><svg\n                                class=\"i\"\n                                viewBox=\"0 0 16 16\"\n                                fill=\"none\"\n                                stroke=\"currentColor\"\n                                stroke-width=\"1.5\"\n                                stroke-linecap=\"round\"\n                                stroke-linejoin=\"round\"\n                              >\n                                <path d=\"m3.500 8.500 3 3 6-7\" /></svg></i\n                            ><span>燕麦奶</span><em>2</em>\n                          </p>\n                          <p class=\"tk on\">\n                            <i\n                              ><svg\n                                class=\"i\"\n                                viewBox=\"0 0 16 16\"\n                                fill=\"none\"\n                                stroke=\"currentColor\"\n                                stroke-width=\"1.5\"\n                                stroke-linecap=\"round\"\n                                stroke-linejoin=\"round\"\n                              >\n                                <path d=\"m3.500 8.500 3 3 6-7\" /></svg></i\n                            ><span>柠檬</span><em>6</em>\n                          </p>\n                          <p class=\"tk on\">\n                            <i\n                              ><svg\n                                class=\"i\"\n                                viewBox=\"0 0 16 16\"\n                                fill=\"none\"\n                                stroke=\"currentColor\"\n                                stroke-width=\"1.5\"\n                                stroke-linecap=\"round\"\n                                stroke-linejoin=\"round\"\n                              >\n                                <path d=\"m3.500 8.500 3 3 6-7\" /></svg></i\n                            ><span>罗勒</span><em>1</em>\n                          </p>\n                          <p class=\"tk on\">\n                            <i\n                              ><svg\n                                class=\"i\"\n                                viewBox=\"0 0 16 16\"\n                                fill=\"none\"\n                                stroke=\"currentColor\"\n                                stroke-width=\"1.5\"\n                                stroke-linecap=\"round\"\n                                stroke-linejoin=\"round\"\n                              >\n                                <path d=\"m3.500 8.500 3 3 6-7\" /></svg></i\n                            ><span>切达奶酪</span\n                            ><em\n                              >400 g</em\n                            >\n                          </p>\n                          <p class=\"tk\"><i></i><span>意面</span><em>2</em></p>\n                          <p class=\"tk\"><i></i><span>橄榄油</span><em>1</em></p>\n                          <div class=\"sp\"></div>\n                          <div class=\"sep\"></div>\n                          <p class=\"r str\"><span>已加入购物车</span><em>$64.20</em></p>\n                        </div>\n                      </div>\n                    </div>\n                  </div>\n                </div>\n                <h3>按菜单补货</h3>\n                <p>对照一周菜单，把缺的食材<span class=\"nowrap\">加入清单。</span></p>\n              </article>\n              <article style=\"--i: 3\">\n                <p class=\"mc-ask\">安排一次上门检修</p>\n                <div class=\"mc-slot\">\n                  <div class=\"mc-fly\">\n                    <div class=\"mc-tile f-grey\">\n                      <div class=\"mc-art\" aria-hidden=\"true\">\n                        <div class=\"s\">\n                          <p class=\"h\"><span>周二</span><em>12 月 8 日</em></p>\n                          <div class=\"dy\">\n                            <p><span>8</span></p>\n                            <p><span>9</span></p>\n                            <p><span>10</span></p>\n                            <p><span>11</span></p>\n                            <p><span>12</span></p>\n                            <p><span>1</span></p>\n                            <b style=\"--t: 1; --n: 1.5\"\n                              >上门检修<span>已预留，9 点到 10:30</span></b\n                            ><b class=\"q\" style=\"--t: 3; --n: 1\">项目例会</b\n                            ><b class=\"q\" style=\"--t: 4.5; --n: 1\">午饭预约</b>\n                          </div>\n                        </div>\n                      </div>\n                    </div>\n                  </div>\n                </div>\n                <h3>留好上门时段</h3>\n                <p>把检修排在会议之前，日历上<span class=\"nowrap\">留够时间。</span></p>\n              </article>\n            </div>\n            <div class=\"mc-panel\" role=\"tabpanel\" id=\"mp-2\" aria-labelledby=\"mt-2\">\n              <article style=\"--i: 0\">\n                <p class=\"mc-ask\">上个月的开销<span class=\"nowrap\">怎么分？</span></p>\n                <div class=\"mc-slot\">\n                  <div class=\"mc-fly\">\n                    <div class=\"mc-tile f-grey\">\n                      <div class=\"mc-art\" aria-hidden=\"true\">\n                        <div class=\"s\">\n                          <p class=\"h\"><span>十一月</span><em>已花</em></p>\n                          <p class=\"x2\">$2,140</p>\n                          <div class=\"st\">\n                            <i style=\"flex: 940; background: #205bff\"></i\n                            ><i style=\"flex: 440; background: #8fb0ff\"></i\n                            ><i style=\"flex: 390; background: #16397f\"></i\n                            ><i style=\"flex: 370; background: #cbd3e6\"></i>\n                          </div>\n                          <p class=\"r\">\n                            <span\n                              ><i class=\"dt\" style=\"background: #205bff\"></i>居家</span\n                            ><em>$940</em>\n                          </p>\n                          <p class=\"r\">\n                            <span\n                              ><i class=\"dt\" style=\"background: #8fb0ff\"></i>餐饮</span\n                            ><em>$440</em>\n                          </p>\n                          <p class=\"r\">\n                            <span\n                              ><i class=\"dt\" style=\"background: #16397f\"></i>出行</span\n                            ><em>$390</em>\n                          </p>\n                          <p class=\"r\">\n                            <span\n                              ><i class=\"dt\" style=\"background: #cbd3e6\"></i>娱乐</span\n                            ><em>$370</em>\n                          </p>\n                        </div>\n                      </div>\n                    </div>\n                  </div>\n                </div>\n                <h3>按类查看支出</h3>\n                <p>上月支出按四类归好，<span class=\"nowrap\">明细一目了然。</span></p>\n              </article>\n              <article style=\"--i: 1\">\n                <p class=\"mc-ask\">哪些订阅<span class=\"nowrap\">闲置了？</span></p>\n                <div class=\"mc-slot\">\n                  <div class=\"mc-fly\">\n                    <div class=\"mc-tile f-pink\">\n                      <div class=\"mc-art\" aria-hidden=\"true\">\n                        <div class=\"s\">\n                          <p class=\"h\"><span>订阅</span><em>4</em></p>\n                          <div class=\"li\">\n                            <i class=\"av\" style=\"background: #ededef; color: #1a1b1e\"\n                              >G</i\n                            >\n                            <p><b>健身房</b><span>49 美元，没在用</span></p>\n                            <em><b class=\"pl\">待确认</b></em>\n                          </div>\n                          <div class=\"li\">\n                            <i class=\"av\" style=\"background: #ededef; color: #1a1b1e\"\n                              >M</i\n                            >\n                            <p><b>音乐</b><span>今天用过</span></p>\n                            <em>$11</em>\n                          </div>\n                          <div class=\"li\">\n                            <i class=\"av\" style=\"background: #ededef; color: #1a1b1e\"\n                              >C</i\n                            >\n                            <p><b>云存储</b><span>今天用过</span></p>\n                            <em>$3</em>\n                          </div>\n                          <div class=\"li\">\n                            <i class=\"av\" style=\"background: #ededef; color: #1a1b1e\"\n                              >N</i\n                            >\n                            <p><b>新闻</b><span>周日用过</span></p>\n                            <em>$8</em>\n                          </div>\n                          <div class=\"sp\"></div>\n                          <div class=\"sep\"></div>\n                          <p class=\"r str red\">\n                            <span>预计每年可省</span><em>$588</em>\n                          </p>\n                        </div>\n                      </div>\n                    </div>\n                  </div>\n                </div>\n                <h3>核对闲置<span class=\"nowrap\">订阅</span></h3>\n                <p>先按使用频率筛一遍，<span class=\"nowrap\">确认后再退。</span></p>\n              </article>\n              <article style=\"--i: 2\">\n                <p class=\"mc-ask\">把季末的<span class=\"nowrap\">收据汇总</span></p>\n                <div class=\"mc-slot\">\n                  <div class=\"mc-fly\">\n                    <div class=\"mc-tile f-grey\">\n                      <div class=\"mc-art\" aria-hidden=\"true\">\n                        <i class=\"bk b2\"></i><i class=\"bk b1\"></i>\n                        <div class=\"s pk\">\n                          <p class=\"h\">\n                            <span>季度报销单</span><em><b class=\"tag grn\">已就绪</b></em>\n                          </p>\n                          <p class=\"x2\">$482.30</p>\n                          <div class=\"sep\"></div>\n                          <p class=\"r sm\">\n                            <span>火车<small>4</small></span\n                            ><em>$216.80</em>\n                          </p>\n                          <p class=\"r sm\">\n                            <span>餐饮<small>4</small></span\n                            ><em>$142.50</em>\n                          </p>\n                          <p class=\"r sm\">\n                            <span>打车<small>2</small></span\n                            ><em>$68.00</em>\n                          </p>\n                          <p class=\"r sm\">\n                            <span>电话<small>1</small></span\n                            ><em>$55.00</em>\n                          </p>\n                          <div class=\"sp\"></div>\n                          <p class=\"b\">核对明细</p>\n                        </div>\n                      </div>\n                    </div>\n                  </div>\n                </div>\n                <h3>汇总季度收据</h3>\n                <p>把零散票据按支出类别整理成<span class=\"nowrap\">报销单。</span></p>\n              </article>\n              <article style=\"--i: 3\">\n                <p class=\"mc-ask\">这期燃气费正常吗？</p>\n                <div class=\"mc-slot\">\n                  <div class=\"mc-fly\">\n                    <div class=\"mc-tile f-tint\">\n                      <div class=\"mc-art\" aria-hidden=\"true\">\n                        <div class=\"s\">\n                          <p class=\"h\"><span>燃气费</span><em>12 月 8 日到期</em></p>\n                          <p class=\"x2\">$42.10</p>\n                          <div class=\"sp\"></div>\n                          <div class=\"bars\">\n                            <p><i style=\"height: 62%\"></i>7 月</p>\n                            <p><i style=\"height: 70%\"></i>8 月</p>\n                            <p><i style=\"height: 64%\"></i>9 月</p>\n                            <p><i style=\"height: 58%\"></i>10 月</p>\n                            <p><i style=\"height: 60%\"></i>11 月</p>\n                            <p class=\"on\"><i style=\"height: 61%\"></i>12 月</p>\n                          </div>\n                          <p class=\"r mt\"><span>接近上月</span><em>+ $0.40</em></p>\n                          <p class=\"b\">确认金额</p>\n                        </div>\n                      </div>\n                    </div>\n                  </div>\n                </div>\n                <h3>核对本期账单</h3>\n                <p>对照往期金额，确认后再<span class=\"nowrap\">安排付款。</span></p>\n              </article>\n            </div>\n            <div class=\"mc-panel\" role=\"tabpanel\" id=\"mp-3\" aria-labelledby=\"mt-3\">\n              <article style=\"--i: 0\">\n                <p class=\"mc-ask\">下次家庭聚餐哪天？</p>\n                <div class=\"mc-slot\">\n                  <div class=\"mc-fly\">\n                    <div class=\"mc-tile f-grey\">\n                      <div class=\"mc-art\" aria-hidden=\"true\">\n                        <div class=\"s\">\n                          <p class=\"h\"><span>十二月</span><em>12 月 6 日 周日</em></p>\n                          <div class=\"cal\">\n                            <span>M</span><span>T</span><span>W</span><span>T</span\n                            ><span>F</span><span>S</span><span>S</span><u></u\n                            ><span class=\"\">1</span><span class=\"\">2</span\n                            ><span class=\"\">3</span><span class=\"\">4</span\n                            ><span class=\"\">5</span><span class=\"on\">6</span\n                            ><span class=\"\">7</span><span class=\"\">8</span\n                            ><span class=\"\">9</span><span class=\"\">10</span\n                            ><span class=\"\">11</span><span class=\"\">12</span\n                            ><span class=\"\">13</span><span class=\"\">14</span\n                            ><span class=\"\">15</span><span class=\"\">16</span\n                            ><span class=\"\">17</span><span class=\"\">18</span\n                            ><span class=\"\">19</span><span class=\"\">20</span\n                            ><span class=\"\">21</span><span class=\"\">22</span\n                            ><span class=\"\">23</span><span class=\"\">24</span\n                            ><span class=\"\">25</span><span class=\"\">26</span\n                            ><span class=\"\">27</span>\n                          </div>\n                          <div class=\"sp\"></div>\n                          <div class=\"sep\"></div>\n                          <div class=\"li\">\n                            <i class=\"av\" style=\"background: #205bff; color: #fff\">M</i>\n                            <p>\n                              <b>周日家庭聚餐</b\n                              ><span>中午 12 点，记得确认人数</span>\n                            </p>\n                            <em></em>\n                          </div>\n                        </div>\n                      </div>\n                    </div>\n                  </div>\n                </div>\n                <h3>查找日历约定</h3>\n                <p>日期、时间和备注，<span class=\"nowrap\">一起带出来。</span></p>\n              </article>\n              <article style=\"--i: 1\">\n                <p class=\"mc-ask\">还有谁没确认？</p>\n                <div class=\"mc-slot\">\n                  <div class=\"mc-fly\">\n                    <div class=\"mc-tile f-ink\">\n                      <div class=\"mc-art\" aria-hidden=\"true\">\n                        <div class=\"pd full\">\n                          <p class=\"h\"><span>周末桌游局</span><em>12 月 12 日 周六</em></p>\n                          <p class=\"x1\">14<small>/ 18 人</small></p>\n                          <div class=\"sp\"></div>\n                          <div class=\"ppl\">\n                            <i style=\"background: #ffffff\">N</i\n                            ><i style=\"background: #dadadf\">T</i\n                            ><i style=\"background: #b9b9c0\">S</i\n                            ><i style=\"background: #ffffff\">P</i\n                            ><i style=\"background: #ffffff\">J</i\n                            ><i style=\"background: #dadadf\">A</i\n                            ><i style=\"background: #b9b9c0\">D</i\n                            ><i style=\"background: #ffffff\">L</i\n                            ><i style=\"background: #ffffff\">R</i\n                            ><i style=\"background: #dadadf\">K</i\n                            ><i style=\"background: #b9b9c0\">E</i\n                            ><i style=\"background: #ffffff\">O</i\n                            ><i style=\"background: #ffffff\">B</i\n                            ><i style=\"background: #dadadf\">I</i><i class=\"no\">L</i\n                            ><i class=\"no\">D</i><i class=\"no\">C</i><i class=\"no\">W</i>\n                          </div>\n                          <div class=\"sep\"></div>\n                          <p class=\"r\"><span>已提醒 4 人</span><em>刚刚</em></p>\n                        </div>\n                      </div>\n                    </div>\n                  </div>\n                </div>\n                <h3>跟进活动回执</h3>\n                <p>把已确认和待回复的人<span class=\"nowrap\">分开看。</span></p>\n              </article>\n              <article style=\"--i: 2\">\n                <p class=\"mc-ask\">问问小林近况</p>\n                <div class=\"mc-slot\">\n                  <div class=\"mc-fly\">\n                    <div class=\"mc-tile f-grey\">\n                      <div class=\"mc-art\" aria-hidden=\"true\">\n                        <div class=\"s\">\n                          <div class=\"li tp\">\n                            <i class=\"av\" style=\"background: #e6e6e9; color: #1a1b1e\"\n                              >L</i\n                            >\n                            <p>\n                              <b>小林</b\n                              ><span>上次联系在六月</span>\n                            </p>\n                          </div>\n                          <div class=\"mo\">\n                            <p class=\"on\"><i></i>4 月</p>\n                            <p class=\"on\"><i></i>5 月</p>\n                            <p class=\"on\"><i></i>6 月</p>\n                            <p class=\"\"><i></i>7 月</p>\n                            <p class=\"\"><i></i>8 月</p>\n                            <p class=\"\"><i></i>9 月</p>\n                            <p class=\"\"><i></i>10 月</p>\n                            <p class=\"\"><i></i>11 月</p>\n                          </div>\n                          <div class=\"sp\"></div>\n                          <p class=\"nt\">\n                            搬家还顺利吗？周四有空的话，<span class=\"nowrap\">喝杯咖啡？</span>\n                          </p>\n                          <div class=\"b2s\">\n                            <p class=\"b\">发送</p>\n                            <p class=\"b lt\">编辑</p>\n                          </div>\n                        </div>\n                      </div>\n                    </div>\n                  </div>\n                </div>\n                <h3>起草一条问候</h3>\n                <p>把上次聊过的话题带上，起草<span class=\"nowrap\">一句问候。</span></p>\n              </article>\n              <article style=\"--i: 3\">\n                <p class=\"mc-ask\">四人周四聚餐，<span class=\"nowrap\">几点合适？</span></p>\n                <div class=\"mc-slot\">\n                  <div class=\"mc-fly\">\n                    <div class=\"mc-tile f-butter\">\n                      <div class=\"mc-art\" aria-hidden=\"true\">\n                        <div class=\"s\">\n                          <p class=\"h\"><span>晚饭</span><em>周四</em></p>\n                          <p class=\"x2\">7:30</p>\n                          <div class=\"sp\"></div>\n                          <div class=\"gr\">\n                            <u></u>\n                            <p class=\"gp\">\n                              <span>你</span><i style=\"left: 0%; width: 46%\"></i>\n                            </p>\n                            <p class=\"gp\">\n                              <span\n                                >小林</span\n                              ><i style=\"left: 10%; width: 34%\"></i>\n                            </p>\n                            <p class=\"gp\">\n                              <span\n                                >小周</span\n                              ><i style=\"left: 0%; width: 22%\"></i\n                              ><i style=\"left: 82%; width: 18%\"></i>\n                            </p>\n                            <p class=\"gp\">\n                              <span\n                                >小陈</span\n                              ><i style=\"left: 28%; width: 18%\"></i\n                              ><i style=\"left: 84%; width: 16%\"></i>\n                            </p>\n                            <p class=\"ax\">\n                              <span></span><em>5</em><em>6</em><em>7</em><em>8</em\n                              ><em>9</em>\n                            </p>\n                          </div>\n                        </div>\n                      </div>\n                    </div>\n                  </div>\n                </div>\n                <h3>找出都能赴约<span class=\"nowrap\">的时间</span></h3>\n                <p>把共享日历排在一起，<span class=\"nowrap\">再挑空档。</span></p>\n              </article>\n            </div>\n            <div class=\"mc-panel\" role=\"tabpanel\" id=\"mp-4\" aria-labelledby=\"mt-4\">\n              <article style=\"--i: 0\">\n                <p class=\"mc-ask\">今天的邮件里，<span class=\"nowrap\">哪些要回？</span></p>\n                <div class=\"mc-slot\">\n                  <div class=\"mc-fly\">\n                    <div class=\"mc-tile f-tint\">\n                      <div class=\"mc-art\" aria-hidden=\"true\">\n                        <div class=\"s\">\n                          <p class=\"h\"><span>等你处理</span><em>4</em></p>\n                          <div class=\"li ml\">\n                            <i class=\"av\" style=\"background: #ededef; color: #1a1b1e\"\n                              >P</i\n                            >\n                            <p>\n                              <b\n                                >小周</b\n                              ><span>评审能改到 2 点吗？</span>\n                            </p>\n                            <em>8:41</em>\n                          </div>\n                          <div class=\"li ml\">\n                            <i class=\"av\" style=\"background: #ededef; color: #1a1b1e\"\n                              >D</i\n                            >\n                            <p>\n                              <b\n                                >小林</b\n                              ><span>合同请确认一下</span>\n                            </p>\n                            <em>8:20</em>\n                          </div>\n                          <div class=\"li ml\">\n                            <i class=\"av\" style=\"background: #ededef; color: #1a1b1e\"\n                              >S</i\n                            >\n                            <p><b>学校</b><span>活动回执</span></p>\n                            <em>7:55</em>\n                          </div>\n                          <div class=\"li ml\">\n                            <i class=\"av\" style=\"background: #ededef; color: #1a1b1e\"\n                              >S</i\n                            >\n                            <p>\n                              <b>小陈</b\n                              ><span>周四的评审材料</span>\n                            </p>\n                            <em>7:12</em>\n                          </div>\n                          <div class=\"sp\"></div>\n                          <div class=\"sep\"></div>\n                          <p class=\"r mu\"><span>订阅邮件</span><em>52</em></p>\n                          <p class=\"r mu\"><span>系统通知</span><em>33</em></p>\n                          <p class=\"r mu\"><span>收据</span><em>31</em></p>\n                        </div>\n                      </div>\n                    </div>\n                  </div>\n                </div>\n                <h3>挑出该回的邮件</h3>\n                <p>120 封邮件先归类，四封<span class=\"nowrap\">需要回复。</span></p>\n              </article>\n              <article style=\"--i: 1\">\n                <p class=\"mc-ask\">回一下评审时间</p>\n                <div class=\"mc-slot\">\n                  <div class=\"mc-fly\">\n                    <div class=\"mc-tile f-grey\">\n                      <div class=\"mc-art\" aria-hidden=\"true\">\n                        <div class=\"s\">\n                          <p class=\"r fl\">\n                            <span>收件人</span\n                            ><em\n                              >小周</em\n                            >\n                          </p>\n                          <p class=\"r fl\"><span>主题</span><em>回复：周四评审</em></p>\n                          <div class=\"tx\">\n                            <p>小周你好，</p>\n                            <p>\n                              周四 2 点可以。我会带上方案，<span class=\"nowrap\">会上一起过。</span>\n                            </p>\n                            <p>谢谢！<br />小许</p>\n                          </div>\n                          <div class=\"sp\"></div>\n                          <div class=\"b2s\">\n                            <p class=\"b\">发送</p>\n                            <p class=\"b lt\">草稿，未发送</p>\n                          </div>\n                        </div>\n                      </div>\n                    </div>\n                  </div>\n                </div>\n                <h3>先看一眼草稿</h3>\n                <p>回复写好后留在草稿箱，<span class=\"nowrap\">等你确认。</span></p>\n              </article>\n              <article style=\"--i: 2\">\n                <p class=\"mc-ask\">清理订阅邮件</p>\n                <div class=\"mc-slot\">\n                  <div class=\"mc-fly\">\n                    <div class=\"mc-tile f-grey\">\n                      <div class=\"mc-art\" aria-hidden=\"true\">\n                        <div class=\"s bl\">\n                          <p class=\"h\"><span>发件人</span><em>30 天</em></p>\n                          <div class=\"li gone\">\n                            <i class=\"av\" style=\"background: #ededef; color: #1a1b1e\"\n                              >D</i\n                            >\n                            <p><b>今日特价</b><span>发了 30 封，打开 0 封</span></p>\n                            <em>已退订</em>\n                          </div>\n                          <div class=\"li gone\">\n                            <i class=\"av\" style=\"background: #ededef; color: #1a1b1e\"\n                              >S</i\n                            >\n                            <p><b>每周鞋讯</b><span>发了 9 封，打开 0 封</span></p>\n                            <em>已退订</em>\n                          </div>\n                          <div class=\"li keep\">\n                            <i class=\"av\" style=\"background: #205bff; color: #fff\">M</i>\n                            <p><b>妈妈</b><span>发了 6 封，打开 6 封</span></p>\n                            <em>保留</em>\n                          </div>\n                          <div class=\"li gone\">\n                            <i class=\"av\" style=\"background: #ededef; color: #1a1b1e\"\n                              >L</i\n                            >\n                            <p>\n                              <b>最后机会，又来了</b><span>发了 14 封，打开 0 封</span>\n                            </p>\n                            <em>已退订</em>\n                          </div>\n                          <div class=\"li gone\">\n                            <i class=\"av\" style=\"background: #ededef; color: #1a1b1e\"\n                              >Y</i\n                            >\n                            <p><b>你的购物车</b><span>发了 11 封，打开 1 封</span></p>\n                            <em>已退订</em>\n                          </div>\n                        </div>\n                      </div>\n                    </div>\n                  </div>\n                </div>\n                <h3>筛掉低频订阅</h3>\n                <p>对照近 30 天的阅读记录，<span class=\"nowrap\">再决定留谁。</span></p>\n              </article>\n              <article style=\"--i: 3\">\n                <p class=\"mc-ask\">找出签好的场地协议</p>\n                <div class=\"mc-slot\">\n                  <div class=\"mc-fly\">\n                    <div class=\"mc-tile f-sand\">\n                      <div class=\"mc-art\" aria-hidden=\"true\">\n                        <div class=\"s qs\">\n                          <p class=\"q\">\n                            <svg\n                              class=\"i\"\n                              viewBox=\"0 0 16 16\"\n                              fill=\"none\"\n                              stroke=\"currentColor\"\n                              stroke-width=\"1.5\"\n                              stroke-linecap=\"round\"\n                              stroke-linejoin=\"round\"\n                            >\n                              <circle cx=\"7\" cy=\"7\" r=\"4.500\" />\n                              <path d=\"m10.500 10.500 3 3\" /></svg\n                            >三月签的场地协议\n                          </p>\n                        </div>\n                        <div class=\"s ft\">\n                          <div class=\"pv\">\n                            <h6>场地使用协议</h6>\n                            <p>\n                              双方于 3 月 14 日签署，场地使用日期自 4 月 1 <span class=\"nowrap\">日起。</span>\n                            </p>\n                            <svg viewBox=\"0 0 120 40\">\n                              <path\n                                d=\"M6 30c10-22 18-26 18-12s-8 18-2 12 12-18 16-10-4 14 4 8 8-12 14-8 2 8 12 4 10-6 22-4\"\n                                fill=\"none\"\n                                stroke=\"#205BFF\"\n                                stroke-width=\"2.200\"\n                                stroke-linecap=\"round\"\n                              />\n                            </svg>\n                          </div>\n                          <div class=\"sep\"></div>\n                          <div class=\"li nb\">\n                            <i class=\"th\"\n                              ><svg\n                                class=\"i\"\n                                viewBox=\"0 0 16 16\"\n                                fill=\"none\"\n                                stroke=\"currentColor\"\n                                stroke-width=\"1.5\"\n                                stroke-linecap=\"round\"\n                                stroke-linejoin=\"round\"\n                              >\n                                <path\n                                  d=\"M9 1.800H4.800A1.300 1.300 0 0 0 3.500 3.100v9.800a1.300 1.300 0 0 0 1.300 1.300h6.400a1.300 1.300 0 0 0 1.300-1.300V5.300zM9 1.800v3.500h3.500\"\n                                /></svg\n                            ></i>\n                            <p>\n                              <b>场地协议（已签）.pdf</b><span>小林发来，3 月 14 日</span>\n                            </p>\n                            <em></em>\n                          </div>\n                        </div>\n                      </div>\n                    </div>\n                  </div>\n                </div>\n                <h3>按线索找文件</h3>\n                <p>给出日期和文件用途，看看<span class=\"nowrap\">匹配结果。</span></p>\n              </article>\n            </div>\n          </div>\n        </section>";

function createSlidingPill(tabsEl, tabs, initialIdx) {
  const pill = document.createElement('div');
  pill.className = 'mc-tabs-on jump';
  pill.setAttribute('aria-hidden', 'true');
  const labels = tabs.map(t => {
    const span = document.createElement('span');
    span.textContent = t.textContent?.trim() ?? '';
    pill.append(span);
    return span;
  });
  tabsEl.append(pill);
  tabsEl.classList.add('has-pill');

  let active = initialIdx;
  const sync = () => {
    const first = tabs[0];
    const last = tabs[tabs.length - 1];
    const cur = tabs[active];
    if (!first || !last || !cur) return;
    const totalW = last.offsetLeft + last.offsetWidth - first.offsetLeft;
    pill.style.left = `${first.offsetLeft}px`;
    pill.style.top = `${first.offsetTop}px`;
    pill.style.width = `${totalW}px`;
    pill.style.height = `${first.offsetHeight}px`;
    tabs.forEach((tab, idx) => {
      const s = labels[idx];
      if (s) {
        s.style.left = `${tab.offsetLeft - first.offsetLeft}px`;
        s.style.width = `${tab.offsetWidth}px`;
      }
    });
    const left = cur.offsetLeft - first.offsetLeft;
    const right = totalW - left - cur.offsetWidth;
    pill.style.clipPath = `inset(0 ${right}px 0 ${left}px round 99px)`;
  };

  const ro = new ResizeObserver(() => {
    pill.classList.add('jump');
    sync();
    pill.offsetWidth;
    pill.classList.remove('jump');
  });
  ro.observe(tabsEl);
  sync();
  pill.offsetWidth;
  pill.classList.remove('jump');
  return {
    update(idx) {
      active = idx;
      sync();
    },
    destroy() {
      ro.disconnect();
    },
  };
}

const setOffset = (el, o) => {
  el.dataset.o = String(o);
  el.style.setProperty('--o', String(o));
  el.style.setProperty('--d', String(Math.abs(o) % 2));
};

/**
 * Mounts the Multi-Category Phone Carousel component.
 */
function mountCommaMore(container, options = {}) {
  const {
    title,
    subtitle,
    activeTab = 0,
    autoRotate = true,
    onTabChange = null,
    onCardChange = null,
  } = options;

  container.classList.add('home-toc');
  container.innerHTML = MORE_TEMPLATE;

  const section = container.querySelector('#more');
  if (title !== undefined) section.querySelector('h2').innerHTML = title;
  if (subtitle !== undefined) section.querySelector('.sub').innerHTML = subtitle;

  const tabs = [...section.querySelectorAll('.mc-tabs [role=tab]')];
  const panels = [...section.querySelectorAll('.mc-panel')];
  const panelsWrap = section.querySelector('.mc-panels');
  const tabsEl = section.querySelector('.mc-tabs');
  const navBtns = [...panelsWrap.querySelectorAll('.mc-nav')];
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const cardsByPanel = panels.map(p => [...p.querySelectorAll('article')]);
  const cardIndices = panels.map(() => 0);

  let currentTab = Math.max(0, Math.min(tabs.length - 1, Number(activeTab) || 0));
  let interacted = reducedMotion || !autoRotate;
  let hovered = false;
  let inView = true;
  let ticks = 0;
  let swapTimer = 0;

  const jump = (list, fn) => {
    for (const el of list) el.classList.add('jump');
    fn();
    panelsWrap.offsetWidth;
    for (const el of list) el.classList.remove('jump');
  };

  const layoutPanel = (pIdx, dir) => {
    const list = cardsByPanel[pIdx] ?? [];
    const cur = cardIndices[pIdx] ?? 0;
    list.forEach((card, idx) => {
      const target = ((idx - cur + 5) % 4) - 1;
      const prev = Number(card.dataset.o);
      if (dir > 0 && target === 1 && prev !== 2) jump([card], () => setOffset(card, 2));
      if (dir < 0 && target === -1 && prev !== -2) jump([card], () => setOffset(card, -2));
      const next = dir > 0 && prev === -1 ? -2 : dir < 0 && prev === 1 ? 2 : target;
      setOffset(card, next);
      card.inert = target !== 0 && Math.abs(target) !== 1;
      card.style.cursor = Math.abs(target) === 1 ? 'pointer' : '';
    });
  };

  const scaleAnimMap = new WeakMap();
  const pulseCards = (pIdx, dir) => {
    if (reducedMotion || typeof Element.prototype.animate !== 'function') return;
    for (const card of cardsByPanel[pIdx] ?? []) {
      const fly = card.querySelector('.mc-fly');
      if (!fly) continue;
      const order = 2 + Number(card.dataset.o) * dir;
      const curScale = getComputedStyle(fly).scale;
      scaleAnimMap.get(fly)?.cancel();
      scaleAnimMap.set(
        fly,
        fly.animate(
          [
            { scale: curScale === 'none' ? '1' : curScale },
            { scale: '0.95', offset: 0.4 },
            { scale: '1' },
          ],
          {
            duration: 620,
            delay: order * 40 - order * order * 5,
            easing: 'cubic-bezier(0.32, 0.72, 0, 1)',
            fill: 'backwards',
          },
        ),
      );
    }
  };

  const stepCard = dir => {
    section.style.setProperty('--sdir', String(dir));
    cardIndices[currentTab] = ((cardIndices[currentTab] ?? 0) + dir + 4) % 4;
    layoutPanel(currentTab, dir);
    pulseCards(currentTab, dir);
    if (typeof onCardChange === 'function') onCardChange(cardIndices[currentTab], currentTab);
  };

  panels.forEach((_, idx) => layoutPanel(idx, 0));

  const pill = tabsEl ? createSlidingPill(tabsEl, tabs, currentTab) : null;

  const setTab = nextIdx => {
    const idx = Math.max(0, Math.min(tabs.length - 1, nextIdx));
    const prev = currentTab;
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === idx));
      tab.tabIndex = i === idx ? 0 : -1;
    });
    pill?.update(idx);
    if (idx !== currentTab) {
      section.style.setProperty('--dir', idx > prev ? '1' : '-1');
      section.classList.add('mc-swap');
      clearTimeout(swapTimer);
      swapTimer = window.setTimeout(() => section.classList.remove('mc-swap'), 700);
      jump(cardsByPanel[idx] ?? [], () => {
        cardIndices[idx] = 0;
        layoutPanel(idx, 0);
      });
      currentTab = idx;
    }
    panels.forEach((p, i) => {
      p.classList.toggle('on', i === idx);
      p.classList.toggle('prev', i === prev && i !== idx);
    });
    const tabEl = tabs[idx];
    const bar = tabEl?.parentElement;
    if (tabEl && bar && bar.scrollWidth > bar.clientWidth) {
      bar.scrollTo({
        left: tabEl.offsetLeft - (bar.clientWidth - tabEl.offsetWidth) / 2,
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    }
    if (typeof onTabChange === 'function') onTabChange(idx);
  };

  if (currentTab !== 0) setTab(currentTab);

  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => {
      interacted = true;
      setTab(idx);
    });
    tab.addEventListener('keydown', e => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      const target = e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : d ? (idx + d + tabs.length) % tabs.length : -1;
      if (target >= 0) {
        e.preventDefault();
        interacted = true;
        setTab(target);
        tabs[target]?.focus();
      }
    });
  });

  let lastBtnClick = -999;
  navBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      if (performance.now() - lastBtnClick < 80) return;
      interacted = true;
      stepCard(idx ? 1 : -1);
    });
  });

  const onStageKey = e => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (d) {
      e.preventDefault();
      interacted = true;
      stepCard(d);
    }
  };
  panelsWrap.addEventListener('keydown', onStageKey);
  const onStageClick = e => {
    const card = e.target.closest?.('article[data-o]');
    if (!card) return;
    const o = Number(card.dataset.o);
    if (o === -1 || o === 1) {
      interacted = true;
      stepCard(o);
    }
  };
  panelsWrap.addEventListener('click', onStageClick);

  let downX = null;
  let downY = 0;
  const onDown = e => { downX = e.clientX; downY = e.clientY; };
  const onCancel = () => { downX = null; };
  const onUp = e => {
    if (downX === null) return;
    const dx = e.clientX - downX;
    const dy = e.clientY - downY;
    downX = null;
    if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
      interacted = true;
      lastBtnClick = performance.now();
      stepCard(dx < 0 ? 1 : -1);
    }
  };
  panelsWrap.addEventListener('pointerdown', onDown);
  window.addEventListener('pointercancel', onCancel);
  window.addEventListener('pointerup', onUp);

  const onEnter = e => { hovered = e.pointerType === 'mouse'; };
  const onLeave = () => { hovered = false; };
  panelsWrap.addEventListener('pointerenter', onEnter);
  panelsWrap.addEventListener('pointerleave', onLeave);

  const io = new IntersectionObserver(entries => {
    inView = entries.at(-1)?.isIntersecting ?? true;
  }, { threshold: .4 });
  io.observe(panelsWrap);

  const rotateId = reducedMotion ? 0 : window.setInterval(() => {
    if (interacted || hovered || !inView || document.hidden) {
      ticks = 0;
    } else if ((ticks += 1) === 13) {
      ticks = 0;
      stepCard(1);
    }
  }, 250);

  return {
    element: section,
    setTab,
    nextCard: () => stepCard(1),
    prevCard: () => stepCard(-1),
    destroy() {
      clearTimeout(swapTimer);
      clearInterval(rotateId);
      pill?.destroy();
      io.disconnect();
      panelsWrap.removeEventListener('keydown', onStageKey);
      panelsWrap.removeEventListener('click', onStageClick);
      panelsWrap.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointercancel', onCancel);
      window.removeEventListener('pointerup', onUp);
      panelsWrap.removeEventListener('pointerenter', onEnter);
      panelsWrap.removeEventListener('pointerleave', onLeave);
    },
  };
}

function defineCommaMoreElement(tagName = 'comma-more') {
  if (typeof customElements === 'undefined' || customElements.get(tagName)) return;
  class CommaMoreElement extends HTMLElement {
    connectedCallback() {
      if (this._instance) return;
      const activeTab = Number(this.getAttribute('active-tab') || 0);
      const autoRotate = this.getAttribute('auto-rotate') !== 'false';
      this._instance = mountCommaMore(this, { activeTab, autoRotate });
    }
    disconnectedCallback() {
      this._instance?.destroy();
      this._instance = null;
    }
  }
  customElements.define(tagName, CommaMoreElement);
}

  kit.mountCommaMore = mountCommaMore;
  kit.defineCommaMoreElement = defineCommaMoreElement;
})(typeof globalThis !== 'undefined' ? globalThis : window);
