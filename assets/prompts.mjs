import '../demos/ui-kit/prompts.js';
import '../demos/tactile-kit/prompts.js';
import '../demos/bridge-kit/prompts.js';
import '../demos/daily-widgets/prompt.js';

const uiKit = globalThis.UIKit || {};
const commaKit = globalThis.CommaKit || {};
const bridgeKit = globalThis.BridgeKit || {};

const UI_KIT_IDS = {
  'slot-headline': 'ui#slot-headline',
  'prompt-trace-showcase': 'ui#prompt-trace',
  'story-marquee-deck': 'ui#story-marquee',
  'mode-bento-grid': 'ui#mode-bento',
  'agent-state-console': 'ui#state-console',
  'honeycomb-matrix': 'ui#honeycomb-matrix',
  'workspace-screen-tabs': 'ui#workspace-screens',
  'narrative-baseline-chart': 'ui#narrative-chart',
  'odometer-pricing-faq': 'ui#odometer-pricing',
  'library-bento-showcase': 'ui#library-bento',
  'orbital-color-burst': 'ui#orbital-burst',
  'layered-architecture-stack': 'ui#layered-arch',
  'policy-gate-lanes': 'ui#policy-gate',
  'stateful-diff-comparator': 'ui#stateful-diff',
  'sticky-toc-folder-cards': 'ui#toc-folders',
};

const TACTILE_KIT_IDS = {
  'tactile-live': 'chapter#live',
  'tactile-more': 'chapter#more',
  'tactile-week': 'chapter#week',
  'tactile-both': 'chapter#both',
  'tactile-cases': 'chapter#cases',
  'tactile-handoff': '审批流程',
  'tactile-privacy': 'chapter#yours',
  'tactile-hero': 'section#hero',
  'tactile-faq': 'section#faq',
};

