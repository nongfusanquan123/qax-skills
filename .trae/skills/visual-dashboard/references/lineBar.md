# 折柱混合图 `<lc-lineBar />`

折柱混合图将折线图和柱状图组合在一起，适合同时展示趋势变化和分类对比。常用于对比不同量纲或不同类型的数据。

## type 值

| type 值        | 说明              |
| -------------- | ----------------- |
| `basicLineBar` | 折线+柱状混合展示 |

## Props 基础选项

| 属性            | 类型           | 必填 | 默认值                        | 说明                                                                                                                  |
| --------------- | -------------- | ---- | ----------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `type`          | String         | 否   | `"basicLineBar"`              | 图表子类型：`basicLineBar`。可缺省，默认为 `basicLineBar`                                                             |
| `data`          | Array / String | 是   | `[]`                          | 图表数据数组，或 FData 的 view 名                                                                                     |
| `encode`        | Object         | 是   | `{ name: 'name', value: [] }` | 数据字段映射。含 `name`（名称维度）、`value`（数值维度数组）、`lineValue`（折线维度数组）、`barValue`（柱状维度数组） |
| `mIdOption`     | Object         | 否   | `{}`                          | 视觉和交互配置，详见下方 [mIdOption 高级选项](#midoption-高级选项)                                                    |
| `color`         | Array          | 否   | 内置颜色序列                  | 自定义颜色数组，超出则循环读取                                                                                        |
| `gradientColor` | Array          | 否   | `[]`                          | 渐变颜色数组                                                                                                          |

## 基础用法

> **官方示例**来自 [LCharts 折柱混合图基础用法](https://vis.qianxin-inc.cn/f/v2-l-charts/type/lineBar/)。

```vue
<template>
  <lc-lineBar
    type="basicLineBar"
    :data="data"
    :encode="encode"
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
        value: ['主机安全', '网络安全'],
        lineValue: ['主机安全'],
        barValue: ['网络安全']
      },
      data: [
        {
          name: '2015',
          主机安全: 80,
          网络安全: 20
        },
        {
          name: '2016',
          主机安全: 100,
          网络安全: 30
        },
        {
          name: '2017',
          主机安全: 10,
          网络安全: 50
        },
        {
          name: '2018',
          主机安全: 70,
          网络安全: 45
        },
        {
          name: '2019',
          主机安全: 20,
          网络安全: 60
        },
        {
          name: '2020',
          主机安全: 60,
          网络安全: 15
        }
      ],
      mIdOption: {
        grid: {
          left: 50,
          top: 40,
          right: 50,
          bottom: 50
        },
        gradientColor: [],
        xAxis: {
          show: true,
          nameGap: 15,
          axisLine: {
            show: true,
            lineStyle: {
              color: 'rgba(198, 198, 198, 1)'
            }
          },
          axisLabel: {
            show: true,
            color: 'rgba(141, 141, 141, 0.7)',
            fontSize: 12,
            fontFamily: 'Microsoft YaHei'
          },
          splitArea: {
            show: false,
            areaStyle: {
              color: ['rgba(135,206,250,0.5)', 'rgba(135,206,250,0)']
            }
          },
          axisTick: {
            show: false,
            lineStyle: {
              color: '#D3D3D3'
            }
          },
          splitLine: {
            show: false,
            lineStyle: {
              color: 'rgba(211, 211, 211, 0.5)',
              type: 'dashed'
            }
          },
          showName: false,
          nameTextStyle: {
            fontFamily: 'Microsoft YaHei',
            color: '#D3D3D3',
            fontSize: 12
          },
          nameLocation: 'end',
          name: ''
        },
        yAxis: [
          {
            type: 'value',
            labelFormat: 'none',
            axisLine: { show: false },
            axisTick: { show: false },
            splitArea: { show: false },
            splitLine: {
              show: true,
              lineStyle: {
                opacity: 0.2,
                color: 'rgba(112, 112, 112, 1)',
                type: 'dashed'
              }
            },
            show: true,
            axisLabel: {
              show: true,
              valueFormat: 'none',
              fontFamily: 'Microsoft YaHei',
              color: 'rgba(141, 141, 141, 0.7)',
              fontSize: 12,
              rotate: 0
            },
            showName: false,
            nameTextStyle: {
              fontFamily: 'Microsoft YaHei',
              color: '#D3D3D3',
              fontSize: 12
            },
            nameLocation: 'end',
            name: ''
          },
          {
            type: 'value',
            labelFormat: 'none',
            axisLine: { show: false },
            axisTick: { show: false },
            splitArea: { show: false },
            splitLine: { show: false },
            show: true,
            axisLabel: {
              show: true,
              valueFormat: 'none',
              fontFamily: 'Microsoft YaHei',
              color: 'rgba(141, 141, 141, 0.7)',
              fontSize: 12,
              rotate: 0
            },
            showName: false,
            nameTextStyle: {
              fontFamily: 'Microsoft YaHei',
              color: '#D3D3D3',
              fontSize: 12
            },
            nameLocation: 'start',
            position: 'right',
            name: ' '
          }
        ],
        legend: {
          show: true,
          fontFamily: 'VUI-LCD',
          fontSize: 18,
          color: '#D3D3D3',
          position: ['right', 'top', 'horizontal'],
          itemHeight: 10,
          itemWidth: 10,
          lineFeed: false,
          showName: true,
          showValue: false,
          showPercentage: false,
          nameSize: 18,
          valueSize: 18,
          percentageSize: 18,
          valueColor: '#D3D3D3',
          nameColor: '#D3D3D3',
          percentageColor: '#D3D3D3',
          nameFontFamily: 'VUI-LCD',
          valueFontFamily: 'VUI-LCD',
          percentFontFamily: 'VUI-LCD',
          nameSpaceWidth: 30,
          valueSpaceWidth: 30,
          percentageSpaceWidth: 30,
          nameAlign: 'center',
          valueAlign: 'center',
          percentageAlign: 'center',
          textStyle: {
            fontFamily: 'Microsoft YaHei',
            color: '#666666',
            fontSize: 12
          },
          justifyContent: false,
          top: 4,
          right: 40,
          type: 'plain'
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
            color: '#D3D3D3'
          },
          borderColor: '#333333',
          borderWidth: 1,
          backgroundColor: '#323232',
          titleStyle: {
            color: 'rgb(211, 211, 211)'
          }
        },
        seriesStyle: {
          line: {
            yAxisIndex: 1,
            markLine: {
              show: false,
              label: {
                show: true,
                fontFamily: 'Microsoft YaHei',
                fontSize: 12,
                color: '#D3D3D3',
                position: 'middle'
              },
              lineStyle: {
                type: 'solid',
                color: '#D3D3D3'
              },
              type: 'average'
            },
            symbol: 'circle',
            symbolSize: 1,
            showSymbol: 'all',
            smooth: false,
            areaStyle: {
              show: false,
              gradient: true
            },
            label: {
              show: false,
              fontFamily: 'Microsoft YaHei',
              color: '#D3D3D3',
              fontSize: 12,
              textFormatter: 'none',
              position: 'inside'
            },
            color: ['rgb(26, 235, 235)'],
            lineStyle: {
              width: 2
            },
            emphasis: {
              show: false
            }
          },
          bar: {
            yAxisIndex: 0,
            markLine: {
              show: false,
              label: {
                show: true,
                fontFamily: 'Microsoft YaHei',
                fontSize: 12,
                color: 'rgb(255, 255, 255)',
                position: 'middle',
                formatter: '请输入内容'
              },
              lineStyle: {
                type: 'dashed',
                color: 'rgb(211, 211, 211)',
                dashArray: [5, 2],
                width: 1
              },
              symbol: ['none', 'none'],
              type: 'average'
            },
            barWidth: 10,
            decorate: {
              show: false,
              type: 'rect',
              color: 'auto',
              offset: 'auto',
              size: 'auto'
            },
            highLightData: {
              show: false,
              type: 'max',
              color: '#FF4038'
            },
            label: {
              show: false,
              fontFamily: 'Microsoft YaHei',
              color: '#D3D3D3',
              fontSize: 12,
              textFormatter: 'none',
              position: 'top',
              offset: [0, 0],
              textStyle: {
                color: '#D3D3D3'
              }
            },
            itemStyle: {
              roundingTopBar: false,
              plaid: {
                show: false
              }
            },
            barGap: '4%',
            color: ['rgb(24, 144, 255)'],
            showBackground: false
          }
        },
        color: ['#1890ff', 'rgb(26, 235, 235)'],
        chartsAnimation: {
          switchDelay: 1000,
          show: false,
          immediately: true,
          modes: {
            move: {
              show: true,
              limitMoveNum: 5
            }
          }
        },
        dataZoom: {
          show: false,
          dataBackgroundColor: 'rgba(0,0,0,0)',
          borderRadius: 0,
          bottom: 6,
          handleSize: '100%',
          handleColor: 'rgba(2, 93, 144, 1)',
          handleStyle: {
            borderColor: 'rgba(36, 176, 255, 1)',
            borderWidth: 1
          },
          moveHandleSize: 0,
          height: 14,
          backgroundColor: '#172A31',
          fillerColor: 'rgba(0, 65, 89, 0.3)',
          textStyle: {
            fontFamily: 'Microsoft YaHei',
            fontSize: 12,
            color: 'rgba(255, 255, 255, 0.7)'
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
> - `type` 可缺省，默认为 `basicLineBar`（折柱混合图）
> - `encode` 需映射 `name`、`value`（全部数值维度数组）、`lineValue`（折线维度数组）、`barValue`（柱状维度数组）
> - `data` 中每条数据的 key 对应 `encode` 中的维度名（如 `主机安全`、`网络安全`）
> - `mIdOption` 包含所有视觉/交互配置，分为 `grid`、`xAxis`、`yAxis`（数组，支持双 Y 轴）、`legend`、`tooltip`、`seriesStyle`（含 `line` 和 `bar`）、`color`、`chartsAnimation`、`dataZoom`
> - `yAxis` 为数组，通常含两个 Y 轴：左侧（柱状）和右侧（折线），通过 `seriesStyle.line.yAxisIndex` 和 `seriesStyle.bar.yAxisIndex` 分别指定
> - `seriesStyle.line` 控制折线样式，含 `yAxisIndex`、`symbol`、`symbolSize`、`smooth`、`areaStyle`、`lineStyle` 等
> - `seriesStyle.bar` 控制柱状样式，含 `yAxisIndex`、`barWidth`、`itemStyle`、`barGap`、`showBackground` 等

## mIdOption 高级选项

> 以下配置项均放在 `mIdOption` 对象内。可参考 ECharts 对应配置项进行扩展。

| 配置项            | 类型   | 说明                                                                           |
| ----------------- | ------ | ------------------------------------------------------------------------------ |
| `grid`            | Object | 网格布局。含 `left`、`top`、`right`、`bottom`                                  |
| `gradientColor`   | Array  | 渐变颜色数组                                                                   |
| `xAxis`           | Object | X 轴配置。详见下方 [xAxis 配置](#xaxis-配置)                                   |
| `yAxis`           | Array  | Y 轴配置数组（支持双 Y 轴）。详见下方 [yAxis 配置](#yaxis-配置)                |
| `legend`          | Object | 图例配置                                                                       |
| `tooltip`         | Object | 提示框配置                                                                     |
| `seriesStyle`     | Object | 系列样式（含 `line` 和 `bar`）。详见下方 [seriesStyle 配置](#seriesstyle-配置) |
| `color`           | Array  | 颜色序列                                                                       |
| `chartsAnimation` | Object | 动画配置。含 `show`、`switchDelay`、`immediately`、`modes`                     |
| `dataZoom`        | Object | 数据缩放配置。含 `show`、`height`、`backgroundColor`、`fillerColor` 等         |

## xAxis 配置

> `xAxis` 放在 `mIdOption` 对象内，控制 X 轴的显示方式。

| 配置项          | 类型    | 说明                                                 |
| --------------- | ------- | ---------------------------------------------------- |
| `show`          | Boolean | 是否显示 X 轴                                        |
| `nameGap`       | Number  | 轴名称与轴线距离                                     |
| `axisLine`      | Object  | 轴线样式。含 `show`、`lineStyle`（`color`）          |
| `axisLabel`     | Object  | 轴标签。含 `show`、`color`、`fontSize`、`fontFamily` |
| `axisTick`      | Object  | 轴刻度。含 `show`、`lineStyle`                       |
| `splitLine`     | Object  | 分割线。含 `show`、`lineStyle`（`color`、`type`）    |
| `splitArea`     | Object  | 分割区域。含 `show`、`areaStyle`                     |
| `showName`      | Boolean | 是否显示轴名称                                       |
| `nameTextStyle` | Object  | 轴名称文字样式                                       |
| `nameLocation`  | String  | 轴名称位置。如 `'end'`                               |
| `name`          | String  | 轴名称文本                                           |

## yAxis 配置

> `yAxis` 为数组，通常含两个 Y 轴配置对象。第一个为左侧 Y 轴（柱状），第二个为右侧 Y 轴（折线）。

| 配置项          | 类型    | 说明                                                                          |
| --------------- | ------- | ----------------------------------------------------------------------------- |
| `type`          | String  | 轴类型。如 `'value'`                                                          |
| `labelFormat`   | String  | 标签格式化。如 `'none'`                                                       |
| `position`      | String  | 轴位置。如 `'right'`（右侧 Y 轴）                                             |
| `show`          | Boolean | 是否显示                                                                      |
| `axisLine`      | Object  | 轴线样式。含 `show`                                                           |
| `axisTick`      | Object  | 轴刻度。含 `show`                                                             |
| `splitLine`     | Object  | 分割线。含 `show`、`lineStyle`（`opacity`、`color`、`type`）                  |
| `axisLabel`     | Object  | 轴标签。含 `show`、`valueFormat`、`fontFamily`、`color`、`fontSize`、`rotate` |
| `showName`      | Boolean | 是否显示轴名称                                                                |
| `nameTextStyle` | Object  | 轴名称文字样式                                                                |
| `nameLocation`  | String  | 轴名称位置                                                                    |
| `name`          | String  | 轴名称文本                                                                    |

## seriesStyle 配置

> `seriesStyle` 放在 `mIdOption` 对象内，分别控制折线和柱状的显示方式。

| 配置项 | 类型   | 说明                                                              |
| ------ | ------ | ----------------------------------------------------------------- |
| `line` | Object | 折线样式。详见下方 [seriesStyle.line 配置](#seriesstyleline-配置) |
| `bar`  | Object | 柱状样式。详见下方 [seriesStyle.bar 配置](#seriesstylebar-配置)   |

### seriesStyle.line 配置

| 配置项       | 类型    | 说明                                                                                |
| ------------ | ------- | ----------------------------------------------------------------------------------- |
| `yAxisIndex` | Number  | 使用的 Y 轴索引。如 `1`（右侧 Y 轴）                                                |
| `symbol`     | String  | 数据点形状。如 `'circle'`                                                           |
| `symbolSize` | Number  | 数据点大小。如 `1`                                                                  |
| `showSymbol` | String  | 显示策略。如 `'all'`                                                                |
| `smooth`     | Boolean | 是否平滑曲线                                                                        |
| `areaStyle`  | Object  | 面积样式。含 `show`、`gradient`                                                     |
| `lineStyle`  | Object  | 线样式。含 `width`                                                                  |
| `label`      | Object  | 数据标签。含 `show`、`fontFamily`、`color`、`fontSize`、`textFormatter`、`position` |
| `markLine`   | Object  | 标线。含 `show`、`label`、`lineStyle`、`type`                                       |
| `color`      | Array   | 折线颜色。如 `['rgb(26, 235, 235)']`                                                |
| `emphasis`   | Object  | 高亮样式。含 `show`                                                                 |

### seriesStyle.bar 配置

| 配置项           | 类型    | 说明                                                                                |
| ---------------- | ------- | ----------------------------------------------------------------------------------- |
| `yAxisIndex`     | Number  | 使用的 Y 轴索引。如 `0`（左侧 Y 轴）                                                |
| `barWidth`       | Number  | 柱宽。如 `10`                                                                       |
| `barGap`         | String  | 柱间距。如 `'4%'`                                                                   |
| `itemStyle`      | Object  | 柱项样式。含 `roundingTopBar`、`plaid`                                              |
| `label`          | Object  | 数据标签。含 `show`、`fontFamily`、`color`、`fontSize`、`textFormatter`、`position` |
| `markLine`       | Object  | 标线。含 `show`、`label`、`lineStyle`、`symbol`、`type`                             |
| `decorate`       | Object  | 装饰。含 `show`、`type`、`color`、`offset`、`size`                                  |
| `highLightData`  | Object  | 高亮数据。含 `show`、`type`、`color`                                                |
| `showBackground` | Boolean | 是否显示柱背景                                                                      |
| `color`          | Array   | 柱颜色。如 `['rgb(24, 144, 255)']`                                                  |

## 完整 mIdOption 示例

> 完整的官方示例请查看上方 [基础用法](#基础用法) 中的 `mIdOption`。以下是精简版常用配置：

```javascript
const mIdOption = {
  grid: {
    left: 50,
    top: 40,
    right: 50,
    bottom: 50
  },
  xAxis: {
    show: true,
    axisLine: { show: true, lineStyle: { color: 'rgba(198, 198, 198, 1)' } },
    axisLabel: { show: true, color: 'rgba(141, 141, 141, 0.7)', fontSize: 12 },
    splitLine: { show: false }
  },
  yAxis: [
    {
      type: 'value',
      show: true,
      splitLine: {
        show: true,
        lineStyle: {
          color: 'rgba(112, 112, 112, 1)',
          type: 'dashed',
          opacity: 0.2
        }
      },
      axisLabel: { show: true, color: 'rgba(141, 141, 141, 0.7)', fontSize: 12 }
    },
    {
      type: 'value',
      show: true,
      position: 'right',
      splitLine: { show: false },
      axisLabel: { show: true, color: 'rgba(141, 141, 141, 0.7)', fontSize: 12 }
    }
  ],
  legend: { show: true },
  tooltip: { show: true },
  seriesStyle: {
    line: {
      yAxisIndex: 1,
      symbol: 'circle',
      symbolSize: 1,
      smooth: false,
      lineStyle: { width: 2 },
      areaStyle: { show: false }
    },
    bar: {
      yAxisIndex: 0,
      barWidth: 10,
      barGap: '4%',
      itemStyle: { roundingTopBar: false },
      showBackground: false
    }
  },
  color: ['#1890ff', 'rgb(26, 235, 235)']
};
```

## 深色背景适配

在大屏可视化（深色背景）场景下使用折柱混合图时，需要对以下配置项做针对性的暗色适配：

| 配置项                              | 浅色背景                           | 深色背景（大屏）             | 说明               |
| ----------------------------------- | ---------------------------------- | ---------------------------- | ------------------ |
| `xAxis.axisLine.lineStyle.color`    | `'rgba(198, 198, 198, 1)'`         | `'rgba(255, 255, 255, 0.3)'` | X 轴线改为亮色     |
| `xAxis.axisLabel.color`             | `'rgba(141, 141, 141, 0.7)'`       | `'rgba(255, 255, 255, 0.7)'` | X 轴标签改为亮色   |
| `yAxis[].axisLabel.color`           | `'rgba(141, 141, 141, 0.7)'`       | `'rgba(255, 255, 255, 0.7)'` | Y 轴标签改为亮色   |
| `yAxis[].splitLine.lineStyle.color` | `'rgba(112, 112, 112, 1)'`         | `'rgba(255, 255, 255, 0.2)'` | 分割线改为亮色     |
| `tooltip.backgroundColor`           | `'#323232'`                        | `'rgba(0, 0, 0, 0.6)'`       | 提示框背景半透明   |
| `tooltip.textStyle.color`           | `'#D3D3D3'`                        | `'#fff'`                     | 提示框文字改为亮色 |
| `legend.textStyle.color`            | `'#666666'`                        | `'rgba(255, 255, 255, 0.8)'` | 图例文字改为亮色   |
| `color`                             | `['#1890ff', 'rgb(26, 235, 235)']` | `['#00BFFF', '#1aebeb']`     | 使用高亮色         |

### 深色大屏完整配置示例

```javascript
const lineBarOption = {
  grid: {
    left: 50,
    top: 40,
    right: 50,
    bottom: 50
  },
  xAxis: {
    show: true,
    axisLine: {
      show: true,
      lineStyle: { color: 'rgba(255, 255, 255, 0.3)' }
    },
    axisLabel: {
      show: true,
      color: 'rgba(255, 255, 255, 0.7)',
      fontSize: 12,
      fontFamily: 'Microsoft YaHei'
    },
    splitLine: { show: false }
  },
  yAxis: [
    {
      type: 'value',
      show: true,
      splitLine: {
        show: true,
        lineStyle: {
          color: 'rgba(255, 255, 255, 0.2)',
          type: 'dashed',
          opacity: 0.2
        }
      },
      axisLabel: {
        show: true,
        color: 'rgba(255, 255, 255, 0.7)',
        fontSize: 12
      }
    },
    {
      type: 'value',
      show: true,
      position: 'right',
      splitLine: { show: false },
      axisLabel: {
        show: true,
        color: 'rgba(255, 255, 255, 0.7)',
        fontSize: 12
      }
    }
  ],
  legend: {
    show: true,
    textStyle: {
      color: 'rgba(255, 255, 255, 0.8)',
      fontSize: 12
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
  seriesStyle: {
    line: {
      yAxisIndex: 1,
      symbol: 'circle',
      symbolSize: 1,
      smooth: false,
      lineStyle: { width: 2 },
      areaStyle: { show: false }
    },
    bar: {
      yAxisIndex: 0,
      barWidth: 10,
      barGap: '4%',
      itemStyle: { roundingTopBar: false },
      showBackground: false
    }
  },
  color: ['#00BFFF', '#1aebeb']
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
<lc-lineBar
  ref="myLineBar"
  type="basicLineBar"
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
      this.$refs.myLineBar.refresh();
    }
  }
};
</script>
```

## 数据格式

```javascript
const data = [
  { name: '2015', 主机安全: 80, 网络安全: 20 },
  { name: '2016', 主机安全: 100, 网络安全: 30 },
  { name: '2017', 主机安全: 10, 网络安全: 50 },
  { name: '2018', 主机安全: 70, 网络安全: 45 },
  { name: '2019', 主机安全: 20, 网络安全: 60 },
  { name: '2020', 主机安全: 60, 网络安全: 15 }
];
const encode = {
  name: 'name',
  value: ['主机安全', '网络安全'],
  lineValue: ['主机安全'],
  barValue: ['网络安全']
};
```

## 常见问题

### 1. 折柱混合图显示为空白

**表现**：卡片标题可见，但图表区域完全空白，浏览器控制台无报错。

**原因**：通常是图表容器 `.lcharts` 没有有效的像素尺寸，导致 ECharts 无法创建画布。

**解决**：

**①** 确保使用 `.chart-wrapper` 包裹图表并设置固定高度，并在非 scoped `<style>` 中设置 `.lcharts` 宽高：

```html
<div class="chart-wrapper">
  <lc-lineBar ... />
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

### 2. 深色背景下图表和文字不可见

**原因**：默认轴线、标签、分割线等颜色为灰色，在深色背景上对比度不足。

**解决**：参考上方 [深色背景适配](#深色背景适配) 章节，将各配置项颜色调整为亮色。

### 3. 折线和柱状使用了相同的 Y 轴

**原因**：`seriesStyle.line.yAxisIndex` 和 `seriesStyle.bar.yAxisIndex` 设置相同。

**解决**：确保折线和柱状分别使用不同的 Y 轴：

```javascript
seriesStyle: {
  line: { yAxisIndex: 1 },  // 右侧 Y 轴
  bar: { yAxisIndex: 0 }    // 左侧 Y 轴
}
```

### 4. 数据维度未正确分配为折线或柱状

**原因**：`encode` 中缺少 `lineValue` 或 `barValue`。

**解决**：在 `encode` 中明确指定哪些维度显示为折线，哪些显示为柱状：

```javascript
encode: {
  name: 'name',
  value: ['主机安全', '网络安全'],     // 全部数值维度
  lineValue: ['主机安全'],              // 折线维度
  barValue: ['网络安全']                // 柱状维度
}
```

### 5. 右侧 Y 轴不显示

**原因**：`yAxis` 数组中缺少第二个 Y 轴配置，或第二个 Y 轴的 `position` 未设置为 `'right'`。

**解决**：在 `yAxis` 中添加右侧 Y 轴配置：

```javascript
yAxis: [
  { type: 'value', show: true }, // 左侧 Y 轴
  { type: 'value', show: true, position: 'right' } // 右侧 Y 轴
];
```
