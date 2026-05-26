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
  name: 'VisAlertSummary',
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
