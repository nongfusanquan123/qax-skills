# 百分比环图 `<lc-progress />`

百分比环图通过环形进度条展示某个指标的完成百分比，形象直观，适合展示目标达成率、进度等单一指标。

## type 值

| type 值         | 说明                  |
| --------------- | --------------------- |
| `basicProgress` | 环形百分比图 / 进度条 |

## Props 基础选项

| 属性            | 类型           | 必填 | 默认值                             | 说明                                                               |
| --------------- | -------------- | ---- | ---------------------------------- | ------------------------------------------------------------------ |
| `type`          | String         | 否   | `"basicProgress"`                  | 图表子类型：`basicProgress`。可缺省，默认为 `basicProgress`        |
| `data`          | Array / String | 是   | `[]`                               | 图表数据数组，通常仅含一条数据                                     |
| `encode`        | Object         | 是   | `{ name: 'name', value: 'value' }` | 数据字段映射。含 `name`（名称维度）、`value`（数值维度）           |
| `mIdOption`     | Object         | 否   | `{}`                               | 视觉和交互配置，详见下方 [mIdOption 高级选项](#midoption-高级选项) |
| `color`         | Array          | 否   | 内置颜色序列                       | 自定义颜色数组                                                     |
| `gradientColor` | Array          | 否   | `[]`                               | 渐变颜色数组，如 `[['#1890ff', '#1aebeb']]`                        |

## 基础用法

> **官方示例**来自 [LCharts 百分比环图基础用法](https://vis.qianxin-inc.cn/f/v2-l-charts/type/progress/)。

```vue
<template>
  <div>
    <lc-progress
      type="basicProgress"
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
          name: '单位',
          value: 50
        }
      ],
      mIdOption: {
        tooltip: {
          show: false
        },
        legend: {
          show: false
        },
        color: ['rgba(26, 235, 235, 1)'],
        gradientColor: [['rgba(24, 144, 255, 1)', 'rgba(26, 235, 235, 1)']],
        centerTitle: {
          show: true,
          name: {
            textStyle: {
              fontFamily: 'Microsoft YaHei',
              color: 'rgba(141, 141, 141, 0.7)',
              fontSize: 12
            }
          },
          value: {
            format: 'percent',
            textStyle: {
              fontFamily: 'Microsoft YaHei',
              color: 'rgb(141, 141, 141)',
              fontSize: 22
            }
          }
        },
        seriesStyle: {
          background: 'style1',
          backLayerColor: '#a0a0a0',
          radius: ['65%', '75%'],
          center: ['50%', '50%'],
          processBar: {
            background: 'rgba(211, 211, 211, 0.5)',
            itemStyle: {
              borderRadius: ['50%', '50%']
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
> - `type` 可缺省，默认为 `basicProgress`（百分比环图）
> - `data` 通常仅含一条数据，`value` 为百分比值（如 `50` 表示 50%）
> - `gradientColor` 设置渐变色，二维数组，内层数组为渐变起止颜色
> - `centerTitle` 控制环图中央文字，含 `name`（名称标签）和 `value`（数值标签）
> - `centerTitle.value.format` 设为 `'percent'` 时，数值会以百分比形式展示（如 50 显示为 50%）
> - `seriesStyle` 控制环形样式，含 `background`（背景样式）、`backLayerColor`（底层颜色）、`radius`（内外半径）、`center`（圆心位置）、`processBar`（进度条样式）
> - `seriesStyle.processBar.itemStyle.borderRadius` 设为 `['50%', '50%']` 时进度条端点为圆形

## mIdOption 高级选项

> 以下配置项均放在 `mIdOption` 对象内。可参考 ECharts 对应配置项进行扩展。

| 配置项          | 类型   | 说明                                                                |
| --------------- | ------ | ------------------------------------------------------------------- |
| `tooltip`       | Object | 提示框样式。百分比环图通常设为 `{ show: false }`                    |
| `legend`        | Object | 图例样式。百分比环图通常设为 `{ show: false }`                      |
| `color`         | Array  | 颜色序列。如 `['rgba(26, 235, 235, 1)']`                            |
| `gradientColor` | Array  | 渐变颜色。如 `[['rgba(24, 144, 255, 1)', 'rgba(26, 235, 235, 1)']]` |
| `centerTitle`   | Object | 中央文字。详见下方 [centerTitle 配置](#centertitle-配置)            |
| `seriesStyle`   | Object | 环形样式。详见下方 [seriesStyle 配置](#seriesstyle-配置)            |

## centerTitle 配置

> `centerTitle` 放在 `mIdOption` 对象内，控制环图中央的文字显示。

| 配置项  | 类型    | 说明                                                                                              |
| ------- | ------- | ------------------------------------------------------------------------------------------------- |
| `show`  | Boolean | 是否显示中央文字                                                                                  |
| `name`  | Object  | 名称标签。含 `textStyle`（Object：`fontFamily`、`color`、`fontSize`）                             |
| `value` | Object  | 数值标签。含 `format`（如 `'percent'`）、`textStyle`（Object：`fontFamily`、`color`、`fontSize`） |

## seriesStyle 配置

> `seriesStyle` 放在 `mIdOption` 对象内，控制百分比环图的显示方式。

| 配置项           | 类型   | 说明                                                     |
| ---------------- | ------ | -------------------------------------------------------- |
| `background`     | String | 背景样式。如 `'style1'`                                  |
| `backLayerColor` | String | 底层环颜色。如 `'#a0a0a0'`                               |
| `radius`         | Array  | 环的内外半径。如 `['65%', '75%']`，[内半径, 外半径]      |
| `center`         | Array  | 圆心位置。如 `['50%', '50%']`                            |
| `processBar`     | Object | 进度条样式。详见下方 [processBar 配置](#processbar-配置) |

## processBar 配置

> `processBar` 放在 `seriesStyle` 对象内，控制进度条的显示方式。

| 配置项       | 类型   | 说明                                                                |
| ------------ | ------ | ------------------------------------------------------------------- |
| `background` | String | 进度条背景色。如 `'rgba(211, 211, 211, 0.5)'`                       |
| `itemStyle`  | Object | 进度条项样式。含 `borderRadius`（如 `['50%', '50%']` 表示圆形端点） |

## 完整 mIdOption 示例

> 完整的官方示例请查看上方 [基础用法](#基础用法) 中的 `mIdOption`。以下是精简版常用配置：

```javascript
const mIdOption = {
  tooltip: { show: false },
  legend: { show: false },
  color: ['rgba(26, 235, 235, 1)'],
  gradientColor: [['rgba(24, 144, 255, 1)', 'rgba(26, 235, 235, 1)']],
  centerTitle: {
    show: true,
    name: {
      textStyle: {
        fontFamily: 'Microsoft YaHei',
        color: 'rgba(141, 141, 141, 0.7)',
        fontSize: 12
      }
    },
    value: {
      format: 'percent',
      textStyle: {
        fontFamily: 'Microsoft YaHei',
        color: 'rgb(141, 141, 141)',
        fontSize: 22
      }
    }
  },
  seriesStyle: {
    background: 'style1',
    backLayerColor: '#a0a0a0',
    radius: ['65%', '75%'],
    center: ['50%', '50%'],
    processBar: {
      background: 'rgba(211, 211, 211, 0.5)',
      itemStyle: {
        borderRadius: ['50%', '50%']
      }
    }
  }
};
```

## 深色背景适配

在大屏可视化（深色背景）场景下使用百分比环图时，需要对以下配置项做针对性的暗色适配：

| 配置项                              | 浅色背景                                               | 深色背景（大屏）                                     | 说明                     |
| ----------------------------------- | ------------------------------------------------------ | ---------------------------------------------------- | ------------------------ |
| `color`                             | `['rgba(26, 235, 235, 1)']`                            | `['rgba(0, 191, 255, 1)']`                           | 使用高亮色               |
| `gradientColor`                     | `[['rgba(24, 144, 255, 1)', 'rgba(26, 235, 235, 1)']]` | `[['rgba(0, 100, 255, 1)', 'rgba(0, 255, 255, 1)']]` | 渐变色使用高亮色         |
| `centerTitle.name.textStyle.color`  | `'rgba(141, 141, 141, 0.7)'`                           | `'rgba(255, 255, 255, 0.6)'`                         | 名称标签需改为亮色       |
| `centerTitle.value.textStyle.color` | `'rgb(141, 141, 141)'`                                 | `'#fff'`                                             | 数值标签需改为亮色       |
| `seriesStyle.backLayerColor`        | `'#a0a0a0'`                                            | `'rgba(255, 255, 255, 0.1)'`                         | 底层环颜色改为半透明白色 |
| `seriesStyle.processBar.background` | `'rgba(211, 211, 211, 0.5)'`                           | `'rgba(255, 255, 255, 0.1)'`                         | 进度条背景改为半透明白色 |

### 深色大屏完整配置示例

```javascript
const progressOption = {
  tooltip: { show: false },
  legend: { show: false },
  color: ['rgba(0, 191, 255, 1)'],
  gradientColor: [['rgba(0, 100, 255, 1)', 'rgba(0, 255, 255, 1)']],
  centerTitle: {
    show: true,
    name: {
      textStyle: {
        fontFamily: 'Microsoft YaHei',
        color: 'rgba(255, 255, 255, 0.6)',
        fontSize: 12
      }
    },
    value: {
      format: 'percent',
      textStyle: {
        fontFamily: 'Microsoft YaHei',
        color: '#fff',
        fontSize: 22
      }
    }
  },
  seriesStyle: {
    background: 'style1',
    backLayerColor: 'rgba(255, 255, 255, 0.1)',
    radius: ['65%', '75%'],
    center: ['50%', '50%'],
    processBar: {
      background: 'rgba(255, 255, 255, 0.1)',
      itemStyle: {
        borderRadius: ['50%', '50%']
      }
    }
  }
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
<lc-progress
  ref="myProgress"
  type="basicProgress"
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
      this.$refs.myProgress.refresh();
    }
  }
};
</script>
```

## 数据格式

```javascript
const data = [{ name: '单位', value: 50 }];
const encode = { name: 'name', value: 'value' };
```

## 常见问题

### 1. 百分比环图显示为空白

**表现**：卡片标题可见，但图表区域完全空白，浏览器控制台无报错。

**原因**：通常是图表容器 `.lcharts` 没有有效的像素尺寸，导致 ECharts 无法创建画布。

**解决**：

**①** 确保使用 `.chart-wrapper` 包裹图表并设置固定高度，并在非 scoped `<style>` 中设置 `.lcharts` 宽高：

```html
<div class="chart-wrapper">
  <lc-progress ... />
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

