(function (root) {
  'use strict';

  const DAILY_WIDGETS_PROMPT = `请使用零依赖原生 HTML / CSS / JavaScript 构建一个「比例自适应日常微组件 Bento 网格（Daily Micro-Widgets Bento）」可复用展示集合：
1. 网格与比例系统：
   - 3 列响应式 Bento 网格（<=960px 降为 2 列，<=620px 单列），包含常规方形卡、跨 2 行高卡（w-tall）与跨 2 列宽卡（w-wide）。
   - 每张卡片设置 container-type: inline-size，使用 --u: calc(100cqw / designWidth) 定义比例基准单位，所有字号、内边距、圆角、线条与 SVG 元素均以 --u 的倍数排版，确保跨屏缩放不失真。
   - 支持浅色 / 深色双主题 CSS 变量及卡片高对比度配色变体（浅灰、深炭黑、珊瑚红、Cobalt 蓝）。
2. 6 个独立交互微组件：
   - 「月历与日程便签卡」：带双月分段开关、7 列日期网格（今日标记、有事件圆点、选中高亮）及底部随选中日期动态刷新的便签摘要卡。
   - 「多时区模拟与数字时钟卡」：SVG 表盘（整点刻度与时/分/秒三针旋转动画）、等宽数字时间与底部分时区快捷切换胶囊。
   - 「交互式波形播放器卡」：多柱状竖条音频波形图，支持点击/键盘左右键拖动进度着色、播放/暂停切换与标签状态轮换。
   - 「多阶段进度追踪卡」：四段式横向动画进度条与三栏状态摘要，点击状态胶囊可循环切换各交付阶段。
   - 「圆环进度待办清单卡」：右上角 SVG 圆环百分比仪表（stroke-dashoffset 平滑过渡）联动多行可勾选待办，实时计算完成度。
   - 「阶梯折线趋势卡」：宽幅双栏布局，右侧渲染带渐变面积填充的阶梯折线 SVG，点击底部节点按钮移动高亮点并同步刷新左侧读数。
3. 工程规范：
   - 遵循 prefers-reduced-motion 降低动画速率或停用循环波动，提供全局状态重置与主题持久化，无任何特定个人日程、城市或价格内容绑定。`;

  root.DAILY_WIDGETS_PROMPT = DAILY_WIDGETS_PROMPT;
})(typeof globalThis !== 'undefined' ? globalThis : window);
