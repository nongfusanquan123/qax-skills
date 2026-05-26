<template>
  <div class="dashboard-container">
    <div class="dashboard-title">
      <div class="dashboard-title-text">安全态势感知平台</div>
      <div class="dashboard-title-right">
        <vui-date-picker
          v-model="dateRange"
          type="datetimerange"
          :picker-options="pickerOptions"
          placeholder="选择时间范围"
          align="right"
          @on-change="onDateChange"
        />
      </div>
    </div>

    <div class="card card-left-1">
      <div class="card-body">
        <div class="card-title">告警概览</div>
        <div class="chart-wrapper chart-wrapper-alert">
          <VisAlertSummary />
        </div>
      </div>
    </div>

    <div class="card card-left-2">
      <div class="card-body">
        <div class="card-title">安全指数</div>
        <div class="chart-wrapper">
          <VisGaugeChart />
        </div>
      </div>
    </div>

    <div class="card card-left-3">
      <div class="card-body">
        <div class="card-title">安全态势</div>
        <div class="chart-wrapper">
          <VisRadarChart />
        </div>
      </div>
    </div>

    <div class="card card-center">
      <div class="card-body">
        <div class="card-title">全球安全态势</div>
        <div class="chart-wrapper-center">
          <VisFglMap />
        </div>
      </div>
    </div>

    <div class="card card-center-bottom">
      <div class="card-body">
        <div class="card-title">威胁事件流向</div>
        <div class="chart-wrapper">
          <VisSankeyChart />
        </div>
      </div>
    </div>

    <div class="card card-right-1">
      <div class="card-body">
        <div class="card-title">攻击趋势</div>
        <div class="chart-wrapper">
          <VisLineChart />
        </div>
      </div>
    </div>

    <div class="card card-right-2">
      <div class="card-body">
        <div class="card-title">攻击类型</div>
        <div class="chart-wrapper">
          <VisBarChart />
        </div>
      </div>
    </div>

    <div class="card card-right-3">
      <div class="card-body">
        <div class="card-title">攻击分布</div>
        <div class="chart-wrapper">
          <VisScatterChart />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import VisAlertSummary from '@/components/vis-alertSummary/index.vue';
import VisGaugeChart from '@/components/vis-gaugeChart/index.vue';
import VisRadarChart from '@/components/vis-radarChart/index.vue';
import VisFglMap from '@/components/vis-fglMap/index.vue';
import VisSankeyChart from '@/components/vis-sankeyChart/index.vue';
import VisLineChart from '@/components/vis-lineChart/index.vue';
import VisBarChart from '@/components/vis-barChart/index.vue';
import VisScatterChart from '@/components/vis-scatterChart/index.vue';

export default {
  name: 'VisScreen',
  components: {
    VisAlertSummary,
    VisGaugeChart,
    VisRadarChart,
    VisFglMap,
    VisSankeyChart,
    VisLineChart,
    VisBarChart,
    VisScatterChart
  },
  data() {
    return {
      dateRange: '',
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
      }
    };
  },
  methods: {
    onDateChange(e) {
      console.log('date change >>>>>>>>>>', e);
    }
  }
};
</script>

<style scoped>
.dashboard-container {
  position: relative;
  width: 1920px;
  height: 1080px;
  overflow: hidden;
  margin: 0 auto;
  box-sizing: border-box;
  background-image: url('~@/assets/images/total-bg.jpeg');
  background-size: cover;
  background-position: center;
  background-color: #0a0e27;
  color: #ffffff;
  font-family: 'Microsoft YaHei', Arial, sans-serif;
}

.card {
  position: absolute;
  border-radius: 8px;
  transition: all 0.3s ease;
  overflow: hidden;
}

.card-body {
  width: 100%;
  height: 100%;
  box-sizing: border-box;
}

.card:hover {
  transform: translateY(-2px);
}

.card-title {
  height: 40px;
  font-size: 16px;
  font-weight: bold;
  color: #ffffff;
  margin-bottom: 12px;
  padding-bottom: 8px;
  padding-left: 50px;
  box-sizing: border-box;
  border-bottom: 1px solid rgba(24, 144, 255, 0.2);
  background-image: url('~@/assets/images/main-title.png');
  background-repeat: no-repeat;
}

.chart-wrapper {
  height: 248px;
  box-sizing: border-box;
  background-image: url('~@/assets/images/card-bg.png');
  background-size: cover;
  background-position: center;
}

.chart-wrapper-alert {
  padding: 10px;
  box-sizing: border-box;
}

.dashboard-title {
  position: absolute;
  left: 0;
  top: 0;
  width: 1920px;
  height: 88px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 30px;
  box-sizing: border-box;
  font-size: 32px;
  font-weight: bold;
  color: #ffffff;
  letter-spacing: 4px;
  background-image: url('~@/assets/images/top-bg.png');
  background-size: cover;
  background-position: center;
  background-color: rgba(24, 144, 255, 0.05);
  border-bottom: 1px solid rgba(24, 144, 255, 0.2);
}

.dashboard-title-right {
  position: absolute;
  right: 30px;
  top: 50%;
  transform: translateY(-50%);
}

.card-left-1 {
  left: 30px;
  top: 104px;
  width: 450px;
  height: 300px;
}
.card-left-2 {
  left: 30px;
  top: 420px;
  width: 450px;
  height: 300px;
}
.card-left-3 {
  left: 30px;
  top: 736px;
  width: 450px;
  height: 300px;
}

.card-right-1 {
  right: 30px;
  top: 104px;
  width: 450px;
  height: 300px;
}
.card-right-2 {
  right: 30px;
  top: 420px;
  width: 450px;
  height: 300px;
}
.card-right-3 {
  right: 30px;
  top: 736px;
  width: 450px;
  height: 300px;
}

.card-center {
  left: 496px;
  top: 104px;
  width: 928px;
  height: 616px;
}
.card-center-bottom {
  left: 496px;
  top: 736px;
  width: 928px;
  height: 300px;
}
.card-center .chart-wrapper {
  background-image: none;
  background-color: transparent;
}

.chart-wrapper-center {
  height: 564px;
  background-image: radial-gradient(
    ellipse at center,
    #0d1733 0%,
    #060b1a 100%
  );
  background-color: transparent;
}
</style>

<style>
.chart-wrapper .lcharts {
  width: 100%;
  height: 100%;
}
</style>
