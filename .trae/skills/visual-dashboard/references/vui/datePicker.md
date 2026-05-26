# 日期时间范围选择器 `<vui-date-picker />`

带快捷选项的日期时间范围选择器，设置 `type` 为 `datetimerange` 即可选择日期和时间范围，通过 `picker-options` 配置快捷选项。

## type 值

| type 值         | 说明               |
| --------------- | ------------------ |
| `datetimerange` | 日期和时间范围选择 |

## Props 基础选项

| 属性              | 类型    | 必填 | 默认值       | 说明                                                                                              |
| ----------------- | ------- | ---- | ------------ | ------------------------------------------------------------------------------------------------- |
| `v-model`         | String  | 是   | `-`          | 绑定值，可通过 value 获取日期选择                                                                 |
| `type`            | String  | 是   | `date`       | 显示类型，可选值：`year` / `month` / `date` / `week` / `datetime` / `datetimerange` / `daterange` |
| `placeholder`     | String  | 否   | `-`          | 占位内容                                                                                          |
| `align`           | String  | 否   | `left`       | 对齐方式，可选值：`left` / `center` / `right`                                                     |
| `:picker-options` | Object  | 否   | `{}`         | 当前时间日期选择器特有的选项，参考下表                                                            |
| `readonly`        | Boolean | 否   | `false`      | 完全只读                                                                                          |
| `editable`        | Boolean | 否   | `false`      | 时间是否可以编辑                                                                                  |
| `disabled`        | Boolean | 否   | `false`      | 禁用                                                                                              |
| `format`          | String  | 否   | `yyyy-MM-dd` | 输入框时间日期格式化，年 `yyyy`，月 `MM`，日 `dd`，小时 `HH`，分 `mm`，秒 `ss`                    |
| `value-format`    | String  | 否   | `-`          | 绑定值的格式，不指定则绑定值为 Date 对象，比 format 多加 `timestamp` 时间戳格式                   |
| `range-separator` | String  | 否   | `'-'`        | 选择范围时的分隔符                                                                                |
| `show-vertical`   | Boolean | 否   | `false`      | 显示竖版形式                                                                                      |
| `showCancelIcon`  | Boolean | 否   | `true`       | hover 是否显示清空输入框的 icon                                                                   |
| `popper-class`    | String  | 否   | `-`          | DateTimePicker 下拉框的类名                                                                       |
| `styles`          | Object  | 否   | `{}`         | 设置整体样式                                                                                      |
| `appendToBody`    | Boolean | 否   | `true`       | 弹出插入 body                                                                                     |
| `language`        | String  | 否   | `zh-CN`      | 设置国际化语言，可选值：`zh-CN`（中文）、`en`（英文）                                             |
| `default-value`   | Date    | 否   | `null`       | 选择器打开时默认显示的时间                                                                        |
| `parentNodeId`    | String  | 否   | `''`         | 设置父容器 DOM 节点 id，不能与 appendToBody 一起使用，优先级高于 appendToBody                     |
| `icon-type`       | String  | 否   | `Time`       | 输入框中的 icon 类型，同 Icon 组件                                                                |
| `m-id`            | Number  | 否   | `1`          | 风格 ID                                                                                           |
| `inputMid`        | Number  | 否   | `1`          | 输入框风格 ID                                                                                     |

## picker-options 选项

| 参数           | 类型                           | 说明                                            |
| -------------- | ------------------------------ | ----------------------------------------------- |
| `shortcuts`    | Array<{ text, onClick }>       | 设置快捷选项，需要传入 `{ text, onClick }` 对象 |
| `disabledDate` | Function                       | 设置禁用状态，参数为当前日期，要求返回 Boolean  |
| `onPick`       | Function({ maxDate, minDate }) | 选中日期后会执行的回调，只有当 daterange 才生效 |

## shortcuts 配置

| 参数      | 类型     | 说明                                                                                                            |
| --------- | -------- | --------------------------------------------------------------------------------------------------------------- |
| `text`    | String   | 快捷选项标题文本                                                                                                |
| `onClick` | Function | 选中后的回调函数，参数是 vm，可通过触发 `pick` 事件设置选择器的值。例如 `vm.$emit('pick', [start, end, label])` |

## 基础用法

