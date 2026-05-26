---
name: 'visual-dashboard'
description: '基于@vislab/LCharts库的一键生成可视化大屏工具，支持18种图表类型和多种布局模板。Invoke when user wants to create data visualization dashboard or asks for chart-based visual interface.'
---

# 触发条件

当用户发出以下请求时，会自动触发此 skill：

## 🎯 触发关键词

### 直接请求

- "生成一个大屏"
- "创建可视化大屏"
- "制作数据大屏"
- "做一个数据大屏"

### 组件相关

- "使用 LCharts 组件生成一个大屏"
- "使用@vislab/LCharts 生成大屏"
- "用 LCharts 制作可视化大屏"
- "基于 LCharts 创建数据大屏"

### 功能描述

- "我想要一个可视化大屏"
- "帮我做一个数据展示大屏"
- "需要生成一个监控大屏"
- "制作一个业务数据大屏"

### 技术栈指定

- "基于 Vue 的可视化大屏"
- "使用 ECharts 的大屏"
- "生成一个 Vue 大屏"
- "制作一个前端大屏"

## 📋 触发逻辑

1. **关键词匹配**: 当用户输入包含上述关键词时触发
2. **上下文分析**: 结合对话历史判断用户需求
3. **意图识别**: 确定用户确实需要生成可视化大屏

## 🚀 快速开始

### 安装

```bash
yarn add @vislab/LCharts
yarn add @vislab/VUI
```

### 基础使用

```javascript
import LCharts from '@vislab/LCharts';
import VUI from '@vislab/VUI';
import '@vislab/VUI/dist/css/vui.min.css';
Vue.use(LCharts);
Vue.use(VUI);
```

## 📊 支持的图表类型

所有图表使用 `<lc-xxx />` 标签，通过 `type` 属性指定子类型。详细用法和完整数据格式请查阅各图表引用文件。

| 图表       | 组件标签              | type 值                                                                      | 引用                                                                                |
| ---------- | --------------------- | ---------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| 折线图     | `<lc-line />`         | `basicLine`, `stackedLine`                                                   | [line.md](references/line.md)                                                       |
| 长条图     | `<lc-bar />`          | `verticalBar`, `horizontalBar`, `verticalStackedBar`, `horizontalStackedBar` | [bar.md](references/bar.md)                                                         |
| 饼图       | `<lc-pie />`          | `basicPie`                                                                   | [pie.md](references/pie.md)                                                         |
| 玫瑰图     | `<lc-rose />`         | `basicRose`                                                                  | [rose.md](references/rose.md)                                                       |
| 仪表盘     | `<lc-gauge />`        | `basicGauge`, `gridGauge`, `ellipseGauge`                                    | [gauge.md](references/gauge.md)                                                     |
| 玉玦图     | `<lc-radialbar />`    | `basicRadialBar`                                                             | [radialbar.md](references/radialbar.md)                                             |
| 矩形树图   | `<lc-treemap />`      | `basicTreemap`                                                               | [treemap.md](references/treemap.md)                                                 |
| 散点图     | `<lc-scatter />`      | `basicScatter`                                                               | [scatter.md](references/scatter.md)                                                 |
| 雷达图     | `<lc-radar />`        | `basicRadar`                                                                 | [radar.md](references/radar.md)                                                     |
| 旭日图     | `<lc-sunburst />`     | `basicSunburst`                                                              | [sunburst.md](references/sunburst.md)                                               |
| 漏斗图     | `<lc-funnel />`       | `basicFunnel`                                                                | [funnel.md](references/funnel.md)                                                   |
| 弦图       | `<lc-chord />`        | `basicChord`                                                                 | [chord.md](references/chord.md)（⚠ 需同时传 `:data`、`:links`、`:color` 三个 prop） |
| 桑基图     | `<lc-sankey />`       | `basicSankey`                                                                | [sankey.md](references/sankey.md)                                                   |
| 日历图     | `<lc-calendar />`     | `basicCalendar`                                                              | [calendar.md](references/calendar.md)                                               |
| 气泡图     | `<lc-bubble />`       | `bubble`                                                                     | [bubble.md](references/bubble.md)                                                   |
| 百分比环图 | `<lc-progress />`     | `progress`                                                                   | [progress.md](references/progress.md)                                               |
| 折柱混合图 | `<lc-lineBar />`      | `basicLineBar`                                                               | [lineBar.md](references/lineBar.md)                                                 |
| 告警概览   | `<AlertSummary />`    | —                                                                            | [alertSummary.md](references/alertSummary.md)                                       |
| 地球场景   | `<VisFglMap />`       | —                                                                            | [fgl.md](references/fgl.md)                                                         |
| 日期选择器 | `<vui-date-picker />` | `datetimerange`                                                              | [datePicker.md](references/vui/datePicker.md)                                       |

## 🎨 布局模式

### 生成大屏布局

若用户未指定布局，按以下默认布局生成。**所有组件使用 CSS `position: absolute` 绝对定位**，通过固定的 `top/left/right/bottom` 值精确放置每个组件。这种方式不依赖 flex 嵌套，便于后续增减或移动单个组件。

#### 坐标参考图

