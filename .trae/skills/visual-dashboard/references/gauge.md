# 仪表盘 `<lc-gauge />`

仪表盘图表有一个圆形的表盘及相关的刻度，有一个指针指向当前数值。仪表盘是一种拟物化的图表，刻度表示度量，指针角度表示数值。拟物化的方式使图表变得更友好更人性化，正确使用可以提升用户体验。适用于直观表现出某个指标的进度或实际情况。

## type 值

| type 值        | 说明       |
| -------------- | ---------- |
| `basicGauge`   | 基础仪表盘 |
| `gridGauge`    | 方格仪表盘 |
| `ellipseGauge` | 椭圆仪表盘 |

## Props 基础选项

| 属性        | 类型           | 必填 | 默认值                             | 说明                                                                                                                         |
| ----------- | -------------- | ---- | ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `type`      | String         | 否   | `"basicGauge"`                     | 图表布局分类。可选值：`basicGauge`、`gridGauge`、`ellipseGauge`                                                              |
| `data`      | Array / String | 是   | `[]`                               | 图表数据数组，或 FData 的 view 名。注意：当 data 是 Array 时，只接受一条数据配置，多项数据会导致图表渲染混乱                 |
| `encode`    | Object         | 是   | `{ name: 'name', value: 'value' }` | 数据字段映射。含 `name`（名称维度）、`value`（数值维度）。单组数据可用字符串，多组数据需写为数组形式如 `['value1','value2']` |
| `mIdOption` | Object         | 否   | `{}`                               | 视觉和交互配置，详见下方 [mIdOption 高级选项](#midoption-高级选项)                                                           |

## 基础用法

> **官方示例**来自 [LCharts 仪表盘基础用法](https://vis.qianxin-inc.cn/f/v2-l-charts/type/gauge/)。

```vue
<template>
  <lc-gauge
    :data="data"
    :encode="encode"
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
      data: [{ name: '2015', value: 60 }],
      mIdOption: {
        seriesStyle: {
          splitNumber: 6,
          valueFormat: 'KMB',
          title: {
            show: true,
            offsetCenter: [0, '60%'],
            color: 'rgba(122, 122, 122, 1)',
            fontSize: 12,
            fontFamily: 'Microsoft YaHei'
          },
          detail: {
            offsetCenter: [0, '35%'],
            color: 'rgba(122, 122, 122, 1)',
            fontSize: 20,
            fontFamily: 'Microsoft YaHei'
          },
          center: ['50%', '50%'],
          radius: '85%',
          startAngle: 225,
          endAngle: -45,
          max: 180,
          min: 0,
          itemWidth: 10,
          progress: {
            show: true,
            roundCap: false,
            itemStyle: {
              color: '#1890FF'
            }
          },
          pointer: {
            show: true,
            length: '60%',
            width: 5,
            itemStyle: {
              color: 'rgb(107, 231, 233)'
            }
          },
          axisLine: {
            show: true,
            roundCap: false,
            lineStyle: {
              color: [[1, 'rgba(211, 211, 211, 1)']]
            }
          },
          axisTick: {
            show: true,
            length: '6%',
            lineStyle: {
              width: 1,
              color: 'rgba(191, 191, 191, 1)'
            }
          },
          splitLine: {
            show: true,
            length: '10%',
            lineStyle: {
              width: 2,
              color: 'rgba(161, 161, 161, 1)'
            }
          },
          axisLabel: {
            show: true,
            distance: 20,
            color: 'rgba(141, 141, 141, 0.7)',
            fontSize: 12,
            fontFamily: 'Microsoft YaHei'
          },
          roundCap: true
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
> - `type` 可缺省，默认即 `basicGauge`
> - `encode` 映射名称和数值字段，必须使用绑定属性的写法 `:encode`
> - `data` 只接受一条数据配置，多项数据会导致图表渲染混乱
> - `mIdOption` 包含所有视觉/交互配置，核心为 `seriesStyle` 和 `color` 两大块
> - `seriesStyle.center` 使用 `["50%", "50%"]` 表示圆心居中
> - `seriesStyle.startAngle` / `endAngle` 控制仪表盘的起始和结束角度（225° 到 -45° 为常见默认值）
> - `seriesStyle.progress` 控制进度条显示，`itemStyle.color` 设置进度颜色
> - `seriesStyle.pointer` 控制指针显示，含 `length`、`width`、`itemStyle.color`
> - `color` 可放在 `mIdOption` 内或通过 `:color` prop 传入

## mIdOption 高级选项

> 以下配置项均放在 `mIdOption` 对象内。可参考 ECharts 对应配置项进行扩展。

| 配置项        | 类型   | 说明                                                                    |
| ------------- | ------ | ----------------------------------------------------------------------- |
| `seriesStyle` | Object | 图表显示方式。详见下方 [seriesStyle 配置](#seriesstyle-配置)            |
| `color`       | Array  | 颜色序列。如 `['#1890ff', '#1aebeb', ...]`，也可通过 `:color` prop 传入 |

## seriesStyle 配置

> `seriesStyle` 放在 `mIdOption` 对象内，控制仪表盘的显示方式。

| 配置项        | 类型    | 说明                                                                                                                                                  |
| ------------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `center`      | Array   | 圆心位置。`center[0]`：横坐标，`center[1]`：纵坐标。每项仅在传入值为 `'整数+%'` 的字符串且该整数 E ∈[0,100] 时有效。如 `['50%', '50%']`，表示圆心居中 |
| `radius`      | String  | 仪表盘半径。如 `'85%'`                                                                                                                                |
| `startAngle`  | Number  | 仪表盘起始角度。如 `225`                                                                                                                              |
| `endAngle`    | Number  | 仪表盘结束角度。如 `-45`                                                                                                                              |
| `min`         | Number  | 最小值。如 `0`                                                                                                                                        |
| `max`         | Number  | 最大值。如 `180`                                                                                                                                      |
| `splitNumber` | Number  | 分割段数。如 `6`                                                                                                                                      |
| `valueFormat` | String  | 数值格式化。可选值：`'KMB'`（千分位）、`'none'` 等                                                                                                    |
| `itemWidth`   | Number  | 仪表盘宽度。如 `10`                                                                                                                                   |
| `roundCap`    | Boolean | 是否圆角。如 `true`                                                                                                                                   |
| `title`       | Object  | 仪表盘标题。含 `show`（Boolean）、`offsetCenter`（Array，如 `[0, '60%']`）、`color`、`fontSize`、`fontFamily`                                         |
| `detail`      | Object  | 数值显示。含 `offsetCenter`（Array，如 `[0, '35%']`）、`color`、`fontSize`、`fontFamily`                                                              |
| `progress`    | Object  | 进度条。含 `show`（Boolean）、`roundCap`（Boolean）、`itemStyle`（Object：`color`）                                                                   |
| `pointer`     | Object  | 指针。含 `show`（Boolean）、`length`（String，如 `'60%'`）、`width`（Number）、`itemStyle`（Object：`color`）                                         |
| `axisLine`    | Object  | 轴线。含 `show`（Boolean）、`roundCap`（Boolean）、`lineStyle`（Object：`color`，二维数组如 `[[1, 'rgba(211,211,211,1)']]`）                          |
| `axisTick`    | Object  | 刻度。含 `show`（Boolean）、`length`（String，如 `'6%'`）、`lineStyle`（Object：`width`、`color`）                                                    |
| `splitLine`   | Object  | 分隔线。含 `show`（Boolean）、`length`（String，如 `'10%'`）、`lineStyle`（Object：`width`、`color`）                                                 |
| `axisLabel`   | Object  | 刻度标签。含 `show`（Boolean）、`distance`（Number）、`color`、`fontSize`、`fontFamily`                                                               |

## 完整 mIdOption 示例

> 完整的官方示例请查看上方 [基础用法](#基础用法) 中的 `mIdOption`。以下是精简版常用配置：

```javascript
const mIdOption = {
  seriesStyle: {
    center: ['50%', '50%'],
    radius: '85%',
    startAngle: 225,
    endAngle: -45,
    min: 0,
    max: 180,
    splitNumber: 6,
    valueFormat: 'KMB',
    itemWidth: 10,
    roundCap: true,

    // 标题
    title: {
      show: true,
      offsetCenter: [0, '60%'],
      color: 'rgba(122, 122, 122, 1)',
      fontSize: 12,
      fontFamily: 'Microsoft YaHei'
    },

    // 数值
    detail: {
      offsetCenter: [0, '35%'],
      color: 'rgba(122, 122, 122, 1)',
      fontSize: 20,
      fontFamily: 'Microsoft YaHei'
    },

    // 进度条
    progress: {
      show: true,
      roundCap: false,
      itemStyle: {
        color: '#1890FF'
      }
    },

    // 指针
    pointer: {
      show: true,
      length: '60%',
      width: 5,
      itemStyle: {
        color: 'rgb(107, 231, 233)'
      }
    },

    // 轴线
    axisLine: {
      show: true,
      roundCap: false,
      lineStyle: {
        color: [[1, 'rgba(211, 211, 211, 1)']]
      }
    },

    // 刻度
    axisTick: {
      show: true,
      length: '6%',
      lineStyle: {
        width: 1,
        color: 'rgba(191, 191, 191, 1)'
      }
    },

    // 分隔线
    splitLine: {
      show: true,
      length: '10%',
      lineStyle: {
        width: 2,
        color: 'rgba(161, 161, 161, 1)'
      }
    },

    // 刻度标签
    axisLabel: {
      show: true,
      distance: 20,
      color: 'rgba(141, 141, 141, 0.7)',
      fontSize: 12,
      fontFamily: 'Microsoft YaHei'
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
};
```

## 深色背景适配

在大屏可视化（深色背景）场景下使用仪表盘时，需要对以下配置项做针对性的暗色适配：

| 配置项                                  | 浅色背景                      | 深色背景（大屏）                      | 说明                     |
| --------------------------------------- | ----------------------------- | ------------------------------------- | ------------------------ |
| `:color` / `mIdOption.color`            | 可省略（用内置色）            | **必须显式传入**                      | 进度条等需要高对比度颜色 |
| `seriesStyle.progress.itemStyle.color`  | `'#1890FF'`                   | `'#1890FF'` 或高亮渐变色              | 进度条颜色需醒目         |
| `seriesStyle.pointer.itemStyle.color`   | `'rgb(107,231,233)'`          | `'rgb(107,231,233)'` 或亮色           | 指针颜色需醒目           |
| `seriesStyle.axisLine.lineStyle.color`  | `[[1,'rgba(211,211,211,1)']]` | `[[1,'rgba(255,255,255,0.15)']]`      | 轴线背景色需弱化         |
| `seriesStyle.title.color`               | `'rgba(122,122,122,1)'`       | `'#fff'` 或 `'rgba(255,255,255,0.8)'` | 标题文字需改为亮色       |
| `seriesStyle.detail.color`              | `'rgba(122,122,122,1)'`       | `'#fff'` 或高亮色                     | 数值文字需改为亮色       |
| `seriesStyle.axisTick.lineStyle.color`  | `'rgba(191,191,191,1)'`       | `'rgba(255,255,255,0.3)'`             | 刻度颜色需弱化           |
| `seriesStyle.splitLine.lineStyle.color` | `'rgba(161,161,161,1)'`       | `'rgba(255,255,255,0.4)'`             | 分隔线颜色需调整         |
| `seriesStyle.axisLabel.color`           | `'rgba(141,141,141,0.7)'`     | `'rgba(255,255,255,0.6)'`             | 刻度标签需改为亮色       |

### 深色大屏完整配置示例

```javascript
const gaugeColor = [
  '#00BFFF',
  '#FFD700',
  '#32CD32',
  '#FF6B6B',
  '#DA70D6',
  '#FF8C00',
  '#1E90FF'
];

const gaugeOption = {
  seriesStyle: {
    center: ['50%', '50%'],
    radius: '85%',
    startAngle: 225,
    endAngle: -45,
    min: 0,
    max: 180,
    splitNumber: 6,
    valueFormat: 'KMB',
    itemWidth: 10,
    roundCap: true,
    title: {
      show: true,
      offsetCenter: [0, '60%'],
      color: 'rgba(255, 255, 255, 0.8)',
      fontSize: 12,
      fontFamily: 'Microsoft YaHei'
    },
    detail: {
      offsetCenter: [0, '35%'],
      color: '#fff',
      fontSize: 20,
      fontFamily: 'Microsoft YaHei'
    },
    progress: {
      show: true,
      roundCap: true,
      itemStyle: {
        color: '#1890FF'
      }
    },
    pointer: {
      show: true,
      length: '60%',
      width: 5,
      itemStyle: {
        color: 'rgb(107, 231, 233)'
      }
    },
    axisLine: {
      show: true,
      roundCap: false,
      lineStyle: {
        color: [[1, 'rgba(255, 255, 255, 0.15)']]
      }
    },
    axisTick: {
      show: true,
      length: '6%',
      lineStyle: {
        width: 1,
        color: 'rgba(255, 255, 255, 0.3)'
      }
    },
    splitLine: {
      show: true,
      length: '10%',
      lineStyle: {
        width: 2,
        color: 'rgba(255, 255, 255, 0.4)'
      }
    },
    axisLabel: {
      show: true,
      distance: 20,
      color: 'rgba(255, 255, 255, 0.6)',
      fontSize: 12,
      fontFamily: 'Microsoft YaHei'
    }
  },
  color: gaugeColor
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
<lc-gauge
  ref="myGauge"
  type="basicGauge"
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
      this.$refs.myGauge.refresh();
    }
  }
};
</script>
```

## 数据格式

```javascript
const data = [{ name: '完成率', value: 78 }];
const encode = { name: 'name', value: 'value' };
```

## 常见问题

### 1. 仪表盘显示为空白

**表现**：卡片标题可见，但图表区域完全空白，浏览器控制台无报错。

**原因**：通常是图表容器 `.lcharts` 没有有效的像素尺寸，导致 ECharts 无法创建画布。

**解决**：

**①** 确保使用 `.chart-wrapper` 包裹图表并设置固定高度，并在非 scoped `<style>` 中设置 `.lcharts` 宽高：

```html
<div class="chart-wrapper">
  <lc-gauge ... />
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

**②** 确保 `mIdOption` 中设置了 `seriesStyle.radius`，例如：

```javascript
seriesStyle: {
  radius: '85%';
}
```

### 2. 仪表盘指针不显示

**原因**：`seriesStyle.pointer.show` 未设置或设为 `false`。

**解决**：在 `seriesStyle` 中显式设置 `pointer` 配置：

```javascript
pointer: {
  show: true,
  length: '60%',
  width: 5,
  itemStyle: {
    color: 'rgb(107, 231, 233)'
  }
}
```

### 3. 仪表盘刻度范围不正确

**原因**：未设置 `min` 和 `max`，或 `startAngle` / `endAngle` 不合适。

**解决**：根据数据范围合理设置刻度：

```javascript
seriesStyle: {
  min: 0,
  max: 180,
  startAngle: 225,
  endAngle: -45,
  splitNumber: 6
}
```

> `startAngle: 225` 和 `endAngle: -45` 是仪表盘常见的默认角度，表示从左下方到右下方扫过 270°。

### 4. 深色背景下文字和刻度不可见

**原因**：默认文字颜色为灰色（如 `rgba(122,122,122,1)`），在深色背景上对比度不足。

**解决**：将 `title`、`detail`、`axisLabel` 等颜色改为亮色，将 `axisLine`、`axisTick`、`splitLine` 颜色调整为半透明白色：

```javascript
seriesStyle: {
  title: { color: 'rgba(255, 255, 255, 0.8)' },
  detail: { color: '#fff' },
  axisLabel: { color: 'rgba(255, 255, 255, 0.6)' },
  axisLine: { lineStyle: { color: [[1, 'rgba(255, 255, 255, 0.15)']] } },
  axisTick: { lineStyle: { color: 'rgba(255, 255, 255, 0.3)' } },
  splitLine: { lineStyle: { color: 'rgba(255, 255, 255, 0.4)' } }
}
```

### 5. data 传入多条数据导致渲染混乱

**原因**：仪表盘只接受一条数据配置，多项数据会导致图表渲染混乱。

**解决**：确保 `data` 数组只有一条数据：

```javascript
// ✅ 正确
data: [{ name: '完成率', value: 78 }];

// ❌ 错误 - 多条数据会导致渲染混乱
data: [
  { name: '完成率', value: 78 },
  { name: '目标值', value: 100 }
];
```
