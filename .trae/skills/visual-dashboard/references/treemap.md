# 矩形树图 `<lc-treemap />`

矩形树图通过嵌套的矩形来展示层级数据，每个矩形的面积与数值成正比，适合展示具有层级关系的数据分布。

## type 值

| type 值        | 说明         |
| -------------- | ------------ |
| `basicTreemap` | 矩形树状展示 |

## Props 基础选项

| 属性        | 类型           | 必填 | 默认值                             | 说明                                                                             |
| ----------- | -------------- | ---- | ---------------------------------- | -------------------------------------------------------------------------------- |
| `type`      | String         | 否   | `"basicTreemap"`                   | 图表子类型：`basicTreemap`。可缺省，默认为 `basicTreemap`                        |
| `data`      | Array / String | 是   | `[]`                               | 图表数据数组，或 FData 的 view 名                                                |
| `encode`    | Object         | 是   | `{ name: 'name', value: 'value' }` | 数据字段映射。含 `name`（名称维度）、`value`（数值维度，数组形式如 `['value']`） |
| `mIdOption` | Object         | 否   | `{}`                               | 视觉和交互配置，详见下方 [mIdOption 高级选项](#midoption-高级选项)               |
| `color`     | Array          | 否   | 内置颜色序列                       | 自定义颜色数组，超出则循环读取                                                   |

## 基础用法

> **官方示例**来自 [LCharts 矩形树图基础用法](https://vis.qianxin-inc.cn/f/v2-l-charts/type/treemap/)。

```vue
<template>
  <div>
    <lc-treemap
      type="basicTreemap"
      :data="data"
      :encode="encode"
      :mIdOption="mIdOption"
      style="height: 350px;"
    />
  </div>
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
          name: '通州区',
          value: 800
        },
        {
          name: '顺义区',
          value: 1000
        },
        {
          name: '海淀区',
          value: 100
        },
        {
          name: '丰台区',
          value: 700
        },
        {
          name: '朝阳区',
          value: 200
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
        seriesStyle: {
          levels: [
            {
              itemStyle: {
                gapWidth: 5
              }
            },
            {
              itemStyle: {
                borderWidth: 1
              }
            }
          ],
          itemStyle: {
            colorAlpha: 1
          },
          valueFormat: 'none'
        },
        label: {
          lineHeight: 0,
          rich: {
            name: {
              show: true,
              fontSize: 12,
              fontFamily: 'Microsoft YaHei',
              color: 'rgba(255, 255, 255, 1)'
            },
            value: {
              show: false,
              fontSize: 12,
              fontFamily: 'Microsoft YaHei'
            }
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
> - `type` 可缺省，默认为 `basicTreemap`（矩形树图）
> - `encode` 映射名称和数值字段，`value` 使用数组形式如 `['value']`
> - `data` 中每条数据包含 `name`（名称）和 `value`（数值），支持 `children` 嵌套层级结构
> - `mIdOption` 包含所有视觉/交互配置，分为 `tooltip`、`seriesStyle`、`label`、`color` 四大块
> - `seriesStyle` 控制矩形树图样式，含 `levels`（层级样式配置）、`itemStyle`（含 `colorAlpha`）、`valueFormat`
> - `label` 控制数据标签，使用 `rich` 富文本格式，含 `name` 和 `value` 子配置
> - `color` 可放在 `mIdOption` 内或通过 `:color` prop 传入

## mIdOption 高级选项

> 以下配置项均放在 `mIdOption` 对象内。可参考 ECharts 对应配置项进行扩展。

| 配置项        | 类型   | 说明                                                                    |
| ------------- | ------ | ----------------------------------------------------------------------- |
| `tooltip`     | Object | 提示框样式。详见下方 [tooltip 配置](#tooltip-配置)                      |
| `seriesStyle` | Object | 图表显示方式。详见下方 [seriesStyle 配置](#seriesstyle-配置)            |
| `label`       | Object | 数据标签。详见下方 [label 配置](#label-配置)                            |
| `color`       | Array  | 颜色序列。如 `['#1890ff', '#1aebeb', ...]`，也可通过 `:color` prop 传入 |

## seriesStyle 配置

> `seriesStyle` 放在 `mIdOption` 对象内，控制矩形树图的显示方式。可参考 ECharts treemap 配置项。

| 配置项        | 类型   | 说明                                                                                         |
| ------------- | ------ | -------------------------------------------------------------------------------------------- |
| `levels`      | Array  | 层级样式配置。数组中每个对象对应一层，含 `itemStyle`（Object：`gapWidth`、`borderWidth` 等） |
| `itemStyle`   | Object | 数据项样式。含 `colorAlpha`（颜色透明度，如 `1`）                                            |
| `valueFormat` | String | 数值格式化。如 `'none'`                                                                      |

## label 配置

> `label` 放在 `mIdOption` 对象内，控制矩形树图的数据标签。使用 `rich` 富文本格式。

| 配置项       | 类型   | 说明                                                      |
| ------------ | ------ | --------------------------------------------------------- |
| `lineHeight` | Number | 行高。如 `0`                                              |
| `rich`       | Object | 富文本配置。含 `name`（Object）和 `value`（Object）子配置 |

### rich.name / rich.value 配置

| 配置项       | 类型    | 说明                                |
| ------------ | ------- | ----------------------------------- |
| `show`       | Boolean | 是否显示                            |
| `fontSize`   | Number  | 字号。如 `12`                       |
| `fontFamily` | String  | 字体。如 `'Microsoft YaHei'`        |
| `color`      | String  | 颜色。如 `'rgba(255, 255, 255, 1)'` |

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

  // 矩形树图样式
  seriesStyle: {
    levels: [
      {
        itemStyle: {
          gapWidth: 5
        }
      },
      {
        itemStyle: {
          borderWidth: 1
        }
      }
    ],
    itemStyle: {
      colorAlpha: 1
    },
    valueFormat: 'none'
  },

  // 数据标签
  label: {
    lineHeight: 0,
    rich: {
      name: {
        show: true,
        fontSize: 12,
        fontFamily: 'Microsoft YaHei',
        color: 'rgba(255, 255, 255, 1)'
      },
      value: {
        show: false,
        fontSize: 12,
        fontFamily: 'Microsoft YaHei'
      }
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

在大屏可视化（深色背景）场景下使用矩形树图时，需要对以下配置项做针对性的暗色适配：

| 配置项                             | 浅色背景                   | 深色背景（大屏）           | 说明                                   |
| ---------------------------------- | -------------------------- | -------------------------- | -------------------------------------- |
| `:color` / `mIdOption.color`       | 可省略（用内置色）         | **必须显式传入**           | 内置颜色序列可能在深色背景下对比度不足 |
| `label.rich.name.color`            | `'rgba(255, 255, 255, 1)'` | `'rgba(255, 255, 255, 1)'` | 标签文字保持亮色                       |
| `seriesStyle.itemStyle.colorAlpha` | `1`                        | `0.8`                      | 可适当降低透明度                       |
| `tooltip.backgroundColor`          | `'rgb(255, 255, 255)'`     | `'rgba(0,0,0,0.6)'`        | 提示框背景改为半透明黑色               |
| `tooltip.textStyle.color`          | `'rgb(102, 102, 102)'`     | `'#fff'`                   | 提示框文字需改为亮色                   |

### 深色大屏完整配置示例

```javascript
const treemapColor = [
  '#00BFFF',
  '#FFD700',
  '#32CD32',
  '#FF6B6B',
  '#DA70D6',
  '#FF8C00',
  '#1E90FF'
];

const treemapOption = {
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
    levels: [
      {
        itemStyle: {
          gapWidth: 5
        }
      },
      {
        itemStyle: {
          borderWidth: 1
        }
      }
    ],
    itemStyle: {
      colorAlpha: 0.8
    },
    valueFormat: 'none'
  },
  label: {
    lineHeight: 0,
    rich: {
      name: {
        show: true,
        fontSize: 12,
        fontFamily: 'Microsoft YaHei',
        color: 'rgba(255, 255, 255, 1)'
      },
      value: {
        show: true,
        fontSize: 12,
        fontFamily: 'Microsoft YaHei',
        color: 'rgba(255, 255, 255, 0.8)'
      }
    }
  },
  color: treemapColor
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
<lc-treemap
  ref="myTreemap"
  type="basicTreemap"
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
      this.$refs.myTreemap.refresh();
    }
  }
};
</script>
```

## 数据格式

```javascript
const data = [
  { name: '通州区', value: 800 },
  { name: '顺义区', value: 1000 },
  { name: '海淀区', value: 100 },
  { name: '丰台区', value: 700 },
  { name: '朝阳区', value: 200 }
];
const encode = { name: 'name', value: ['value'] };
```

## 常见问题

### 1. 矩形树图显示为空白

**表现**：卡片标题可见，但图表区域完全空白，浏览器控制台无报错。

**原因**：通常是图表容器 `.lcharts` 没有有效的像素尺寸，导致 ECharts 无法创建画布。

**解决**：

**①** 确保使用 `.chart-wrapper` 包裹图表并设置固定高度，并在非 scoped `<style>` 中设置 `.lcharts` 宽高：

```html
<div class="chart-wrapper">
  <lc-treemap ... />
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

### 2. 深色背景下矩形树图和文字不可见

**原因**：默认提示框等颜色为灰色，在深色背景上对比度不足。

**解决**：参考上方 [深色背景适配](#深色背景适配) 章节，将各配置项颜色调整为亮色。

### 3. 数据标签不显示

**原因**：`label.rich.name.show` 未设置为 `true`。

**解决**：在 `mIdOption` 中开启标签：

```javascript
label: {
  rich: {
    name: { show: true, fontSize: 12, color: 'rgba(255, 255, 255, 1)' },
    value: { show: true, fontSize: 12 }
  }
}
```

### 4. 层级间距或边框不对

**原因**：`seriesStyle.levels` 未正确配置。

**解决**：在 `seriesStyle` 中配置各层级样式：

```javascript
seriesStyle: {
  levels: [
    { itemStyle: { gapWidth: 5 } }, // 第一层：间距
    { itemStyle: { borderWidth: 1 } } // 第二层：边框
  ];
}
```
