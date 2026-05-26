# 玫瑰图 `<lc-rose />`

玫瑰图又名南丁格尔玫瑰图、极坐标区域图，是在极坐标下绘制的柱状图，使用圆弧的半径长短表示数据的大小，适合展示多维度数据的对比。相较于饼图使用弧度对比，玫瑰图在多数据场景下通过半径长短对比更明显。

## type 值

| type 值     | 说明                           |
| ----------- | ------------------------------ |
| `basicRose` | 玫瑰图展示（唯一分类，可缺省） |

## Props 基础选项

| 属性        | 类型           | 必填 | 默认值                             | 说明                                                                  |
| ----------- | -------------- | ---- | ---------------------------------- | --------------------------------------------------------------------- |
| `type`      | String         | 否   | `"basicRose"`                      | 图表布局分类，由于本图表只有一种分类，该项可缺省。可选值：`basicRose` |
| `data`      | Array / String | 是   | `[]`                               | 图表数据数组，或 FData 的 view 名                                     |
| `encode`    | Object         | 是   | `{ name: 'name', value: 'value' }` | 数据字段映射。含 `name`（名称维度）、`value`（数值维度）              |
| `mIdOption` | Object         | 否   | `{}`                               | 视觉和交互配置，详见下方 [mIdOption 高级选项](#midoption-高级选项)    |
| `color`     | Array          | 否   | 内置颜色序列                       | 自定义颜色数组，超出则循环读取                                        |

## 基础用法

> **官方示例**来自 [LCharts 玫瑰图基础用法](https://vis.qianxin-inc.cn/f/v2-l-charts/type/rose/)。

```vue
<template>
  <lc-rose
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
        { name: '2015', value: 80 },
        { name: '2016', value: 100 },
        { name: '2017', value: 10 },
        { name: '2018', value: 70 },
        { name: '2019', value: 20 }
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
          name: {
            show: true,
            textStyle: {
              color: '#666666',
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
        angle: [0, 360],
        seriesStyle: {
          orderBy: 'desc',
          decorate: {
            show: false,
            size: 6
          },
          label: {
            show: false,
            position: 'outside',
            name: {
              show: true,
              textStyle: {
                fontSize: 18,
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
              show: false,
              format: 'percent',
              textStyle: {
                fontSize: 18,
                fontFamily: 'Microsoft YaHei',
                color: 'auto'
              }
            }
          },
          radius: ['35%', '70%'],
          center: ['50%', '50%'],
          labelLine: {
            length: 25,
            length2: 20,
            lineStyle: {
              color: '#fff'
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
    }
  }
}
</script>
```

> **关键点**：
> - `type` 可缺省，默认即 `basicRose`
> - `encode` 映射名称和数值字段，必须使用绑定属性的写法 `:encode`
> - `mIdOption` 包含所有视觉/交互配置，分为 `tooltip`、`legend`、`centerTitle`、`angle`、`seriesStyle`、`color` 六大块
> - `seriesStyle.radius` 使用 `['35%', '70%']` 表示内半径 35%、外半径 70%
> - `angle: [0, 360]` 放在 `mIdOption` 顶层，控制玫瑰图的起止角度
> - `legend` 支持完整的图例配置，含 `position`、`name`/`value`/`percent` 三个展示项
> - `color` 可放在 `mIdOption` 内或通过 `:color` prop 传入

## mIdOption 高级选项

> 以下配置项均放在 `mIdOption` 对象内。标注 ※ 的表示可参考 ECharts 对应配置项进行扩展。

| 配置项        | 类型   | 说明                                                                |
| ------------- | ------ | ------------------------------------------------------------------- |
| `legend` ※    | Object | 图例样式。含 `show`、`position`、`textStyle`、`name`、`value`、`percent` 等 |
| `tooltip` ※   | Object | 提示框样式。含 `show`、`trigger`、`textStyle`、`backgroundColor`、`borderColor`、`borderWidth` 等 |
| `angle`       | Array  | 起始和终止角度。`[0, 360]` 表示完整圆。角度以数值表达，12 点方向记为 0° |
| `centerTitle` | Object | 圆环中间的文字。详见下方 [centerTitle 配置](#centertitle-配置)      |
| `seriesStyle` | Object | 图表显示方式。详见下方 [seriesStyle 配置](#seriesstyle-配置)        |
| `color`       | Array  | 颜色序列。如 `['#1890ff', '#1aebeb', ...]`，也可通过 `:color` prop 传入 |

## seriesStyle 配置

> `seriesStyle` 放在 `mIdOption` 对象内，控制玫瑰图的显示方式。

| 配置项           | 类型   | 说明                                                                                                                                                                                     |
| ---------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `radius`         | Array  | 半径。`radius[0]`：内半径，`radius[1]`：外半径。每项仅在传入值为 `'整数+%'` 的字符串且该整数 E ∈[0,100] 时有效。如 `["35%", "70%"]`，表示显示范围为可视区尺寸中占比 35%-70% 的部分       |
| `center`         | Array  | 圆心位置。`center[0]`：横坐标，`center[1]`：纵坐标。每项仅在传入值为 `'整数+%'` 的字符串且该整数 E ∈[0,100] 时有效。如 `['50%', '50%']`，表示圆心居中 |
| `orderBy`        | String | 对数值进行排序。可选值：`asc`（升序）、`desc`（降序）、`none`（不排序）                                                                                                                  |
| `decorate`       | Object | 数据块外沿的装饰。含 `size`（Number，装饰半径，默认 5px）、`show`（Boolean，是否显示）                                                                                                   |
| `label`          | Object | 数据标签。含 `show`、`position`（`outside`/`inside`/`center`）、`name`（名称）、`value`（数值）、`percent`（百分比），每个子项都有独立的 `show`、`textStyle`（`fontSize`、`fontFamily`、`color`）、`format` |
| `labelLine`      | Object | 标签引导线。含 `length`、`length2`、`lineStyle`（`color`）                                                                                                                               |
| `itemStyle`      | Object | （可选）数据块样式。含 `border`（Object，描边：`color`、`width`、`opacity`）、`showSymbol`（String，最大最小值显示方式：`all`/`none`/`max`/`min`/`maxMin`）                              |
| `background`     | String | （可选）背景效果。可选项：`style1`-`style3`                                                                                                                                              |
| `backLayerColor` | String | （可选）背景效果的颜色                                                                                                                                                                   |

## centerTitle 配置

> `centerTitle` 放在 `mIdOption` 对象内，控制圆环中间的文字显示。

| 配置项  | 类型    | 说明                                                                                                                                                              |
| ------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `show`  | Boolean | 是否显示                                                                                                                                                          |
| `name`  | Object  | 名称内容。含 `text`（String，文字内容）、`textStyle`（Object：`fontFamily`、`fontSize`、`color`）                                                                 |
| `value` | Object  | 数值内容。含 `textStyle`（Object：`fontFamily`、`fontSize`、`color`）、`format`（String，格式转换，如 `'KMB'` 将 1000 转为 1k、100 万转为 1M）                    |

### legend 配置详解

> `legend` 放在 `mIdOption` 对象内，控制图例的显示。玫瑰图**支持**图例功能。

| 配置项     | 类型    | 说明                                                                            |
| ---------- | ------- | ------------------------------------------------------------------------------- |
| `show`     | Boolean | 是否显示图例                                                                    |
| `position` | Array   | 图例位置。如 `['right', 'middle', 'vertical']` 表示右侧垂直居中                 |
| `icon`     | String  | 图例图标形状。如 `'rect'`                                                       |
| `itemHeight` | Number | 图例项高度                                                                      |
| `itemWidth`  | Number | 图例项宽度                                                                      |
| `lineFeed`   | Boolean | 是否换行                                                                        |
| `textStyle`  | Object | 图例文字样式。含 `fontFamily`、`color`、`fontSize`                              |
| `name`     | Object | 名称显示项。含 `show`、`textStyle`（`color`、`fontSize`、`fontFamily`）         |
| `value`    | Object | 数值显示项。含 `show`、`format`（`none`/`KMB`/`percent`）、`textStyle`          |
| `percent`  | Object | 百分比显示项。含 `show`、`format`（`percent`）、`textStyle`                     |

## 完整 mIdOption 示例

> 完整的官方示例请查看上方 [基础用法](#基础用法) 中的 `mIdOption`。以下是精简版常用配置：

```javascript
const mIdOption = {
  tooltip: {
    show: true,
    trigger: 'item',
    backgroundColor: 'rgba(0,0,0,0.6)',
    textStyle: { color: '#fff', fontSize: 12 }
  },

  legend: {
    show: true,
    position: ['right', 'middle', 'vertical'],
    textStyle: { color: '#D3D3D3', fontSize: 12 }
  },

  angle: [0, 360],

  centerTitle: {
    show: true,
    name: { text: '总计', textStyle: { color: '#fff', fontSize: 14 } },
    value: { textStyle: { color: '#fff', fontSize: 18 }, format: 'none' }
  },

  seriesStyle: {
    radius: ['35%', '70%'],
    center: ['50%', '50%'],
    orderBy: 'desc',
    label: {
      show: true,
      position: 'outside',
      name: { show: true, textStyle: { fontSize: 12, color: '#333' } }
    },
    labelLine: { length: 25, length2: 20, lineStyle: { color: '#ccc' } }
  },

  color: [
    '#1890ff', '#1aebeb', '#d9da00', '#00c147',
    '#da5f00', '#8700da', '#c53f96'
  ]
}
```


## 深色背景适配

在大屏可视化（深色背景）场景下使用玫瑰图时，需要对以下配置项做针对性的暗色适配：

| 配置项 | 浅色背景 | 深色背景（大屏） | 说明 |
|--------|---------|-----------------|------|
| `:color` / `mIdOption.color` | 可省略（用内置色） | **必须显式传入** | 内置颜色序列可能在深色背景下对比度不足 |
| `seriesStyle.itemStyle.border.color` | `'#fff'` | `'#0a0e27'`（同背景色） | （可选）扇区间描边需与背景色融合 |
| `seriesStyle.backLayerColor` | `'rgba(0,0,0,0.1)'` | `'rgba(255,255,255,0.05)'` | （可选）背景层颜色需弱化，避免喧宾夺主 |
| `seriesStyle.label.name.textStyle.color` | `'#333'` | `'#fff'` | 标签文字需改为亮色 |
| `tooltip.backgroundColor` | `'rgba(0,0,0,0.6)'` | 保持不变 | 提示框背景半透明黑色在两种背景下均可 |
| `tooltip.textStyle.color` | `'#333'` | `'#fff'` | 提示框内文字需改为亮色 |

### 深色大屏完整配置示例

```javascript
const roseColor = [
  '#00BFFF', '#FFD700', '#32CD32', '#FF6B6B',
  '#DA70D6', '#FF8C00', '#1E90FF'
]

const roseOption = {
  seriesStyle: {
    radius: ['20%', '80%'],
    center: ['50%', '50%'],
    orderBy: 'desc',
    decorate: { show: true, size: 5 },
    itemStyle: {
      border: {
        color: '#0a0e27',     // 描边与深色背景融合
        width: 2,
        opacity: 0.8
      },
      showSymbol: 'maxMin'     // 突出最大和最小值
    },
    background: 'style1',
    backLayerColor: 'rgba(255,255,255,0.05)',
    label: {
      show: true,
      name: {
        textStyle: { fontSize: 11, color: '#fff' }
      }
    }
  },
  tooltip: {
    show: true,
    trigger: 'item',
    backgroundColor: 'rgba(0,0,0,0.6)',
    textStyle: { color: '#fff', fontSize: 12 }
  }
}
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
<lc-rose
  ref="myRose"
  type="basicRose"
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
      this.$refs.myRose.refresh();
    }
  }
};
</script>
```

## 数据格式

```javascript
const data = [
  { name: '销售', value: 85 },
  { name: '市场', value: 90 },
  { name: '服务', value: 95 },
  { name: '产品', value: 80 },
  { name: '创新', value: 88 }
];
const encode = { name: 'name', value: 'value' };
```


## 常见问题

### 1. 玫瑰图显示为空白

**表现**：卡片标题可见，但图表区域完全空白，浏览器控制台无报错。

**原因**：通常是图表容器 `.lcharts` 没有有效的像素尺寸，导致 ECharts 无法创建画布。

**解决**：

**①** 确保使用 `.chart-wrapper` 包裹图表并设置固定高度，并在非 scoped `<style>` 中设置 `.lcharts` 宽高：

```html
<div class="chart-wrapper">
  <lc-rose ... />
</div>
```

```css
/* scoped */
.chart-wrapper { height: 230px; }

/* 非 scoped */
.chart-wrapper .lcharts { width: 100%; height: 100%; }
```

**②** 确保 `mIdOption` 中设置了 `seriesStyle.radius`，例如：

```javascript
seriesStyle: {
  radius: ['35%', '70%'],
  center: ['50%', '50%']
}
```

> 如果以上两点都正确但仍不显示，可尝试在 `seriesStyle` 中添加 `decorate: { show: true, size: 5 }` 和 `background: 'style1'`。

### 2. 深色背景下扇区颜色看不清

**原因**：未设置颜色序列，LCharts 使用了内置的浅色主题颜色，在深色背景上对比度不足。

**解决**：在 `mIdOption` 中或在 `:color` prop 中显式传入高饱和度、高亮度的颜色数组：

```javascript
// 方式一：mIdOption 内
mIdOption: {
  color: ['#1890ff', '#1aebeb', '#d9da00', '#00c147', '#da5f00', '#8700da', '#c53f96']
}

// 方式二：:color prop
const roseColor = ['#00BFFF', '#FFD700', '#32CD32', '#FF6B6B', '#DA70D6', '#FF8C00', '#1E90FF']
```

### 3. 配置了 legend 不显示或报错

**表现**：图例不显示，或者控制台报 `Cannot read properties of undefined (reading 'length')` 等错误。

**原因**：legend 配置缺少必要的子项（如 `name`、`value`、`percent`），或 `position` 格式不正确。

**解决**：使用完整的 legend 配置，参考上方 [legend 配置详解](#legend-配置详解)：

```javascript
legend: {
  show: true,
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
  name: {
    show: true,
    textStyle: { color: '#666', fontSize: 12, fontFamily: 'Microsoft YaHei' }
  },
  value: {
    show: false,
    format: 'none',
    textStyle: { color: '#fff', fontSize: 12, fontFamily: 'Microsoft YaHei' }
  },
  percent: {
    show: false,
    format: 'percent',
    textStyle: { color: '#fff', fontSize: 12, fontFamily: 'Microsoft YaHei' }
  }
}
```

### 4. 标签文字颜色在深色背景下不可见

**原因**：默认标签文字颜色为 `#333`（深灰色），在深色背景上对比度不足。

**解决**：在 `seriesStyle.label.name.textStyle` 中显式设置 `color: '#fff'`：

```javascript
label: {
  show: true,
  name: {
    textStyle: { fontSize: 11, color: '#fff' }
  }
}
```