```
1920 × 1080，外边距 30px，组件间距 16px

left(0)                                        right(1920)
│                                               │
│  ┌──────────────────────────────────────────┐ │ top(0)
│  │  标题文字            [日期时间范围选择器]  │ │
│  │           大屏标题 (1920×88)              │ │
│  └──────────────────────────────────────────┘ │ top(88)
│  ┌──────────────┐┌────────────┐┌──────────────┐│ top(104)  ← 88+16
│  │ card-left-1  ││            ││ card-right-1 ││
│  │  450×300     ││card-center ││  450×300     ││
│  ├──────────────┤│  928×616   ├──────────────┤│ top(420)
│  │ card-left-2  ││            ││ card-right-2 ││
│  │  450×300     ││            ││  450×300     ││
│  ├──────────────┼────────────┼──────────────┤│ top(720) ← card-center 底部 = card-left-2 底部
│  │              │  16px 间距  │              ││
│  ├──────────────┼────────────┼──────────────┤│ top(736)
│  │ card-left-3  ││card-center ││ card-right-3 ││
│  │  450×300     ││  -bottom   ││  450×300     ││
│  │              ││  928×300   ││              ││
│  └──────────────┴────────────┴──────────────┘│ bottom(44)
│                                               │
└───────────────────────────────────────────────┘
```

#### 各组件定位表

| 组件         | `position` | 水平定位                  | 垂直定位                  | 尺寸                                                                          |
| ------------ | ---------- | ------------------------- | ------------------------- | ----------------------------------------------------------------------------- |
| 顶部标题     | `absolute` | `left: 0`                 | `top: 0`                  | `width: 1920px; height: 88px`（左侧标题文字居中，右侧放置 `vui-date-picker`） |
| 左侧卡片 1   | `absolute` | `left: 30px`              | `top: 104px` (88+16)      | `width: 450px; height: 300px`                                                 |
| 左侧卡片 2   | `absolute` | `left: 30px`              | `top: 420px` (104+300+16) | `width: 450px; height: 300px`                                                 |
| 左侧卡片 3   | `absolute` | `left: 30px`              | `top: 736px` (720+16)     | `width: 450px; height: 300px`                                                 |
| 右侧卡片 1   | `absolute` | `right: 30px`             | `top: 104px`              | `width: 450px; height: 300px`                                                 |
| 右侧卡片 2   | `absolute` | `right: 30px`             | `top: 420px`              | `width: 450px; height: 300px`                                                 |
| 右侧卡片 3   | `absolute` | `right: 30px`             | `top: 736px`              | `width: 450px; height: 300px`                                                 |
| 中间区域卡片 | `absolute` | `left: 496px` (30+450+16) | `top: 104px`              | `width: 928px; height: 616px`                                                 |
| 中间底部卡片 | `absolute` | `left: 496px` (30+450+16) | `top: 736px`              | `width: 928px; height: 300px`                                                 |

> 底部剩余 44px 外边距。`card-center` 高度 616px（= 300 + 16 + 300），底部位于 720px，与 `card-left-2`、`card-right-2` 底部精确对齐。`card-center` 与 `card-center-bottom` 之间有 16px 纵向间距。

#### 全局样式规范

生成大屏时，**必须**遵循以下样式规范：

| 规范项         | 要求                                                                                                                                                                                                                                                                                                                                                                                                             |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 分辨率         | **1920×1080**（`width: 1920px; height: 1080px; overflow: hidden`）                                                                                                                                                                                                                                                                                                                                               |
| 定位方式       | 父容器 `position: relative`，所有子组件 `position: absolute`                                                                                                                                                                                                                                                                                                                                                     |
| 背景图         | 放在 `src/assets/images/total-bg.jpeg`，通过 `~@/assets/images/total-bg.jpeg` 引入；若图片不存在则回退为深蓝色渐变                                                                                                                                                                                                                                                                                               |
| 背景色（回退） | `#0a0e27`，深蓝色，适合大屏展示                                                                                                                                                                                                                                                                                                                                                                                  |
| 图表区域背景图 | **必须**使用 `card-bg.png`，放在 `.chart-wrapper` 上，通过 `~@/assets/images/card-bg.png` 引入；若图片不存在则回退为 `rgba(24, 144, 255, 0.05)`                                                                                                                                                                                                                                                                  |
| 卡片标题背景图 | **必须**使用 `main-title.png`，通过 `~@/assets/images/main-title.png` 引入；若图片不存在则回退为无背景图                                                                                                                                                                                                                                                                                                         |
| 大屏标题背景图 | **必须**使用 `top-bg.png`，通过 `~@/assets/images/top-bg.png` 引入；若图片不存在则回退为原有渐变背景                                                                                                                                                                                                                                                                                                             |
| 组件容器       | **卡片式布局**：固定宽高，8px 圆角（`border-radius: 8px`）；`.card` 仅负责定位和边框圆角，不放背景图                                                                                                                                                                                                                                                                                                             |
| 图表包裹容器   | **必须**用 `.chart-wrapper` 包裹每个组件，固定高度 248px（300−40−12），加 `card-bg.png` 背景图；**图表类组件**（LCharts 如 lc-line、lc-bar 等）通过 `grid` 控制内边距，chart-wrapper **不加 padding**；**非图表类组件**（如 AlertSummary）chart-wrapper **加 `padding: 10px`**，通过 `box-sizing: border-box` 保持总高度不变；非 scoped `<style>` 中设置 `.chart-wrapper .lcharts { width: 100%; height: 100% }` |
| 标题样式       | 统一 font-size: **16px**、font-weight: **bold**，配合 `main-title.png` 背景图；底部 1px 半透明分隔线（`border-bottom: 1px solid rgba(24, 144, 255, 0.2)`）                                                                                                                                                                                                                                                       |
| 顶部时间组件   | 顶部标题区域右侧**默认放置** `vui-date-picker`（type=`datetimerange`，带快捷选项），详细用法参考 [datePicker.md](references/vui/datePicker.md)                                                                                                                                                                                                                                                                   |
| 外边距         | 统一 **30px**，卡片纵向间距 **16px**（内置在 top 计算中）                                                                                                                                                                                                                                                                                                                                                        |

#### 基础样式模板

