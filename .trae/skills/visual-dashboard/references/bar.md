# 长条图 `<lc-bar />`

长条图最适合对分类的数据进行比较。尤其是当数值比较接近时，由于人眼对于高度的感知优于其他视觉元素，使用长条图更加合适。

## type 值

| type 值                | 说明                           |
| ---------------------- | ------------------------------ |
| `verticalBar`          | 垂直长条图，垂直方向数据对比   |
| `horizontalBar`        | 水平长条图，水平方向数据对比   |
| `verticalStackedBar`   | 垂直堆叠长条图，多系列垂直堆叠 |
| `horizontalStackedBar` | 水平堆叠长条图，多系列水平堆叠 |

## Props 基础选项

| 属性        | 类型           | 必填 | 默认值                             | 说明                                                                                                                              |
| ----------- | -------------- | ---- | ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `type`      | String         | 是   | `"verticalBar"`                    | 图表子类型：`verticalBar`、`horizontalBar`、`verticalStackedBar`、`horizontalStackedBar`                                          |
| `data`      | Array / String | 是   | `[]`                               | 图表数据数组，或 FData 的 view 名                                                                                                 |
| `encode`    | Object         | 是   | `{ name: 'name', value: 'value' }` | 数据字段映射。含 `name`（名称维度）、`value`（数值维度，多组时用数组如 `['v1','v2']`）、`keyMap`（别名映射如 `{'v1': '数值名'}`） |
| `mIdOption` | Object         | 否   | `{}`                               | 视觉和交互配置，详见下方 [mIdOption 高级选项](#midoption-高级选项)                                                                |
| `color`     | Array          | 否   | 内置颜色序列                       | 自定义颜色数组，超出则循环读取                                                                                                    |

## 基础用法

> **官方示例**来自 [LCharts 柱状图基础用法](https://vis.qianxin-inc.cn/f/v2-l-charts/type/bar/)。

```vue
<template>
  <lc-bar
    type="verticalBar"
    :encode="encode"
    :data="data"
    :mIdOption="mIdOption"
    style="height: 350px"
  />
</template>
<script>
export default {
  data() {
    return {
      encode: {
        name: 'name',
        value: ['value1', 'value2']
      },
      data: [
        {
          name: '2015',
          value1: 80,
          value2: 20
        },
        {
          name: '2016',
          value1: 100,
          value2: 30
        },
        {
          name: '2017',
          value1: 10,
          value2: 50
        },
        {
          name: '2018',
          value1: 70,
          value2: 45
        },
        {
          name: '2019',
          value1: 20,
          value2: 60
        }
      ],
      mIdOption: {
        legend: {
          show: true,
          fontFamily: 'VUI-LCD',
          fontSize: 18,
          color: '#D3D3D3',
          position: ['right', 'top', 'horizontal'],
          icon: 'rect',
          itemHeight: 10,
          itemWidth: 10,
          lineFeed: false,
          textStyle: {
            fontFamily: 'Microsoft YaHei',
            color: '#666666',
            fontSize: 12
          }
        },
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
          backgroundColor: 'rgb(255, 255, 255)',
          nameStyle: {
            textStyle: {
              color: 'rgb(102, 102, 102)'
            }
          }
        },
        xAxis: {
          nameGap: 25,
          type: 'category',
          labelFormat: 'none',
          axisLine: {
            show: true,
            lineStyle: {
              color: 'rgba(198, 198, 198, 1)',
              width: 1
            }
          },
          axisTick: {
            show: false,
            lineStyle: {
              color: '#D3D3D3'
            }
          },
          splitArea: {
            show: false,
            areaStyle: {
              color: ['rgba(135,206,250,0.5)', 'rgba(135,206,250,0)']
            }
          },
          splitLine: {
            show: false,
            lineStyle: {
              type: 'dashed',
              color: 'rgba(211, 211, 211, 0.5)'
            }
          },
          show: true,
          axisLabel: {
            show: true,
            fontFamily: 'Microsoft YaHei',
            color: 'rgba(141, 141, 141, 0.7)',
            fontSize: 12,
            rotate: 0
          },
          showName: false,
          nameTextStyle: {
            fontFamily: 'Microsoft YaHei',
            color: '#D3D3D3',
            fontSize: 12
          },
          nameLocation: 'end',
          name: ''
        },
        yAxis: {
          type: 'value',
          labelFormat: 'none',
          axisLine: {
            show: false
          },
          axisTick: {
            show: false,
            lineStyle: {
              color: '#D3D3D3'
            }
          },
          splitArea: {
            show: false,
            areaStyle: {
              color: ['rgba(135,206,250,0.5)', 'rgba(135,206,250,0)']
            }
          },
          splitLine: {
            show: true,
            lineStyle: {
              opacity: 0.2,
              color: 'rgba(112, 112, 112, 1)',
              type: 'dashed'
            }
          },
          show: true,
          axisLabel: {
            show: true,
            valueFormat: 'none',
            fontFamily: 'Microsoft YaHei',
            color: 'rgba(141, 141, 141, 0.7)',
            fontSize: 12,
            rotate: 0
          },
          showName: false,
          nameTextStyle: {
            fontFamily: 'Microsoft YaHei',
            fontSize: 12,
            color: '#D3D3D3'
          },
          nameLocation: 'end',
          minInterval: 40
        },
        seriesStyle: {
          markLine: {
            show: false,
            label: {
              show: true,
              fontFamily: 'Microsoft YaHei',
              fontSize: 12,
              color: '#D3D3D3',
              position: 'middle'
            },
            lineStyle: {
              type: 'solid',
              color: '#D3D3D3'
            },
            type: 'average'
          },
          barWidth: 10,
          decorate: {
            show: false,
            type: 'rect',
            color: 'auto',
            offset: 'auto',
            size: 'auto'
          },
          highLightData: {
            show: false,
            type: 'max',
            color: '#fff'
          },
          label: {
            show: false,
            fontFamily: 'Microsoft YaHei',
            color: '#D3D3D3',
            fontSize: 12,
            textFormatter: 'none',
            position: 'inside'
          }
        },
        grid: {
          left: 50,
          top: 40,
          right: 40,
          bottom: 50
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
> - `type` 必填，可选 `verticalBar`（垂直长条）、`horizontalBar`（水平长条）、`verticalStackedBar`（垂直堆叠）、`horizontalStackedBar`（水平堆叠）
> - `encode` 映射名称和数值字段，多组数据时 `value` 使用数组形式如 `['value1', 'value2']`
> - `data` 中每条数据包含 `name` 及各数值字段（如 `value1`、`value2`），字段名需与 `encode.value` 匹配
> - `mIdOption` 包含所有视觉/交互配置，分为 `grid`、`xAxis`、`yAxis`、`legend`、`tooltip`、`seriesStyle`、`color` 七大块
> - `grid` 控制绘图区域边距（`left`、`top`、`right`、`bottom`）
> - `xAxis` / `yAxis` 分别控制 x 轴和 y 轴样式，含 `axisLine`、`axisLabel`、`splitArea`、`splitLine`、`axisTick` 等
> - `seriesStyle` 控制长条样式，含 `barWidth`（条宽）、`markLine`（标线）、`decorate`（装饰）、`highLightData`（高亮）、`label`（数据标签）
> - `legend` 支持完整的图例配置，含 `position`、`icon`、`textStyle` 等
> - `color` 可放在 `mIdOption` 内或通过 `:color` prop 传入

## mIdOption 高级选项

> 以下配置项均放在 `mIdOption` 对象内。标注 ※ 的表示可参考 ECharts 对应配置项进行扩展。

| 配置项            | 类型           | 说明                                                                                                                                                             |
| ----------------- | -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `grid`            | Object / Array | 直角坐标系内绘图网格。Object 指定视图边缘距离（`left`、`top`、`right`、`bottom`）；双向风格中为 `[Object, Object]`。指定后不再自动计算坐标轴文字到边缘距离       |
| `xAxis` ※         | Object         | x 轴样式。详见下方 [xAxis / yAxis 配置详解](#xaxis--yaxis-配置详解)                                                                                              |
| `yAxis` ※         | Object         | y 轴样式。配置项同 xAxis，额外支持 `labelFormat` 格式化（如 `"KMB"` 自动缩略单位）                                                                               |
| `legend` ※        | Object         | 图例样式。详见下方 [legend 配置详解](#legend-配置详解)                                                                                                           |
| `tooltip` ※       | Object         | 提示框样式。含 `show`、`fontFamily`、`fontSize`、`color`、`nameFormat`、`valueFormat`、`textStyle`、`borderColor`、`borderWidth`、`backgroundColor`、`nameStyle` |
| `seriesStyle`     | Object         | 图表显示方式。详见下方 [seriesStyle 配置](#seriesstyle-配置)                                                                                                     |
| `gradientColor`   | Array          | 数据块渐变效果。二维数组如 `[['#FF0', '#F0F'], ...]`。仅影响数据块显示，装饰等颜色仍需用 `color`                                                                 |
| `chartsAnimation` | Object / Array | 图表轮播动画配置                                                                                                                                                 |
| `color`           | Array          | 颜色序列。如 `['#1890ff', '#1aebeb', ...]`，也可通过 `:color` prop 传入                                                                                          |

## xAxis / yAxis 配置详解

> `xAxis` / `yAxis` 放在 `mIdOption` 对象内，分别控制 x 轴和 y 轴样式。

| 配置项          | 类型    | 说明                                                                                          |
| --------------- | ------- | --------------------------------------------------------------------------------------------- |
| `show`          | Boolean | 是否显示坐标轴                                                                                |
| `type`          | String  | 坐标轴类型。`'category'`（类目轴）或 `'value'`（数值轴）                                      |
| `nameGap`       | Number  | 坐标轴名称与轴线距离                                                                          |
| `labelFormat`   | String  | 标签格式化。如 `'none'`、`'KMB'`                                                              |
| `name`          | String  | 坐标轴名称                                                                                    |
| `nameLocation`  | String  | 坐标轴名称位置。如 `'end'`                                                                    |
| `showName`      | Boolean | 是否显示坐标轴名称                                                                            |
| `nameTextStyle` | Object  | 坐标轴名称样式。含 `fontFamily`、`color`、`fontSize`                                          |
| `axisLine`      | Object  | 坐标轴线。含 `show`、`lineStyle`（Object：`color`、`width`）                                  |
| `axisTick`      | Object  | 坐标轴刻度。含 `show`、`lineStyle`（Object：`color`）                                         |
| `axisLabel`     | Object  | 坐标轴标签。含 `show`、`color`、`fontSize`、`fontFamily`、`rotate`、`valueFormat`（仅 yAxis） |
| `splitLine`     | Object  | 分隔线。含 `show`、`lineStyle`（Object：`color`、`type`、`opacity`）                          |
| `splitArea`     | Object  | 分隔区域。含 `show`、`areaStyle`（Object：`color`）                                           |
| `minInterval`   | Number  | 最小间隔（仅 yAxis）                                                                          |

## seriesStyle 配置

> `seriesStyle` 放在 `mIdOption` 对象内，控制长条图的显示方式。

| 配置项           | 类型    | 说明                                                                                                                                                                   |
| ---------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `barWidth`       | Number  | 长条宽度。如 `10`                                                                                                                                                      |
| `barGap`         | String  | 长条间距。如 `'30%'`                                                                                                                                                   |
| `barCategoryGap` | String  | 类目间距。如 `'40%'`                                                                                                                                                   |
| `showBackground` | Boolean | 是否显示背景条                                                                                                                                                         |
| `itemStyle`      | Object  | 长条样式。含 `borderRadius`（圆角，如 `[4, 4, 0, 0]`）                                                                                                                 |
| `label`          | Object  | 数据标签。含 `show`（Boolean）、`fontFamily`、`color`、`fontSize`、`textFormatter`、`position`（`'inside'`、`'top'` 等）                                               |
| `markLine`       | Object  | 标线。含 `show`（Boolean）、`label`（Object：`show`、`fontFamily`、`fontSize`、`color`、`position`）、`lineStyle`（Object：`type`、`color`）、`type`（如 `'average'`） |
| `decorate`       | Object  | 装饰。含 `show`（Boolean）、`type`（如 `'rect'`）、`color`（如 `'auto'`）、`offset`（如 `'auto'`）、`size`（如 `'auto'`）                                              |
| `highLightData`  | Object  | 高亮数据。含 `show`（Boolean）、`type`（如 `'max'`）、`color`（如 `'#fff'`）                                                                                           |

## legend 配置详解

> `legend` 放在 `mIdOption` 对象内，控制图例的显示。长条图**支持**图例功能。

| 配置项       | 类型    | 说明                                                             |
| ------------ | ------- | ---------------------------------------------------------------- |
| `show`       | Boolean | 是否显示图例                                                     |
| `position`   | Array   | 图例位置。如 `['right', 'top', 'horizontal']` 表示右上角水平排列 |
| `icon`       | String  | 图例图标形状。如 `'rect'`                                        |
| `itemHeight` | Number  | 图例项高度                                                       |
| `itemWidth`  | Number  | 图例项宽度                                                       |
| `lineFeed`   | Boolean | 是否换行                                                         |
| `fontFamily` | String  | 图例字体                                                         |
| `fontSize`   | Number  | 图例字号                                                         |
| `color`      | String  | 图例颜色                                                         |
| `textStyle`  | Object  | 图例文字样式。含 `fontFamily`、`color`、`fontSize`               |

## 完整 mIdOption 示例

> 完整的官方示例请查看上方 [基础用法](#基础用法) 中的 `mIdOption`。以下是精简版常用配置：

```javascript
const mIdOption = {
  // 绘图区域边距
  grid: {
    left: 50,
    top: 40,
    right: 40,
    bottom: 50
  },

  // x 轴
  xAxis: {
    type: 'category',
    show: true,
    axisLine: {
      show: true,
      lineStyle: { color: 'rgba(198, 198, 198, 1)', width: 1 }
    },
    axisLabel: {
      show: true,
      color: 'rgba(141, 141, 141, 0.7)',
      fontSize: 12,
      fontFamily: 'Microsoft YaHei'
    },
    axisTick: { show: false },
    splitLine: { show: false },
    splitArea: { show: false }
  },

  // y 轴
  yAxis: {
    type: 'value',
    labelFormat: 'KMB',
    axisLine: { show: false },
    axisTick: { show: false },
    splitArea: { show: false },
    splitLine: {
      show: true,
      lineStyle: {
        opacity: 0.2,
        color: 'rgba(112, 112, 112, 1)',
        type: 'dashed'
      }
    },
    axisLabel: {
      show: true,
      color: 'rgba(141, 141, 141, 0.7)',
      fontSize: 12,
      fontFamily: 'Microsoft YaHei'
    }
  },

  // 图例
  legend: {
    show: true,
    position: ['right', 'top', 'horizontal'],
    icon: 'rect',
    textStyle: { fontFamily: 'Microsoft YaHei', color: '#666666', fontSize: 12 }
  },

  // 提示框
  tooltip: {
    show: true,
    trigger: 'axis',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    textStyle: {
      color: '#fff',
      fontSize: 14
    }
  },

  // 长条样式
  seriesStyle: {
    barWidth: 10,
    label: { show: false },
    markLine: { show: false }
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

在大屏可视化（深色背景）场景下使用长条图时，需要对以下配置项做针对性的暗色适配：

| 配置项                            | 浅色背景                  | 深色背景（大屏）                      | 说明                                   |
| --------------------------------- | ------------------------- | ------------------------------------- | -------------------------------------- |
| `:color` / `mIdOption.color`      | 可省略（用内置色）        | **必须显式传入**                      | 内置颜色序列可能在深色背景下对比度不足 |
| `xAxis.axisLine.lineStyle.color`  | `'rgba(198,198,198,1)'`   | `'rgba(255,255,255,0.3)'`             | x 轴线颜色需弱化                       |
| `xAxis.axisLabel.color`           | `'rgba(141,141,141,0.7)'` | `'rgba(255,255,255,0.6)'`             | x 轴标签需改为亮色                     |
| `yAxis.splitLine.lineStyle.color` | `'rgba(112,112,112,1)'`   | `'rgba(255,255,255,0.15)'`            | y 轴分隔线需弱化                       |
| `yAxis.axisLabel.color`           | `'rgba(141,141,141,0.7)'` | `'rgba(255,255,255,0.6)'`             | y 轴标签需改为亮色                     |
| `legend.textStyle.color`          | `'#666666'`               | `'#fff'` 或 `'rgba(255,255,255,0.8)'` | 图例文字需改为亮色                     |
| `tooltip.backgroundColor`         | `'rgb(255,255,255)'`      | `'rgba(0,0,0,0.6)'`                   | 提示框背景改为半透明黑色               |
| `tooltip.textStyle.color`         | `'rgb(102,102,102)'`      | `'#fff'`                              | 提示框文字需改为亮色                   |

### 深色大屏完整配置示例

```javascript
const barColor = [
  '#00BFFF',
  '#FFD700',
  '#32CD32',
  '#FF6B6B',
  '#DA70D6',
  '#FF8C00',
  '#1E90FF'
];

const barOption = {
  grid: {
    left: 50,
    top: 40,
    right: 40,
    bottom: 50
  },
  xAxis: {
    show: true,
    type: 'category',
    axisLine: {
      show: true,
      lineStyle: { color: 'rgba(255, 255, 255, 0.3)' }
    },
    axisLabel: {
      show: true,
      color: 'rgba(255, 255, 255, 0.6)',
      fontSize: 12,
      fontFamily: 'Microsoft YaHei'
    },
    axisTick: { show: false },
    splitLine: { show: false },
    splitArea: { show: false }
  },
  yAxis: {
    type: 'value',
    labelFormat: 'KMB',
    axisLine: { show: false },
    axisTick: { show: false },
    splitArea: { show: false },
    splitLine: {
      show: true,
      lineStyle: {
        opacity: 0.2,
        color: 'rgba(255, 255, 255, 0.15)',
        type: 'dashed'
      }
    },
    axisLabel: {
      show: true,
      color: 'rgba(255, 255, 255, 0.6)',
      fontSize: 12,
      fontFamily: 'Microsoft YaHei'
    }
  },
  legend: {
    show: true,
    position: ['right', 'top', 'horizontal'],
    icon: 'rect',
    textStyle: {
      fontFamily: 'Microsoft YaHei',
      color: 'rgba(255, 255, 255, 0.8)',
      fontSize: 12
    }
  },
  tooltip: {
    show: true,
    trigger: 'axis',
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
    barWidth: 10,
    showBackground: true,
    itemStyle: {
      borderRadius: [4, 4, 0, 0]
    },
    label: { show: false }
  },
  color: barColor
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
<lc-bar
  ref="myBar"
  type="verticalBar"
  :data="data"
  :encode="encode"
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
      this.$refs.myBar.refresh();
    }
  }
};
</script>
```

## 数据格式

### 单系列数据

```javascript
const data = [
  { name: '产品A', value: 120 },
  { name: '产品B', value: 200 },
  { name: '产品C', value: 150 },
  { name: '产品D', value: 80 }
];
const encode = { name: 'name', value: 'value' };
```

### 多系列数据

```javascript
const data = [
  { name: '2015', value1: 80, value2: 20 },
  { name: '2016', value1: 100, value2: 30 },
  { name: '2017', value1: 10, value2: 50 },
  { name: '2018', value1: 70, value2: 45 },
  { name: '2019', value1: 20, value2: 60 }
];
const encode = { name: 'name', value: ['value1', 'value2'] };
```

## 堆叠长条图（多系列）

```vue
<lc-bar type="verticalStackedBar" :data="data" :encode="encode" />
```

```javascript
const data = [
  { name: '产品A', 线上: 120, 线下: 80, 第三方: 60 },
  { name: '产品B', 线上: 200, 线下: 120, 第三方: 90 }
];
const encode = { name: 'name', value: ['线上', '线下', '第三方'] };
```

## 水平长条图

```vue
<lc-bar type="horizontalBar" :data="data" :encode="encode" />
```

```javascript
const data = [
  { name: '产品A', value: 120 },
  { name: '产品B', value: 200 },
  { name: '产品C', value: 150 },
  { name: '产品D', value: 80 }
];
const encode = { name: 'name', value: 'value' };
```

## 常见问题

### 1. 长条图显示为空白

**表现**：卡片标题可见，但图表区域完全空白，浏览器控制台无报错。

**原因**：通常是图表容器 `.lcharts` 没有有效的像素尺寸，导致 ECharts 无法创建画布。

**解决**：

**①** 确保使用 `.chart-wrapper` 包裹图表并设置固定高度，并在非 scoped `<style>` 中设置 `.lcharts` 宽高：

```html
<div class="chart-wrapper">
  <lc-bar ... />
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

**②** 确保 `mIdOption` 中设置了 `grid` 边距，例如：

```javascript
grid: {
  left: 50,
  top: 40,
  right: 40,
  bottom: 50
}
```

### 2. 多系列数据不显示或报错

**原因**：`encode.value` 未使用数组形式，或数据字段名与 `encode.value` 不匹配。

**解决**：多系列数据时，`encode.value` 必须使用数组形式，且数组中的字段名需与 `data` 中的键名一致：

```javascript
// ✅ 正确
encode: { name: 'name', value: ['value1', 'value2'] }
data: [{ name: '2015', value1: 80, value2: 20 }]

// ❌ 错误 - 多系列仍用字符串
encode: { name: 'name', value: 'value' }
```

### 3. 深色背景下长条和文字不可见

**原因**：默认轴线、标签、图例等颜色为灰色，在深色背景上对比度不足。

**解决**：参考上方 [深色背景适配](#深色背景适配) 章节，将各配置项颜色调整为亮色。

### 4. y 轴刻度间隔不合适

**原因**：未设置 `yAxis.minInterval`，导致刻度间隔过密或过疏。

**解决**：根据数据范围合理设置最小间隔：

```javascript
yAxis: {
  minInterval: 40; // y 轴刻度最小间隔为 40
}
```

### 5. 长条宽度或间距不合适

**原因**：未在 `seriesStyle` 中设置 `barWidth`、`barGap`、`barCategoryGap`。

**解决**：在 `seriesStyle` 中调整长条宽度和间距：

```javascript
seriesStyle: {
  barWidth: 20,
  barGap: '30%',
  barCategoryGap: '40%'
}
```
