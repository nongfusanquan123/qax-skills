<template>
  <lc-lineBar
    :data="chartData"
    :encode="encode"
    :mIdOption="chartOption"
  />
</template>

<script>
export default {
  name: 'VisLineBarChart',
  data() {
    return {
      encode: {
        name: 'name',
        value: ['攻击次数', '处置率'],
        lineValue: ['处置率'],
        barValue: ['攻击次数']
      },
      chartData: [
        { name: '周一', 攻击次数: 80, 处置率: 85 },
        { name: '周二', 攻击次数: 100, 处置率: 92 },
        { name: '周三', 攻击次数: 65, 处置率: 78 },
        { name: '周四', 攻击次数: 90, 处置率: 88 },
        { name: '周五', 攻击次数: 120, 处置率: 95 },
        { name: '周六', 攻击次数: 55, 处置率: 72 },
        { name: '周日', 攻击次数: 40, 处置率: 68 }
      ],
      chartOption: {
        grid: {
          left: 50,
          top: 40,
          right: 50,
          bottom: 50
        },
        gradientColor: [],
        xAxis: {
          show: true,
          nameGap: 15,
          axisLine: {
            show: true,
            lineStyle: { color: 'rgba(255, 255, 255, 0.3)' }
          },
          axisLabel: {
            show: true,
            color: 'rgba(255, 255, 255, 0.7)',
            fontSize: 12,
            fontFamily: 'Microsoft YaHei'
          },
          splitArea: { show: false },
          axisTick: { show: false },
          splitLine: { show: false }
        },
        yAxis: [
          {
            type: 'value',
            labelFormat: 'none',
            axisLine: { show: false },
            axisTick: { show: false },
            splitArea: { show: false },
            splitLine: {
              show: true,
              lineStyle: {
                opacity: 0.2,
                color: 'rgba(255, 255, 255, 0.2)',
                type: 'dashed'
              }
            },
            show: true,
            axisLabel: {
              show: true,
              valueFormat: 'none',
              fontFamily: 'Microsoft YaHei',
              color: 'rgba(255, 255, 255, 0.7)',
              fontSize: 12,
              rotate: 0
            },
            showName: false,
            nameTextStyle: {
              fontFamily: 'Microsoft YaHei',
              color: '#D3D3D3',
              fontSize: 12
            },
            nameLocation: 'end',
            name: ''
          },
          {
            type: 'value',
            labelFormat: 'none',
            axisLine: { show: false },
            axisTick: { show: false },
            splitArea: { show: false },
            splitLine: { show: false },
            show: true,
            axisLabel: {
              show: true,
              valueFormat: 'none',
              fontFamily: 'Microsoft YaHei',
              color: 'rgba(255, 255, 255, 0.7)',
              fontSize: 12,
              rotate: 0
            },
            showName: false,
            nameTextStyle: {
              fontFamily: 'Microsoft YaHei',
              color: '#D3D3D3',
              fontSize: 12
            },
            nameLocation: 'start',
            position: 'right',
            name: ' '
          }
        ],
        legend: {
          show: true,
          fontFamily: 'VUI-LCD',
          fontSize: 18,
          color: '#D3D3D3',
          position: ['right', 'top', 'horizontal'],
          itemHeight: 10,
          itemWidth: 10,
          lineFeed: false,
          textStyle: {
            fontFamily: 'Microsoft YaHei',
            color: 'rgba(255, 255, 255, 0.8)',
            fontSize: 12
          }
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
        seriesStyle: {
          line: {
            yAxisIndex: 1,
            markLine: { show: false },
            symbol: 'circle',
            symbolSize: 1,
            showSymbol: 'all',
            smooth: true,
            areaStyle: { show: false },
            label: { show: false },
            color: ['rgb(26, 235, 235)'],
            lineStyle: { width: 2 }
          },
          bar: {
            yAxisIndex: 0,
            markLine: { show: false },
            barWidth: 12,
            decorate: { show: false },
            highLightData: { show: false },
            label: { show: false },
            itemStyle: {
              roundingTopBar: false,
              plaid: { show: false }
            },
            barGap: '4%',
            color: ['rgb(24, 144, 255)'],
            showBackground: false
          }
        },
        color: ['#00BFFF', '#1aebeb'],
        chartsAnimation: {
          show: false
        },
        dataZoom: {
          show: false
        }
      }
    };
  }
};
</script>
