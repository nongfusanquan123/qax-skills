# 旭日图 `<lc-sunburst />`

旭日图通过多层环形扇区展示层级数据的构成关系，从内到外逐层展开，每层扇区大小表示数值占比，适合展示多层级数据分布。

## type 值

| type 值         | 说明         |
| --------------- | ------------ |
| `basicSunburst` | 层级数据展示 |

## Props 基础选项

| 属性        | 类型           | 必填 | 默认值                             | 说明                                                                               |
| ----------- | -------------- | ---- | ---------------------------------- | ---------------------------------------------------------------------------------- |
| `type`      | String         | 否   | `"basicSunburst"`                  | 图表子类型：`basicSunburst`。可缺省，默认为 `basicSunburst`                        |
| `data`      | Array / String | 是   | `[]`                               | 图表数据数组，或 FData 的 view 名                                                  |
| `encode`    | Object         | 是   | `{ name: 'name', value: 'value' }` | 数据字段映射。含 `name`（名称维度）、`parentName`（父级名称）、`value`（数值维度） |
| `mIdOption` | Object         | 否   | `{}`                               | 视觉和交互配置，详见下方 [mIdOption 高级选项](#midoption-高级选项)                 |
| `color`     | Array          | 否   | 内置颜色序列                       | 自定义颜色数组，超出则循环读取                                                     |

## 基础用法

> **官方示例**来自 [LCharts 旭日图基础用法](https://vis.qianxin-inc.cn/f/v2-l-charts/type/sunburst/)。

```vue
<template>
  <div>
    <lc-sunburst
      type="basicSunburst"
      :data="data"
      :encode="encode"
      :mIdOption="mIdOption"
      style="height: 350px"
    />
  </div>
</template>
<script>
export default {
  data() {
    return {
      encode: {
        name: 'name',
        parentName: 'parentName',
        value: 'value'
      },
      data: [
        {
          name: 'A',
          parentName: '',
          value: 1
        },
        {
          name: 'B',
          parentName: '',
          value: 1
        },
        {
          name: 'B1',
          parentName: 'B',
          value: 1
        },
        {
          name: 'B2',
          parentName: 'B',
          value: 1
        },
        {
          name: 'C',
          parentName: '',
          value: 1
        },
        {
          name: 'C1',
          parentName: 'C',
          value: 1
        },
        {
          name: 'C2',
          parentName: 'C',
          value: 1
        },
        {
          name: 'C21',
          parentName: 'C2',
          value: 1
        },
        {
          name: 'C22',
          parentName: 'C2',
          value: 1
        }
      ],
      mIdOption: {
        tooltip: {
          show: false,
          fontFamily: 'VUI-LCD',
          fontSize: 18,
          color: '#D3D3D3',
          nameFormat: 'none',
          valueFormat: 'none',
          textStyle: {
            fontFamily: 'Microsoft YaHei',
            fontSize: 12,
            color: '#D3D3D3'
          },
          borderColor: '#333333',
          borderWidth: 1,
          backgroundColor: '#323232'
        },
        seriesStyle: {
          nodeClick: false,
          levelsDistance: 0,
          radialConstant: 0.2,
          colorType: 'APRadial',
          radius: ['35%', '75%'],
          center: ['50%', '50%'],
          label: {
            show: true,
            position: 'inside',
            name: {
              show: true,
              textStyle: {
                fontSize: 12,
                fontFamily: 'Microsoft YaHei',
                color: 'rgba(141, 141, 141, 0.7)'
              }
            },
            value: {
              show: false,
              textStyle: {
                fontSize: 18,
                fontFamily: 'Microsoft YaHei',
                color: '#fff'
              }
            }
          },
          itemStyle: {
            borderColor: '#000',
            border: {
              show: false,
              opacity: 1,
              width: 10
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
> - `type` 可缺省，默认为 `basicSunburst`（旭日图）
> - `encode` 映射名称、父级名称和数值字段，含 `name`（名称）、`parentName`（父级名称，空字符串表示顶层）、`value`（数值）
> - `data` 使用扁平结构通过 `parentName` 建立层级关系，而非嵌套 `children` 结构
> - `mIdOption` 包含所有视觉/交互配置，分为 `tooltip`、`seriesStyle`、`color` 三大块
> - `seriesStyle` 控制旭日图样式，含 `nodeClick`（是否可点击下钻）、`levelsDistance`（层级间距）、`radialConstant`（径向常量）、`colorType`（颜色模式如 `'APRadial'`）、`radius`（半径范围）、`center`（圆心位置）、`label`（数据标签）、`itemStyle`（扇区样式）
> - `label` 含 `name`/`value` 子配置，支持分别控制名称和数值标签
> - `color` 可放在 `mIdOption` 内或通过 `:color` prop 传入

## mIdOption 高级选项

> 以下配置项均放在 `mIdOption` 对象内。可参考 ECharts 对应配置项进行扩展。

| 配置项        | 类型   | 说明                                                                    |
| ------------- | ------ | ----------------------------------------------------------------------- |
| `tooltip`     | Object | 提示框样式。详见下方 [tooltip 配置](#tooltip-配置)                      |
| `seriesStyle` | Object | 图表显示方式。详见下方 [seriesStyle 配置](#seriesstyle-配置)            |
| `color`       | Array  | 颜色序列。如 `['#1890ff', '#1aebeb', ...]`，也可通过 `:color` prop 传入 |

## seriesStyle 配置

> `seriesStyle` 放在 `mIdOption` 对象内，控制旭日图的显示方式。

| 配置项           | 类型    | 说明                                                                                   |
| ---------------- | ------- | -------------------------------------------------------------------------------------- |
| `nodeClick`      | Boolean | 是否可点击下钻。`false` 禁用                                                           |
| `levelsDistance` | Number  | 层级间距。如 `0`                                                                       |
| `radialConstant` | Number  | 径向常量。如 `0.2`                                                                     |
| `colorType`      | String  | 颜色模式。如 `'APRadial'`（径向渐变色）                                                |
| `radius`         | Array   | 半径范围。如 `['35%', '75%']`                                                          |
| `center`         | Array   | 圆心位置。如 `['50%', '50%']`                                                          |
| `label`          | Object  | 数据标签。详见下方 [label 配置](#label-配置)                                           |
| `itemStyle`      | Object  | 扇区样式。含 `borderColor`（边框颜色）、`border`（Object：`show`、`opacity`、`width`） |

## label 配置

> `label` 放在 `seriesStyle` 对象内，控制旭日图的数据标签。

| 配置项     | 类型    | 说明                                                                                     |
| ---------- | ------- | ---------------------------------------------------------------------------------------- |
| `show`     | Boolean | 是否显示标签                                                                             |
| `position` | String  | 标签位置。如 `'inside'`                                                                  |
| `name`     | Object  | 名称标签。含 `show`（Boolean）、`textStyle`（Object：`fontSize`、`fontFamily`、`color`） |
| `value`    | Object  | 数值标签。含 `show`（Boolean）、`textStyle`（Object：`fontSize`、`fontFamily`、`color`） |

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
    show: false
  },

  // 旭日图样式
  seriesStyle: {
    nodeClick: false,
    levelsDistance: 0,
    radialConstant: 0.2,
    colorType: 'APRadial',
    radius: ['35%', '75%'],
    center: ['50%', '50%'],
    label: {
      show: true,
      position: 'inside',
      name: {
        show: true,
        textStyle: {
          fontSize: 12,
          fontFamily: 'Microsoft YaHei',
          color: 'rgba(141, 141, 141, 0.7)'
        }
      },
      value: {
        show: false
      }
    },
    itemStyle: {
      borderColor: '#000'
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

在大屏可视化（深色背景）场景下使用旭日图时，需要对以下配置项做针对性的暗色适配：

| 配置项                                   | 浅色背景                     | 深色背景（大屏）          | 说明                                   |
| ---------------------------------------- | ---------------------------- | ------------------------- | -------------------------------------- |
| `:color` / `mIdOption.color`             | 可省略（用内置色）           | **必须显式传入**          | 内置颜色序列可能在深色背景下对比度不足 |
| `seriesStyle.label.name.textStyle.color` | `'rgba(141, 141, 141, 0.7)'` | `'rgba(255,255,255,0.8)'` | 名称标签需改为亮色                     |
| `seriesStyle.itemStyle.borderColor`      | `'#000'`                     | `'rgba(255,255,255,0.1)'` | 边框颜色需弱化                         |
| `tooltip.backgroundColor`                | `'#323232'`                  | `'rgba(0,0,0,0.6)'`       | 提示框背景改为半透明黑色               |
| `tooltip.textStyle.color`                | `'#D3D3D3'`                  | `'#fff'`                  | 提示框文字需改为亮色                   |

### 深色大屏完整配置示例

```javascript
const sunburstColor = [
  '#00BFFF',
  '#FFD700',
  '#32CD32',
  '#FF6B6B',
  '#DA70D6',
  '#FF8C00',
  '#1E90FF'
];

const sunburstOption = {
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
    nodeClick: false,
    levelsDistance: 0,
    radialConstant: 0.2,
    colorType: 'APRadial',
    radius: ['35%', '75%'],
    center: ['50%', '50%'],
    label: {
      show: true,
      position: 'inside',
      name: {
        show: true,
        textStyle: {
          fontSize: 12,
          fontFamily: 'Microsoft YaHei',
          color: 'rgba(255, 255, 255, 0.8)'
        }
      },
      value: {
        show: false
      }
    },
    itemStyle: {
      borderColor: 'rgba(255, 255, 255, 0.1)'
    }
  },
  color: sunburstColor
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
<lc-sunburst
  ref="mySunburst"
  type="basicSunburst"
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
      this.$refs.mySunburst.refresh();
    }
  }
};
</script>
```

## 数据格式

> 旭日图使用扁平数据结构，通过 `parentName` 字段建立层级关系。`parentName` 为空字符串表示顶层节点。

```javascript
const data = [
  { name: 'A', parentName: '', value: 1 },
  { name: 'B', parentName: '', value: 1 },
  { name: 'B1', parentName: 'B', value: 1 },
  { name: 'B2', parentName: 'B', value: 1 },
  { name: 'C', parentName: '', value: 1 },
  { name: 'C1', parentName: 'C', value: 1 },
  { name: 'C2', parentName: 'C', value: 1 },
  { name: 'C21', parentName: 'C2', value: 1 },
  { name: 'C22', parentName: 'C2', value: 1 }
];
const encode = { name: 'name', parentName: 'parentName', value: 'value' };
```

## 常见问题

### 1. 旭日图显示为空白

**表现**：卡片标题可见，但图表区域完全空白，浏览器控制台无报错。

**原因**：通常是图表容器 `.lcharts` 没有有效的像素尺寸，导致 ECharts 无法创建画布。

**解决**：

**①** 确保使用 `.chart-wrapper` 包裹图表并设置固定高度，并在非 scoped `<style>` 中设置 `.lcharts` 宽高：

```html
<div class="chart-wrapper">
  <lc-sunburst ... />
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

### 2. 深色背景下旭日图和文字不可见

**原因**：默认标签、边框等颜色为灰色，在深色背景上对比度不足。

**解决**：参考上方 [深色背景适配](#深色背景适配) 章节，将各配置项颜色调整为亮色。

### 3. 层级关系不显示

**原因**：`encode` 中缺少 `parentName` 字段映射，或数据中 `parentName` 值不正确。

**解决**：确保 `encode` 包含 `parentName` 映射，且数据中 `parentName` 为空字符串表示顶层节点：

```javascript
encode: {
  name: 'name',
  parentName: 'parentName',  // 必须映射父级名称字段
  value: 'value'
}
```

### 4. 数据标签不显示

**原因**：`seriesStyle.label.show` 未设置为 `true`，或 `seriesStyle.label.name.show` 未设置为 `true`。

**解决**：在 `seriesStyle` 中开启标签：

```javascript
seriesStyle: {
  label: {
    show: true,
    position: 'inside',
    name: { show: true }
  }
}
```
