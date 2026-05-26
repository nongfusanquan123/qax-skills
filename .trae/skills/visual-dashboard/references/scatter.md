# 散点图 `<lc-scatter />`

散点图通过点在直角坐标系中的位置展示两个变量之间的关系，常用于发现数据的相关性、分布模式和异常值。

## type 值

| type 值         | 说明         |
| --------------- | ------------ |
| `basicScatter`  | 散点数据展示 |

## Props 基础选项

| 属性        | 类型           | 必填 | 默认值                                             | 说明                                                                                                                         |
| ----------- | -------------- | ---- | -------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `type`      | String         | 否   | `"basicScatter"`                                   | 图表布局分类。可选值：`basicScatter`                                                                                         |
| `data`      | Array / String | 是   | `[]`                                               | 图表数据数组，或 FData 的 view 名                                                                                            |
| `encode`    | Object         | 是   | `{ name: 'name', value: 'value', group: 'group' }` | 数据字段映射。含 `name`（节点名称维度）、`value`（数值维度）、`group`（组维度）                                              |
| `mIdOption` | Object         | 否   | `{}`                                               | 视觉和交互配置，详见下方 [mIdOption 高级选项](#midoption-高级选项)                                                           |
| `color`     | Array          | 否   | 内置颜色序列                                       | 自定义颜色数组，超出则循环读取                                                                                               |

## mIdOption 高级选项

> 以下配置项均放在 `mIdOption` 对象内。可参考 ECharts 对应配置项进行扩展。

| 配置项         | 类型          | 说明                                               |
| -------------- | ------------- | -------------------------------------------------- |
| `xAxis`        | Object        | x 轴样式                                           |
| `yAxis`        | Object        | y 轴样式                                           |
| `legend`       | Object        | 图例样式                                           |
| `tooltip`      | Object        | 提示框样式                                         |
| `grid`         | Object / Array | 直角坐标系内绘图网格。一般指定视图边缘距离；双向风格中为 `[Object, Object]`。指定后不再自动计算坐标轴文字到边缘距离 |
| `seriesStyle`  | Object        | 图表显示方式                                       |

## 完整示例

```vue
<template>
  <lc-scatter
    type="basicScatter"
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
        value: 'value',
        group: 'group'
      },
      data: [
        { name: '2015', value: 80, group: '主机安全' },
        { name: '2015', value: 20, group: '网络安全' },
        { name: '2016', value: 100, group: '主机安全' },
        { name: '2016', value: 30, group: '网络安全' },
        { name: '2017', value: 10, group: '主机安全' },
        { name: '2017', value: 50, group: '网络安全' },
        { name: '2018', value: 70, group: '主机安全' },
        { name: '2018', value: 45, group: '网络安全' },
        { name: '2019', value: 20, group: '主机安全' },
        { name: '2019', value: 60, group: '网络安全' }
      ],
      mIdOption: {
        grid: {
          left: 50,
          top: 40,
          right: 40,
          bottom: 50
        },
        xAxis: {
          show: true,
          nameGap: 25,
          axisLine: {
            show: true,
            lineStyle: {
              color: '#C6C6C6'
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
          }
        },
        yAxis: {
          type: 'value',
          labelFormat: 'none',
          axisLine: {
            show: false,
            lineStyle: {
              color: '#C6C6C6'
            }
          },
          axisTick: {
            show: false,
            lineStyle: {
              color: '#D3D3D3'
            }
          },
          splitArea: {
            show: false,
            areaStyle: {
              color: ['rgba(135,206,250,0.5)', 'rgba(135,206,250,0)']
            }
          },
          splitLine: {
            show: true,
            lineStyle: {
              opacity: 0.2,
              color: '#707070',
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
            fontSize: 12,
            color: '#D3D3D3'
          },
          nameLocation: 'end',
          minInterval: 40
        },
        legend: {
          show: true,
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
            color: '#666666',
            fontSize: 12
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
        seriesStyle: {
          symbolSize: 10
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
<lc-scatter
  ref="myScatter"
  type="basicScatter"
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
      this.$refs.myScatter.refresh();
    }
  }
};
</script>
```

## 数据格式

```javascript
const data = [
  { name: '2015', value: 80, group: '主机安全' },
  { name: '2015', value: 20, group: '网络安全' },
  { name: '2016', value: 100, group: '主机安全' },
  { name: '2016', value: 30, group: '网络安全' }
];
const encode = { name: 'name', value: 'value', group: 'group' };
```
