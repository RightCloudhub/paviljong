(function (root) {
  'use strict';
  const kit = (root.UIKit = root.UIKit || {});

  const COMPONENT_PROMPTS = {
    'ui#slot-headline': `请使用零依赖原生 HTML / CSS / JavaScript 构建一个「行内插槽展开标题（Slot Headline）」可复用 UI 组件：
1. 布局与视觉：
   - 居中编辑式首屏容器（圆角 24px、内嵌 1px 细线边框），主标题字号 clamp(28px, 4.4vw, 58px)、行高 1.24、紧字距 -0.035em。
   - 在句子行内嵌入正方形圆角图标按钮插槽（border-radius: 26%），支持相邻两个插槽连续排列。
   - 标题下方配合副标题、主/次胶囊 CTA 按钮以及底部浮起的 3 栏卡片预览窗口。
2. 过渡动画与时序：
   - 标题逐行采用 blur(8px) + translateY(0.24em) 渐入，每行交错 65ms。
   - 行内插槽初始宽度 --slot-closed: 0px，依次以 cubic-bezier(.16, 1, .3, 1) 在 320ms 内撑开到 --slot-open；相邻插槽（.slot + .slot）同步通过负外边距动画聚拢至 --cluster-gap，避免两倍间距。
   - 图标本体在撑开后延迟 70ms 以 scale(0.7)->1.04->1 配合模糊消除弹性入场；点击插槽时新旧图标层交叉模糊缩放替换，并高亮下方对应卡片。
3. 无障碍与兼容性：
   - 支持浅/深色主题 CSS 变量、键盘聚焦环与 prefers-reduced-motion 降级（直接展开最终宽度并关闭动画）。
   - 导出 mountSlotHeadline(container, options)（含 replay/cycleAll/setPreset/destroy）与 Custom Element <ui-slot-headline>，无任何外部品牌标识。`,

    'ui#prompt-trace': `请使用零依赖原生 HTML / CSS / JavaScript 构建一个「智能体提示词与工具溯源展示（Prompt Trace Showcase）」可复用 UI 组件：
1. 布局与视觉：
   - 桌面端双栏布局（0.88fr / 1.12fr，<=900px 堆叠）：左侧为标题、说明与一排通用工具图标槽（编辑器、对话、画布、终端、工作流）；右侧为圆角工作台卡片，含预设提示词胶囊、带光标的输入框、流式状态条、可横向滚动的结果视图条和底部详情说明条。
2. 交互与过渡动画：
   - 工具图标槽在 hover / focus / 激活时，下方胶囊名称由 opacity:0; filter:blur(3px) 平滑显形；当任一槽激活（data-active="true"）时，通过 :has() 选择器将其他未激活图标平滑淡化至 0.48 透明度。
   - 切换工具或预设后，输入框执行逐字打字模拟并配合 1.06s 闪烁光标（caretBlink）；随后状态文案切换为 background-clip: text 线性渐变微光扫过（shimmer 1.6s）。
   - 检索完成后，5 张微型线框卡片以 70ms 递增延迟由 blur(4px) + translateY(14px) 依次入场，支持横向无滚动条拖拽滚动与点击高亮详情。
3. 工程规范：
   - 导出 mountPromptTraceShowcase 与 <ui-prompt-trace>，提供 replay()/setScenario()/destroy()，适配亮/暗双色与减弱动效，无任何品牌名称。`,

    'ui#story-marquee': `请使用零依赖原生 HTML / CSS / JavaScript 构建一个「双轨无缝跑马灯与故事卡组（Story Marquee Deck）」可复用 UI 组件：
1. 布局与视觉：
   - 顶部为标题与「暂停/恢复跑马灯」开关按钮；中部为上下两行横向无限滚动标签轨道，使用左右线性渐变 mask-image 遮罩实现边缘柔和渐隐；底部为横向滑动案例卡片区与分页圆点/前后翻页按钮。
2. 过渡动画与交互：
   - 上下双轨通过双份内容拼接实现 -50% 无缝循环（上轨正向 42s，下轨反向 48s），在容器悬停、焦点进入或手动暂停时平滑停止（animation-play-state: paused）。
   - 案例卡组使用 scroll-snap-type: x mandatory 强制吸附，监听 scroll 事件（rAF 节流）实时计算最近卡片索引，联动更新底部分页圆点宽度（8px -> 24px）与高亮边框；点击圆点或左右按钮平滑滚动定位。
3. 工程规范：
   - 支持 prefers-reduced-motion 关闭跑马灯位移动画，导出 mountStoryMarqueeDeck 与 <ui-story-marquee-deck>，无任何真实品牌或人名标识。`,

    'ui#mode-bento': `请使用零依赖原生 HTML / CSS / JavaScript 构建一个「四象限工作模式卡片（Mode Bento Grid）」可复用 UI 组件：
1. 布局与视觉：
   - 4 列响应式 Bento 网格（<=1040px 降为 2 列，<=600px 单列），每张卡片包含图标方块、标题与等宽英文代号、状态副标题、简介、协作者胶囊标签；底部配备随激活模式实时刷新的工具清单检视条。
2. 过渡动画：
   - 卡片悬停上浮 4px 并展开大范围弥散阴影；图标方块背景与前景色反相翻转。
   - 4 个图标分别使用 SVG pathLength="1" + stroke-dasharray: 1，在悬停时触发 0.85s 路径描边绘制（stroke-dashoffset: 1px -> 0）；同时各自运行轻量微循环动画（代码块对向平移、轨道圆点公转、文档横线逐条书写、几何模块 90deg 旋转）。
3. 工程规范：
   - 点击卡片切换 aria-pressed 激活态并同步底部工具列表；导出 mountModeBentoGrid 与 <ui-mode-bento-grid>，适配暗色主题与减弱动效。`,

    'ui#state-console': `请使用零依赖原生 HTML / CSS / JavaScript 构建一个「运行态切换与任务进度面板（Agent State Console）」可复用 UI 组件：
1. 布局与视觉：
   - 左右双栏面板：左侧为三态分段控制器（运行中 / 休眠中 / 唤醒同步）、受状态驱动的节点任务列表（每行底部带细进度条）与上下文信息胶囊；右侧为多节点协作消息流、7 轮检查点时间轴与多端中枢脉冲连线。
2. 状态机与动效：
   - 通过容器 data-state="active|sleep|wake" 驱动纯 CSS 状态切换：active 下绿点高亮且进度条 8.5s 匀速循环；sleep 下舞台降低饱和度并叠加暗罩，进度条 animation-play-state: paused 暂停；wake 下进度条切换强调色并加速至 2.2s。
   - 支持自动轮播演示并在用户首次点击后停止自动接管；右侧协作消息按 110ms 错峰入场，点击时间轴任意柱条可切换当前检查点轮次，底部连线展示双端反向传输脉冲圆点。
3. 工程规范：
   - 导出 mountAgentStateConsole 与 <ui-agent-state-console>，含 setState()/setTurn()/setAutoCycle()/destroy()，完全去品牌化。`,

    'ui#honeycomb-matrix': `请使用零依赖原生 HTML / CSS / JavaScript 构建一个「蜂窝能力矩阵架构图（Honeycomb Matrix）」可复用 UI 组件：
1. 布局与视觉：
   - 采用 3-4-5-4-3 交错排布的正六边形蜂窝栅格（clip-path: polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%)），尺寸由 --hw: clamp(58px, 13vw, 146px) 与 --hh: calc(var(--hw) * 1.1547) 控制，行间距负偏移使上下严密咬合，移动端亦可保持完整蜂窝轮廓不溢出。
   - 中心核心单元使用实心反色背景与柔和发光核心标，周围划分为内环（ring1）与外环（ring2）能力单元；下方提供详情检视条。
2. 过渡动画与交互：
   - 内外环单元按不同延迟（--wd: 0.45s / 1.05s）运行 7.5s 周期波纹闪烁；每个六边形内部配微型 SVG 动画（三点呼吸、圆环描边绘制、脉冲圆点）。
   - 悬停或选中时六边形放大 1.055 倍并提升 z-index，点击任意六边形更新下方职责详情面板。
3. 工程规范：
   - 导出 mountHoneycombMatrix 与 <ui-honeycomb-matrix>，支持键盘焦点与减弱动效降级，无任何品牌信息。`,

    'ui#workspace-screens': `请使用零依赖原生 HTML / CSS / JavaScript 构建一个「多态工作台屏幕切换器（Workspace Screen Tabs）」可复用 UI 组件：
1. 布局与视觉：
   - 外层采用纸张感圆角画框，内嵌多层径向渐变光晕背景井与带窗口三点栏的独立应用视窗。
   - 顶部提供两组正交控制器：5 类产品视图标签（智能对话 / 变更审批 / 评估面板 / 数据视图 / 语音交互）与 5 类真实运行状态标签（就绪态 / 流式输出 / 骨架加载 / 异常恢复 / 空数据态）。
2. 状态与过渡动画：
   - 每次切换视图或状态，窗口内容区以 260ms 轻量上浮淡入（ws-rise）；骨架加载态渲染线性渐变扫光条（sheen）；流式输出态展示闪烁光标或语音柱状波形跳动（wave）；异常态与空态内嵌一键恢复就绪态操作按钮；审批视图支持按钮确认状态切换。
3. 工程规范：
   - 导出 mountWorkspaceScreenTabs 与 <ui-workspace-screens>，含 setScreen()/setState()/destroy()，全部文案中性通用。`,

    'ui#narrative-chart': `请使用零依赖原生 HTML / CSS / JavaScript 构建一个「叙事型基准对比折线图（Narrative Baseline Chart）」可复用 UI 组件：
1. 布局与视觉：
   - 双栏布局：左侧为指标切换胶囊、涨跌徽章、随数据变化实时重写的中文叙事总结句以及基准日/对比日双 KPI；右侧为交互式 SVG 折线区域图与底部日期快捷按钮条。
2. 交互与视觉动效：
   - 用户可在图表区域悬停查看十字准线与悬停数值，点击或指针拖动（pointerdown/move + setPointerCapture）可将任意一天设为动态基准线。
   - 使用两套 SVG <clipPath> 按基准线 Y 坐标动态裁剪面积路径，基准之上渲染绿色正向面积、基准之下渲染珊瑚红负向面积（响应耗时等反向指标自动翻转好坏色），虚线基准线与基准锚点随切换平滑过渡。
3. 工程规范：
   - 导出 mountNarrativeBaselineChart 与 <ui-narrative-chart>，含 setMetric()/setBaseline()/destroy()，适配亮/暗双色。`,

    'ui#odometer-pricing': `请使用零依赖原生 HTML / CSS / JavaScript 构建一个「滚轮计价卡与命令行切换器（Odometer Pricing & FAQ）」可复用 UI 组件：
1. 布局与视觉：
   - 顶部为计费周期分段开关（按月 / 按年优惠 / 一次买断）与双列阶梯定价卡（主推卡带高亮边框与斜向扫光）；中部为包管理器命令行切换条（npx / pnpm / bunx / yarn + 复制按钮）；底部为左标题右列表的双栏常见问题手风琴。
2. 过渡动画：
   - 每位价格数字使用 0~9 竖向数字列（height: 10em）配合 overflow: hidden，切换周期时通过 --digit 变量驱动 translateY(calc(-1em * var(--digit))) 与过冲弹簧曲线（cubic-bezier(.22, 1.15, .36, 1)）实现真实机械滚轮翻页。
   - 命令行复制成功时对号图标执行弹跳就位动画（mark-seat）；FAQ 展开/收起采用可中断 WAAPI 高度动画，同时加号竖杠缩放旋转为减号。
3. 工程规范：
   - 导出 mountOdometerPricingFaq 与 <ui-odometer-pricing-faq>，支持减弱动效直切，无品牌名称。`,

    'ui#library-bento': `请使用零依赖原生 HTML / CSS / JavaScript 构建一个「六格交互式资源画廊网格（Library Bento Showcase）」可复用 UI 组件：
1. 布局与视觉：
   - 3×2 自适应卡片网格（<=960px 2×3，<=600px 1 列），每张圆角 20px 卡片顶部为居中标题与副标题，下方舞台展示一种独立 UI 资产的交互缩影。
2. 6 格专属动效与微交互：
   - 「应用图标栈」：三枚旋转倾斜圆角图标，悬停散开、点击可轮换置顶顺序。
   - 「响应式网页」：桌面与移动端双窗口悬停反向位移视差。
   - 「界面瀑布流」：三列错落线框悬停错位上升。
   - 「任务流程图」：虚线连接线持续流动（background-position-x 循环动画）。
   - 「弹性动效」：胶囊滑道内圆形滑块往返伴随横向拉伸与弹簧过冲。
   - 「微交互元素」：内置真实可点击的开关按钮与三档分段控制器。
3. 工程规范：
   - 导出 mountLibraryBentoShowcase 与 <ui-library-bento>，兼容亮/暗模式与减弱动效。`,

    'ui#orbital-burst': `请使用零依赖原生 HTML / CSS / JavaScript 构建一个「轨道图标聚散与色彩混合动效（Orbital Color Burst）」可复用 UI 组件：
1. 布局与视觉：
   - 双面板对比展示：左面板为黑色/浅白可切换舞台，内置 6 个对称分布的高饱和度圆形色盘与混合模式/聚散状态按钮；右面板为局部层叠景深拼贴舞台，放置 5 枚不同大小与旋转角度的圆角徽章。
2. 动效与层叠技巧：
   - 色盘外层以 30s 匀速旋转，内层色盘在「自动聚散」模式下按 8s 周期沿 --dx/--dy 径向展开与聚拢（展开用过冲贝塞尔 (.34, 1.56, .64, 1)，聚拢用回拉贝塞尔 (.36, 0, .66, -.56)），并可在 Screen（加色发光）与 Multiply（减色叠印）间切换。
   - 右侧舞台通过 isolation: isolate 将内部 z-index: 64..90 严格隔离在组件内部，防止污染页面全局导航层级，点击任意徽章可弹性放大置顶。
3. 工程规范：
   - 导出 mountOrbitalColorBurst 与 <ui-orbital-color-burst>，含 setPhase()/setBlend()/destroy()。`,

    'ui#layered-arch': `请使用零依赖原生 HTML / CSS / JavaScript 构建一个「三层架构拓扑与契约代码联动（Layered Architecture Stack）」可复用 UI 组件：
1. 布局与视觉：
   - 上半区为「界面层 / 宿主层 / 运行时层」三段式堆叠卡片，左侧贯穿一条垂直连接线；下半区为双栏结构（左为带说明与字段标签的文件树，右为带文件标签页的深色代码高亮视图）。
2. 交互与动效：
   - 三层连接线上有两个交错 2.3s 的方形数据脉冲块（packet）自上而下穿梭，直观传达跨层通信；小屏下自动隐藏连接线并堆叠字段。
   - 点击或悬停文件树条目与字段标签（Identity / Entry points / Services / UI slots），自动切换到对应代码标签页，并给匹配的代码行添加左侧高亮边框与半透明背景色。
3. 工程规范：
   - 导出 mountLayeredArchitectureStack 与 <ui-layered-architecture>，代码样例使用通用中性命名，无品牌标识。`,

    'ui#policy-gate': `请使用零依赖原生 HTML / CSS / JavaScript 构建一个「权限闸门、故障自愈与版本轨道动效（Policy Gate & Resilience Lanes）」可复用 UI 组件：
1. 布局与视觉：
   - 2×2 系统机制展示卡片，每张卡片包含标题、操作/状态标记、动效舞台区与底部原理说明。
2. 4 项纯 CSS 状态动画：
   - 「原子阶段提交」：3 个阶段块依次以描边态入场，全部就绪后同步填充为实心提交态。
   - 「双版本并行轨道」：v1 长耗时圆点与 v2 新版圆点在平行轨道上各自推进互不阻塞。
   - 「进程隔离与故障自愈」：3 个独立节点中中间节点周期性左右震颤、状态灯转红、缩小重启并恢复绿灯，支持按钮手动重播。
   - 「请求与授权闸门」：使用 container-type: inline-size（cqw）定位策略闸门，切换「放行 / 拦截」时请求圆点要么穿过闸门到达终点，要么在闸门处停顿并绽放拦截扩散圆环火花。
3. 工程规范：
   - 导出 mountPolicyGateLanes 与 <ui-policy-gate-lanes>，含 setPolicy()/replayCrash()/destroy()。`,

    'ui#stateful-diff': `请使用零依赖原生 HTML / CSS / JavaScript 构建一个「双态效果对比器（Stateful Diff Comparator）」可复用 UI 组件：
1. 布局与视觉：
   - 居中顶部标题、场景胶囊标签栏（对话审批流 / 工单收件箱 / 评测流水线）、双选滑动背景胶囊单选组（仅静态外观 vs 完整状态机）、圆角视窗框与底部三栏能力对比说明条。
2. 过渡动画与交互：
   - 切换对比模式时，胶囊内部白色滑块平滑平移（translateX(100%)）；两套视窗面板通过 aria-hidden 控制，非激活面板以 opacity:0; filter:blur(6px); transform:scale(0.985) 交叉退场，激活面板模糊消散平滑现身。
   - 完整状态机面板内嵌真实可交互的审批确认与取消/重置按钮，底部三列要点在切换至完整状态机时同步提亮文字对比度。
3. 工程规范：
   - 导出 mountStatefulDiffComparator 与 <ui-stateful-comparator>，无品牌名称。`,

    'ui#toc-folders': `请使用零依赖原生 HTML / CSS / JavaScript 构建一个「吸顶目录标尺与文件夹抽屉卡片（Sticky TOC & Folder Cards）」可复用 UI 组件：
1. 布局与视觉：
   - 左右非对称双栏（0.68fr / 1.32fr）：左侧为 position: sticky 的章节目录列表；右侧为 2×2 纸质文件夹口袋卡片网格。
2. 过渡动画与交互：
   - 左侧目录通过 --toc-active CSS 变量计算垂直位移（translate: 0 calc(var(--toc-active) * rowStep)），在 420ms 内平滑滑动竖向蓝色标尺，同时激活项左内边距从 10px 缩进至 16px。
   - 右侧文件夹卡片由背板（带左上角耳标）、内部文档内页与前袋三层叠放而成；悬停或选中卡片时内页向上抽拉并微倾（translateY(-18px) rotate(-1deg)），前袋右下角同步点亮柔和扩散的 Bloom 脉冲圆点。
3. 工程规范：
   - 目录与文件夹双向联动，导出 mountStickyTocFolderCards 与 <ui-sticky-toc-folders>，适配暗色与减弱动效。`,
  };

  function getComponentPrompt(id) {
    return COMPONENT_PROMPTS[id] || '';
  }

  kit.COMPONENT_PROMPTS = COMPONENT_PROMPTS;
  kit.getComponentPrompt = getComponentPrompt;
})(typeof globalThis !== 'undefined' ? globalThis : window);