```css
/* 大屏容器 */
.dashboard-container {
  position: relative;
  width: 1920px;
  height: 1080px;
  overflow: hidden;
  margin: 0 auto;
  box-sizing: border-box;
  background-image: url('~@/assets/images/total-bg.jpeg');
  background-size: cover;
  background-position: center;
  background-color: #0a0e27;
  color: #ffffff;
  font-family: 'Microsoft YaHei', Arial, sans-serif;
}

/* ===== 卡片通用样式 ===== */
/* 注意：.card 仅负责定位和圆角，背景图放在 .chart-wrapper 上 */
.card {
  position: absolute;
  border-radius: 8px;
  transition: all 0.3s ease;
  overflow: hidden;
}

.card-body {
  width: 100%;
  height: 100%;
  box-sizing: border-box;
}

.card:hover {
  transform: translateY(-2px);
}

.card-title {
  height: 40px;
  font-size: 16px;
  font-weight: bold;
  color: #ffffff;
  margin-bottom: 12px;
  padding-bottom: 8px;
  padding-left: 50px;
  box-sizing: border-box;
  border-bottom: 1px solid rgba(24, 144, 255, 0.2);
  background-image: url('~@/assets/images/main-title.png');
  background-repeat: no-repeat;
}

.chart-wrapper {
  height: 248px;
  box-sizing: border-box;
  background-image: url('~@/assets/images/card-bg.png');
  background-size: cover;
  background-position: center;
  /* 图表类组件（LCharts）通过 grid 配置控制内边距，chart-wrapper 不加 padding */
  /* 非图表类组件（如 AlertSummary）chart-wrapper 加 padding: 10px，通过 box-sizing: border-box 保持总高度 248px 不变 */
}

/* ===== 顶部标题 ===== */
.dashboard-title {
  position: absolute;
  left: 0;
  top: 0;
  width: 1920px;
  height: 88px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 30px;
  box-sizing: border-box;
  font-size: 32px;
  font-weight: bold;
  color: #ffffff;
  letter-spacing: 4px;
  background-image: url('~@/assets/images/top-bg.png');
  background-size: cover;
  background-position: center;
  background-color: rgba(24, 144, 255, 0.05);
  border-bottom: 1px solid rgba(24, 144, 255, 0.2);
}

.dashboard-title-text {
  /* title 在 1920px 全宽上居中，不受右侧时间组件影响 */
}

.dashboard-title-right {
  position: absolute;
  right: 30px;
  top: 50%;
  transform: translateY(-50%);
}

/* ===== 左侧卡片定位 ===== */
.card-left-1 {
  left: 30px;
  top: 104px;
  width: 450px;
  height: 300px;
}
.card-left-2 {
  left: 30px;
  top: 420px;
  width: 450px;
  height: 300px;
}
.card-left-3 {
  left: 30px;
  top: 736px;
  width: 450px;
  height: 300px;
}

/* ===== 右侧卡片定位 ===== */
.card-right-1 {
  right: 30px;
  top: 104px;
  width: 450px;
  height: 300px;
}
.card-right-2 {
  right: 30px;
  top: 420px;
  width: 450px;
  height: 300px;
}
.card-right-3 {
  right: 30px;
  top: 736px;
  width: 450px;
  height: 300px;
}

/* ===== 中间卡片定位 ===== */
.card-center {
  left: 496px;
  top: 104px;
  width: 928px;
  height: 616px;
}
.card-center-bottom {
  left: 496px;
  top: 736px;
  width: 928px;
  height: 300px;
}
.card-center .chart-wrapper {
  background-image: none;
  background-color: transparent;
}
```

```css
/* 非 scoped 样式：穿透到 LCharts 组件内部，给 ECharts 容器设置尺寸 */
.chart-wrapper .lcharts {
  width: 100%;
  height: 100%;
}
```

#### HTML 模板结构

```html
<div class="dashboard-container">
  <!-- 顶部标题（右侧默认放置时间选择器） -->
  <div class="dashboard-title">
    <div class="dashboard-title-text">数据可视化大屏</div>
    <div class="dashboard-title-right">
      <vui-date-picker
        v-model="dateRange"
        type="datetimerange"
        :picker-options="pickerOptions"
        placeholder="选择时间范围"
        align="right"
        @on-change="onDateChange"
      />
    </div>
  </div>

  <!-- 左侧 3 个卡片 -->
  <div class="card card-left-1">
    <div class="card-body">
      <div class="card-title">标题</div>
      <div class="chart-wrapper"><lc-line ... /></div>
    </div>
  </div>
  <div class="card card-left-2">...</div>
  <div class="card card-left-3">...</div>

  <!-- 中间 2 个卡片 -->
  <div class="card card-center">
    <div class="card-body">
      <div class="card-title">全球安全态势</div>
      <div class="chart-wrapper-center">...</div>
    </div>
  </div>
  <div class="card card-center-bottom">...</div>

  <!-- 右侧 3 个卡片 -->
  <div class="card card-right-1">...</div>
  <div class="card card-right-2">...</div>
  <div class="card card-right-3">...</div>
</div>
```

#### 生成时的注意事项

##### 数据与结构

1. **图表数据格式**：所有图表均使用 `:data` + `:encode` + `:mIdOption` 三属性模式，数据为 `[{ name, value }, ...]` 对象数组
2. **标题不写在 mIdOption 中**：卡片标题直接写在 `.card-title` div 中，mIdOption 不设 `title`

##### 资源文件

生成大屏前，**必须**将 skill 内置的以下资源文件复制到 `src/assets/images/` 目录下：

