(function (root) {
  'use strict';
  const kit = (root.BridgeKit = root.BridgeKit || {});

  const COMPONENT_PROMPTS = {
    'bridge-header': `请使用零依赖原生 HTML / CSS / JavaScript 构建一个「三层渐进模糊与自动反色混合导航栏（Progressive-Blur Adaptive Header）」可复用 UI 组件：
1. 布局与视觉：
   - 固定悬浮顶栏采用双层叠放结构：主体层对品牌标识、导航链接与移动端按钮应用 mix-blend-mode: difference，在浅色画布与纯黑区块之间无需切换类名即可自动反色；独立覆盖层（overlay）承载主强调色胶囊 CTA 按钮，避免品牌主色被反色污染。
   - 顶部叠加 3 层不同模糊半径与渐变遮罩（1px / 4px / 10px backdrop-filter + mask-image）实现自然渐进毛玻璃过渡。
2. 交互与动效：
   - 移动端汉堡按钮由双线平滑旋转变形为叉号（300ms），点击后以 -16px 向下滑入悬浮毛玻璃抽屉卡片并配合半透明遮罩层（Esc 或点击遮罩关闭）。
   - 支持配置 hideOnSelector：通过 IntersectionObserver 监听目标底部强调区可见度（>=35% 时以 200ms 自动淡出让出视觉焦点），支持强制移动端预览开关。
3. 工程规范：
   - 导出 mountBridgeHeader(container, options)（含 setForceMobile / setMenuOpen / toggleMenu / destroy）与 <bridge-header>，支持减弱动效与完整无障碍属性。`,

    'bridge-hero': `请使用零依赖原生 HTML / CSS / JavaScript 构建一个「动态测宽气泡短语首屏与三栏飞入画廊（Speech-Bubble Hero & Staggered Gallery）」可复用 UI 组件：
1. 布局与视觉：
   - 首屏由自适应多行排版、行内圆角对话气泡短语徽章（带底部小尾角）、副标题、居中表单提交栏以及下方三栏横向交错卡片画廊组成。
   - 对话气泡徽章随短语长度自动测宽并平滑过渡宽度，内部展示多条预设短语轮播。
2. 动效与交互：
   - 支持 TopSink 顶部透视下沉效果：滚动靠近视口顶边时对标题容器应用动态 perspective + rotateX 倾斜、透明度渐隐与 SVG 模糊滤镜。
   - 下方三栏任务卡片画廊采用交错入场飞入动效（支持重播入场动画），内置邮箱格式校验与提交反馈状态（ok / error）。
3. 工程规范：
   - 导出 mountBridgeHero(container, options)（含 nextPrompt / replayEntrance / destroy）与 <bridge-hero>，支持减弱动效直切与自定义短语/卡片列表，无品牌标识。`,

    'bridge-compute': `请使用零依赖原生 HTML / CSS / JavaScript 构建一个「跨终端舞台切换与可扩展灵动刘海（Multi-Surface Stage & Interactive Notch）」可复用 UI 组件：
1. 布局与视觉：
   - 顶部为三态终端切换胶囊（网页端 / 移动端 / 桌面端），支持 3D 透视翻转过渡；中央为统一视口舞台，内部按当前终端形态渲染壁纸缩放背景与对应硬件框架窗口。
   - 桌面/窗口顶部嵌入一个可展开的流光「灵动刘海（Notch）」悬浮条：收起态为紧凑流光胶囊，展开态弹出交互式待办清单与进度指示。
2. 过渡动画与交互：
   - 通过连续阶段插值函数（computeSectionTwoStageState）驱动网页 -> 手机 -> 桌面三种形态的权重切换、壁纸平滑缩放与刘海显隐时序。
   - 点击或调用 toggleNotch() 展开/收起刘海面板，支持在面板内勾选待办项并实时刷新状态反馈。
3. 工程规范：
   - 导出 mountBridgeCompute(container, options)（含 setSurface / toggleNotch / destroy）与 <bridge-compute>，适配亮/暗主题与减弱动效，无特定产品内容绑定。`,

    'bridge-channels': `请使用零依赖原生 HTML / CSS / JavaScript 构建一个「全宽对齐多卡片横向轨道轮播（Full-Bleed Horizontal Channel Rail）」可复用 UI 组件：
1. 布局与视觉：
   - 标题居中、轨道左缘与内容容器左对齐且右侧延展至视口边缘（full-bleed）的横向滚动轨道；底部或边栏配有上一张 / 下一张导航控制与重播入场按钮。
   - 轨道内放置多张圆角独立消息载体卡片（每张具备独立强调色图标徽章、模拟消息气泡骨架与交互状态标签）。
2. 过渡动画与交互：
   - 入场时卡片以 50ms 递增延迟配合轻微缩放与水平滑入依次显现；支持平滑滚动翻页（scrollPrev / scrollNext）以及隐藏滚动条的横向拖拽/滚轮浏览。
3. 工程规范：
   - 导出 mountBridgeChannels(container, options)（含 scrollPrev / scrollNext / replayEntrance / destroy）与 <bridge-channels>，所有渠道条目与间距均可外部配置，无真实品牌依赖。`,

    'bridge-execution': `请使用零依赖原生 HTML / CSS / JavaScript 构建一个「三联自适应微动效能力卡片组（Trio Micro-Interaction Bento）」可复用 UI 组件：
1. 布局与视觉：
   - 3 列响应式 Bento 卡片网格（中/小屏降为单列或双列），每张卡片顶部为功能说明，底部内置一种独立自动循环的 UI 微交互演示舞台：
     * 卡片一（拖拽建日程）：模拟指针从侧栏拖拽块落入时间格并高亮生成日程事件块。
     * 卡片二（八宫格环形轮转）：中心徽标配合外围 8 个文件类型节点沿环形路径持续轮转高亮。
     * 卡片三（骨架呼吸与光标巡航）：模拟网页界面骨架闪烁呼吸，配合自主移动的光标逐项悬停并触发点击反馈圆环。
2. 动画与控制：
   - 统一由播放状态控制器驱动，支持一键暂停 / 恢复全部微动画循环，并在离开视口或开启 prefers-reduced-motion 时自动暂停。
3. 工程规范：
   - 导出 mountBridgeExecution(container, options)（含 isPlaying / setPlaying / togglePlaying / destroy）与 <bridge-execution>，无任何特定业务内容。`,

    'bridge-milestones': `请使用零依赖原生 HTML / CSS / JavaScript 构建一个「Canvas 3D 透视倾斜里程碑时间轴与明暗转场区块（3D Milestone Canvas & Theme Scope）」可复用 UI 组件：
1. 布局与视觉：
   - 外层包裹支持作用域明暗转场的主题容器（data-bridge-theme-scope），可随位置或开关在深邃夜色与浅色画布之间平滑过渡，并搭配点阵星纹隐私安全卡片区。
   - 核心为全宽 Canvas / DOM 混合舞台，上下叠加线性渐隐蒙版，展示可步进切换的纵向里程碑卡片轨道。
2. 3D 透视与动效：
   - 通过仿射透视变换计算函数（computeMilestoneCardTransform）根据每张卡片相对当前激活索引的偏移量，实时解算 enter / active / exit 三态的 rotateX / rotateY / rotateZ 倾斜角、缩放与透明度，激活卡片以微倾居中突出。
   - 支持点击跳转任意节点或调用 setPosition(index) 平滑插值滚动，以及 toggleThemeMode() 切换整组明暗舞台。
3. 工程规范：
   - 导出 mountBridgeMilestones(container, options)（含 setPosition / setThemeMode / toggleThemeMode / destroy）与 <bridge-milestones>，时间节点文案可通过参数配置，无品牌名称。`,

    'bridge-footer': `请使用零依赖原生 HTML / CSS / JavaScript 构建一个「双态布局切换问答手风琴与强调色收尾面板（Adaptive FAQ & Accent CTA Footer）」可复用 UI 组件：
1. 布局与视觉：
   - 上半区为支持「双栏分列（split）」与「单栏堆叠（stacked）」实时切换的常见问题区域；手风琴行使用 CSS Grid 0fr -> 1fr 过渡展开答案，避免固定高度截断。
   - 下半区为高饱和度品牌强调色圆角收尾 CTA 卡片（内置高对比度反转表单提交栏）以及页面底部半裁剪巨幅暗纹字标与简洁链接行。
2. 交互与动效：
   - 点击手风琴项支持互斥或独立展开/全部收起（setOpenIndex(null)），右侧加号图标平滑旋转切换为减号。
   - 支持一键切换双栏/堆叠布局（toggleLayout），底部表单复用邮箱校验与状态播报反馈。
3. 工程规范：
   - 导出 mountBridgeFooter(container, options)（含 toggleLayout / setOpenIndex / destroy）与 <bridge-footer>，所有问答条目、页脚链接与字标均可自定义。`,
  };

  function getComponentPrompt(id) {
    return COMPONENT_PROMPTS[id] || '';
  }

  kit.COMPONENT_PROMPTS = COMPONENT_PROMPTS;
  kit.getComponentPrompt = getComponentPrompt;
})(typeof globalThis !== 'undefined' ? globalThis : window);
