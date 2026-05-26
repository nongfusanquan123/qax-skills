<template>
  <div class="about">
    <div class="chart-container">
      <h2 class="chart-title">季度安全事件统计</h2>
      <lc-bar
        type="stackedBar"
        :encode="encode"
        :data="chartData"
        :mIdOption="chartOption"
      />
    </div>
  </div>
</template>

<script>
export default {
  name: 'AboutView',
  data() {
    return {
      encode: {
        name: 'category',
        value: ['attack', 'malware', 'leak', 'phish']
      },
      chartData: [
        { category: 'Q1', attack: 320, malware: 180, leak: 120, phish: 90 },
        { category: 'Q2', attack: 280, malware: 200, leak: 140, phish: 110 },
        { category: 'Q3', attack: 350, malware: 220, leak: 160, phish: 130 },
        { category: 'Q4', attack: 400, malware: 250, leak: 180, phish: 150 }
      ],
      chartOption: {
        grid: {
          left: 60,
          top: 20,
          right: 40,
          bottom: 40
        },
        xAxis: {
          type: 'category',
          axisLine: {
            show: true,
            lineStyle: { color: 'rgba(255, 255, 255, 0.3)' }
          },
          axisLabel: {
            show: true,
            color: 'rgba(255, 255, 255, 0.6)',
            fontSize: 12,
            fontFamily: 'Microsoft YaHei'
          },
          axisTick: { show: false }
        },
        yAxis: {
          type: 'value',
          axisLine: {
            show: true,
            lineStyle: { color: 'rgba(255, 255, 255, 0.3)' }
          },
          axisLabel: {
            show: true,
            color: 'rgba(255, 255, 255, 0.6)',
            fontSize: 12,
            fontFamily: 'Microsoft YaHei'
          },
          axisTick: { show: false },
          splitLine: {
            show: true,
            lineStyle: {
              opacity: 0.2,
              color: 'rgba(255, 255, 255, 0.15)',
              type: 'dashed'
            }
          },
          splitArea: { show: false }
        },
        legend: {
          show: true,
          position: ['right', 'top', 'horizontal'],
          icon: 'rect',
          textStyle: {
            fontFamily: 'Microsoft YaHei',
            color: 'rgba(255, 255, 255, 0.8)',
            fontSize: 12
          }
        },
        tooltip: {
          show: true,
          trigger: 'axis',
          axisPointer: {
            type: 'shadow'
          },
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
          barWidth: 40,
          barGap: 0,
          showBackground: true,
          itemStyle: {
            borderRadius: [0, 0, 0, 0]
          },
          label: {
            show: true,
            position: 'inside',
            color: '#fff',
            fontSize: 11,
            fontFamily: 'Microsoft YaHei'
          }
        },
        color: [
          '#00BFFF',
          '#FFD700',
          '#FF6B6B',
          '#32CD32'
        ]
      }
    };
  }
};
</script>

<style scoped>
.about {
  width: 100%;
  min-height: 100vh;
  background: linear-gradient(135deg, #0a1628 0%, #1a2a4a 100%);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 40px;
}

.chart-container {
  width: 900px;
  height: 500px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 30px;
  box-sizing: border-box;
}

.chart-title {
  margin: 0 0 20px 0;
  color: rgba(255, 255, 255, 0.9);
  font-size: 18px;
  font-family: 'Microsoft YaHei', sans-serif;
  font-weight: 500;
  text-align: center;
}
</style>
