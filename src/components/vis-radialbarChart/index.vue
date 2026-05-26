<template>
  <lc-radialbar
    :data="chartData"
    :encode="encode"
    :mIdOption="chartOption"
  />
</template>

<script>
export default {
  name: 'VisRadialbarChart',
  data() {
    return {
      encode: {
        name: 'name',
        value: 'value'
      },
      chartData: [
        { name: '终端设备', value: 8000 },
        { name: '网络设备', value: 7400 },
        { name: '服务器', value: 5000 },
        { name: '安全设备', value: 4200 },
        { name: '数据库', value: 3500 }
      ],
      chartOption: {
        angleAxis: {
          startAngle: 90
        },
        seriesStyle: {
          barCategoryGap: '50%',
          cycles: 0.75,
          decorate: false,
          backgroundItemsColor: 'rgba(255, 255, 255, 0.1)',
          backgroundValue: true,
          angleAxisLine: false,
          radiusAxisLine: false,
          label: {
            name: {
              show: true,
              isVertical: false,
              textStyle: {
                fontFamily: 'Microsoft YaHei',
                fontSize: 11,
                color: 'rgba(255, 255, 255, 0.8)'
              }
            },
            value: {
              show: true,
              textStyle: {
                fontFamily: 'Microsoft YaHei',
                fontSize: 11,
                color: 'inherit'
              },
              format: 'percent',
              position: 'end',
              formatterMap: 'basicRadialBar'
            }
          }
        },
        polar: {
          center: ['50%', '50%'],
          radius: ['20%', '80%']
        },
        colorType: 'more',
        gradientColor: true,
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
        legend: {
          show: false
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
