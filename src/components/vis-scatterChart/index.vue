<template>
  <lc-scatter
    :data="chartData"
    :encode="encode"
    :mIdOption="chartOption"
  />
</template>

<script>
export default {
  name: 'VisScatterChart',
  data() {
    return {
      encode: {
        name: 'name',
        value: 'value',
        group: 'group'
      },
      chartData: [
        { name: 'IP扫描', value: 80, group: '内网攻击' },
        { name: 'IP扫描', value: 20, group: '外网攻击' },
        { name: '端口探测', value: 100, group: '内网攻击' },
        { name: '端口探测', value: 30, group: '外网攻击' },
        { name: '漏洞利用', value: 45, group: '内网攻击' },
        { name: '漏洞利用', value: 60, group: '外网攻击' },
        { name: '权限提升', value: 70, group: '内网攻击' },
        { name: '权限提升', value: 35, group: '外网攻击' },
        { name: '横向移动', value: 55, group: '内网攻击' },
        { name: '横向移动', value: 15, group: '外网攻击' }
      ],
      chartOption: {
        grid: {
          left: 50,
          top: 40,
          right: 40,
          bottom: 50
        },
        xAxis: {
          show: true,
          nameGap: 25,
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
          splitLine: {
            show: false,
            lineStyle: {
              color: 'rgba(211, 211, 211, 0.5)',
              type: 'dashed'
            }
          }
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
            fontSize: 12,
            color: '#D3D3D3'
          },
          nameLocation: 'end',
          minInterval: 40
        },
        legend: {
          show: true,
          fontFamily: 'VUI-LCD',
          fontSize: 18,
          color: '#D3D3D3',
          position: ['right', 'top', 'horizontal'],
          icon: 'rect',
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
          symbolSize: 10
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
