# 弦图 `<lc-chord />`

弦图基于 ECharts GraphChart（力导向图）实现，通过圆形布局和连接弧线展示数据之间的关联关系和流量大小，适合展示网络关系、双向流量或关联矩阵。

## type 值

| type 值      | 说明         |
| ------------ | ------------ |
| `basicChord` | 关系网络展示 |

## Props 基础选项

| 属性        | 类型           | 必填 | 默认值                             | 说明                                                                    |
| ----------- | -------------- | ---- | ---------------------------------- | ----------------------------------------------------------------------- |
| `type`      | String         | 否   | `"basicChord"`                     | 图表子类型：`basicChord`。可缺省，默认为 `basicChord`                   |
| `data`      | Array          | 是   | `[]`                               | 节点数据数组，每项含 `name`（节点名称）、`value`（节点大小，可选）      |
| `links`     | Array          | 是   | `[]`                               | 连线数据数组，每项含 `source`（源节点名称）、`target`（目标节点名称）   |
| `encode`    | Object         | 否   | `{ name, source, target, value, group }` | 数据字段映射。含 `name`（节点名称）、`source`（连线源）、`target`（连线目标）、`value`（节点值，影响节点大小和颜色深浅）、`group`（分组维度，未提供时回退为 `name`） |
| `mIdOption` | Object         | 否   | `{}`                               | 视觉和交互配置，详见下方 [mIdOption 高级选项](#midoption-高级选项)      |
| `color`     | Array          | 否   | 内置颜色序列                       | 自定义颜色数组，**必须通过 `:color` prop 传入**，不要放在 mIdOption 中  |

> **重要**：弦图需要 `:data`（节点）和 `:links`（连线）两个独立数据源，与桑基图类似。`color` 必须通过 `:color` prop 传入，放在 mIdOption 中不会被组件内部解析。

## 基础用法

```vue
<template>
  <lc-chord
    type="basicChord"
    :data="nodeData"
    :links="linkData"
    :encode="encode"
    :color="colorList"
    :mIdOption="mIdOption"
  />
</template>
<script>
export default {
  data() {
    return {
      encode: {
        name: 'name',
        source: 'source',
        target: 'target',
        value: 'value'
      },
      nodeData: [
        { name: 'A', value: 100 },
        { name: 'B', value: 80 },
        { name: 'C', value: 60 }
      ],
      linkData: [
        { source: 'A', target: 'B' },
        { source: 'A', target: 'C' },
        { source: 'B', target: 'C' }
      ],
      colorList: ['#1890ff', '#52c41a', '#fa8c16'],
      mIdOption: {
        tooltip: {
          show: true,
          color: '#D3D3D3',
          fontSize: 12,
          backgroundColor: 'rgba(20, 20, 50, 0.9)',
          borderColor: 'rgba(24, 144, 255, 0.5)'
        },
        seriesStyle: {
          label: {
            show: true,
            name: {
              show: true,
              textStyle: {
                color: 'rgba(180, 180, 180, 0.8)',
                fontSize: 12,
                fontFamily: 'Microsoft YaHei'
              }
            },
            value: {
              show: false,
              textStyle: {
                color: 'rgba(180, 180, 180, 0.8)',
                fontSize: 12,
                fontFamily: 'Microsoft YaHei'
              }
            }
          }
        }
      }
    };
  }
};
</script>
```

> **关键点**：
>
> - `type` 可缺省，默认为 `basicChord`（弦图）
> - **必须同时提供 `:data`（节点）和 `:links`（连线）两个 prop**，否则会报 `Cannot read properties of undefined (reading 'length')`
> - `data` 中每项为节点对象，含 `name`（节点名称）和 `value`（节点权重，影响节点大小）
> - `links` 中每项为连线对象，含 `source`（源节点名称）和 `target`（目标节点名称）
> - `encode` 默认值：`{ name: 'name', source: 'source', target: 'target', value: 'value', group: 'group' }`
> - **`color` 必须通过 `:color` prop 传入**，不放在 mIdOption 中
> - 弦图底层使用 ECharts 的 `GraphChart`（力导向布局），不是传统弦图（chord diagram），因此不支持 `radius`、`center` 等极坐标配置

## mIdOption 高级选项

| 配置项        | 类型   | 说明                                                          |
| ------------- | ------ | ------------------------------------------------------------- |
| `tooltip`     | Object | 提示框样式                                                    |
| `seriesStyle` | Object | 图表显示方式。含 `label`（标签）、`lineStyle`（连线样式）等   |

## seriesStyle 配置

> `seriesStyle` 放在 `mIdOption` 对象内。

| 配置项      | 类型   | 说明                                                         |
| ----------- | ------ | ------------------------------------------------------------ |
| `label`     | Object | 节点标签。含 `show`、`name`（Object: textStyle）、`value`（Object: textStyle） |
| `lineStyle` | Object | 连线样式。含 `color`（如 `'source'`）、`curveness`（弯曲度） |
| `dataStyle` | Object | 数据点样式。含 `symbol`（如 `'circle'`）                     |
| `itemStyle` | Object | 节点样式。含 `borderColor`（设为 `'auto'` 或 `'inherit'` 时从调色板自动取色。注意：这是 `seriesStyle` 的子属性，不要与 `seriesStyle.label` 混淆） |
| `diam`      | Object | 节点直径控制。含 `type`（`'custom'` 启用裁剪）、`max`（最大像素直径）、`min`（最小像素直径）。缺省时按 `encode.value` 原值映射大小 |
| `grid`      | Object | 布局边距。默认 `{ top: '15%', left: '5%', right: '5%', bottom: '15%' }` |

## label 配置

> `label` 放在 `seriesStyle` 对象内，使用 `name.textStyle` / `value.textStyle` 结构。

| 配置项  | 类型    | 说明                                     |
| ------- | ------- | ---------------------------------------- |
| `show`  | Boolean | 是否显示标签                             |
| `name`  | Object  | 名称标签。含 `show`（Boolean）、`textStyle`（Object：`color`、`fontSize`、`fontFamily`） |
| `value` | Object  | 数值标签。含 `show`（Boolean）、`textStyle`（Object：`color`、`fontSize`、`fontFamily`） |

## tooltip 配置

| 配置项            | 类型    | 说明           |
| ----------------- | ------- | -------------- |
| `show`            | Boolean | 是否显示提示框 |
| `color`           | String  | 提示框文字颜色 |
| `fontSize`        | Number  | 提示框字号     |
| `backgroundColor` | String  | 提示框背景色   |
| `borderColor`     | String  | 提示框边框颜色 |