const STANDALONE_PROMPTS = {
  studio: `请使用零依赖原生 HTML / CSS 构建一个「建筑感极简编辑式展示页（Editorial Space Study）」：
1. 布局与视觉：
   - 暖灰纸张底色与深墨绿文字配色，1px 细线分隔页眉、列表行与页脚，桌面端留白充足（max-width 1440px），移动端自动收紧内边距。
   - 首屏采用眉题 + 超大紧凑字距衬线/无衬线混排标题 + 双栏底部导语与锚点链接。
   - 中部放置一个纯 CSS 几何构图建筑插画舞台（天空渐变、太阳圆盘、地面、带阴影与平屋顶的体块、三栏渐变玻璃窗、台阶与抽象树木），严禁使用外部图片。
   - 下方为三列对齐的作品索引列表（序号 / 标题 / 简短描述），小屏自适应重排。
2. 规范与兼容性：
   - 支持 prefers-reduced-motion 平滑滚动降级、清晰的键盘焦点环与嵌入式/缩略预览精简模式，所有文案可任意替换。`,

  orbit: `请使用零依赖原生 HTML / CSS / Canvas 2D 构建一个「交互式粒子轨道实验台（Interactive Orbital Particles）」：
1. 布局与视觉：
   - 深炭色画布配米白文字与暖橙强调色，顶部为带几何双环徽标的极简导航栏；主舞台上层叠加左侧编辑式标题与导语，下层铺满全幅响应式 Canvas。
   - 底部控制栏包含「播放 / 暂停」主按钮、「重新排列」次按钮与实时无障碍状态播报文案。
2. Canvas 渲染与交互：
   - 通过多层倾角不同的椭圆粒子环计算三维投影坐标与 Z 轴深度排序（painter's algorithm），根据深度动态调制粒子半径与透明度，在圆心绘制发光锚点。
   - 监听指针移动（pointermove）平滑插值改变轨道观察倾角与偏航角，指针离开后缓缓回正；暂停状态下仍可拖动视角实时重绘。
3. 工程规范：
   - 适配 devicePixelRatio（上限 2x）清晰绘制，页面隐藏或开启 prefers-reduced-motion 时自动暂停循环，Canvas 不可用时展示降级提示。`,

  palette: `请使用零依赖原生 HTML / CSS / JavaScript 构建一个「随机协调配色生成器（Harmonious Palette Generator）」：
1. 布局与视觉：
   - 柔和浅灰绿纸张背景配深森林绿文字；首屏左右结构展示大字距衬线标题、说明与胶囊形「换一组配色」按钮。
   - 主体为 5 列等宽圆角高色卡网格（<=800px 转为单列横向条状色卡），每张色卡内嵌编号、等宽 HEX 色值与复制提示。
2. 算法与交互：
   - 基于随机主色相在 HSL 空间按明暗阶梯与互补偏置生成 5 组协调色板，并通过 WCAG 相对亮度公式自动计算高对比度黑白文字前景色（--label）。
   - 点击任意色卡调用 Clipboard API 复制 HEX 值并在底部 aria-live 状态栏实时反馈（支持非安全上下文或权限受限时的降级提示）。
3. 工程规范：
   - 零外部依赖，兼容缩略预览裁剪模式与键盘焦点导航，无任何固定文案绑定。`,

  reading: `请使用零依赖原生 HTML / CSS 构建一个「纸本杂志感长文阅读页（Editorial Reading Page）」：
1. 布局与视觉：
   - 暖米纸张底色与深棕墨色排版，点缀陶土色强调元素；首屏为左右不对称超大标题与导语区。
   - 中部采用 1.2fr / 1fr 双栏编辑封面与文章索引卡：左侧为纯 CSS 绘制的彩色几何封面（含巨型衬线体叠排字与同心圆装饰线条），右侧为带编号元信息的文章摘要预览与锚点跳转。
   - 下方为居中窄栏正文区（max-width: 720px），宽松行高（2.2）与清晰段落分割线优化长文阅读节奏。
2. 规范与兼容性：
   - 支持小屏单栏堆叠、键盘焦点环、prefers-reduced-motion 与缩略预览精简模式，正文与栏目可完全替换。`,

  focus: `请使用零依赖原生 HTML / CSS / JavaScript 构建一个「极简圆环专注计时器（Minimal Focus Timer）」：
1. 布局与视觉：
   - 暖纸白底色与鼠尾草绿强调色，桌面端采用左文案右操作台的对称双栏布局（<=800px 垂直堆叠）。
   - 右侧计时区包含顶部双模式切换胶囊（专注 / 休息）、居中等宽数字倒计时与圆形 SVG 环形进度条（stroke-dasharray / stroke-dashoffset）、底部的「开始 / 暂停」与「重置」胶囊按钮以及无障碍状态栏。
2. 状态机与交互：
   - 基于真实时间戳（Date.now()）计算剩余毫秒数，避免定时器漂移；切回标签页（visibilitychange）时立即校准进度。
   - 支持随时在工作与休息模式间切换并重置计时，实时同步更新网页标题与进度环弧长。
3. 工程规范：
   - 遵循 prefers-reduced-motion 与清晰键盘焦点，完全无外部依赖与固定任务内容。`,

  kinetic: `请使用零依赖原生 HTML / CSS / JavaScript 构建一个「实时交互式排版实验室（Live Type Specimen Lab）」：
1. 布局与视觉：
   - 冷调浅灰蓝纸张背景配深青灰文字；顶部为标题与简短引导语，主体为左右分割圆角实验框（左侧自适应实时文字画布 + 顶部/底部等宽参数标尺，右侧 280px 参数控制面板；<=800px 堆叠）。
2. 交互与参数控制：
   - 右侧表单提供：支持「/」换行的文本输入框、字号滑块（24~160px）、字重滑块（100~900）、字距滑块（-8~12px）、字体风格下拉框（无衬线 / 衬线 / 等宽）以及「恢复初始排版」按钮。
   - 通过 input / change 事件实时同步样式属性、输出标签（<output>）与底部 CSS 摘要文本，空输入时通过 CSS :empty::before 展示默认字形占位。
3. 工程规范：
   - 超长文本使用 overflow-wrap: anywhere 防止撑破容器，兼容移动端与减弱动效偏好。`,

  pelican: `请使用零依赖原生 HTML / CSS / JavaScript 构建一个「SVG 骑行场景与速控动画舞台（Cycling Bird SVG Stage）」：
1. 布局与视觉：
   - 柔和渐变背景居中文案与大圆角白色描边画框，内嵌 16:9 响应式矢量 SVG 舞台；下方配备高对比度拟态按钮（「暂停 / 继续」）、速度调节滑块与实时读数胶囊。
   - SVG 内部分层绘制：渐变天空、阳光光晕、飘动云朵、远近景地平线、滚动道路标线、带旋转辐条的车轮、几何车架、联动踏板以及戴头盔的骑行鸟类主体。
2. 动画与交互：
   - 使用 requestAnimationFrame 驱动车轮旋转、曲柄圆周踏频、风阻线条划过与场景元素视差位移，支持 0.2x~3x 连续调速。
   - 支持按钮点击与空格键快捷暂停/继续（同步切换按钮与线条动画状态）。
3. 工程规范：
   - 纯前端单页内联实现，支持键盘焦点高亮与响应式缩放。`,

  'gpt-6-2-sol': `请使用零依赖原生 HTML / CSS / JavaScript 构建一个「编辑式标题叠加的 Canvas 海岸骑行动画（Editorial Canvas Cycling Scene）」：
1. 布局与视觉：
   - 暖米纸张色页面配深青墨色与砖红点缀；顶部为极简等宽题头栏，主体为带 1px 细边框的大幅响应式 Canvas 场景容器，左上角叠加不阻挡指针的巨型无衬线标题与色条装饰；底部为暂停按钮与无级调速滑块。
2. Canvas 绘制与动画：
   - 使用 Canvas 2D 分层绘制太阳光晕、渐变天际、远景海岸线与波光海面、视差移动的云朵/礁石/路面标线，以及带运动学连杆踏板、旋转车轮与骑行鸟类角色。
   - 支持速度滑块动态调节全局推进倍率与踏频，暂停时冻结当前帧状态。
3. 工程规范：
   - 根据容器尺寸与 devicePixelRatio 自适应重建画布缓冲区，支持降级提示与键盘无障碍操作。`,

  'pelicans-gemini-4-hydrogen': `请使用零依赖原生 HTML / CSS / JavaScript 构建一个「多时段昼夜切换的 SVG 海岸骑行动画（Day-Sunset-Night SVG Cycling Scene）」：
1. 布局与视觉：
   - 随时段切换的全局径向渐变背景（白昼浅蓝 / 日落暖橙 / 夜晚深蓝），顶部为控制栏（时段分段切换、速度调节滑块、暂停/继续与鸣铃交互按钮），中央为带柔和阴影的圆角 SVG 舞台。
   - SVG 采用多层视差构图：天体（太阳/月亮与星辰显隐）、多层云朵、海浪反光、路边植被与标线、戴护目镜与头盔的骑行鸟类以及动态车灯/尾迹特效。
2. 交互与动效：
   - 通过 html[data-time] 属性平滑过渡整体环境配色、天空渐变与灯光可见性；点击「鸣铃」在车把处触发可视化声波扩散环与提示反馈。
   - rAF 循环驱动车轮辐条、踏板曲柄、背景视差滚动与风动细节，支持实时调速与暂停。
3. 工程规范：
   - 纯原生实现，支持 ?preview=1 精简预览态与响应式自适应。`,

  'pelicans-deepseek-v4-1-flash': `请使用零依赖原生 HTML / CSS / JavaScript 构建一个「全屏自适应视差 SVG 骑行风景动画（Full-Viewport Parallax SVG Cycling）」：
1. 布局与视觉：
   - 全视口居中自适应 SVG 画布（preserveAspectRatio="xMidYMid meet"），使用 <defs> 定义天空、太阳光晕、路面与角色羽色渐变以及可复用的云朵、山丘图形模板。
   - 画面由多层远近山丘、流动云朵、透视路面与居中的自行车骑行鸟类组成，轮廓清晰、配色明快。
2. 动画实现：
   - 通过原生脚本或 SVG 动画循环驱动前/后车轮辐条旋转、踏板踩踏周期与远中近三层地形的差速平移循环，形成连贯前进感。
3. 工程规范：
   - 零外部依赖单文件结构，自动适配任意屏幕宽高比。`,

  'pelicans-claude-haiku-5-5-high': `请使用零依赖原生 HTML / CSS / JavaScript 构建一个「卡片式明快色调 SVG 骑行动画（Card-Stage SVG Cycling Scene）」：
1. 布局与视觉：
   - 居中天蓝渐变页面展示圆角卡片舞台（16:9 比例 SVG）与简洁控制区，内部使用 linearGradient / radialGradient 与复用群组绘制天空、日光光晕、白云群、公路与骑行鸟类主体。
2. 动画实现：
   - 结合 CSS @keyframes（翅膀轻扇与周期微摆）与脚本驱动的车轮旋转、道路标线循环以及背景云朵慢速漂移，呈现轻盈活泼的 2D 矢量动态。
3. 工程规范：
   - 响应式容器自适应不同视口尺寸，结构清晰易于独立运行。`,
};

