<template>
  <lc-gauge
    :data="chartData"
    :encode="encode"
    :mIdOption="chartOption"
  />
</template>

<script>
export default {
  name: 'VisGaugeChart',
  data() {
    return {
      encode: {
        name: 'name',
        value: 'value'
      },
      chartData: [{ name: '安全指数', value: 78 }],
      chartOption: {
        seriesStyle: {
          center: ['50%', '52%'],
          radius: '85%',
          startAngle: 225,
          endAngle: -45,
          min: 0,
          max: 180,
          splitNumber: 6,
          valueFormat: 'KMB',
          itemWidth: 12,
          roundCap: true,
          title: {
            show: true,
            offsetCenter: [0, '68%'],
            color: 'rgba(255, 255, 255, 0.8)',
            fontSize: 12,
            fontFamily: 'Microsoft YaHei'
          },
          detail: {
            offsetCenter: [0, '38%'],
            color: '#fff',
            fontSize: 24,
            fontFamily: 'Microsoft YaHei'
          },
          progress: {
            show: true,
            roundCap: true,
            itemStyle: {
              color: '#1890FF'
            }
          },
          pointer: {
            show: true,
            length: '60%',
            width: 5,
            itemStyle: {
              color: 'rgb(107, 231, 233)'
            }
          },
          axisLine: {
            show: true,
            roundCap: false,
            lineStyle: {
              color: [[1, 'rgba(255, 255, 255, 0.15)']]
            }
          },
          axisTick: {
            show: true,
            length: '6%',
            lineStyle: {
              width: 1,
              color: 'rgba(255, 255, 255, 0.3)'
            }
          },
          splitLine: {
            show: true,
            length: '10%',
            lineStyle: {
              width: 2,
              color: 'rgba(255, 255, 255, 0.4)'
            }
          },
          axisLabel: {
            show: true,
            distance: 20,
            color: 'rgba(255, 255, 255, 0.6)',
            fontSize: 12,
            fontFamily: 'Microsoft YaHei'
          }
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
