<template>
  <lc-pie
    :encode="encode"
    :data="chartData"
    :mIdOption="chartOption"
  />
</template>

<script>
export default {
  name: 'VisPieChart',
  data() {
    return {
      encode: {
        name: 'name',
        value: 'value'
      },
      chartData: [
        { name: '高威胁', value: 80 },
        { name: '中威胁', value: 100 },
        { name: '低威胁', value: 10 },
        { name: '信息', value: 70 },
        { name: '正常', value: 20 }
      ],
      chartOption: {
        tooltip: {
          show: true,
          backgroundColor: 'rgba(0, 0, 0, 0.6)',
          borderColor: 'rgba(255, 255, 255, 0.2)',
          borderWidth: 1,
          textStyle: {
            color: '#fff',
            fontSize: 12,
            fontFamily: 'Microsoft YaHei'
          }
        },
        centerTitle: {
          show: true,
          name: {
            text: '总量',
            textStyle: {
              color: 'rgba(255, 255, 255, 0.6)',
              fontSize: 14,
              fontFamily: 'Microsoft YaHei'
            }
          },
          value: {
            textStyle: {
              color: '#fff',
              fontSize: 24,
              fontFamily: 'VUI-LCD-E'
            },
            format: 'none'
          }
        },
        seriesStyle: {
          radius: ['65%', '75%'],
          center: ['50%', '50%'],
          shadow: true,
          label: { show: false },
          labelLine: {
            length: 25,
            length2: 20,
            lineStyle: {
              color: 'rgba(255, 255, 255, 0.3)'
            }
          },
          itemStyle: {
            borderRadius: ['0%', '0%']
          },
          interval: { show: false },
          decorate: { show: false }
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