| 资源文件         | 源路径（skill 内置）                                         | 目标路径                           | 用途                          |
| ---------------- | ------------------------------------------------------------ | ---------------------------------- | ----------------------------- |
| `total-bg.jpeg`  | `.trae/skills/visual-dashboard/assets/images/total-bg.jpeg`  | `src/assets/images/total-bg.jpeg`  | 大屏整体背景                  |
| `card-bg.png`    | `.trae/skills/visual-dashboard/assets/images/card-bg.png`    | `src/assets/images/card-bg.png`    | 图表区域（chart-wrapper）背景 |
| `main-title.png` | `.trae/skills/visual-dashboard/assets/images/main-title.png` | `src/assets/images/main-title.png` | 卡片标题栏背景                |
| `top-bg.png`     | `.trae/skills/visual-dashboard/assets/images/top-bg.png`     | `src/assets/images/top-bg.png`     | 大屏顶部标题背景              |

> 以上资源均通过 `~@/assets/images/` 路径在 CSS 中引用。若目标文件已存在则跳过复制。

##### mIdOption 配置原则（重要 ⭐）

3. **引用文件 mIdOption 是唯一权威基线**：各图表引用文件（`references/*.md`）中"基础用法"代码块里的完整 `mIdOption` 对象是经过验证、可正常渲染的功能配置。**生成代码时必须从引用文件中逐块完整复制 mIdOption，不得自行删减、重组或简化任何配置项**。这条是兜底原则，覆盖以下所有场景：

| 类别          | 示例                                                         | 错误行为（禁止）                 |
| ------------- | ------------------------------------------------------------ | -------------------------------- |
| 结构性配置    | `grid`、`xAxis`、`yAxis`、`calendar`、`seriesStyle`          | 认为"不写也能渲染"而整块删除     |
| 数组/对象类型 | `yAxis: [{...}, {...}]`（数组） vs `yAxis: {...}`（对象）    | 擅自改变数据类型（如双轴改单轴） |
| 布尔开关      | `show: true` / `show: false`                                 | 按主观判断翻转开关值             |
| 尺寸定位      | `grid: { left, top, right, bottom }`、`nodeWidth`、`nodeGap` | 缩减边距值或删除定位参数         |

4. **深色主题适配——只改颜色，不动结构**：对引用文件 mIdOption 做深色主题适配时，**只能修改以下三类值**，其余一律保持原样：

| 可改            | 示例 (原文 → 深色版)                                  | 不可改                                  |
| --------------- | ----------------------------------------------------- | --------------------------------------- |
| 文字 / 标签颜色 | `#000000` → `rgba(180,180,180,0.7)`                   | `show: true/false`                      |
| 背景色          | `#ffffff` / `rgb(255,255,255)` → `rgba(20,20,50,0.9)` | `type`（如 `'value'`、`'category'`）    |
| 边框 / 线条颜色 | `rgb(211,211,211)` → `rgba(24,144,255,0.5)`           | 所有 `left`/`top`/`right`/`bottom` 数值 |

> 反例：折线图的 `grid` 里有 `left: 50`——这不是颜色，禁止改动；日历图的 `dateLabel.show` 是布尔开关——禁止翻转。深色适配就是"换色"，不是"重构配置"。

5. **不配置 legend**：不要在 mIdOption 中配置 `legend`，否则可能导致 `Cannot read properties of undefined` 运行时错误

##### 布局

6. **必须使用上文标准布局**：生成大屏时，必须严格按照上方"坐标参考图"和"各组件定位表"的布局结构来放置卡片：
   - **卡片数量与命名**：8 个卡片，类名固定为 `card-left-1`、`card-left-2`、`card-left-3`、`card-right-1`、`card-right-2`、`card-right-3`、`card-center`、`card-center-bottom`。不得自行改为 `card-r1c1` 等自创类名，也不得将左右卡片改为等宽三列平铺
   - **定位与尺寸**：每个卡片的 `left`/`right`/`top`/`width`/`height` 必须与定位表完全一致，不得调整列宽、列数或行列结构
   - **CSS 模板**：直接复用上文"基础样式模板"中的 CSS，仅根据大屏主题修改颜色值
   - **HTML 模板**：直接复用上文"HTML 模板结构"中的 HTML 骨架，仅替换卡片内部的图表组件
7. **扩展方式**：如需新增额外组件（超出 8 个标准卡片），加一个 `<div class="card" style="position:absolute; top:XXXpx; left:XXXpx; width:XXXpx; height:XXXpx">` 即可，不得改动现有 8 个卡片的定位

### 🌍 地球场景（card-center 默认内容）

生成大屏时，**card-center（中间区域卡片）默认填充为地球场景**，使用 `@vislab/FGL` 三维渲染引擎实现。完整 API 文档参考 [fgl.md](references/fgl.md)。

#### 安装依赖

```bash
yarn add @vislab/FGL
```