> **官方示例**来自 [VUI DatePicker 日期和时间范围带快捷选项](https://vis.qianxin-inc.cn/vui/form/datepicker)。

```vue
<template>
  <vui-date-picker
    v-model="value44"
    type="datetimerange"
    :picker-options="pickerOptions2"
    placeholder="选择时间范围"
    align="right"
  ></vui-date-picker>
</template>

<script>
export default {
  data() {
    return {
      pickerOptions2: {
        shortcuts: [
          {
            text: '最近一周',
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
              picker.$emit('pick', [start, end, '最近一周']);
            }
          },
          {
            text: '最近一个月',
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
              picker.$emit('pick', [start, end, '最近一个月']);
            }
          },
          {
            text: '最近三个月',
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 90);
              picker.$emit('pick', [start, end, '最近三个月']);
            }
          }
        ]
      },
      value44: ''
    };
  }
};
</script>
```

> **关键点**：
>
> - `type` 必须设置为 `"datetimerange"` 才能选择日期和时间范围
> - `:picker-options` 必须使用绑定属性的写法传入对象
> - `shortcuts` 数组中每个项包含 `text`（快捷选项标题）和 `onClick`（点击回调）
> - `onClick` 回调中通过 `picker.$emit('pick', [start, end, label])` 设置选择器值，第三个参数为快捷选项标签文本
> - `align="right"` 使下拉面板右对齐，避免超出容器右侧边界
> - `v-model` 绑定值为空字符串时，选择器初始不选中任何日期

## 事件

| 事件名       | 参数 | 说明                             |
| ------------ | ---- | -------------------------------- |
| `@on-change` | e    | 时间变化的回调函数，参数是当前值 |
| `@on-focus`  | vm   | 获得焦点的回调函数               |
| `@on-input`  | vm   | 输入时候的回调函数               |
| `@on-blur`   | vm   | 失去焦点的回调函数               |

```vue
<vui-date-picker
  v-model="value"
  type="datetimerange"
  :picker-options="pickerOptions"
  @on-change="handleChange"
  @on-focus="handleFocus"
  @on-blur="handleBlur"
/>

<script>
export default {
  methods: {
    handleChange(e) {
      console.log('date change >>>>>>>>>>', e);
    },
    handleFocus(vm) {
      console.log('focus', vm);
    },
    handleBlur(vm) {
      console.log('blur', vm);
    }
  }
};
</script>
```

## 设置默认值

> 当 `type` 为 `datetimerange` 时，`v-model` 可绑定一个日期范围数组作为默认值。

```vue
<template>
  <vui-date-picker
    v-model="value"
    type="datetimerange"
    :picker-options="pickerOptions"
    placeholder="选择时间范围"
  ></vui-date-picker>
</template>

<script>
export default {
  data() {
    return {
      value: [new Date(2000, 10, 10, 10, 10), new Date(2000, 10, 11, 10, 10)],
      pickerOptions: {
        shortcuts: [
          {
            text: '最近一周',
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
              picker.$emit('pick', [start, end, '最近一周']);
            }
          }
        ]
      }
    };
  }
};
</script>
```

## 设置选择上限限制

> 通过 `maxDateCeiling` 属性限制可选时间段长度。

| 属性                     | 类型   | 说明                                                      |
| ------------------------ | ------ | --------------------------------------------------------- |
| `maxDateCeiling.unit`    | String | 设置上限时间单位，可选值：`days` / `month` / `year`       |
| `maxDateCeiling.num`     | Number | 设置上限时间距离当前选择多少个时间单位                    |
| `maxDateCeiling.message` | String | 超过时间段的时间上限时给出的提示，默认 `超过选择时间上限` |

```vue
<template>
  <vui-date-picker
    v-model="value"
    type="datetimerange"
    :maxDateCeiling="{ unit: 'month', num: 1, message: '至多选择一个月' }"
    placeholder="选择时间范围"
  ></vui-date-picker>
</template>
```

## 国际化

> 通过 `language` 属性切换中英文显示。

```vue
<template>
  <vui-date-picker
    v-model="value"
    type="datetimerange"
    language="en"
    placeholder="Select time range"
  ></vui-date-picker>
</template>
```

## 设置竖版形式

> 通过 `show-vertical` 属性显示竖版形式的日期选择器。

```vue
<template>
  <vui-date-picker
    v-model="value"
    type="datetimerange"
    show-vertical
    placeholder="选择时间范围"
  ></vui-date-picker>
</template>
```

## 常见问题

### 1. 快捷选项点击后选择器未关闭

**原因**：`onClick` 回调中未正确调用 `picker.$emit('pick', ...)` 触发选择。

**解决**：确保 `onClick` 中使用 `picker.$emit('pick', [start, end, label])` 格式触发 `pick` 事件，`datetimerange` 类型需传入包含起止日期的数组。

### 2. 日期范围选择后时间部分未生效

**原因**：默认情况下 `datetimerange` 类型选择日期后时间默认为 `00:00:00`。

**解决**：如需设置默认时间，可在快捷选项的 `onClick` 中手动设置 `start` 和 `end` 的小时、分钟、秒：

```javascript
onClick(picker) {
  const end = new Date()
  const start = new Date()
  start.setTime(start.getTime() - 3600 * 1000 * 24 * 7)
  // 设置默认时间为 08:00:00
  start.setHours(8, 0, 0)
  end.setHours(8, 0, 0)
  picker.$emit('pick', [start, end, '最近一周'])
}
```

### 3. 选择器面板超出容器或页面边界

**原因**：下拉面板默认左对齐弹出，可能超出右侧边界。

**解决**：设置 `align="right"` 使面板右对齐弹出：

```vue
<vui-date-picker
  v-model="value"
  type="datetimerange"
  align="right"
  placeholder="选择时间范围"
/>
```
