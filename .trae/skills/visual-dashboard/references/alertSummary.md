# 告警概览组件 `<AlertSummary />`

告警概览组件用于展示告警核心统计数据和告警状态分布，适合大屏可视化右侧/左侧卡片的告警模块。包含告警总数、今日新增两个核心指标，以及已处置、处置中、待处置三种告警状态的数量与占比分布，每项配有渐变色内联进度条。

## 组件信息

| 属性     | 值                           |
| -------- | ---------------------------- |
| 路径     | `src/views/alertSummary.vue` |
| 名称     | `AlertSummary`               |
| 适用卡片 | 左侧/右侧，推荐 450×300 卡片  |

## 数据结构

```javascript
data() {
  return {
    alertTotal: '187.23万',   // 告警总数（字符串，支持带单位）
    alertToday: '3,654',      // 今日新增（字符串，千分位格式）
    statusList: [
      {
        name: '已处置',       // 状态名称
        value: '1,004',       // 状态数量
        percent: 8,           // 占比百分比
        color: '#47EFBF',     // 主题色
        gradient: 'linear-gradient(90deg, rgba(0, 200, 180, 1), rgba(71, 239, 191, 1))',  // 进度条渐变
        icon: '<svg ...>'     // 状态图标（SVG字符串）
      },
      {
        name: '处置中',
        value: '2,366',
        percent: 19,
        color: '#FFD700',
        gradient: 'linear-gradient(90deg, rgba(255, 180, 0, 1), rgba(255, 215, 0, 1))',
        icon: '<svg ...>'
      },
      {
        name: '待处置',
        value: '8,975',
        percent: 73,
        color: '#FF5555',
        gradient: 'linear-gradient(90deg, rgba(255, 60, 60, 1), rgba(255, 85, 85, 1))',
        icon: '<svg ...>'
      }
    ]
  };
}
```

> **枚举规范**：告警状态固定为"已处置"、"处置中"、"待处置"三种，不得使用"未处置"等其他表述。

## 基础用法

> 在 VisScreen.vue 中引入并放置到右侧/左侧卡片内使用。

### 1. 引入组件

```javascript
import AlertSummary from '@/views/alertSummary.vue';
```

### 2. 注册组件

```javascript
components: {
  AlertSummary,
  // ...其他组件
}
```

### 3. 在卡片中使用

```html
<div class="card card-center-bottom">
  <div class="card-title">告警概览</div>
  <div class="chart-wrapper">
    <AlertSummary />
  </div>
</div>
```

> **注意**：AlertSummary 组件只渲染内容区，标题由外层 `.card-title` 统一管理，与其他图表卡片保持一致。组件通过 `.chart-wrapper` 包裹，高度由 VisScreen.vue 的 `chart-wrapper` 控制。

## 完整组件代码

```vue
<template>
  <div class="alert-summary">
    <div class="alert-stats">
      <div class="stat-item">
        <div class="stat-icon total-icon">
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path
              d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"
            />
          </svg>
        </div>
        <div class="stat-content">
          <div class="stat-label">告警总数</div>
          <div class="stat-value-row">
            <span class="stat-value">{{ alertTotal }}</span>
            <span class="stat-unit">个</span>
          </div>
        </div>
      </div>
      <div class="stat-divider"></div>
      <div class="stat-item">
        <div class="stat-icon today-icon">
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
            <polyline points="17 6 23 6 23 12" />
          </svg>
        </div>
        <div class="stat-content">
          <div class="stat-label">今日新增</div>
          <div class="stat-value-row">
            <span class="stat-value stat-highlight">{{ alertToday }}</span>
            <span class="stat-unit">个</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 告警状态分布 -->
    <div class="section-header">
      <span class="section-title">告警状态分布</span>
    </div>
    <div class="status-list">
      <div class="status-item" v-for="item in statusList" :key="item.name">
        <div class="status-top">
          <div class="status-left">
            <span
              class="status-dot"
              :style="{
                background: item.color,
                boxShadow: '0 0 6px ' + item.color
              }"
            ></span>
            <span class="status-icon" v-html="item.icon"></span>
            <span class="status-name">{{ item.name }}</span>
          </div>
          <div class="status-right">
            <span class="status-value" :style="{ color: item.color }">{{
              item.value
            }}</span>
            <span class="status-percent">{{ item.percent }}%</span>
          </div>
        </div>
        <div class="status-bar-bg">
          <div
            class="status-bar"
            :style="{ width: item.percent + '%', background: item.gradient }"
          ></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AlertSummary',
  data() {
    return {
      alertTotal: '187.23万',
      alertToday: '3,654',
      statusList: [
        {
          name: '已处置',
          value: '1,004',
          percent: 8,
          color: '#47EFBF',
          gradient:
            'linear-gradient(90deg, rgba(0, 200, 180, 1), rgba(71, 239, 191, 1))',
          icon: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#47EFBF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>'
        },
        {
          name: '处置中',
          value: '2,366',
          percent: 19,
          color: '#FFD700',
          gradient:
            'linear-gradient(90deg, rgba(255, 180, 0, 1), rgba(255, 215, 0, 1))',
          icon: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#FFD700" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>'
        },
        {
          name: '待处置',
          value: '8,975',
          percent: 73,
          color: '#FF5555',
          gradient:
            'linear-gradient(90deg, rgba(255, 60, 60, 1), rgba(255, 85, 85, 1))',
          icon: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#FF5555" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>'
        }
      ]
    };
  }
};
</script>

<style scoped>
.alert-summary {
  width: 100%;
  height: 100%;
  padding: 0;
  box-sizing: border-box;
  font-family: 'Microsoft YaHei', Arial, sans-serif;
  color: #ffffff;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.alert-stats {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px 12px;
  margin-bottom: 10px;
  background: rgba(65, 145, 255, 0.06);
  border-radius: 6px;
  border: 1px solid rgba(65, 145, 255, 0.1);
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
  justify-content: center;
}

.stat-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 6px;
  flex-shrink: 0;
}

.total-icon {
  background: rgba(65, 145, 255, 0.15);
  color: #4191ff;
}

.today-icon {
  background: rgba(54, 217, 200, 0.15);
  color: #36d9c8;
}

.stat-content {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.stat-label {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.6);
}

.stat-value-row {
  display: flex;
  align-items: baseline;
  gap: 3px;
}

.stat-value {
  font-size: 18px;
  font-weight: bold;
  color: #4191ff;
  font-family: 'VUI-LCD', 'Microsoft YaHei', Arial, sans-serif;
}

.stat-highlight {
  color: #36d9c8;
}

.stat-unit {
  font-size: 10px;
  color: rgba(255, 255, 255, 0.5);
}

.stat-divider {
  width: 1px;
  height: 28px;
  background: rgba(65, 145, 255, 0.3);
  margin: 0 14px;
}

/* 小节标题 */
.section-header {
  display: flex;
  align-items: center;
  margin-bottom: 8px;
}

.section-title {
  font-size: 12px;
  font-weight: 600;
  background-image: linear-gradient(
    0deg,
    rgb(22, 181, 217) 0%,
    rgb(255, 255, 255) 100%
  );
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

/* 状态列表 */
.status-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.status-item {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.status-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.status-left {
  display: flex;
  align-items: center;
  gap: 6px;
}

.status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  flex-shrink: 0;
}

.status-icon {
  display: flex;
  align-items: center;
  flex-shrink: 0;
}

.status-name {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.85);
}

.status-right {
  display: flex;
  align-items: center;
  gap: 6px;
}

.status-value {
  font-size: 13px;
  font-weight: bold;
  font-family: 'VUI-LCD', 'Microsoft YaHei', Arial, sans-serif;
}

.status-percent {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.5);
  min-width: 30px;
  text-align: right;
}

/* 内联进度条 */
.status-bar-bg {
  width: 100%;
  height: 4px;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 2px;
  overflow: hidden;
}

.status-bar {
  height: 100%;
  border-radius: 2px;
  transition: width 0.6s ease;
}
</style>
```

