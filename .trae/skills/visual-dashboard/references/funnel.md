# 漏斗图 `<lc-funnel />`

漏斗图通过梯形或漏斗形状展示数据从一个阶段到下一阶段的逐步减少过程，适合展示业务流程中的转化率或流失情况。

## type 值

| type 值       | 说明         |
| ------------- | ------------ |
| `basicFunnel` | 漏斗流程展示 |

## Props 基础选项

| 属性        | 类型           | 必填 | 默认值                             | 说明                                                                             |
| ----------- | -------------- | ---- | ---------------------------------- | -------------------------------------------------------------------------------- |
| `type`      | String         | 否   | `"basicFunnel"`                    | 图表子类型：`basicFunnel`。可缺省，默认为 `basicFunnel`                          |
| `data`      | Array / String | 是   | `[]`                               | 图表数据数组，或 FData 的 view 名                                                |
| `encode`    | Object         | 是   | `{ name: 'name', value: 'value' }` | 数据字段映射。含 `name`（名称维度）、`value`（数值维度，数组形式如 `['value']`） |
| `mIdOption` | Object         | 否   | `{}`                               | 视觉和交互配置，详见下方 [mIdOption 高级选项](#midoption-高级选项)               |
| `color`     | Array          | 否   | 内置颜色序列                       | 自定义颜色数组，超出则循环读取                                                   |

## 基础用法

> **官方示例**来自 [LCharts 漏斗图基础用法](https://vis.qianxin-inc.cn/f/v2-l-charts/type/funnel/)。

```vue
<template>
  <lc-funnel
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
        value: ['value']
      },
      data: [
        {
          name: '访问',
          value: 7000
        },
        {
          name: '注册',
          value: 36000
        },
        {
          name: '下载',
          value: 50000
        },
        {
          name: '使用',
          value: 16000
        },
        {
          name: '购买',
          value: 800
        }
      ],
      mIdOption: {
        series: {
          top: 40,
          right: 100,
          bottom: 40,
          left: 40,
          itemStyle: {
            opacity: 1,
            borderWidth: 3
          },
          label: {
            position: 'outside'
          },
          labelLine: {
            lineStyle: {
              color: 'rgba(207, 207, 207, 1)',
              opacity: 1
            },
            length: 40
          }
        },
        seriesStyle: {
          dataBorderColor: true,
          seriesWholeAlpha: 1,
          seriesBorderAlpha: 1,
          valueFormat: 'none'
        },
        label: {
          rich: {
            name: {
              show: true,
              fontFamily: '微软雅黑',
              fontSize: 12,
              color: 'inherit'
            },
            value: {
              show: false,
              fontFamily: '微软雅黑',
              fontSize: 12,
              opacity: 1,
              color: 'inherit'
            }
          }
        },
        grid: {
          left: 50,
          top: 40,
          right: 40,
          bottom: 50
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
          backgroundColor: 'rgb(255, 255, 255)'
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
> - `type` 可缺省，默认为 `basicFunnel`（漏斗图）
> - `encode` 映射名称和数值字段，`value` 使用数组形式如 `['value']`
> - `data` 中每条数据包含 `name`（名称）和 `value`（数值）
> - `mIdOption` 包含所有视觉/交互配置，分为 `series`、`seriesStyle`、`label`、`grid`、`tooltip`、`color` 六大块
> - `series` 控制漏斗图布局和样式，含 `top`/`right`/`bottom`/`left`（位置）、`itemStyle`（透明度、边框）、`label`（标签位置）、`labelLine`（引导线）
> - `seriesStyle` 控制漏斗图整体样式，含 `dataBorderColor`（数据边框颜色）、`seriesWholeAlpha`（整体透明度）、`seriesBorderAlpha`（边框透明度）、`valueFormat`
> - `label` 控制数据标签，使用 `rich` 富文本格式，含 `name` 和 `value` 子配置
> - `color` 可放在 `mIdOption` 内或通过 `:color` prop 传入

## mIdOption 高级选项

> 以下配置项均放在 `mIdOption` 对象内。可参考 ECharts 对应配置项进行扩展。

| 配置项        | 类型   | 说明                                                                    |
| ------------- | ------ | ----------------------------------------------------------------------- |
| `series`      | Object | 漏斗图布局和样式。详见下方 [series 配置](#series-配置)                  |
| `seriesStyle` | Object | 漏斗图整体样式。详见下方 [seriesStyle 配置](#seriesstyle-配置)          |
| `label`       | Object | 数据标签。详见下方 [label 配置](#label-配置)                            |
| `grid`        | Object | 网格布局。含 `left`、`top`、`right`、`bottom`                           |
| `tooltip`     | Object | 提示框样式。详见下方 [tooltip 配置](#tooltip-配置)                      |
| `color`       | Array  | 颜色序列。如 `['#1890ff', '#1aebeb', ...]`，也可通过 `:color` prop 传入 |

## series 配置

> `series` 放在 `mIdOption` 对象内，控制漏斗图的布局和样式。可参考 ECharts funnel 配置项。

| 配置项      | 类型   | 说明                                                                       |
| ----------- | ------ | -------------------------------------------------------------------------- |
| `top`       | Number | 漏斗图距顶部距离                                                           |
| `right`     | Number | 漏斗图距右侧距离                                                           |
| `bottom`    | Number | 漏斗图距底部距离                                                           |
| `left`      | Number | 漏斗图距左侧距离                                                           |
| `itemStyle` | Object | 数据项样式。含 `opacity`（透明度）、`borderWidth`（边框宽度）              |
| `label`     | Object | 标签配置。含 `position`（如 `'outside'`）                                  |
| `labelLine` | Object | 引导线配置。含 `length`（长度）、`lineStyle`（Object：`color`、`opacity`） |

## seriesStyle 配置

> `seriesStyle` 放在 `mIdOption` 对象内，控制漏斗图的整体样式。

| 配置项              | 类型    | 说明                    |
| ------------------- | ------- | ----------------------- |
| `dataBorderColor`   | Boolean | 是否使用数据边框颜色    |
| `seriesWholeAlpha`  | Number  | 整体透明度。如 `1`      |
| `seriesBorderAlpha` | Number  | 边框透明度。如 `1`      |
| `valueFormat`       | String  | 数值格式化。如 `'none'` |

## label 配置

> `label` 放在 `mIdOption` 对象内，控制漏斗图的数据标签。使用 `rich` 富文本格式。

| 配置项 | 类型   | 说明                                                      |
| ------ | ------ | --------------------------------------------------------- |
| `rich` | Object | 富文本配置。含 `name`（Object）和 `value`（Object）子配置 |

### rich.name / rich.value 配置

| 配置项       | 类型    | 说明                       |
| ------------ | ------- | -------------------------- |
| `show`       | Boolean | 是否显示                   |
| `fontFamily` | String  | 字体。如 `'微软雅黑'`      |
| `fontSize`   | Number  | 字号。如 `12`              |
| `color`      | String  | 颜色。如 `'inherit'`       |
| `opacity`    | Number  | 透明度。如 `1`（仅 value） |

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
  // 漏斗图布局
  series: {
    top: 40,
    right: 100,
    bottom: 40,
    left: 40,
    itemStyle: {
      opacity: 1,
      borderWidth: 3
    },
    label: {
      position: 'outside'
    },
    labelLine: {
      length: 40
    }
  },

  // 漏斗图样式
  seriesStyle: {
    dataBorderColor: true,
    seriesWholeAlpha: 1,
    seriesBorderAlpha: 1,
    valueFormat: 'none'
  },

  // 数据标签
  label: {
    rich: {
      name: {
        show: true,
        fontFamily: '微软雅黑',
        fontSize: 12,
        color: 'inherit'
      },
      value: {
        show: false,
        fontFamily: '微软雅黑',
        fontSize: 12,
        color: 'inherit'
      }
    }
  },

  // 网格
  grid: {
    left: 50,
    top: 40,
    right: 40,
    bottom: 50
  },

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

在大屏可视化（深色背景）场景下使用漏斗图时，需要对以下配置项做针对性的暗色适配：

| 配置项                             | 浅色背景                   | 深色背景（大屏）          | 说明                                   |
| ---------------------------------- | -------------------------- | ------------------------- | -------------------------------------- |
| `:color` / `mIdOption.color`       | 可省略（用内置色）         | **必须显式传入**          | 内置颜色序列可能在深色背景下对比度不足 |
| `series.labelLine.lineStyle.color` | `'rgba(207, 207, 207, 1)'` | `'rgba(255,255,255,0.3)'` | 引导线需改为亮色                       |
| `series.itemStyle.borderWidth`     | `3`                        | `0` 或 `1`                | 深色背景下边框可适当弱化               |
| `label.rich.name.color`            | `'inherit'`                | `'inherit'` 或 `'#fff'`   | 标签颜色继承或显式设为亮色             |
| `tooltip.backgroundColor`          | `'rgb(255, 255, 255)'`     | `'rgba(0,0,0,0.6)'`       | 提示框背景改为半透明黑色               |
| `tooltip.textStyle.color`          | `'rgb(102, 102, 102)'`     | `'#fff'`                  | 提示框文字需改为亮色                   |

### 深色大屏完整配置示例

```javascript
const funnelColor = [
  '#00BFFF',
  '#FFD700',
  '#32CD32',
  '#FF6B6B',
  '#DA70D6',
  '#FF8C00',
  '#1E90FF'
];

const funnelOption = {
  series: {
    top: 40,
    right: 100,
    bottom: 40,
    left: 40,
    itemStyle: {
      opacity: 1,
      borderWidth: 0
    },
    label: {
      position: 'outside'
    },
    labelLine: {
      lineStyle: {
        color: 'rgba(255, 255, 255, 0.3)',
        opacity: 1
      },
      length: 40
    }
  },
  seriesStyle: {
    dataBorderColor: true,
    seriesWholeAlpha: 1,
    seriesBorderAlpha: 1,
    valueFormat: 'none'
  },
  label: {
    rich: {
      name: {
        show: true,
        fontFamily: '微软雅黑',
        fontSize: 12,
        color: 'inherit'
      },
      value: {
        show: false,
        fontFamily: '微软雅黑',
        fontSize: 12,
        color: 'inherit'
      }
    }
  },
  grid: {
    left: 50,
    top: 40,
    right: 40,
    bottom: 50
  },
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
  color: funnelColor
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
<lc-funnel
  ref="myFunnel"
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
      this.$refs.myFunnel.refresh();
    }
  }
};
</script>
```

## 数据格式

```javascript
const data = [
  { name: '访问', value: 7000 },
  { name: '注册', value: 36000 },
  { name: '下载', value: 50000 },
  { name: '使用', value: 16000 },
  { name: '购买', value: 800 }
];
const encode = { name: 'name', value: ['value'] };
```

## 常见问题

### 1. 漏斗图显示为空白

**表现**：卡片标题可见，但图表区域完全空白，浏览器控制台无报错。

**原因**：通常是图表容器 `.lcharts` 没有有效的像素尺寸，导致 ECharts 无法创建画布。

**解决**：

**①** 确保使用 `.chart-wrapper` 包裹图表并设置固定高度，并在非 scoped `<style>` 中设置 `.lcharts` 宽高：

```html
<div class="chart-wrapper">
  <lc-funnel ... />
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

### 2. 深色背景下漏斗图和文字不可见

**原因**：默认引导线、提示框等颜色为灰色，在深色背景上对比度不足。

**解决**：参考上方 [深色背景适配](#深色背景适配) 章节，将各配置项颜色调整为亮色。

### 3. 数据标签不显示

**原因**：`label.rich.name.show` 未设置为 `true`。

**解决**：在 `mIdOption` 中开启标签：

```javascript
label: {
  rich: {
    name: { show: true, fontSize: 12, color: 'inherit' },
    value: { show: true, fontSize: 12, color: 'inherit' }
  }
}
```

### 4. 漏斗图位置或大小不对

**原因**：`series` 中的 `top`/`right`/`bottom`/`left` 或 `grid` 未正确配置。

**解决**：调整漏斗图位置和网格布局：

```javascript
series: {
  top: 40,
  right: 100,
  bottom: 40,
  left: 40
},
grid: {
  left: 50,
  top: 40,
  right: 40,
  bottom: 50
}
```
