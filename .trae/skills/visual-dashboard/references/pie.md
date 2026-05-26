# 饼图 `<lc-pie />`

经典饼图，每个扇形的弧长表示该种类占总体的比例。分类数量最好小于 5 个，且各不同分类间的占比差异明显。

## type 值

| type 值    | 说明         |
| ---------- | ------------ |
| `basicPie` | 经典饼图展示 |

## Props 基础选项

| 属性        | 类型           | 必填 | 默认值                             | 说明                                                               |
| ----------- | -------------- | ---- | ---------------------------------- | ------------------------------------------------------------------ |
| `type`      | String         | 否   | `"basicPie"`                       | 图表子类型：`basicPie`。可缺省，默认为 `basicPie`                  |
| `data`      | Array / String | 是   | `[]`                               | 图表数据数组，或 FData 的 view 名                                  |
| `encode`    | Object         | 是   | `{ name: 'name', value: 'value' }` | 数据字段映射。含 `name`（名称维度）、`value`（数值维度）           |
| `mIdOption` | Object         | 否   | `{}`                               | 视觉和交互配置，详见下方 [mIdOption 高级选项](#midoption-高级选项) |
| `color`     | Array          | 否   | 内置颜色序列                       | 自定义颜色数组，超出则循环读取                                     |

## 基础用法

> **官方示例**来自 [LCharts 饼图基础用法](https://vis.qianxin-inc.cn/f/v2-l-charts/type/pie/)。

```vue
<template>
  <lc-pie
    :encode="encode"
    :data="data"
    :mIdOption="mIdOption"
    style="height: 350px;"
  />
</template>
<script>
export default {
  data() {
    return {
      encode: {
        name: 'name',
        value: 'value'
      },
      data: [
        {
          name: '2015',
          value: 80
        },
        {
          name: '2016',
          value: 100
        },
        {
          name: '2017',
          value: 10
        },
        {
          name: '2018',
          value: 70
        },
        {
          name: '2019',
          value: 20
        }
      ],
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
        legend: {
          show: true,
          fontFamily: 'VUI-LCD',
          fontSize: 18,
          color: '#D3D3D3',
          position: ['right', 'middle', 'vertical'],
          icon: 'rect',
          itemHeight: 10,
          itemWidth: 10,
          lineFeed: false,
          textStyle: {
            fontFamily: 'Microsoft YaHei',
            color: 'rgba(211, 211, 211, 1)',
            fontSize: 12
          },
          right: 10,
          name: {
            show: true,
            textStyle: {
              color: 'rgb(102, 102, 102)',
              fontSize: 12,
              fontFamily: 'Microsoft YaHei'
            }
          },
          value: {
            show: false,
            format: 'none',
            textStyle: {
              color: '#fff',
              fontSize: 12,
              fontFamily: 'Microsoft YaHei'
            }
          },
          percent: {
            show: false,
            format: 'percent',
            textStyle: {
              color: '#fff',
              fontSize: 12,
              fontFamily: 'Microsoft YaHei'
            }
          }
        },
        centerTitle: {
          show: false,
          name: {
            text: '总量',
            textStyle: {
              color: '#fff',
              fontSize: 18,
              fontFamily: 'Microsoft YaHei'
            }
          },
          value: {
            textStyle: {
              color: '#fff',
              fontSize: 18,
              fontFamily: 'Microsoft YaHei'
            },
            format: 'none'
          }
        },
        seriesStyle: {
          interval: {
            show: false,
            width: 6
          },
          decorate: {
            show: false,
            type: 'outSideArc'
          },
          label: {
            show: false,
            position: 'outside',
            name: {
              show: true,
              textStyle: {
                fontSize: 12,
                fontFamily: 'Microsoft YaHei',
                color: 'auto'
              }
            },
            value: {
              show: false,
              textStyle: {
                fontSize: 18,
                fontFamily: 'Microsoft YaHei',
                color: 'auto'
              }
            },
            percent: {
              show: true,
              format: 'percent',
              textStyle: {
                fontSize: 14,
                fontFamily: 'Microsoft YaHei',
                color: 'auto'
              }
            }
          },
          itemStyle: {
            border: {
              show: false,
              opacity: 1,
              width: 10
            },
            borderRadius: ['0%', '0%']
          },
          radius: ['65%', '75%'],
          center: ['50%', '50%'],
          labelLine: {
            length: 25,
            length2: 20,
            lineStyle: {
              color: 'rgba(255, 255, 255, 0.2)'
            }
          },
          shadow: true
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
> - `type` 可缺省，默认为 `basicPie`（经典饼图）
> - `encode` 映射名称和数值字段，饼图仅支持单数值维度，`value` 使用字符串如 `'value'`
> - `data` 中每条数据包含 `name`（名称）和 `value`（数值）
> - `mIdOption` 包含所有视觉/交互配置，分为 `tooltip`、`legend`、`centerTitle`、`seriesStyle`、`color` 五大块
> - `seriesStyle` 控制饼图样式，含 `radius`（环形内外半径）、`center`（圆心位置）、`label`（数据标签）、`itemStyle`（扇形样式）、`labelLine`（引导线）、`interval`（间隔）、`decorate`（装饰）、`shadow`（阴影）
> - `legend` 支持完整的图例配置，含 `position`、`icon`，以及 `name`/`value`/`percent` 子配置
> - `centerTitle` 控制圆环中心文字，含 `name`（标题）和 `value`（数值），可配合环形图使用
> - `color` 可放在 `mIdOption` 内或通过 `:color` prop 传入

## mIdOption 高级选项

> 以下配置项均放在 `mIdOption` 对象内。标注 ※ 的表示可参考 ECharts 对应配置项进行扩展。

| 配置项            | 类型           | 说明                                                                                                                                                |
| ----------------- | -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `tooltip` ※       | Object         | 提示框样式。含 `show`、`fontFamily`、`fontSize`、`color`、`nameFormat`、`valueFormat`、`textStyle`、`borderColor`、`borderWidth`、`backgroundColor` |
| `legend` ※        | Object         | 图例样式。详见下方 [legend 配置详解](#legend-配置详解)                                                                                              |
| `centerTitle`     | Object         | 圆环中心文字。详见下方 [centerTitle 配置详解](#centertitle-配置详解)                                                                                |
| `seriesStyle`     | Object         | 图表显示方式。详见下方 [seriesStyle 配置](#seriesstyle-配置)                                                                                        |
| `gradientColor`   | Array          | 数据块渐变效果。二维数组如 `[['#FF0', '#F0F'], ...]`。仅影响数据块显示，装饰等颜色仍需用 `color`                                                    |
| `chartsAnimation` | Object / Array | 图表轮播动画配置                                                                                                                                    |
| `color`           | Array          | 颜色序列。如 `['#1890ff', '#1aebeb', ...]`，也可通过 `:color` prop 传入                                                                             |

## legend 配置详解

> `legend` 放在 `mIdOption` 对象内，控制图例的显示。

| 配置项       | 类型    | 说明                                                                                                                       |
| ------------ | ------- | -------------------------------------------------------------------------------------------------------------------------- |
| `show`       | Boolean | 是否显示图例                                                                                                               |
| `position`   | Array   | 图例位置。如 `['right', 'middle', 'vertical']` 表示右侧垂直居中排列                                                        |
| `icon`       | String  | 图例图标形状。如 `'rect'`                                                                                                  |
| `itemHeight` | Number  | 图例项高度                                                                                                                 |
| `itemWidth`  | Number  | 图例项宽度                                                                                                                 |
| `lineFeed`   | Boolean | 是否换行                                                                                                                   |
| `fontFamily` | String  | 图例字体                                                                                                                   |
| `fontSize`   | Number  | 图例字号                                                                                                                   |
| `color`      | String  | 图例颜色                                                                                                                   |
| `right`      | Number  | 图例距右侧距离                                                                                                             |
| `textStyle`  | Object  | 图例文字样式。含 `fontFamily`、`color`、`fontSize`                                                                         |
| `name`       | Object  | 图例名称配置。含 `show`（Boolean）、`textStyle`（Object：`color`、`fontSize`、`fontFamily`）                               |
| `value`      | Object  | 图例数值配置。含 `show`（Boolean）、`format`（如 `'none'`）、`textStyle`（Object：`color`、`fontSize`、`fontFamily`）      |
| `percent`    | Object  | 图例百分比配置。含 `show`（Boolean）、`format`（如 `'percent'`）、`textStyle`（Object：`color`、`fontSize`、`fontFamily`） |

## centerTitle 配置详解

> `centerTitle` 放在 `mIdOption` 对象内，控制圆环中心文字。需配合环形图（`radius` 设置内外半径）使用。

| 配置项  | 类型    | 说明                                                                                               |
| ------- | ------- | -------------------------------------------------------------------------------------------------- |
| `show`  | Boolean | 是否显示中心标题                                                                                   |
| `name`  | Object  | 中心标题名称。含 `text`（文字）、`textStyle`（Object：`color`、`fontSize`、`fontFamily`）          |
| `value` | Object  | 中心标题数值。含 `format`（如 `'none'`）、`textStyle`（Object：`color`、`fontSize`、`fontFamily`） |

## seriesStyle 配置

> `seriesStyle` 放在 `mIdOption` 对象内，控制饼图的显示方式。

| 配置项      | 类型    | 说明                                                                                                                                                     |
| ----------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `radius`    | Array   | 饼图半径。`['65%', '75%']` 为环形图（内半径 65%，外半径 75%）；单值如 `'75%'` 为实心饼图                                                                 |
| `center`    | Array   | 圆心位置。如 `['50%', '50%']`                                                                                                                            |
| `shadow`    | Boolean | 是否显示阴影                                                                                                                                             |
| `label`     | Object  | 数据标签。含 `show`（Boolean）、`position`（如 `'outside'`），以及 `name`/`value`/`percent` 子配置（各含 `show`、`textStyle`、`format`/`color: 'auto'`） |
| `labelLine` | Object  | 引导线。含 `length`（第一段长度）、`length2`（第二段长度）、`lineStyle`（Object：`color`）                                                               |
| `itemStyle` | Object  | 扇形样式。含 `borderRadius`（圆角，如 `['0%', '0%']`）、`border`（Object：`show`、`opacity`、`width`）                                                   |
| `interval`  | Object  | 扇形间隔。含 `show`（Boolean）、`width`（Number）                                                                                                        |
| `decorate`  | Object  | 装饰。含 `show`（Boolean）、`type`（如 `'outSideArc'`）                                                                                                  |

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

  // 图例
  legend: {
    show: true,
    position: ['right', 'middle', 'vertical'],
    icon: 'rect',
    textStyle: {
      fontFamily: 'Microsoft YaHei',
      color: 'rgba(211, 211, 211, 1)',
      fontSize: 12
    }
  },

  // 中心标题（配合环形图）
  centerTitle: {
    show: false
  },

  // 饼图样式
  seriesStyle: {
    radius: ['65%', '75%'],
    center: ['50%', '50%'],
    shadow: true,
    label: { show: false },
    labelLine: {
      length: 25,
      length2: 20
    },
    itemStyle: {
      borderRadius: ['0%', '0%']
    },
    interval: { show: false },
    decorate: { show: false }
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

在大屏可视化（深色背景）场景下使用饼图时，需要对以下配置项做针对性的暗色适配：

| 配置项                                  | 浅色背景                     | 深色背景（大屏）                      | 说明                                   |
| --------------------------------------- | ---------------------------- | ------------------------------------- | -------------------------------------- |
| `:color` / `mIdOption.color`            | 可省略（用内置色）           | **必须显式传入**                      | 内置颜色序列可能在深色背景下对比度不足 |
| `legend.textStyle.color`                | `'rgba(211, 211, 211, 1)'`   | `'#fff'` 或 `'rgba(255,255,255,0.8)'` | 图例文字需改为亮色                     |
| `tooltip.backgroundColor`               | `'rgb(255, 255, 255)'`       | `'rgba(0,0,0,0.6)'`                   | 提示框背景改为半透明黑色               |
| `tooltip.textStyle.color`               | `'rgb(102, 102, 102)'`       | `'#fff'`                              | 提示框文字需改为亮色                   |
| `seriesStyle.labelLine.lineStyle.color` | `'rgba(255, 255, 255, 0.2)'` | `'rgba(255, 255, 255, 0.3)'`          | 引导线需改为亮色                       |

### 深色大屏完整配置示例

```javascript
const pieColor = [
  '#00BFFF',
  '#FFD700',
  '#32CD32',
  '#FF6B6B',
  '#DA70D6',
  '#FF8C00',
  '#1E90FF'
];

const pieOption = {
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
  legend: {
    show: true,
    position: ['right', 'middle', 'vertical'],
    icon: 'rect',
    textStyle: {
      fontFamily: 'Microsoft YaHei',
      color: 'rgba(255, 255, 255, 0.8)',
      fontSize: 12
    }
  },
  centerTitle: {
    show: true,
    name: {
      text: '总量',
      textStyle: {
        color: 'rgba(255, 255, 255, 0.6)',
        fontSize: 14,
        fontFamily: 'Microsoft YaHei'
      }
    },
    value: {
      textStyle: {
        color: '#fff',
        fontSize: 24,
        fontFamily: 'VUI-LCD-E'
      },
      format: 'none'
    }
  },
  seriesStyle: {
    radius: ['65%', '75%'],
    center: ['50%', '50%'],
    shadow: true,
    label: {
      show: false
    },
    labelLine: {
      length: 25,
      length2: 20,
      lineStyle: {
        color: 'rgba(255, 255, 255, 0.3)'
      }
    },
    itemStyle: {
      borderRadius: ['0%', '0%']
    },
    interval: { show: false },
    decorate: { show: false }
  },
  color: pieColor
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
<lc-pie
  ref="myPie"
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
      this.$refs.myPie.refresh();
    }
  }
};
</script>
```

## 数据格式

```javascript
const data = [
  { name: '2015', value: 80 },
  { name: '2016', value: 100 },
  { name: '2017', value: 10 },
  { name: '2018', value: 70 },
  { name: '2019', value: 20 }
];
const encode = { name: 'name', value: 'value' };
```

## 常见问题

### 1. 饼图显示为空白

**表现**：卡片标题可见，但图表区域完全空白，浏览器控制台无报错。

**原因**：通常是图表容器 `.lcharts` 没有有效的像素尺寸，导致 ECharts 无法创建画布。

**解决**：

**①** 确保使用 `.chart-wrapper` 包裹图表并设置固定高度，并在非 scoped `<style>` 中设置 `.lcharts` 宽高：

```html
<div class="chart-wrapper">
  <lc-pie ... />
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

### 2. 深色背景下饼图和文字不可见

**原因**：默认图例、提示框等颜色为灰色，在深色背景上对比度不足。

**解决**：参考上方 [深色背景适配](#深色背景适配) 章节，将各配置项颜色调整为亮色。

### 3. 环形图中心不显示标题

**原因**：`centerTitle.show` 未设置为 `true`，或 `radius` 未设置为双值数组（内外半径）。

**解决**：在 `mIdOption` 中开启中心标题，并设置环形半径：

```javascript
centerTitle: {
  show: true,
  name: { text: '总量' },
  value: { format: 'none' }
},
seriesStyle: {
  radius: ['65%', '75%']  // 环形图需设置内外半径
}
```

### 4. 数据标签不显示

**原因**：`seriesStyle.label.show` 未设置为 `true`。

**解决**：在 `seriesStyle` 中开启标签：

```javascript
seriesStyle: {
  label: {
    show: true,
    position: 'outside',
    name: { show: true },
    percent: { show: true, format: 'percent' }
  }
}
```
