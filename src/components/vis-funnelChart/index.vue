<template>
  <lc-funnel
    :encode="encode"
    :data="chartData"
    :mIdOption="chartOption"
  />
</template>

<script>
export default {
  name: 'VisFunnelChart',
  data() {
    return {
      encode: {
        name: 'name',
        value: ['value']
      },
      chartData: [
        { name: '检测告警', value: 7000 },
        { name: '事件确认', value: 3600 },
        { name: '分析研判', value: 5000 },
        { name: '处置执行', value: 1600 },
        { name: '关闭归档', value: 800 }
      ],
      chartOption: {
        series: {
          top: 40,
          right: 100,
          bottom: 40,
          left: 40,
          itemStyle: {
            opacity: 1,
            borderWidth: 0
          },
          label: {
            position: 'outside'
          },
          labelLine: {
            lineStyle: {
              color: 'rgba(255, 255, 255, 0.3)',
              opacity: 1
            },
            length: 40
          }
        },
        seriesStyle: {
          dataBorderColor: true,
          seriesWholeAlpha: 1,
          seriesBorderAlpha: 1,
          valueFormat: 'none'
        },
        label: {
          rich: {
            name: {
              show: true,
              fontFamily: '微软雅黑',
              fontSize: 12,
              color: 'inherit'
            },
            value: {
              show: false,
              fontFamily: '微软雅黑',
              fontSize: 12,
              color: 'inherit'
            }
          }
        },
        grid: {
          left: 50,
          top: 40,
          right: 40,
          bottom: 50
        },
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
