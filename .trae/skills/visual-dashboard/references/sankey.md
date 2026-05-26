# 桑基图 `<lc-sankey />`

桑基图通过流动的带状图形展示数据从源到目标的流量分布，带状的宽度与流量大小成正比，适合展示能量、资金或用户流向。

## type 值

| type 值       | 说明     |
| ------------- | -------- |
| `basicSankey` | 流量展示 |

## Props 基础选项

| 属性        | 类型           | 必填 | 默认值                             | 说明                                                                             |
| ----------- | -------------- | ---- | ---------------------------------- | -------------------------------------------------------------------------------- |
| `type`      | String         | 否   | `"basicSankey"`                    | 图表子类型：`basicSankey`。可缺省，默认为 `basicSankey`                          |
| `data`      | Array / String | 是   | `[]`                               | 节点数据数组，每项含 `name`（节点名称）                                          |
| `links`     | Array          | 是   | `[]`                               | 连线数据数组，每项含 `source`（源节点）、`target`（目标节点）、`value`（流量值） |
| `encode`    | Object         | 是   | `{ name: 'name', value: 'value' }` | 数据字段映射。含 `name`、`source`、`target`、`value`                             |
| `mIdOption` | Object         | 否   | `{}`                               | 视觉和交互配置，详见下方 [mIdOption 高级选项](#midoption-高级选项)               |
| `color`     | Array          | 否   | 内置颜色序列                       | 自定义颜色数组，超出则循环读取                                                   |

## 基础用法

> **官方示例**来自 [LCharts 桑基图基础用法](https://vis.qianxin-inc.cn/f/v2-l-charts/type/sankey/)。

```vue
<template>
  <lc-sankey
    :data="defaultData"
    :encode="encode"
    :links="defaultLinks"
    :mIdOption="mIdOption"
    style="height: 350px;"
  />
</template>
<script>
export default {
  data: function () {
    return {
      defaultData: [
        {
          name: 'a'
        },
        {
          name: 'b'
        },
        {
          name: 'a1'
        },
        {
          name: 'a2'
        },
        {
          name: 'b1'
        },
        {
          name: 'c'
        }
      ],
      defaultLinks: [
        {
          source: 'a',
          target: 'a1',
          value: 5
        },
        {
          source: 'a',
          target: 'a2',
          value: 3
        },
        {
          source: 'b',
          target: 'b1',
          value: 8
        },
        {
          source: 'a',
          target: 'b1',
          value: 3
        },
        {
          source: 'b1',
          target: 'a1',
          value: 1
        },
        {
          source: 'b1',
          target: 'c',
          value: 2
        }
      ],
      encode: {
        name: 'name',
        source: 'source',
        target: 'target',
        value: 'value'
      },
      mIdOption: {
        tooltip: {
          show: true,
          fontFamily: 'VUI-LCD',
          fontSize: 18,
          color: '#D3D3D3',
          nameFormat: 'none',
          valueFormat: 'none',
          textStyle: {
            fontFamily: 'Microsoft YaHei',
            fontSize: 12,
            color: 'rgb(102, 102, 102)'
          },
          borderColor: 'rgb(211, 211, 211)',
          borderWidth: 1,
          backgroundColor: 'rgb(255, 255, 255)'
        },
        seriesStyle: {
          top: 50,
          left: 40,
          right: 40,
          bottom: 50,
          nodeWidth: 10,
          nodeGap: 8,
          lineStyle: {
            color: 'source',
            opacity: 0.2
          },
          label: {
            show: true,
            fontSize: 12,
            fontFamily: 'Microsoft YaHei',
            color: '#eee'
          }
        },
        color: [
          '#1890ff',
          '#1aebeb',
          '#d9da00',
          '#00c147',
          '#da5f00',
          '#8700da',
          '#c53f96'
        ]
      }
    };
  }
};
</script>
```

> **关键点**：
>
> - `type` 可缺省，默认为 `basicSankey`（桑基图）
> - 桑基图数据分为 `data`（节点）和 `links`（连线）两部分，需分别传入
> - `data` 中每项为节点对象，仅含 `name`（节点名称）
> - `links` 中每项为连线对象，含 `source`（源节点名称）、`target`（目标节点名称）、`value`（流量值）
> - `encode` 需映射 `name`、`source`、`target`、`value` 四个字段
> - `mIdOption` 包含所有视觉/交互配置，分为 `tooltip`、`seriesStyle`、`color` 三大块
> - `seriesStyle` 控制桑基图样式，含 `top`/`left`/`right`/`bottom`（位置）、`nodeWidth`（节点宽度）、`nodeGap`（节点间距）、`lineStyle`（连线样式）、`label`（标签）
> - `lineStyle.color` 设为 `'source'` 时，连线颜色跟随源节点颜色
> - `color` 可放在 `mIdOption` 内或通过 `:color` prop 传入

## mIdOption 高级选项

> 以下配置项均放在 `mIdOption` 对象内。可参考 ECharts 对应配置项进行扩展。

| 配置项        | 类型   | 说明                                                                    |
| ------------- | ------ | ----------------------------------------------------------------------- |
| `tooltip`     | Object | 提示框样式。详见下方 [tooltip 配置](#tooltip-配置)                      |
| `seriesStyle` | Object | 图表显示方式。详见下方 [seriesStyle 配置](#seriesstyle-配置)            |
| `color`       | Array  | 颜色序列。如 `['#1890ff', '#1aebeb', ...]`，也可通过 `:color` prop 传入 |

## seriesStyle 配置

> `seriesStyle` 放在 `mIdOption` 对象内，控制桑基图的显示方式。可参考 ECharts sankey 配置项。

| 配置项      | 类型   | 说明                                                                                    |
| ----------- | ------ | --------------------------------------------------------------------------------------- |
| `top`       | Number | 桑基图距顶部距离                                                                        |
| `left`      | Number | 桑基图距左侧距离                                                                        |
| `right`     | Number | 桑基图距右侧距离                                                                        |
| `bottom`    | Number | 桑基图距底部距离                                                                        |
| `nodeWidth` | Number | 节点宽度（像素）。如 `10`                                                               |
| `nodeGap`   | Number | 节点间距（像素）。如 `8`                                                                |
| `lineStyle` | Object | 连线样式。含 `color`（如 `'source'` 表示跟随源节点颜色）、`opacity`（透明度，如 `0.2`） |
| `label`     | Object | 节点标签。含 `show`（Boolean）、`fontSize`、`fontFamily`、`color`                       |

## tooltip 配置

> `tooltip` 放在 `mIdOption` 对象内，控制提示框的显示方式。

| 配置项            | 类型    | 说明                                           |
| ----------------- | ------- | ---------------------------------------------- |
| `show`            | Boolean | 是否显示提示框                                 |
| `fontFamily`      | String  | 提示框字体                                     |
| `fontSize`        | Number  | 提示框字号                                     |
| `color`           | String  | 提示框颜色                                     |
| `nameFormat`      | String  | 名称格式化。如 `'none'`                        |
| `valueFormat`     | String  | 数值格式化。如 `'none'`                        |
| `textStyle`       | Object  | 文字样式。含 `fontFamily`、`fontSize`、`color` |
| `borderColor`     | String  | 提示框边框颜色                                 |
| `borderWidth`     | Number  | 提示框边框宽度                                 |
| `backgroundColor` | String  | 提示框背景色                                   |

## 完整 mIdOption 示例

> 完整的官方示例请查看上方 [基础用法](#基础用法) 中的 `mIdOption`。以下是精简版常用配置：

```javascript
const mIdOption = {
  // 提示框
  tooltip: {
    show: true,
    backgroundColor: 'rgb(255, 255, 255)',
    textStyle: {
      fontFamily: 'Microsoft YaHei',
      fontSize: 12,
      color: 'rgb(102, 102, 102)'
    }
  },

  // 桑基图样式
  seriesStyle: {
    top: 50,
    left: 40,
    right: 40,
    bottom: 50,
    nodeWidth: 10,
    nodeGap: 8,
    lineStyle: {
      color: 'source',
      opacity: 0.2
    },
    label: {
      show: true,
      fontSize: 12,
      fontFamily: 'Microsoft YaHei',
      color: '#eee'
    }
  },

  // 颜色序列
  color: [
    '#1890ff',
    '#1aebeb',
    '#d9da00',
    '#00c147',
    '#da5f00',
    '#8700da',
    '#c53f96'
  ]
};
```

## 深色背景适配

在大屏可视化（深色背景）场景下使用桑基图时，需要对以下配置项做针对性的暗色适配：

| 配置项                          | 浅色背景               | 深色背景（大屏）                      | 说明                                   |
| ------------------------------- | ---------------------- | ------------------------------------- | -------------------------------------- |
| `:color` / `mIdOption.color`    | 可省略（用内置色）     | **必须显式传入**                      | 内置颜色序列可能在深色背景下对比度不足 |
| `seriesStyle.label.color`       | `'#eee'`               | `'#fff'` 或 `'rgba(255,255,255,0.8)'` | 节点标签需改为亮色                     |
| `seriesStyle.lineStyle.opacity` | `0.2`                  | `0.3` ~ `0.5`                         | 连线透明度可适当提高以增强可见度       |
| `tooltip.backgroundColor`       | `'rgb(255, 255, 255)'` | `'rgba(0,0,0,0.6)'`                   | 提示框背景改为半透明黑色               |
| `tooltip.textStyle.color`       | `'rgb(102, 102, 102)'` | `'#fff'`                              | 提示框文字需改为亮色                   |

### 深色大屏完整配置示例

```javascript
const sankeyColor = [
  '#00BFFF',
  '#FFD700',
  '#32CD32',
  '#FF6B6B',
  '#DA70D6',
  '#FF8C00',
  '#1E90FF'
];

const sankeyOption = {
  tooltip: {
    show: true,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderColor: 'rgba(255, 255, 255, 0.2)',
    borderWidth: 1,
    textStyle: {
      color: '#fff',
      fontSize: 12,
      fontFamily: 'Microsoft YaHei'
    }
  },
  seriesStyle: {
    top: 50,
    left: 40,
    right: 40,
    bottom: 50,
    nodeWidth: 10,
    nodeGap: 8,
    lineStyle: {
      color: 'source',
      opacity: 0.4
    },
    label: {
      show: true,
      fontSize: 12,
      fontFamily: 'Microsoft YaHei',
      color: 'rgba(255, 255, 255, 0.8)'
    }
  },
  color: sankeyColor
};
```

## 事件

| 事件名   | 参数                   | 说明                                                                                            |
| -------- | ---------------------- | ----------------------------------------------------------------------------------------------- |
| `@click` | ECharts click 回调参数 | 点击图表时触发，参考 [echarts click](https://echarts.apache.org/zh/api.html#echartsInstance.on) |

## 实例方法

> 需在组件上绑定 `ref`，通过 `this.$refs.xxx.方法名()` 调用。

| 方法                      | 参数       | 说明                                                                                                         |
| ------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------ |
| `refresh()`               | 无         | 重建图表                                                                                                     |
| `showLoading(type, opts)` | type, opts | 显示加载动画，参考 [echarts showLoading](https://echarts.apache.org/zh/api.html#echartsInstance.showLoading) |
| `hideLoading()`           | 无         | 隐藏加载动画                                                                                                 |

## 回调方法

| 回调            | 参数                                            | 说明                                         |
| --------------- | ----------------------------------------------- | -------------------------------------------- |
| `:beforeRender` | `(options, data, vueInstance, eChartsInstance)` | 图表渲染前触发，可在方法内对最终配置项做修改 |

```vue
<lc-sankey
  ref="mySankey"
  :data="data"
  :encode="encode"
  :links="links"
  :mIdOption="option"
  :beforeRender="onBeforeRender"
  @click="onClick"
/>

<script>
export default {
  methods: {
    onBeforeRender(options, data, vueInstance, eChartsInstance) {
      // 渲染前修改 options
      options.title = { text: '自定义标题' };
    },
    onClick(params) {
      console.log('点击了:', params);
    },
    refreshChart() {
      this.$refs.mySankey.refresh();
    }
  }
};
</script>
```

## 数据格式

> 桑基图数据分为节点（`data`）和连线（`links`）两部分，需分别传入。

```javascript
// 节点数据
const data = [
  { name: 'a' },
  { name: 'b' },
  { name: 'a1' },
  { name: 'a2' },
  { name: 'b1' },
  { name: 'c' }
];

// 连线数据
const links = [
  { source: 'a', target: 'a1', value: 5 },
  { source: 'a', target: 'a2', value: 3 },
  { source: 'b', target: 'b1', value: 8 },
  { source: 'a', target: 'b1', value: 3 },
  { source: 'b1', target: 'a1', value: 1 },
  { source: 'b1', target: 'c', value: 2 }
];

// 字段映射
const encode = {
  name: 'name',
  source: 'source',
  target: 'target',
  value: 'value'
};
```

## 常见问题

### 1. 桑基图显示为空白

**表现**：卡片标题可见，但图表区域完全空白，浏览器控制台无报错。

**原因**：通常是图表容器 `.lcharts` 没有有效的像素尺寸，导致 ECharts 无法创建画布。

**解决**：

**①** 确保使用 `.chart-wrapper` 包裹图表并设置固定高度，并在非 scoped `<style>` 中设置 `.lcharts` 宽高：

```html
<div class="chart-wrapper">
  <lc-sankey ... />
</div>
```

```css
/* scoped */
.chart-wrapper {
  height: 350px;
}

/* 非 scoped */
.chart-wrapper .lcharts {
  width: 100%;
  height: 100%;
}
```

### 2. 深色背景下桑基图和文字不可见

**原因**：默认节点标签、提示框等颜色为灰色，在深色背景上对比度不足。

**解决**：参考上方 [深色背景适配](#深色背景适配) 章节，将各配置项颜色调整为亮色。

### 3. 连线或节点不显示

**原因**：`links` 中 `source`/`target` 的名称与 `data` 中的 `name` 不匹配，或缺少 `:links` prop 传入。

**解决**：确保 `links` 中 `source` 和 `target` 的值与 `data` 中的 `name` 完全一致，且 `:links` prop 已正确传入：

```vue
<lc-sankey :data="data" :links="links" :encode="encode" />
```

### 4. 节点标签不显示

**原因**：`seriesStyle.label.show` 未设置为 `true`。

**解决**：在 `seriesStyle` 中开启标签：

```javascript
seriesStyle: {
  label: {
    show: true,
    fontSize: 12,
    fontFamily: 'Microsoft YaHei',
    color: '#eee'
  }
}
```