### 2. 深色背景下百分比环图和文字不可见

**原因**：默认中央文字、底层环等颜色为灰色，在深色背景上对比度不足。

**解决**：参考上方 [深色背景适配](#深色背景适配) 章节，将各配置项颜色调整为亮色。

### 3. 中央文字不显示

**原因**：`centerTitle.show` 未设置为 `true`。

**解决**：在 `mIdOption` 中开启中央文字：

```javascript
centerTitle: {
  show: true,
  name: {
    textStyle: { color: 'rgba(141, 141, 141, 0.7)', fontSize: 12 }
  },
  value: {
    format: 'percent',
    textStyle: { color: 'rgb(141, 141, 141)', fontSize: 22 }
  }
}
```

### 4. 数值显示为原始数字而非百分比

**原因**：`centerTitle.value.format` 未设置为 `'percent'`。

**解决**：设置数值格式为百分比：

```javascript
centerTitle: {
  value: {
    format: 'percent'; // 50 显示为 50%
  }
}
```

### 5. 环形大小或位置不对

**原因**：`seriesStyle.radius` 或 `seriesStyle.center` 未正确设置。

**解决**：调整环形半径和圆心位置：

```javascript
seriesStyle: {
  radius: ['65%', '75%'],  // [内半径, 外半径]
  center: ['50%', '50%']   // [x, y] 圆心位置
}
```
