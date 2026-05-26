<template>
  <lc-line
    type="basicLine"
    :encode="encode"
    :data="chartData"
    :mIdOption="chartOption"
  />
</template>

<script>
export default {
  name: 'VisLineChart',
  data() {
    return {
      encode: {
        name: 'name',
        value: ['value1', 'value2']
      },
      chartData: [
        { name: '00:00', value1: 80, value2: 20 },
        { name: '04:00', value1: 100, value2: 30 },
        { name: '08:00', value1: 10, value2: 50 },
        { name: '12:00', value1: 70, value2: 45 },
        { name: '16:00', value1: 20, value2: 60 },
        { name: '20:00', value1: 90, value2: 35 }
      ],
      chartOption: {
        grid: {
          left: 50,
          top: 40,
          right: 40,
          bottom: 50
        },
        gradientColor: [],
        xAxis: {
          show: true,
          nameGap: 25,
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
          splitArea: { show: false },
          axisTick: { show: false },
          splitLine: { show: false }
        },
        yAxis: {
          type: 'value',
          labelFormat: 'none',
          axisLine: { show: false },
          axisTick: { show: false },
          splitArea: { show: false },
          splitLine: {
            show: true,
            lineStyle: {
              opacity: 0.2,
              color: 'rgba(255, 255, 255, 0.15)',
              type: 'dashed'
            }
          },
          show: true,
          axisLabel: {
            show: true,
            valueFormat: 'none',
            fontFamily: 'Microsoft YaHei',
            color: 'rgba(255, 255, 255, 0.6)',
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
        tooltip: {
          show: true,
          trigger: 'axis',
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
          markLine: { show: false },
          symbol: 'circle',
          symbolSize: 1,
          showSymbol: 'all',
          smooth: false,
          areaStyle: { show: false },
          label: { show: false }
        },
        color: [
          '#00BFFF',
          '#FFD700',
          '#32CD32',
          '#FF6B6B',
          '#DA70D6',
          '#FF8C00',
          '#1E90FF'
        ]
      }
    };
  }
};
</script>
