<template>
  <lc-radar
    type="basicRadar"
    :data="chartData"
    :encode="encode"
    :mIdOption="chartOption"
  />
</template>

<script>
export default {
  name: 'VisRadarChart',
  data() {
    return {
      encode: {
        name: 'name',
        value: ['value']
      },
      chartData: [
        { name: '威胁检测', value: 800 },
        { name: '漏洞扫描', value: 1000 },
        { name: '合规检查', value: 100 },
        { name: '事件响应', value: 700 },
        { name: '态势感知', value: 200 }
      ],
      chartOption: {
        tooltip: {
          show: true,
          fontFamily: 'VUI-LCD',
          fontSize: 18,
          color: '#D3D3D3',
          nameFormat: 'none',
          valueFormat: 'none',
          textStyle: {
            fontFamily: 'Microsoft YaHei',
            fontSize: 12,
            color: 'rgb(102, 102, 102)'
          },
          borderColor: 'rgb(211, 211, 211)',
          borderWidth: 1,
          backgroundColor: 'rgb(255, 255, 255)'
        },
        gradientColor: [
          ['rgba(24, 144, 255, 0.3)', 'rgba(108, 184, 255, 1)']
        ],
        seriesStyle: {
          backgroundItemsColor: 'rgba(21, 118, 210, 0.2)',
          lineShow: true,
          lineWidth: 2,
          lineColor: 'rgba(150, 201, 255, 1)',
          label: {
            show: false,
            fontFamily: 'Microsoft YaHei',
            color: '#D3D3D3',
            fontSize: 12,
            textFormatter: 'none',
            position: 'inside'
          }
        },
        radar: {
          shape: 'circle',
          axisName: {
            show: true,
            fontFamily: 'Microsoft YaHei',
            fontSize: 12,
            color: 'rgba(255, 255, 255, 0.7)'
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
