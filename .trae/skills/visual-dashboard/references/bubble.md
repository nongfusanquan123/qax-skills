# 气泡图 `<lc-bubble />`

气泡图是散点图的扩展，通过气泡的大小来表示第三个维度的数据，适合在二维平面上展示三维数据关系。

## type 值

| type 值       | 说明         |
| ------------- | ------------ |
| `basicBubble` | 气泡数据展示 |

## Props 基础选项

| 属性        | 类型           | 必填 | 默认值                             | 说明                                                               |
| ----------- | -------------- | ---- | ---------------------------------- | ------------------------------------------------------------------ |
| `type`      | String         | 否   | `"basicBubble"`                    | 图表子类型：`basicBubble`。可缺省，默认为 `basicBubble`            |
| `data`      | Array / String | 是   | `[]`                               | 图表数据数组，或 FData 的 view 名                                  |
| `encode`    | Object         | 是   | `{ name: 'name', value: 'value' }` | 数据字段映射。含 `name`（名称维度）、`value`（数值维度）           |
| `mIdOption` | Object         | 否   | `{}`                               | 视觉和交互配置，详见下方 [mIdOption 高级选项](#midoption-高级选项) |
| `color`     | Array          | 否   | 内置颜色序列                       | 自定义颜色数组，超出则循环读取                                     |

## 基础用法

> **官方示例**来自 [LCharts 气泡图基础用法](https://vis.qianxin-inc.cn/f/v2-l-charts/type/bubble/)。

```vue
<template>
  <lc-bubble
    type="basicBubble"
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
      data: [
        {
          name: '网站安全',
          value: 1400
        },
        {
          name: '主机安全',
          value: 3600
        },
        {
          name: '终端安全',
          value: 5000
        },
        {
          name: '其他安全',
          value: 30
        },
        {
          name: '代码安全',
          value: 50
        }
      ],
      mIdOption: {
        seriesStyle: {
          symbol: 'circle',
          itemStyle: {
            color: 'auto',
            gapWidth: 10,
            borderWidth: 1,
            borderColor: 'rgba(70, 144, 247, 1)',
            borderType: 'dashed',
            show: true
          },
          padding: 5,
          sizeRange: [40, 100],
          nameStyle: {
            show: true,
            fontFamily: 'Microsoft YaHei',
            color: '#1890FF',
            fontSize: 12,
            labelFormat: 'none'
          },
          formatterText: '{c}-{b}',
          valueStyle: {
            show: true,
            fontSize: 18,
            fontFamily: 'Microsoft YaHei',
            color: 'rgba(115, 114, 114, 1)',
            labelFormat: 'none'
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
          backgroundColor: 'rgb(255, 255, 255)'
        },
        color: ['rgba(24, 144, 255, 0.3)']
      }
    };
  }
};
</script>
```

> **关键点**：
>
> - `type` 可缺省，默认为 `basicBubble`（气泡图）
> - `encode` 映射名称和数值字段，含 `name`（名称）和 `value`（数值）
> - `data` 中每条数据包含 `name`（名称）和 `value`（数值），气泡大小由 value 决定
> - `mIdOption` 包含所有视觉/交互配置，分为 `seriesStyle`、`tooltip`、`color` 三大块
> - `seriesStyle` 控制气泡样式，含 `symbol`（形状）、`itemStyle`（边框、间距）、`padding`（内边距）、`sizeRange`（气泡大小范围）、`nameStyle`（名称标签）、`valueStyle`（数值标签）、`formatterText`（格式化文本）
> - `color` 通常使用带透明度的颜色如 `'rgba(24, 144, 255, 0.3)'`

## mIdOption 高级选项

> 以下配置项均放在 `mIdOption` 对象内。可参考 ECharts 对应配置项进行扩展。

| 配置项        | 类型   | 说明                                                     |
| ------------- | ------ | -------------------------------------------------------- |
| `seriesStyle` | Object | 气泡样式。详见下方 [seriesStyle 配置](#seriesstyle-配置) |
| `tooltip`     | Object | 提示框样式。详见下方 [tooltip 配置](#tooltip-配置)       |
| `color`       | Array  | 颜色序列。如 `['rgba(24, 144, 255, 0.3)']`               |

## seriesStyle 配置

> `seriesStyle` 放在 `mIdOption` 对象内，控制气泡图的显示方式。

| 配置项          | 类型   | 说明                                                                      |
| --------------- | ------ | ------------------------------------------------------------------------- |
| `symbol`        | String | 气泡形状。如 `'circle'`                                                   |
| `itemStyle`     | Object | 气泡项样式。详见下方 [itemStyle 配置](#itemstyle-配置)                    |
| `padding`       | Number | 气泡内边距。如 `5`                                                        |
| `sizeRange`     | Array  | 气泡大小范围（像素）。如 `[40, 100]`，最小到最大                          |
| `nameStyle`     | Object | 名称标签样式。含 `show`、`fontFamily`、`color`、`fontSize`、`labelFormat` |
| `valueStyle`    | Object | 数值标签样式。含 `show`、`fontSize`、`fontFamily`、`color`、`labelFormat` |
| `formatterText` | String | 格式化文本。如 `'{c}-{b}'`，`{c}` 为数值，`{b}` 为名称                    |

## itemStyle 配置

> `itemStyle` 放在 `seriesStyle` 对象内，控制气泡的边框和间距。

| 配置项        | 类型    | 说明                                               |
| ------------- | ------- | -------------------------------------------------- |
| `color`       | String  | 填充颜色。如 `'auto'`（跟随颜色序列）              |
| `gapWidth`    | Number  | 气泡间距。如 `10`                                  |
| `borderWidth` | Number  | 边框宽度。如 `1`                                   |
| `borderColor` | String  | 边框颜色。如 `'rgba(70, 144, 247, 1)'`             |
| `borderType`  | String  | 边框类型。如 `'dashed'`（虚线）、`'solid'`（实线） |
| `show`        | Boolean | 是否显示边框                                       |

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
  // 气泡样式
  seriesStyle: {
    symbol: 'circle',
    itemStyle: {
      color: 'auto',
      gapWidth: 10,
      borderWidth: 1,
      borderColor: 'rgba(70, 144, 247, 1)',
      borderType: 'dashed'
    },
    padding: 5,
    sizeRange: [40, 100],
    nameStyle: {
      show: true,
      fontFamily: 'Microsoft YaHei',
      color: '#1890FF',
      fontSize: 12
    },
    valueStyle: {
      show: true,
      fontSize: 18,
      fontFamily: 'Microsoft YaHei',
      color: 'rgba(115, 114, 114, 1)'
    }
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

  // 颜色
  color: ['rgba(24, 144, 255, 0.3)']
};
```

## 深色背景适配

在大屏可视化（深色背景）场景下使用气泡图时，需要对以下配置项做针对性的暗色适配：

| 配置项                              | 浅色背景                      | 深色背景（大屏）                      | 说明                     |
| ----------------------------------- | ----------------------------- | ------------------------------------- | ------------------------ |
| `color`                             | `['rgba(24, 144, 255, 0.3)']` | `['rgba(0, 191, 255, 0.4)']`          | 使用高亮色配合更高透明度 |
| `seriesStyle.nameStyle.color`       | `'#1890FF'`                   | `'#fff'` 或 `'rgba(255,255,255,0.8)'` | 名称标签需改为亮色       |
| `seriesStyle.valueStyle.color`      | `'rgba(115, 114, 114, 1)'`    | `'#fff'` 或 `'rgba(255,255,255,0.8)'` | 数值标签需改为亮色       |
| `seriesStyle.itemStyle.borderColor` | `'rgba(70, 144, 247, 1)'`     | `'rgba(255,255,255,0.3)'`             | 边框颜色需弱化           |
| `tooltip.backgroundColor`           | `'rgb(255, 255, 255)'`        | `'rgba(0,0,0,0.6)'`                   | 提示框背景改为半透明黑色 |
| `tooltip.textStyle.color`           | `'rgb(102, 102, 102)'`        | `'#fff'`                              | 提示框文字需改为亮色     |

### 深色大屏完整配置示例

```javascript
const bubbleOption = {
  seriesStyle: {
    symbol: 'circle',
    itemStyle: {
      color: 'auto',
      gapWidth: 10,
      borderWidth: 1,
      borderColor: 'rgba(255, 255, 255, 0.3)',
      borderType: 'dashed'
    },
    padding: 5,
    sizeRange: [40, 100],
    nameStyle: {
      show: true,
      fontFamily: 'Microsoft YaHei',
      color: 'rgba(255, 255, 255, 0.8)',
      fontSize: 12
    },
    valueStyle: {
      show: true,
      fontSize: 18,
      fontFamily: 'Microsoft YaHei',
      color: 'rgba(255, 255, 255, 0.8)'
    }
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
  color: ['rgba(0, 191, 255, 0.4)']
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
<lc-bubble
  ref="myBubble"
  type="basicBubble"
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
      this.$refs.myBubble.refresh();
    }
  }
};
</script>
```

## 数据格式

```javascript
const data = [
  { name: '网站安全', value: 1400 },
  { name: '主机安全', value: 3600 },
  { name: '终端安全', value: 5000 },
  { name: '其他安全', value: 30 },
  { name: '代码安全', value: 50 }
];
const encode = { name: 'name', value: 'value' };
```

## 常见问题

### 1. 气泡图显示为空白

**表现**：卡片标题可见，但图表区域完全空白，浏览器控制台无报错。

**原因**：通常是图表容器 `.lcharts` 没有有效的像素尺寸，导致 ECharts 无法创建画布。

**解决**：

**①** 确保使用 `.chart-wrapper` 包裹图表并设置固定高度，并在非 scoped `<style>` 中设置 `.lcharts` 宽高：

```html
<div class="chart-wrapper">
  <lc-bubble ... />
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

### 2. 深色背景下气泡图和文字不可见

**原因**：默认标签、边框等颜色为灰色，在深色背景上对比度不足。

**解决**：参考上方 [深色背景适配](#深色背景适配) 章节，将各配置项颜色调整为亮色。

### 3. 气泡大小不对

**原因**：`seriesStyle.sizeRange` 设置不当。

**解决**：调整气泡大小范围：

```javascript
seriesStyle: {
  sizeRange: [40, 100]; // [最小气泡直径, 最大气泡直径] 像素
}
```

### 4. 气泡标签不显示

**原因**：`seriesStyle.nameStyle.show` 或 `seriesStyle.valueStyle.show` 未设置为 `true`。

**解决**：在 `seriesStyle` 中开启标签：

```javascript
seriesStyle: {
  nameStyle: { show: true, fontSize: 12, color: '#1890FF' },
  valueStyle: { show: true, fontSize: 18, color: 'rgba(115, 114, 114, 1)' }
}
```
