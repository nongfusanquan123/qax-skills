# 玉玦图 `<lc-radialbar />`

玉玦图是一种环形径向柱状图，通过环形的弧度长度来表示数据大小，形似玉玦，适合展示多指标的进度或占比。

## type 值

| type 值          | 说明         |
| ---------------- | ------------ |
| `basicRadialBar` | 玉玦形状展示 |

## Props 基础选项

| 属性        | 类型           | 必填 | 默认值                             | 说明                                                               |
| ----------- | -------------- | ---- | ---------------------------------- | ------------------------------------------------------------------ |
| `type`      | String         | 否   | `"basicRadialBar"`                 | 图表子类型：`basicRadialBar`。可缺省，默认为 `basicRadialBar`      |
| `data`      | Array / String | 是   | `[]`                               | 图表数据数组，或 FData 的 view 名                                  |
| `encode`    | Object         | 是   | `{ name: 'name', value: 'value' }` | 数据字段映射。含 `name`（名称维度）、`value`（数值维度）           |
| `mIdOption` | Object         | 否   | `{}`                               | 视觉和交互配置，详见下方 [mIdOption 高级选项](#midoption-高级选项) |
| `color`     | Array          | 否   | 内置颜色序列                       | 自定义颜色数组，超出则循环读取                                     |

## 基础用法

> **官方示例**来自 [LCharts 玉玦图基础用法](https://vis.qianxin-inc.cn/f/v2-l-charts/type/radialbar/)。

```vue
<template>
  <div>
    <lc-radialbar
      type="basicRadialBar"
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
        value: 'value'
      },
      data: [
        {
          name: '软件',
          value: 8000
        },
        {
          name: '设备',
          value: 7400
        },
        {
          name: '资产',
          value: 5000
        },
        {
          name: 'IP',
          value: 4200
        }
      ],
      mIdOption: {
        angleAxis: {
          startAngle: 90
        },
        seriesStyle: {
          barCategoryGap: '50%',
          cycles: 0.75,
          decorate: false,
          backgroundItemsColor: '#D3D3D3',
          backgroundValue: true,
          angleAxisLine: false,
          radiusAxisLine: false,
          label: {
            name: {
              show: true,
              isVertical: false,
              textStyle: {
                fontFamily: 'Microsoft YaHei',
                fontSize: 12,
                color: '#666666'
              }
            },
            value: {
              show: true,
              textStyle: {
                fontFamily: 'Microsoft YaHei',
                fontSize: 12,
                color: 'inherit'
              },
              format: 'percent',
              position: 'end',
              formatterMap: 'basicRadialBar'
            }
          }
        },
        polar: {
          center: ['50%', '50%'],
          radius: ['20%', '80%']
        },
        colorType: 'more',
        gradientColor: false,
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
          show: false,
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
            color: 'rgba(211, 211, 211, 1)',
            fontSize: 12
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
> - `type` 可缺省，默认为 `basicRadialBar`（玉玦图）
> - `encode` 映射名称和数值字段，玉玦图仅支持单数值维度，`value` 使用字符串如 `'value'`
> - `data` 中每条数据包含 `name`（名称）和 `value`（数值）
> - `mIdOption` 包含所有视觉/交互配置，分为 `angleAxis`、`seriesStyle`、`polar`、`colorType`、`gradientColor`、`tooltip`、`legend`、`color` 八大块
> - `angleAxis` 控制角度轴，含 `startAngle`（起始角度，如 `90` 表示从顶部开始）
> - `seriesStyle` 控制玉玦图样式，含 `barCategoryGap`（条间距）、`cycles`（环占比）、`decorate`（装饰）、`backgroundItemsColor`（背景色）、`backgroundValue`（背景值）、`angleAxisLine`/`radiusAxisLine`（轴线显示）、`label`（数据标签）
> - `polar` 控制极坐标区域，含 `center`（圆心位置）和 `radius`（半径范围）
> - `colorType` 控制颜色模式，如 `'more'` 表示多色
> - `gradientColor` 控制渐变，`false` 不启用，也可传二维数组
> - `color` 可放在 `mIdOption` 内或通过 `:color` prop 传入

## mIdOption 高级选项

> 以下配置项均放在 `mIdOption` 对象内。玉玦图配置项可参考 ECharts bar 的配置项进行扩展。

| 配置项          | 类型            | 说明                                                                                                |
| --------------- | --------------- | --------------------------------------------------------------------------------------------------- |
| `angleAxis`     | Object          | 角度轴配置。含 `startAngle`（起始角度）                                                             |
| `seriesStyle`   | Object          | 图表显示方式。详见下方 [seriesStyle 配置](#seriesstyle-配置)                                        |
| `polar`         | Object          | 极坐标区域。含 `center`（圆心位置，如 `['50%', '50%']`）、`radius`（半径范围，如 `['20%', '80%']`） |
| `colorType`     | String          | 颜色模式。如 `'more'`（多色）                                                                       |
| `gradientColor` | Boolean / Array | 是否启用渐变。`false` 不启用，二维数组如 `[['#FF0', '#F0F'], ...]` 启用渐变                         |
| `tooltip`       | Object          | 提示框样式。详见下方 [tooltip 配置](#tooltip-配置)                                                  |
| `legend`        | Object          | 图例样式。含 `show`、`position`、`icon`、`textStyle` 等                                             |
| `color`         | Array           | 颜色序列。如 `['#1890ff', '#1aebeb', ...]`，也可通过 `:color` prop 传入                             |

## seriesStyle 配置

> `seriesStyle` 放在 `mIdOption` 对象内，控制玉玦图的显示方式。

| 配置项                 | 类型             | 说明                                         |
| ---------------------- | ---------------- | -------------------------------------------- |
| `barCategoryGap`       | String           | 条间距。如 `'50%'`                           |
| `cycles`               | Number           | 环占比。如 `0.75` 表示弧长占圆的 75%         |
| `decorate`             | Boolean / Object | 装饰。`false` 不启用                         |
| `backgroundItemsColor` | String           | 背景环颜色。如 `'#D3D3D3'`                   |
| `backgroundValue`      | Boolean          | 是否显示背景值                               |
| `angleAxisLine`        | Boolean          | 是否显示角度轴线                             |
| `radiusAxisLine`       | Boolean          | 是否显示半径轴线                             |
| `label`                | Object           | 数据标签。详见下方 [label 配置](#label-配置) |

## label 配置

> `label` 放在 `seriesStyle` 对象内，控制玉玦图的数据标签。

| 配置项  | 类型   | 说明                                                                                                                                                                                              |
| ------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`  | Object | 名称标签。含 `show`（Boolean）、`isVertical`（Boolean，是否垂直）、`textStyle`（Object：`fontFamily`、`fontSize`、`color`）                                                                       |
| `value` | Object | 数值标签。含 `show`（Boolean）、`textStyle`（Object：`fontFamily`、`fontSize`、`color`如`'inherit'`）、`format`（如`'percent'`）、`position`（如`'end'`）、`formatterMap`（如`'basicRadialBar'`） |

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
  // 角度轴
  angleAxis: {
    startAngle: 90
  },

  // 极坐标区域
  polar: {
    center: ['50%', '50%'],
    radius: ['20%', '80%']
  },

  // 玉玦图样式
  seriesStyle: {
    barCategoryGap: '50%',
    cycles: 0.75,
    decorate: false,
    backgroundItemsColor: '#D3D3D3',
    backgroundValue: true,
    angleAxisLine: false,
    radiusAxisLine: false,
    label: {
      name: {
        show: true,
        textStyle: {
          fontFamily: 'Microsoft YaHei',
          fontSize: 12,
          color: '#666666'
        }
      },
      value: {
        show: true,
        textStyle: {
          fontFamily: 'Microsoft YaHei',
          fontSize: 12,
          color: 'inherit'
        },
        format: 'percent',
        position: 'end'
      }
    }
  },

  // 颜色模式
  colorType: 'more',
  gradientColor: false,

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
    show: false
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

在大屏可视化（深色背景）场景下使用玉玦图时，需要对以下配置项做针对性的暗色适配：

| 配置项                                   | 浅色背景                   | 深色背景（大屏）                      | 说明                                   |
| ---------------------------------------- | -------------------------- | ------------------------------------- | -------------------------------------- |
| `:color` / `mIdOption.color`             | 可省略（用内置色）         | **必须显式传入**                      | 内置颜色序列可能在深色背景下对比度不足 |
| `seriesStyle.backgroundItemsColor`       | `'#D3D3D3'`                | `'rgba(255,255,255,0.1)'`             | 背景环颜色需弱化                       |
| `seriesStyle.label.name.textStyle.color` | `'#666666'`                | `'#fff'` 或 `'rgba(255,255,255,0.8)'` | 名称标签需改为亮色                     |
| `legend.textStyle.color`                 | `'rgba(211, 211, 211, 1)'` | `'#fff'` 或 `'rgba(255,255,255,0.8)'` | 图例文字需改为亮色                     |
| `tooltip.backgroundColor`                | `'rgb(255, 255, 255)'`     | `'rgba(0,0,0,0.6)'`                   | 提示框背景改为半透明黑色               |
| `tooltip.textStyle.color`                | `'rgb(102, 102, 102)'`     | `'#fff'`                              | 提示框文字需改为亮色                   |

### 深色大屏完整配置示例

```javascript
const radialbarColor = [
  '#00BFFF',
  '#FFD700',
  '#32CD32',
  '#FF6B6B',
  '#DA70D6',
  '#FF8C00',
  '#1E90FF'
];

const radialbarOption = {
  angleAxis: {
    startAngle: 90
  },
  polar: {
    center: ['50%', '50%'],
    radius: ['20%', '80%']
  },
  seriesStyle: {
    barCategoryGap: '50%',
    cycles: 0.75,
    decorate: false,
    backgroundItemsColor: 'rgba(255, 255, 255, 0.1)',
    backgroundValue: true,
    angleAxisLine: false,
    radiusAxisLine: false,
    label: {
      name: {
        show: true,
        textStyle: {
          fontFamily: 'Microsoft YaHei',
          fontSize: 12,
          color: 'rgba(255, 255, 255, 0.8)'
        }
      },
      value: {
        show: true,
        textStyle: {
          fontFamily: 'Microsoft YaHei',
          fontSize: 12,
          color: 'inherit'
        },
        format: 'percent',
        position: 'end'
      }
    }
  },
  colorType: 'more',
  gradientColor: true,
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
    show: false
  },
  color: radialbarColor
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
<lc-radialbar
  ref="myRadialbar"
  type="basicRadialBar"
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
      this.$refs.myRadialbar.refresh();
    }
  }
};
</script>
```

## 数据格式

```javascript
const data = [
  { name: '软件', value: 8000 },
  { name: '设备', value: 7400 },
  { name: '资产', value: 5000 },
  { name: 'IP', value: 4200 }
];
const encode = { name: 'name', value: 'value' };
```

## 常见问题

### 1. 玉玦图显示为空白

**表现**：卡片标题可见，但图表区域完全空白，浏览器控制台无报错。

**原因**：通常是图表容器 `.lcharts` 没有有效的像素尺寸，导致 ECharts 无法创建画布。

**解决**：

**①** 确保使用 `.chart-wrapper` 包裹图表并设置固定高度，并在非 scoped `<style>` 中设置 `.lcharts` 宽高：

```html
<div class="chart-wrapper">
  <lc-radialbar ... />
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

### 2. 深色背景下玉玦图和文字不可见

**原因**：默认背景环、标签、图例等颜色为灰色，在深色背景上对比度不足。

**解决**：参考上方 [深色背景适配](#深色背景适配) 章节，将各配置项颜色调整为亮色。

### 3. 玉玦图弧度范围不对

**原因**：`seriesStyle.cycles` 未正确设置，或 `angleAxis.startAngle` 不符合预期。

**解决**：在 `mIdOption` 中调整弧度占比和起始角度：

```javascript
angleAxis: {
  startAngle: 90  // 从顶部开始
},
seriesStyle: {
  cycles: 0.75  // 弧长占圆的 75%
}
```

### 4. 数据标签不显示

**原因**：`seriesStyle.label.name.show` 或 `seriesStyle.label.value.show` 未设置为 `true`。

**解决**：在 `seriesStyle` 中开启标签：

```javascript
seriesStyle: {
  label: {
    name: { show: true },
    value: { show: true, format: 'percent', position: 'end' }
  }
}
```