export function getProjectPrompt(projectOrId) {
  const id = typeof projectOrId === 'string' ? projectOrId : projectOrId?.id;
  if (!id) return '';
  if (Object.hasOwn(UI_KIT_IDS, id)) {
    return uiKit.getComponentPrompt?.(UI_KIT_IDS[id]) || uiKit.COMPONENT_PROMPTS?.[UI_KIT_IDS[id]] || '';
  }
  if (Object.hasOwn(TACTILE_KIT_IDS, id)) {
    return commaKit.getComponentPrompt?.(TACTILE_KIT_IDS[id]) || commaKit.COMPONENT_PROMPTS?.[TACTILE_KIT_IDS[id]] || '';
  }
  if (id.startsWith('bridge-')) {
    return bridgeKit.getComponentPrompt?.(id) || bridgeKit.COMPONENT_PROMPTS?.[id] || '';
  }
  if (id === 'daily-widgets') {
    return globalThis.DAILY_WIDGETS_PROMPT || '';
  }
  return STANDALONE_PROMPTS[id] || '';
}

export const PROJECT_PROMPTS = new Proxy(
  {},
  {
    get(_, prop) {
      return typeof prop === 'string' ? getProjectPrompt(prop) : undefined;
    },
    has(_, prop) {
      return typeof prop === 'string' && Boolean(getProjectPrompt(prop));
    },
    ownKeys() {
      const bridgeKeys = Object.keys(bridgeKit.COMPONENT_PROMPTS || {});
      return [
        ...Object.keys(UI_KIT_IDS),
        ...Object.keys(TACTILE_KIT_IDS),
        ...bridgeKeys,
        'daily-widgets',
        ...Object.keys(STANDALONE_PROMPTS),
      ];
    },
    getOwnPropertyDescriptor(_, prop) {
      if (typeof prop === 'string' && getProjectPrompt(prop)) {
        return { enumerable: true, configurable: true, value: getProjectPrompt(prop) };
      }
      return undefined;
    },
  },
);