## 组件结构说明

### 布局分区

| 区域             | 说明                                               |
| ---------------- | -------------------------------------------------- |
| `alert-stats`    | 统计数据区，左右排列：告警总数 + 分隔线 + 今日新增 |
| `section-header` | "告警状态分布"小节标题，使用渐变文字效果           |
| `status-list`    | 三行状态项，每项包含名称+数值行 + 进度条行         |

### Icon 说明

| 位置         | Icon 类型 | 含义                         |
| ------------ | --------- | ---------------------------- |
| 告警总数图标 | 🔔 铃铛   | 告警通知，蓝色背景圆角块     |
| 今日新增图标 | 📈 趋势线 | 新增上升趋势，青色背景圆角块 |
| 已处置图标   | ✓ 勾选    | 已完成处理，绿色             |
| 处置中图标   | ⚙ 设置    | 正在处理中，黄色             |
| 待处置图标   | ⏱ 时钟    | 等待处理，红色               |

### 状态配色方案

| 状态   | 主题色    | 渐变色                                         | 含义           |
| ------ | --------- | ---------------------------------------------- | -------------- |
| 已处置 | `#47EFBF` | `rgba(0, 200, 180, 1) → rgba(71, 239, 191, 1)` | 绿色系，安全   |
| 处置中 | `#FFD700` | `rgba(255, 180, 0, 1) → rgba(255, 215, 0, 1)`  | 黄色系，进行中 |
| 待处置 | `#FF5555` | `rgba(255, 60, 60, 1) → rgba(255, 85, 85, 1)`  | 红色系，待关注 |

## 自定义数据

组件数据全部在 `data()` 中定义，可直接修改或通过 props/API 接入动态数据：

```javascript
// 修改告警总数
alertTotal: '256.81万';

// 修改今日新增
alertToday: '5,127';

// 修改状态分布数据
statusList: [
  {
    name: '已处置',
    value: '2,500',
    percent: 20,
    color: '#47EFBF',
    gradient: '...',
    icon: '...'
  },
  {
    name: '处置中',
    value: '3,000',
    percent: 24,
    color: '#FFD700',
    gradient: '...',
    icon: '...'
  },
  {
    name: '待处置',
    value: '6,800',
    percent: 56,
    color: '#FF5555',
    gradient: '...',
    icon: '...'
  }
];
```

> **注意**：修改 `statusList` 时，三项的 `percent` 值之和应为 100。

## 常见问题

### 1. 组件超出卡片高度

**原因**：组件内部 padding 或间距过大，导致总高度超过卡片容器。

**解决**：组件已针对 928×300 卡片（标题约 70px + chart-wrapper 230px）优化布局。若卡片尺寸变化，需调整 `padding`、`margin-bottom`、`gap` 等值。

### 2. 进度条百分比显示异常

**原因**：`percent` 值过大（超过 100）或为负数。

**解决**：确保 `statusList` 中每项的 `percent` 值在 0~100 范围内，进度条宽度由 `width: item.percent + '%'` 控制。

### 3. SVG 图标不显示

**原因**：`v-html` 渲染 SVG 字符串时，引号转义问题。

**解决**：确保 `icon` 字段中的 SVG 字符串使用单引号包裹属性值，避免与外层 JavaScript 字符串冲突。
