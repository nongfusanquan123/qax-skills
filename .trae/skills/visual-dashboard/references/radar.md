# 雷达图 `<lc-radar />`

雷达图通过从中心向外辐射的多个坐标轴展示多维度数据，形似蜘蛛网，适合对比多个维度之间的平衡性和优劣势。

## type 值

| type 值       | 说明             |
| ------------- | ---------------- |
| `basicRadar`  | 多维度数据展示   |

## Props 基础选项

| 属性        | 类型           | 必填 | 默认值                             | 说明                                                                                                                         |
| ----------- | -------------- | ---- | ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `type`      | String         | 否   | `"basicRadar"`                     | 图表布局分类。可选值：`basicRadar`                                                                                           |
| `data`      | Array / String | 是   | `[]`                               | 图表数据数组，或 FData 的 view 名                                                                                            |
| `encode`    | Object         | 是   | `{ name: 'name', value: 'value' }` | 数据字段映射。含 `name`（名称维度）、`value`（数值维度）。单组数据可用字符串，多组数据需写为数组形式如 `['value1','value2']`。另支持 `keyMap`（别名映射如 `{ 'value': '数值名' }`） |
| `mIdOption` | Object         | 否   | `{}`                               | 视觉和交互配置，详见下方 [mIdOption 高级选项](#midoption-高级选项)                                                           |
| `color`     | Array          | 否   | 内置颜色序列                       | 自定义颜色数组，超出则循环读取                                                                                               |

## mIdOption 高级选项

> 以下配置项均放在 `mIdOption` 对象内。可参考 ECharts 对应配置项进行扩展。

| 配置项          | 类型   | 说明                                                                                         |
| --------------- | ------ | -------------------------------------------------------------------------------------------- |
| `tooltip`       | Object | 提示框样式                                                                                   |
| `seriesStyle`   | Object | 图表显示方式                                                                                 |
| `gradientColor` | Array  | 数据块渐变效果。二维数组如 `[['#FF0', '#F0F'], ...]`。仅影响数据块显示，装饰等颜色仍需用 `color` |
| `radar`         | Object | 雷达图坐标系配置                                                                             |

## 完整示例

```vue
<template>
  <lc-radar
    type="basicRadar"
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
        value: ['value']
      },
      data: [
        { name: '威胁', value: 800 },
        { name: '通过', value: 1000 },
        { name: '已完成', value: 100 },
        { name: '处置', value: 700 },
        { name: '预警', value: 200 }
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
        gradientColor: [
          ['rgba(24, 144, 255, 0.3)', 'rgba(108, 184, 255, 1)']
        ],
        seriesStyle: {
          backgroundItemsColor: 'rgba(21, 118, 210, 0.2)',
          lineShow: true,
          lineWidth: 2,
          lineColor: 'rgba(150, 201, 255, 1)',
          label: {
            show: false,
            fontFamily: 'Microsoft YaHei',
            color: '#D3D3D3',
            fontSize: 12,
            textFormatter: 'none',
            position: 'inside'
          }
        },
        radar: {
          shape: 'circle',
          axisName: {
            show: true,
            fontFamily: 'Microsoft YaHei',
            fontSize: 12,
            color: '#666666'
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
<lc-radar
  ref="myRadar"
  type="basicRadar"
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
      this.$refs.myRadar.refresh();
    }
  }
};
</script>
```

## 数据格式

```javascript
const data = [
  { name: '威胁', value: 800 },
  { name: '通过', value: 1000 },
  { name: '已完成', value: 100 },
  { name: '处置', value: 700 },
  { name: '预警', value: 200 }
];
const encode = { name: 'name', value: ['value'] };
```
