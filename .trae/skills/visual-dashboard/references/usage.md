# 使用方法

所有图表使用 `<lc-xxx />` 标签，通过三个核心属性驱动：

| 属性 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `type` | String | 是 | 图表子类型，如 `basicLine`、`verticalBar`、`basicPie` |
| `data` | Array | 是 | 图表数据 |
| `encode` | Object | 是 | 数据字段映射，指定 name/value 对应的字段名 |
| `mIdOption` | Object | 否 | 视觉和交互配置（标题、颜色、图例等） |

## 基础示例

```vue
<template>
  <div>
    <lc-line
      type="basicLine"
      :data="lineData"
      :encode="lineEncode"
      :mIdOption="lineOption"
    />

    <lc-bar
      type="verticalBar"
      :data="barData"
      :encode="barEncode"
      :mIdOption="barOption"
    />

    <lc-pie
      type="basicPie"
      :data="pieData"
      :encode="pieEncode"
      :mIdOption="pieOption"
    />
  </div>
</template>

<script>
export default {
  data() {
    return {
      lineData: [
        { name: '1月', value: 120 },
        { name: '2月', value: 200 },
        { name: '3月', value: 150 },
        { name: '4月', value: 80 },
        { name: '5月', value: 70 },
        { name: '6月', value: 110 }
      ],
      lineEncode: { name: 'name', value: 'value' },
      lineOption: { title: { text: '销售趋势' } },

      barData: [
        { name: '产品A', value: 120 },
        { name: '产品B', value: 200 },
        { name: '产品C', value: 150 },
        { name: '产品D', value: 80 }
      ],
      barEncode: { name: 'name', value: 'value' },
      barOption: { title: { text: '产品销量' } },

      pieData: [
        { name: '类别A', value: 30 },
        { name: '类别B', value: 25 },
        { name: '类别C', value: 20 },
        { name: '类别D', value: 25 }
      ],
      pieEncode: { name: 'name', value: 'value' },
      pieOption: { title: { text: '市场份额' } }
    }
  }
}
</script>
```

## 多系列数据

当图表需要展示多组数据时，`encode.value` 使用数组形式：

```javascript
const multiData = [
  { name: '1月', 线上: 120, 线下: 80, 第三方: 60 },
  { name: '2月', 线上: 200, 线下: 120, 第三方: 90 }
]
const multiEncode = { name: 'name', value: ['线上', '线下', '第三方'] }
```

## 动态数据更新

```javascript
this.lineData = [
  { name: '1月', value: 150 },
  { name: '2月', value: 180 }
]

this.lineOption = { title: { text: '最新销售趋势' } }
```

## 事件处理

```vue
<lc-line
  type="basicLine"
  :data="lineData"
  :encode="lineEncode"
  @click="handleChartClick"
/>
```
