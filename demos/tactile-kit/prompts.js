(function (root) {
  'use strict';
  const kit = (root.CommaKit = root.CommaKit || {});

  const COMPONENT_PROMPTS = {
    'chapter#live': `请使用零依赖原生 HTML / CSS / JavaScript 构建一个「昼夜任务时间轴（Day-Night Timeline）」可复用交互组件：
1. 布局与视觉：
   - 居中标题区配合横向 24 小时可拖拽时间轴舞台（圆角大画框容器），上方叠加随时刻变化的昼夜天空渐变层与动态太阳/月亮轨迹。
   - 中心区域展示双指针模拟时钟（时针、分针随当前小数小时实时旋转）与对应时段状态标签；底部或内嵌三轨并行任务进度条，按各自起止时刻渲染完成百分比与状态标记。
   - 使用 container-type: inline-size 与 --u 比例单位控制表盘、轨道与文字随容器宽度等比缩放，同时适配浅/深色主题变量。
2. 交互与物理动效：
   - 支持指针拖拽（pointerdown / pointermove + setPointerCapture）、惯性释放衰减、鼠标滚轮微调与键盘左右方向键步进，并在窗口不可见或离开视口（IntersectionObserver）时自动暂停 rAF 循环。
   - 支持连续自动播放与任意指定时刻的平滑补间跳转（setHour(hour, { animate })），用户交互后短暂挂起自动推进再恢复。
3. 工程规范：
   - 遵循 prefers-reduced-motion 降级为静态直切，导出 mountCommaLive(container, options)（含 setHour / getHour / setAutoPlay / destroy）与 Custom Element <comma-live>，所有文案与数据可通过参数配置，无任何品牌标识。`,

    'chapter#more': `请使用零依赖原生 HTML / CSS / JavaScript 构建一个「分段胶囊与层叠手机卡片轮播（Segmented Phone Carousel）」可复用交互组件：
1. 布局与视觉：
   - 顶部为横向多分组胶囊标签栏（支持超窄屏横向滚动），底部通过 clip-path 滑动高亮药丸指示当前激活分组。
   - 主体为固定比例舞台容器，中央高亮主手机卡片，左右两侧对称露出前后层叠的透视缩略卡片；内部卡片画面使用 cqw 比例单位绘制通用列表/状态占位结构。
2. 交互与动效：
   - 切换顶部分组时，底部高亮胶囊以弹性过渡平滑跟随；舞台卡片集合执行轻量缩放/淡入替换并重置卡片队列。
   - 支持点击左右侧露出卡片、拖拽滑动（阈值判断翻页）、键盘左右方向键与定时自动轮播（鼠标悬停或焦点进入时自动暂停）。
3. 工程规范：
   - 导出 mountCommaMore(container, options)（含 setTab / nextCard / prevCard / destroy）与 <comma-more>，适配暗色主题与减弱动效，所有场景卡片数据均可外部传入且无品牌名称。`,

    'chapter#week': `请使用零依赖原生 HTML / CSS / JavaScript 构建一个「热敏小票滚动出纸与数据统计（Thermal Receipt Feed）」可复用交互组件：
1. 布局与视觉：
   - 外层为深色对比舞台背景，下方置入模拟热敏打印机出纸槽与指示灯（LED），上方为带顶部锯齿撕裂边缘与纸张纹理阴影的居中窄幅小票纸带。
   - 纸带内部分段排版等宽数字指标（总量、均值、节省时长等）、分割虚线与底部斜向盖章印记；宽屏且允许动效时左右两侧可延展显示每日进度刻度列表。
2. 过渡动画与交互：
   - 随进度值（0 ~ 1）连续驱动出纸位移（--sink / --feed）、数字从 0 到目标值的缓动累加以及底部印章的缩放落印动画（scale 1.7 -> 1，过冲回弹）；出纸完成瞬间触发裁纸轻抬与指示灯常亮。
   - 提供可拖拽/点击的进度调节滑块与「重印小票」重播按钮。
3. 工程规范：
   - 导出 mountCommaWeek(container, options)（含 setProgress / replay / destroy）与 <comma-week>，支持 prefers-reduced-motion 直接展示完整出纸态，无任何真实品牌与业务数据。`,

    'chapter#both': `请使用零依赖原生 HTML / CSS / JavaScript 构建一个「双模式分段切换与进度手风琴舞台（Dual-Mode Accordion Stage）」可复用交互组件：
1. 布局与视觉：
   - 顶部居中双选分段胶囊开关（内嵌平滑平移的白色滑块指示器）；下方为大圆角非对称双栏舞台：左侧为可折叠条目列表（每条左侧带细长竖向进度条），右侧为对应条目的多屏微缩视图预览区（使用 cqw 比例单位构建对话流、看板或清单界面骨架）。
2. 过渡动画与交互：
   - 切换分段模式时，顶部滑块通过 translateX(100%) 滑动，右侧预览区整组容器执行横向滑入/滑出切换。
   - 左侧激活条目展示 6.5s 竖向线性生长进度条（scaleY 0 -> 1）并在结束后自动步进到下一项；容器悬停或用户手动点击条目后停止自动推进，切换条目时右侧对应视图平滑平移到位且内容块依次错峰渐现。
3. 工程规范：
   - 导出 mountCommaBoth(container, options)（含 setMode / setAutoAdvance / selectItem / destroy）与 <comma-both>，适配亮/暗主题与减弱动效，无任何特定业务内容。`,

    'chapter#cases': `请使用零依赖原生 HTML / CSS / JavaScript 构建一个「多态日常场景卡片网格（Interactive Cases Bento Grid）」可复用交互组件：
1. 布局与视觉：
   - 3 列响应式圆角大卡片网格（中/小屏自适应降为 2 列或 1 列），每张卡片顶部为简洁标题与副标题，下方使用 cqw 比例单位内置一种独立微交互场景：
     * 卡片一（偏好与方案切换卡）：顶部双行标签条与底部可点选的多方案对比列表，选中行同步更新摘要数值。
     * 卡片二（交互待办清单卡）：多条可切换完成态的复选按钮行，勾选时联动刷新左上角待处理计数。
     * 卡片三（摘录与行动确认卡）：对话气泡摘录区配合底部可点击确认的行动条，点击后切换「已确认 / 已调度」强调色状态。
2. 过渡动画与交互：
   - 使用 IntersectionObserver 触发入场交错显现（kn-arm / repeat-arm），支持重播全部卡片入场动画；所有按钮均带弹性按压缩放与焦点环。
3. 工程规范：
   - 导出 mountCommaCases(container, options)（含 replayAnimations / destroy）与 <comma-cases>，支持传入自定义条目配置，完全去品牌化。`,

    '审批流程': `请使用零依赖原生 HTML / CSS / JavaScript 构建一个「单一 DOM 跨设备外壳形变与审批流（Device Shell Morph & Handoff）」可复用交互组件：
1. 布局与视觉：
   - 顶部为 4 档设备形态切换胶囊（腕表 / 手机 / 平板 / 桌面），配合 clip-path 滑动高亮药丸；下方为单一硬件外壳容器（.morph-dev），通过 data-d="watch|phone|pad|mac" 仅用 CSS 连续形变出表带、表冠、灵动岛、侧边按键、相机圆环、Home 指示条与笔记本底座等结构。
   - 屏幕顶部栏展示当前流程状态徽章（data-s="review|work|done"：待确认 / 处理中 / 已完成）与对应微动效图标。
2. 状态流转与动效：
   - 切换设备时，通过瞬时关闭过渡测量并触发重排（.jarvis-set）避免首帧抖动，随后在 500ms 弹簧曲线下平滑过渡外壳宽高、圆角与内部视图切换。
   - 点击屏幕内的「确认」操作按钮，状态按 review -> work -> done 自动推进（含旋转加载态与完成打勾动画），并支持自动轮播演示与一键重置。
3. 工程规范：
   - 导出 mountCommaJarvis(container, options)（含 setDevice / approve / playSequence / reset / destroy）与 <comma-jarvis>，适配暗色主题与减弱动效，无品牌标识。`,

    'chapter#yours': `请使用零依赖原生 HTML / CSS / JavaScript 构建一个「交互式确认签章与权限控制面板（Signature & Permission Matrix）」可复用交互组件：
1. 布局与视觉：
   - 左右或上下双卡组合布局：主卡片为带手写签章区与确认按钮的纸质确认单；控制卡片包含 3 档本地权限分段开关（关闭 / 只读 / 完全访问）与若干带开关状态的外部连接条目列表。
2. 交互与动效：
   - 点击签署按钮时，SVG 手写签名路径执行 stroke-dashoffset 逐笔绘制动画，按钮同步切换为已签署态并更新底部时间戳与确认提示文案，支持重置回未签状态。
   - 切换 3 档权限分段开关时，底部高亮块平滑滑动至目标档位并切换对应权限说明；连接列表支持逐项切换 aria-checked 开关状态（含圆形滑块弹性位移）。
3. 工程规范：
   - 导出 mountCommaYours(container, options)（含 setAccess / reset / destroy）与 <comma-yours>，支持亮/暗双色与减弱动效，所有文案与条目均可配置。`,

    'section#hero': `请使用零依赖原生 HTML / CSS / JavaScript 构建一个「行内状态胶囊短语切换首屏标题（Hero Phrase Chips）」可复用交互组件：
1. 布局与视觉：
   - 编辑式大字号首屏排版（clamp 响应式字号与紧凑行高），在连续句子中嵌入 2~3 个可点击的圆角图标短语胶囊按钮，结尾搭配句号强调色点缀与副标题/操作区。
   - 每个胶囊内部由左置状态图标（work / review / done 三态 SVG）与右置单行文字窗口（.hero-cw）组成。
2. 过渡动画与交互：
   - 点击任意短语胶囊或触发全部轮换时，先测量目标短语宽度并动态写入内联 width，使胶囊宽度以弹性曲线平滑伸展/收缩；同时新旧文字沿垂直方向滚动替换（旧词上移淡出，新词下移进入）。
   - 状态图标随 data-s 属性同步切换（旋转进度环、提示气泡、完成对勾），支持自动定时轮播并在首次指针或键盘交互后自动停止。
3. 工程规范：
   - 导出 mountCommaHero(container, options)（含 cycleSlot / cycleAll / destroy）与 <comma-hero>，支持无障碍 aria-label 播报与减弱动效降级，无特定业务词库绑定。`,

    'section#faq': `请使用零依赖原生 HTML / CSS / JavaScript 构建一个「吸顶标题双栏手风琴问答（Sticky 2-Column FAQ）」可复用交互组件：
1. 布局与视觉：
   - 非对称双栏网格（桌面端左侧 0.72fr、右侧 1.28fr；<=860px 堆叠为单栏）：左侧放置标题与简短引导说明并设置 position: sticky 吸顶；右侧为分割线分隔的原生 <details> 问答列表。
   - 每个问题行右侧配备由两根垂直居中线段构成的加号图标。
2. 过渡动画与交互：
   - 拦截原生 <details> 点击切换，使用 Web Animations API（WAAPI）对展开内容容器执行可中断的平滑高度与透明度过渡动画（ease-drawer 曲线），快速连续点击不会卡顿或跳变。
   - 展开时加号图标平滑旋转 45deg 或缩起竖杠过渡为减号；支持单选互斥模式（allowMultiple: false）或多项同时展开（allowMultiple: true）。
3. 工程规范：
   - 导出 mountCommaFaq(container, options)（含 openAll / closeAll / destroy）与 <comma-faq>，支持减弱动效即时展开与自定义问答数组，无任何品牌信息。`,
  };

  const ALIASES = {
    'tactile-live': 'chapter#live',
    'tactile-more': 'chapter#more',
    'tactile-week': 'chapter#week',
    'tactile-both': 'chapter#both',
    'tactile-cases': 'chapter#cases',
    'tactile-handoff': '审批流程',
    'chapter#handoff': '审批流程',
    'tactile-privacy': 'chapter#yours',
    'tactile-hero': 'section#hero',
    'tactile-faq': 'section#faq',
  };

  function getComponentPrompt(id) {
    const key = ALIASES[id] || id;
    return COMPONENT_PROMPTS[key] || '';
  }

  kit.COMPONENT_PROMPTS = COMPONENT_PROMPTS;
  kit.getComponentPrompt = getComponentPrompt;
})(typeof globalThis !== 'undefined' ? globalThis : window);