> **依赖说明**：FGL 依赖 [three.js 0.0.92](https://cdnjs.cloudflare.com/ajax/libs/three.js/r92/three.min.js)，需在 `public/index.html` 中通过 `<script>` 全局引入 three.js。

#### 组件结构

地球场景封装为 `vis-fglMap` 组件：

```
src/components/vis-fglMap/
├── index.js      # 导出组件尺寸
└── index.vue     # 地球场景组件代码
```

#### 核心代码模板

```vue
<template>
  <div class="fgl-map-container" ref="container"></div>
</template>

<script>
import FGL from '@vislab/FGL';

export default {
  name: 'VisFglMap',
  mounted() {
    const scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: { z: 200 }
      },
      renderer: {
        alpha: true,
        autoClearColor: false
      }
    });
    const radius = 76;

    // 贴图地球
    const earth = new FGL.THREE.Earth.MeshBasicEarth({
      material: {
        map: require('@/assets/images/Earth_Color_8k.jpg')
      },
      geometry: { radius }
    });
    scene.add(earth);

    // 天空球
    const skySphere = new FGL.SkySphere({
      color: 0x00ccff,
      radius: 900,
      map: require('@/assets/images/ball.jpg')
    });
    scene.add(skySphere);

    // 动画生成器
    const biu = new FGL.THREE.Anime.Biu(); // 飞线
    const duang = new FGL.THREE.Anime.Duang(); // 脉冲打点
    scene.add(biu);
    scene.add(duang);

    // 飞线动画
    biu.create({
      during: 2,
      times: Infinity,
      color: 0x00e5ff,
      thickness: 0.4,
      crest: 35,
      radius: radius, // ⚠ 必须传地球半径
      length: 1,
      to: [139.69, 35.69],
      from: [116.4, 39.9]
    });

    // 脉冲打点动画
    duang.create({
      during: 1.5,
      times: Infinity,
      color: '#00e5ff',
      size: 8, // 打点大小
      radius: radius, // ⚠ 必须传地球半径，不是打点大小！
      to: [116.4, 39.9]
    });

    this.$scene = scene;
  },
  beforeDestroy() {
    if (this.$scene) {
      this.$scene.destroy();
    }
  }
};
</script>

<style scoped>
.fgl-map-container {
  width: 100%;
  height: 100%;
}
</style>
```

#### card-center 标题栏与背景

card-center 与普通卡片一样，使用 `.card-body` + `.card-title` 结构。标题栏与图表区域之间使用深空渐变背景，让地球场景完整呈现：

```css
.card-center .chart-wrapper-center {
  background-image: radial-gradient(
    ellipse at center,
    #0d1733 0%,
    #060b1a 100%
  );
  background-color: transparent;
}
```

```css
.chart-wrapper-center {
  height: 564px; /* card-center 图表区域高度 = 卡片 616px − 标题栏 40px − margin-bottom 12px = 564px */
}
```

#### ⚠️ 关键注意事项（易踩坑）

##### 1. Duang 的 `radius` 是地球半径，不是打点大小

地球场景中 `THREE.Anime.Duang` 的 `radius` 参数表示**打点所在球面的半径**（即地球半径），**不是**脉冲打点的视觉大小。打点的视觉大小由 `size` 参数控制。

```javascript
// ❌ 错误：radius 传了打点视觉半径 → 打点生成在半径 10-15 的球面上，被地球遮挡不可见
duang.create({
  size: 8,
  radius: 15, // 错误！这是地球半径参数，不是打点大小
  to: [116.4, 39.9]
});

// ✅ 正确：radius 传地球半径变量 → 打点生成在半径 76 的地球表面
duang.create({
  size: 8,
  radius: radius, // 正确！等于地球半径 76
  to: [116.4, 39.9]
});
```

##### 2. Biu 和 Duang 使用不同的命名空间

- **行政区块场景**（2D 地图）：`FGL.TWO.Anime.Biu` / `FGL.TWO.Anime.Duang`，坐标为 `[lng, lat, z]`
- **地球场景**（3D 地球）：`FGL.THREE.Anime.Biu` / `FGL.THREE.Anime.Duang`，坐标为 `[lng, lat]`，无需 z 分量

两者同名但命名空间不同，地球场景的动画**必须**传入 `radius` 参数（地球半径），行政区块场景则不需要。

##### 3. 地球场景资源文件

地球场景需要以下纹理资源，放在 `src/assets/images/` 目录下：

| 资源文件             | 用途       | 备注              |
| -------------------- | ---------- | ----------------- |
| `Earth_Color_8k.jpg` | 地球贴图   | 8K 分辨率地球纹理 |
| `ball.jpg`           | 天空球贴图 | 星空背景纹理      |

通过 `require('@/assets/images/xxx.jpg')` 引入，支持 webpack 打包。

##### 4. 场景销毁

组件销毁时**必须**调用 `scene.destroy()` 释放 WebGL 资源，否则会内存泄漏：

```javascript
beforeDestroy() {
  if (this.$scene) {
    this.$scene.destroy();
  }
}
```

### 🚨 图表不显示的常见原因与解决方案

LCharts 图表组件内部渲染一个 `<div class="lcharts">` 作为 ECharts 容器。**Vue scoped 样式无法穿透到组件内部的 `.lcharts` div**，导致该 div 高度为 0，图表无法渲染。

#### 问题表现

- 卡片和标题可见，但图表区域空白
- 浏览器控制台无任何报错

#### 解决方案（必须同时满足以下两点）

**① 为每个图表包裹一个 `chart-wrapper` 容器，并赋予固定像素高度：**

```html
<div class="card">
  <div class="card-title">月度销售趋势</div>
  <div class="chart-wrapper">
    <!-- 必须包裹 -->
    <lc-line type="basicLine" ... />
  </div>
</div>
```

```css
/* scoped 样式 */
.card {
  /* 不使用 flex 布局的 flex: 1; min-height: 0，改用固定高度 */
  height: 300px;
}
.chart-wrapper {
  height: 248px; /* 固定像素高度，卡片的 300px − 标题栏 40px − margin-bottom 12px = 248px */
  background-image: url('~@/assets/images/card-bg.png');
  background-size: cover;
  background-position: center;
}
```

**② 添加一个非 scoped 的 `<style>` 块，给内部 `.lcharts` 容器设置宽高：**

```html
<!-- 必须与 scoped 的 <style scoped> 并列存在 -->
<style>
  .chart-wrapper .lcharts {
    width: 100%;
    height: 100%;
  }
</style>
```

> **关键原理**：LCharts 内部 `mounted()` 时通过 `this.$refs.lcharts` 获取 DOM 元素来初始化 ECharts。如果该 div 没有明确的像素尺寸（宽/高为 0），ECharts 无法创建画布。scoped 样式加 `data-v-xxx` 属性选择器，无法匹配组件内部不带该属性的 `.lcharts` div，因此必须用非 scoped 的 `<style>` 块。

#### 完整卡片图表示例

```vue
<template>
  <div class="dashboard-container">
    <div class="left-column">
      <div class="card">
        <div class="card-title">月度销售趋势</div>
        <div class="chart-wrapper">
          <lc-line
            type="basicLine"
            :data="lineData"
            :encode="{ name: 'name', value: 'value' }"
            :mIdOption="lineOption"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.card {
  height: 300px;
  border-radius: 8px;
  overflow: hidden;
}
.card-body {
  width: 100%;
  height: 100%;
  padding: 16px;
  box-sizing: border-box;
}
.card-title {
  height: 40px;
  width: 450px;
  font-size: 16px;
  font-weight: bold;
  color: #ffffff;
  margin-bottom: 12px;
  padding-bottom: 8px;
  padding-left: 50px;
  padding-top: 9px;
  box-sizing: border-box;
  border-bottom: 1px solid rgba(24, 144, 255, 0.2);
  background-image: url('~@/assets/images/main-title.png');
  background-size: cover;
  background-repeat: no-repeat;
}
.chart-wrapper {
  height: 248px;
  background-image: url('~@/assets/images/card-bg.png');
  background-size: cover;
  background-position: center;
}
</style>

<!-- 非 scoped：穿透到 LCharts 内部容器 -->
<style>
.chart-wrapper .lcharts {
  width: 100%;
  height: 100%;
}
</style>
```

### � 容器尺寸自检（防止图表溢出/截断）

图表渲染区域的实际可用高度由三层减扣决定。生成时必须计算并留足空间，否则图表会溢出或被截断。

#### 计算公式

```
chart-wrapper 高度（默认 248px，LCharts 图表无 padding）
  - seriesStyle.top（图表上边距）
  - seriesStyle.bottom（图表下边距）
  = 图表实际渲染高度
```

#### 各图表类型的 seriesStyle 默认值及推荐最小渲染高度

| 图表类型                        | seriesStyle.top/bottom 默认值 | 默认有效高度 | 推荐最低有效高度 | 说明                       |
| ------------------------------- | ----------------------------- | ------------ | ---------------- | -------------------------- |
| 折线图 / 长条图 / 饼图 / 仪表盘 | ~20 / ~20                     | ~208px       | 100px            | 普通图表，默认高度够用     |
| 雷达图 / 玫瑰图 / 漏斗图        | ~20~30 / ~20~30               | ~188~208px   | 130px            | 环形类图表需保证半径       |
| 桑基图 / 弦图                   | **50 / 50**                   | **148px** ⚠️ | **150px**        | 多层级流向图需更多纵向空间 |
| 矩形树图 / 旭日图 / 日历图      | ~30 / ~30                     | ~188px       | 160px            | 嵌套层级类图表需较大画布   |

> 当默认有效高度不足时，图表会出现节点挤压、标签重叠甚至空白等问题。

#### 解决方案

当图表实际渲染高度不足时，按以下优先级处理：

**① 为特定图表创建独立的 `.chart-wrapper-xxx` 类（推荐）：**

```css
/* 在 VisScreen.vue 的 scoped style 中，紧跟 .chart-wrapper-center */
.chart-wrapper-sankey {
  height: 248px; /* 统一 248px，配合减小 seriesStyle top/bottom 确保有效高度 ≥ 推荐值 */
}
```

```html
<div class="card card-center-bottom">
  <div class="card-title">威胁事件流向</div>
  <div class="chart-wrapper chart-wrapper-sankey">
    <VisSankeyChart />
  </div>
</div>
```

**② 适当减小 seriesStyle 的 top/bottom 边距：**

只减小 `top`/`bottom` 数值到 `15`~`20`，不得删除配置项，也不得改动 `left`/`right`。

```javascript
seriesStyle: {
  top: 15,    // 从 50 减小
  bottom: 15, // 从 50 减小
  // left/right/nodeWidth/nodeGap 保持不变
}
```

**③ 自检流程：**

生成或修改图表后，用公式快速心算验证：

1. 找到图表组件的 `seriesStyle.top` 和 `seriesStyle.bottom`
2. 找到包裹容器的 `height`（`chart-wrapper-xxx` 或默认 `248px`）
3. 计算：`容器高度 − top − bottom = 有效高度`
4. 对比上表中的"推荐最低有效高度"，不足则调整容器高度或 seriesStyle 边距

#### 反例

```
// ❌ 错误：桑基图 10 个节点，默认 chart-wrapper 248px
// 有效高度 = 248 − 50 − 50 = 148px
// 10 个节点完全挤不下 → 图表空白或重叠
```

```
// ✅ 正确：自定义 chart-wrapper-sankey 248px + 减小 top/bottom
// 有效高度 = 248 − 15 − 15 = 218px
// 10 个节点可正常渲染
```

### �🖼️ 背景图配置

背景图必须放在 `src/assets/images/` 目录下，并使用 webpack 别名 `~@/` 引入：

```css
.dashboard-container {
  background-image: url('~@/assets/images/total-bg.jpeg');
  background-size: cover;
  background-position: center;
  background-color: #0a0e27; /* 回退色 */
}
```

> 不要使用 `/assets/images/total-bg.jpeg`（绝对路径）或 `./assets/images/total-bg.jpeg`（相对路径），webpack 无法正确解析。

## 🛠️ 使用方法

> 完整代码示例请查阅 [references/usage.md](references/usage.md)

核心属性：

| 属性        | 类型   | 必填 | 说明                                        |
| ----------- | ------ | ---- | ------------------------------------------- |
| `type`      | String | 是   | 图表子类型                                  |
| `data`      | Array  | 是   | 图表数据，每项为 `{ name, value }` 对象     |
| `encode`    | Object | 是   | 字段映射 `{ name: 'name', value: 'value' }` |
| `mIdOption` | Object | 否   | 视觉配置 `{ title: { text: '标题' } }`      |

**多系列数据**时 `encode.value` 使用数组：`{ name: 'name', value: ['系列1', '系列2'] }`

**动态更新**：直接修改 data / mIdOption 即可触发响应式重绘。

**事件处理**：支持 `@click` 等 ECharts 事件。

## 🎯 高级配置

### 主题配置

```javascript
// 深色主题
const darkTheme = {
  primary: '#1890ff',
  secondary: '#52c41a',
  accent: '#fa8c16',
  background: '#141414',
  text: '#ffffff'
};
```

## 📁 项目结构

生成大屏时，根据实际使用的图表**按需创建**对应的组件文件夹。每个组件文件夹以 `vis-` 为前缀，内部固定包含 `index.js` 和 `index.vue` 两个文件。

```
visual-dashboard/
├── src/
│   ├── components/            # 图表组件（按需创建，以 vis- 开头）
│   │   ├── vis-lineChart/     # 折线图组件
│   │   │   ├── index.js       # 导出组件尺寸
│   │   │   └── index.vue      # 图表组件代码
│   │   ├── vis-barChart/      # 长条图组件（若使用则创建）
│   │   │   ├── index.js
│   │   │   └── index.vue
│   │   └── ...                # 其他图表，用到了才创建
│   ├── views/
│   │   └── VisScreen.vue      # 大屏主入口，组装所有图表组件
│   ├── assets/                # 静态资源
│   └── router/                # 路由配置
└── ...
```

> **命名规则**：组件文件夹必须以 `vis-` 开头，接图表类型小驼峰，如 `vis-lineChart`、`vis-barChart`、`vis-pieChart`。
>
> **按需生成**：只有大屏中实际使用的图表才创建对应文件夹，不预建空目录。

## 🧩 组件化生成规范

生成大屏时，**必须**采用组件化架构，将每个图表拆分为独立组件。

### 组件目录结构

每个图表组件在 `src/components/` 下创建一个以 `vis-` 开头的文件夹，包含两个文件：

```
src/components/vis-lineChart/
├── index.js      # 尺寸配置
└── index.vue     # 图表组件代码
```

### index.js — 尺寸配置

**只导出一个 `size` 数组**，格式为 `[宽度, 高度]`，单位 px。

```javascript
export default {
  size: [250, 350]
};
```

> `size` 的值由组件在布局中的实际卡片尺寸决定。Dashboard.vue 引入该值后用于设置卡片容器的宽高。

### index.vue — 图表组件代码

**只包含图表本身**，不包含外层卡片容器（卡片容器由 Dashboard.vue 统一管理）。模板中直接使用 `<lc-xxx />` 标签，数据和方法写在组件内部。

```vue
<template>
  <lc-line
    type="basicLine"
    :data="chartData"
    :encode="{ name: 'name', value: 'value' }"
    :mIdOption="chartOption"
  />
</template>

<script>
export default {
  name: 'VisLineChart',
  data() {
    return {
      chartData: [
        { name: '1月', value: 120 },
        { name: '2月', value: 200 },
        { name: '3月', value: 150 },
        { name: '4月', value: 80 },
        { name: '5月', value: 70 },
        { name: '6月', value: 110 }
      ],
      chartOption: {
        grid: { left: 50, top: 20, right: 20, bottom: 30 },
        xAxis: {
          type: 'category',
          axisLabel: { color: 'rgba(180,180,180,0.7)' }
        },
        yAxis: { type: 'value', axisLabel: { color: 'rgba(180,180,180,0.7)' } }
      }
    };
  }
};
</script>
```

> **注意**：组件内部不需要 `<style>` ——图表容器样式由 VisScreen.vue 统一管理。

### VisScreen.vue — 大屏主入口

VisScreen.vue 负责：

1. 引入所有图表组件的 `index.vue` 注册为子组件
2. 引入各组件 `index.js` 中的 `size` 用于卡片定位
3. 用 `.card` + `.card-title` + `.chart-wrapper` 包裹每个图表
4. 统一管理布局 CSS 和图表容器尺寸

```vue
<template>
  <div class="dashboard-container">
    <div class="dashboard-title">
      <div class="dashboard-title-text">数据可视化大屏</div>
      <div class="dashboard-title-right">
        <vui-date-picker
          v-model="dateRange"
          type="datetimerange"
          :picker-options="pickerOptions"
          placeholder="选择时间范围"
          align="right"
          @on-change="onDateChange"
        />
      </div>
    </div>

    <div class="card card-left-1">
      <div class="card-title">月度销售趋势</div>
      <div class="chart-wrapper">
        <VisLineChart />
      </div>
    </div>

    <div class="card card-left-2">
      <div class="card-title">产品销量排行</div>
      <div class="chart-wrapper">
        <VisBarChart />
      </div>
    </div>

    <!-- 其他卡片同上，按需组装 -->
  </div>
</template>

<script>
import VisLineChart from '@/components/vis-lineChart/index.vue';
import VisBarChart from '@/components/vis-barChart/index.vue';
import lineSize from '@/components/vis-lineChart/index.js';
import barSize from '@/components/vis-barChart/index.js';

export default {
  name: 'VisScreen',
  components: {
    VisLineChart,
    VisBarChart
  },
  data() {
    return {
      lineSize: lineSize.size,
      barSize: barSize.size,
      dateRange: '',
      pickerOptions: {
        shortcuts: [
          {
            text: '最近一周',
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
              picker.$emit('pick', [start, end, '最近一周']);
            }
          },
          {
            text: '最近一个月',
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
              picker.$emit('pick', [start, end, '最近一个月']);
            }
          },
          {
            text: '最近三个月',
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 90);
              picker.$emit('pick', [start, end, '最近三个月']);
            }
          }
        ]
      }
    };
  },
  methods: {
    onDateChange(e) {
      console.log('date change >>>>>>>>>>', e);
    }
  }
};
</script>
```

### ⚠️ 强制规范

**所有图表组件必须封装**：生成大屏时，**必须**先在 `src/views/` 下创建 `VisScreen.vue` 作为大屏主入口，再为每个使用的图表类型创建独立组件文件夹，**不得**直接在 VisScreen.vue 中内联图表代码。

**违反后果**：

- 代码复用性差，难以维护和测试
- 后续版本将在构建时产生警告

### ✅ 生成前检查清单

在完成大屏生成后，必须确认以下事项：

| 检查项        | 要求                                                                                         |
| ------------- | -------------------------------------------------------------------------------------------- |
| 资源文件      | `total-bg.jpeg`、`top-bg.png`、`card-bg.png`、`main-title.png` 已复制到 `src/assets/images/` |
| 组件文件夹    | 每个图表类型都有 `vis-xxx/` 文件夹                                                           |
| index.js      | 所有组件都导出 `size` 数组                                                                   |
| index.vue     | 所有组件都有独立的图表代码                                                                   |
| VisScreen.vue | 仅包含组件引用和布局，无内联 `<lc-xxx />` 标签                                               |
| 卡片样式      | `.chart-wrapper` 使用 `card-bg.png` 背景，`.card-title` 使用 `main-title.png` 背景           |
| 深色主题适配  | 所有组件都适配深色背景                                                                       |

### 🔄 标准生成流程

生成大屏**必须**遵循以下步骤：

1. **复制资源文件** → 将 skill 内置的四个资源文件（`total-bg.jpeg`、`top-bg.png`、`card-bg.png`、`main-title.png`）从 `.trae/skills/visual-dashboard/assets/images/` 复制到 `src/assets/images/`
2. **创建大屏主入口** → 在 `src/views/` 下新建 `VisScreen.vue`，搭建骨架布局（标题 + 卡片占位容器 + CSS，CSS 中 `.dashboard-title` 引用 `top-bg.png`、`.chart-wrapper` 引用 `card-bg.png`、`.card-title` 引用 `main-title.png`）
3. **分析需求** → 确定使用的图表类型清单
4. **创建组件文件夹** → 为每个图表创建 `vis-xxx/` 文件夹（含 index.js + index.vue）
5. **实现组件代码** → 每个组件独立实现数据和配置
6. **组装大屏** → 在 VisScreen.vue 中 import 并注册各组件，按标准布局模板组装卡片
7. **验证规范** → 对照检查清单确认合规性
8. **构建测试** → 运行构建确保无错误

> **注意**：步骤 1 必须最先完成（先复制资源），步骤 2 必须最先完成（先建骨架），步骤 4 和 5 必须在步骤 6 之前完成，**禁止**跳过组件创建直接在 VisScreen.vue 中编写图表代码。

### 生成流程（详细步骤）

1. **复制资源到 src/assets/images/**：将 skill 内置的 `total-bg.jpeg`、`top-bg.png`、`card-bg.png`、`main-title.png` 从 `.trae/skills/visual-dashboard/assets/images/` 复制到 `src/assets/images/`（若已存在则跳过）
2. **创建 VisScreen.vue 骨架**：在 `src/views/` 下新建 `VisScreen.vue`，先写入骨架布局（模板结构 + 标题 + 卡片占位 div + CSS 样式，CSS 中 `.dashboard-title` 引用 `top-bg.png`、`.chart-wrapper` 引用 `card-bg.png`、`.card-title` 引用 `main-title.png`）
3. **确定图表清单**：根据用户需求明确大屏中使用的图表类型
4. **创建 `src/components/` 目录**（如不存在）
5. **按需创建组件文件夹**：每个使用的图表在 `components/` 下创建 `vis-xxx/` 文件夹，内含 `index.js` 和 `index.vue`
6. **编写 index.js**：导出 `size` 数组
7. **编写 index.vue**：放入图表组件代码，引用对应 LCharts 标签
8. **编写 VisScreen.vue**：引入所有组件，按标准布局模板组装卡片
9. **CSS 样式**沿用现有布局模板中的卡片样式和定位规则

## 🔧 开发指南

### 自定义图表

```javascript
LCharts.registerChart('customChart', CustomChartComponent);
```

### 扩展主题

```javascript
LCharts.registerTheme('customTheme', customThemeConfig);
```

## 📋 注意事项

1. **数据格式**：确保数据格式符合 LCharts 要求，每个数据项为 `{ name, value }` 对象
2. **图表容器尺寸**：LCharts 内部 `<div class="lcharts">` 必须有明确像素尺寸，**必须**用非 scoped `<style>` 设置 `.lcharts { width: 100%; height: 100% }`，并用 `.chart-wrapper` 提供固定高度
3. **不要使用 legend**：在 mIdOption 中配置 `legend` 会导致运行时错误（如 `Cannot read properties of undefined (reading 'length'/'includes')`）
4. **背景图路径**：必须使用 webpack 别名 `~@/assets/images/total-bg.jpeg`，不能用相对/绝对路径
5. **版本兼容**：使用与 Vue 2 版本兼容的 LCharts 版本（当前项目使用 Vue 2.7 + `@vislab/LCharts` ^2.5.10）

## 📚 更多资源

- [官方文档](https://vis.qianxin-inc.cn/f/v2-l-charts/)
- [示例展示](https://vis.qianxin-inc.cn/f/v2-l-charts/examples/lists.html)
- [API 文档](https://vis.qianxin-inc.cn/f/v2-l-charts/api/)

## 🤝 贡献

欢迎提交 Issue 和 Pull Request 来改进这个项目！
