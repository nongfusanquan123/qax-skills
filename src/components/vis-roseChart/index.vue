<template>
  <lc-rose
    :encode="encode"
    :data="chartData"
    :mIdOption="chartOption"
  />
</template>

<script>
export default {
  name: 'VisRoseChart',
  data() {
    return {
      encode: {
        name: 'name',
        value: 'value'
      },
      chartData: [
        { name: 'Web攻击', value: 80 },
        { name: '恶意软件', value: 100 },
        { name: '钓鱼邮件', value: 65 },
        { name: 'DDoS', value: 45 },
        { name: '漏洞扫描', value: 90 },
        { name: '暴力破解', value: 55 }
      ],
      chartOption: {
        tooltip: {
          show: true,
          trigger: 'item',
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
          show: true,
          fontFamily: 'VUI-LCD',
          fontSize: 18,
          color: '#D3D3D3',
          position: ['right', 'middle', 'vertical'],
          icon: 'rect',
          itemHeight: 10,
          itemWidth: 10,
          lineFeed: false,
          textStyle: {
            fontFamily: 'Microsoft YaHei',
            color: 'rgba(255, 255, 255, 0.8)',
            fontSize: 12
          },
          name: {
            show: true,
            textStyle: {
              color: 'rgba(255, 255, 255, 0.8)',
              fontSize: 12,
              fontFamily: 'Microsoft YaHei'
            }
          },
          value: {
            show: false,
            format: 'none',
            textStyle: {
              color: '#fff',
              fontSize: 12,
              fontFamily: 'Microsoft YaHei'
            }
          },
          percent: {
            show: false,
            format: 'percent',
            textStyle: {
              color: '#fff',
              fontSize: 12,
              fontFamily: 'Microsoft YaHei'
            }
          }
        },
        centerTitle: {
          show: false,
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
              fontSize: 18,
              fontFamily: 'Microsoft YaHei'
            },
            format: 'none'
          }
        },
        angle: [0, 360],
        seriesStyle: {
          orderBy: 'desc',
          decorate: {
            show: true,
            size: 5
          },
          itemStyle: {
            border: {
              color: '#0a0e27',
              width: 2,
              opacity: 0.8
            },
            showSymbol: 'maxMin'
          },
          label: {
            show: false,
            position: 'outside',
            name: {
              show: true,
              textStyle: {
                fontSize: 11,
                fontFamily: 'Microsoft YaHei',
                color: '#fff'
              }
            },
            value: {
              show: false,
              textStyle: {
                fontSize: 11,
                fontFamily: 'Microsoft YaHei',
                color: 'auto'
              }
            },
            percent: {
              show: false,
              format: 'percent',
              textStyle: {
                fontSize: 11,
                fontFamily: 'Microsoft YaHei',
                color: 'auto'
              }
            }
          },
          radius: ['30%', '70%'],
          center: ['50%', '50%'],
          labelLine: {
            length: 25,
            length2: 20,
            lineStyle: {
              color: 'rgba(255, 255, 255, 0.3)'
            }
          },
          background: 'style1',
          backLayerColor: 'rgba(255, 255, 255, 0.05)'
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
