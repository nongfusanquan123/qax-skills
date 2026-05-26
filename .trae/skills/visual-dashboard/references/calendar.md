# 日历图 `<lc-calendar />`

日历图通过日历网格展示每天的数据值，以颜色深浅表示数值大小，适合展示时间序列数据的周期性规律和趋势。

## type 值

| type 值         | 说明         |
| --------------- | ------------ |
| `basicCalendar` | 日历数据展示 |

## Props 基础选项

| 属性        | 类型           | 必填 | 默认值                             | 说明                                                                    |
| ----------- | -------------- | ---- | ---------------------------------- | ----------------------------------------------------------------------- |
| `type`      | String         | 否   | `"basicCalendar"`                  | 图表子类型：`basicCalendar`。可缺省，默认为 `basicCalendar`             |
| `data`      | Array / String | 是   | `[]`                               | 图表数据数组，每项含 `name`（日期，如 `'2022-01-01'`）、`value`（数值） |
| `encode`    | Object         | 是   | `{ name: 'name', value: 'value' }` | 数据字段映射。含 `name`（日期维度）、`value`（数值维度）                |
| `mIdOption` | Object         | 否   | `{}`                               | 视觉和交互配置，详见下方 [mIdOption 高级选项](#midoption-高级选项)      |
| `color`     | Array          | 否   | 内置颜色序列                       | 自定义颜色数组，超出则循环读取                                          |

## 基础用法

> **官方示例**来自 [LCharts 日历图基础用法](https://vis.qianxin-inc.cn/f/v2-l-charts/type/calendar/)。

```vue
<template>
  <lc-calendar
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
        value: 'value'
      },
      data: [
        { name: '2022-01-01', value: 38 },
        { name: '2022-01-02', value: 89 },
        { name: '2022-01-03', value: 0 },
        { name: '2022-01-04', value: 25 },
        { name: '2022-01-05', value: 75 },
        { name: '2022-01-06', value: 70 },
        { name: '2022-01-07', value: 31 },
        { name: '2022-01-08', value: 90 },
        { name: '2022-01-09', value: 21 },
        { name: '2022-01-10', value: 43 },
        { name: '2022-01-11', value: 22 },
        { name: '2022-01-12', value: 11 },
        { name: '2022-01-13', value: 19 },
        { name: '2022-01-14', value: 83 },
        { name: '2022-01-15', value: 32 },
        { name: '2022-01-16', value: 27 },
        { name: '2022-01-17', value: 45 }
      ],
      mIdOption: {
        seriesStyle: {
          symbol: 'square',
          itemStyle: {
            borderType: 'solid'
          },
          opacityRange: [0.3, 0.5],
          sizeRange: [50, 50]
        },
        calendar: {
          left: '20%',
          top: 50,
          right: '20%',
          bottom: 20,
          orient: 'vertical',
          itemStyle: {
            color: 'rgba(0,0,0,0)',
            borderColor: 'rgba(0,0,0,0.7)',
            borderWidth: 1
          },
          splitLine: {
            lineStyle: {
              color: 'rgba(0,0,0,1)',
              width: 0
            }
          },
          yearLabel: {
            show: false,
            fontFamily: 'Microsoft YaHei',
            fontSize: 12,
            color: '#000000'
          },
          dayLabel: {
            show: true,
            fontFamily: 'Microsoft YaHei',
            fontSize: 12,
            color: '#000000'
          },
          monthLabel: {
            show: true,
            fontFamily: 'Microsoft YaHei',
            fontSize: 12,
            color: '#000000'
          }
        },
        dateLabel: {
          show: true,
          fontFamily: 'Microsoft YaHei',
          color: '#000000',
          fontSize: 12,
          labelFormat: 'none'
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
> - `type` 可缺省，默认为 `basicCalendar`（日历图）
> - `encode` 映射名称和数值字段，`name` 为日期字符串（如 `'2022-01-01'`），`value` 为数值
> - `data` 中每条数据包含 `name`（日期）和 `value`（数值）
> - `mIdOption` 包含所有视觉/交互配置，分为 `seriesStyle`、`calendar`、`dateLabel`、`tooltip`、`color` 五大块
> - `seriesStyle` 控制数据点样式，含 `symbol`（形状如 `'square'`）、`itemStyle`（边框类型）、`opacityRange`（透明度范围）、`sizeRange`（大小范围）
> - `calendar` 控制日历布局，含位置、方向、网格样式、年/月/日标签
> - `dateLabel` 控制日期标签显示
> - `color` 通常使用带透明度的颜色如 `'rgba(24, 144, 255, 0.3)'`，配合 `opacityRange` 实现深浅效果

## mIdOption 高级选项

> 以下配置项均放在 `mIdOption` 对象内。可参考 ECharts 对应配置项进行扩展。

| 配置项        | 类型   | 说明                                                       |
| ------------- | ------ | ---------------------------------------------------------- |
| `seriesStyle` | Object | 数据点样式。详见下方 [seriesStyle 配置](#seriesstyle-配置) |
| `calendar`    | Object | 日历布局。详见下方 [calendar 配置](#calendar-配置)         |
| `dateLabel`   | Object | 日期标签。详见下方 [dateLabel 配置](#datelabel-配置)       |
| `tooltip`     | Object | 提示框样式。详见下方 [tooltip 配置](#tooltip-配置)         |
| `color`       | Array  | 颜色序列。如 `['rgba(24, 144, 255, 0.3)']`                 |

## seriesStyle 配置

> `seriesStyle` 放在 `mIdOption` 对象内，控制日历图数据点的显示方式。

| 配置项         | 类型   | 说明                                          |
| -------------- | ------ | --------------------------------------------- |
| `symbol`       | String | 数据点形状。如 `'square'`（方形）             |
| `itemStyle`    | Object | 数据项样式。含 `borderType`（如 `'solid'`）   |
| `opacityRange` | Array  | 透明度范围。如 `[0.3, 0.5]`，数值越大颜色越深 |
| `sizeRange`    | Array  | 大小范围。如 `[50, 50]`，像素值               |

## calendar 配置

> `calendar` 放在 `mIdOption` 对象内，控制日历的布局和样式。可参考 ECharts calendar 配置项。

| 配置项       | 类型            | 说明                                                       |
| ------------ | --------------- | ---------------------------------------------------------- |
| `left`       | String / Number | 日历距左侧距离。如 `'20%'` 或 `40`                         |
| `top`        | Number          | 日历距顶部距离                                             |
| `right`      | String / Number | 日历距右侧距离                                             |
| `bottom`     | Number          | 日历距底部距离                                             |
| `orient`     | String          | 布局方向。如 `'vertical'`（垂直）或 `'horizontal'`（水平） |
| `itemStyle`  | Object          | 日历格子样式。含 `color`、`borderColor`、`borderWidth`     |
| `splitLine`  | Object          | 分割线。含 `lineStyle`（Object：`color`、`width`）         |
| `yearLabel`  | Object          | 年标签。含 `show`、`fontFamily`、`fontSize`、`color`       |
| `dayLabel`   | Object          | 日标签。含 `show`、`fontFamily`、`fontSize`、`color`       |
| `monthLabel` | Object          | 月标签。含 `show`、`fontFamily`、`fontSize`、`color`       |

## dateLabel 配置

> `dateLabel` 放在 `mIdOption` 对象内，控制日期标签的显示。

| 配置项        | 类型    | 说明                         |
| ------------- | ------- | ---------------------------- |
| `show`        | Boolean | 是否显示日期标签             |
| `fontFamily`  | String  | 字体。如 `'Microsoft YaHei'` |
| `color`       | String  | 颜色。如 `'#000000'`         |
| `fontSize`    | Number  | 字号。如 `12`                |
| `labelFormat` | String  | 格式化。如 `'none'`          |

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
  // 数据点样式
  seriesStyle: {
    symbol: 'square',
    itemStyle: {
      borderType: 'solid'
    },
    opacityRange: [0.3, 0.5],
    sizeRange: [50, 50]
  },

  // 日历布局
  calendar: {
    left: '20%',
    top: 50,
    right: '20%',
    bottom: 20,
    orient: 'vertical',
    itemStyle: {
      color: 'rgba(0,0,0,0)',
      borderColor: 'rgba(0,0,0,0.7)',
      borderWidth: 1
    },
    yearLabel: { show: false },
    dayLabel: { show: true, color: '#000000' },
    monthLabel: { show: true, color: '#000000' }
  },

  // 日期标签
  dateLabel: {
    show: true,
    fontFamily: 'Microsoft YaHei',
    color: '#000000',
    fontSize: 12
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

在大屏可视化（深色背景）场景下使用日历图时，需要对以下配置项做针对性的暗色适配：

| 配置项                           | 浅色背景                      | 深色背景（大屏）                      | 说明                       |
| -------------------------------- | ----------------------------- | ------------------------------------- | -------------------------- |
| `seriesStyle.opacityRange`       | `[0.3, 0.5]`                  | `[0.4, 0.8]`                          | 提高透明度范围以增强对比度 |
| `calendar.itemStyle.color`       | `'rgba(0,0,0,0)'`             | `'rgba(255,255,255,0)'`               | 格子背景保持透明           |
| `calendar.itemStyle.borderColor` | `'rgba(0,0,0,0.7)'`           | `'rgba(255,255,255,0.2)'`             | 格子边框改为亮色           |
| `calendar.dayLabel.color`        | `'#000000'`                   | `'#fff'` 或 `'rgba(255,255,255,0.8)'` | 日标签需改为亮色           |
| `calendar.monthLabel.color`      | `'#000000'`                   | `'#fff'` 或 `'rgba(255,255,255,0.8)'` | 月标签需改为亮色           |
| `dateLabel.color`                | `'#000000'`                   | `'#fff'` 或 `'rgba(255,255,255,0.8)'` | 日期标签需改为亮色         |
| `tooltip.backgroundColor`        | `'rgb(255, 255, 255)'`        | `'rgba(0,0,0,0.6)'`                   | 提示框背景改为半透明黑色   |
| `tooltip.textStyle.color`        | `'rgb(102, 102, 102)'`        | `'#fff'`                              | 提示框文字需改为亮色       |
| `color`                          | `['rgba(24, 144, 255, 0.3)']` | `['rgba(0, 191, 255, 0.4)']`          | 使用高亮色配合更高透明度   |

### 深色大屏完整配置示例

```javascript
const calendarOption = {
  seriesStyle: {
    symbol: 'square',
    itemStyle: {
      borderType: 'solid'
    },
    opacityRange: [0.4, 0.8],
    sizeRange: [50, 50]
  },
  calendar: {
    left: '20%',
    top: 50,
    right: '20%',
    bottom: 20,
    orient: 'vertical',
    itemStyle: {
      color: 'rgba(255, 255, 255, 0)',
      borderColor: 'rgba(255, 255, 255, 0.2)',
      borderWidth: 1
    },
    splitLine: {
      lineStyle: {
        color: 'rgba(255, 255, 255, 0.1)',
        width: 0
      }
    },
    yearLabel: { show: false },
    dayLabel: {
      show: true,
      fontFamily: 'Microsoft YaHei',
      fontSize: 12,
      color: 'rgba(255, 255, 255, 0.8)'
    },
    monthLabel: {
      show: true,
      fontFamily: 'Microsoft YaHei',
      fontSize: 12,
      color: 'rgba(255, 255, 255, 0.8)'
    }
  },
  dateLabel: {
    show: true,
    fontFamily: 'Microsoft YaHei',
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 12,
    labelFormat: 'none'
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
<lc-calendar
  ref="myCalendar"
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
      this.$refs.myCalendar.refresh();
    }
  }
};
</script>
```

## 数据格式

```javascript
const data = [
  { name: '2022-01-01', value: 38 },
  { name: '2022-01-02', value: 89 },
  { name: '2022-01-03', value: 0 },
  { name: '2022-01-04', value: 25 },
  { name: '2022-01-05', value: 75 }
];
const encode = { name: 'name', value: 'value' };
```

## 常见问题

### 1. 日历图显示为空白

**表现**：卡片标题可见，但图表区域完全空白，浏览器控制台无报错。

**原因**：通常是图表容器 `.lcharts` 没有有效的像素尺寸，导致 ECharts 无法创建画布。

**解决**：

**①** 确保使用 `.chart-wrapper` 包裹图表并设置固定高度，并在非 scoped `<style>` 中设置 `.lcharts` 宽高：

```html
<div class="chart-wrapper">
  <lc-calendar ... />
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

### 2. 深色背景下日历图和文字不可见

**原因**：默认日历格子边框、日/月标签等颜色为黑色，在深色背景上不可见。

**解决**：参考上方 [深色背景适配](#深色背景适配) 章节，将各配置项颜色调整为亮色。

### 3. 数据点颜色太浅或太深

**原因**：`opacityRange` 设置不当，或 `color` 颜色透明度不合适。

**解决**：调整透明度范围和颜色：

```javascript
seriesStyle: {
  opacityRange: [0.3, 0.8]  // [最小透明度, 最大透明度]
},
color: ['rgba(24, 144, 255, 0.3)']  // 调整基础颜色透明度
```

### 4. 日历布局方向不对

**原因**：`calendar.orient` 未正确设置。

**解决**：在 `calendar` 中调整布局方向：

```javascript
calendar: {
  orient: 'vertical'; // 垂直布局（按周排列）
  // orient: 'horizontal' // 水平布局（按月排列）
}
```
