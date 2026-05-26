<template>
  <lc-sankey
    :data="chartData"
    :encode="encode"
    :links="chartLinks"
    :mIdOption="chartOption"
  />
</template>

<script>
export default {
  name: 'VisSankeyChart',
  data() {
    return {
      chartData: [
        { name: '外部攻击' },
        { name: '内部威胁' },
        { name: '网络层' },
        { name: '主机层' },
        { name: '应用层' },
        { name: '数据层' },
        { name: '告警' },
        { name: '事件' },
        { name: '工单' },
        { name: '已处置' }
      ],
      chartLinks: [
        { source: '外部攻击', target: '网络层', value: 8 },
        { source: '外部攻击', target: '应用层', value: 5 },
        { source: '内部威胁', target: '主机层', value: 3 },
        { source: '内部威胁', target: '数据层', value: 4 },
        { source: '网络层', target: '告警', value: 6 },
        { source: '主机层', target: '告警', value: 4 },
        { source: '应用层', target: '告警', value: 3 },
        { source: '数据层', target: '告警', value: 2 },
        { source: '告警', target: '事件', value: 10 },
        { source: '网络层', target: '事件', value: 2 },
        { source: '事件', target: '工单', value: 8 },
        { source: '工单', target: '已处置', value: 6 }
      ],
      encode: {
        name: 'name',
        source: 'source',
        target: 'target',
        value: 'value'
      },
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
        seriesStyle: {
          top: 15,
          left: 40,
          right: 40,
          bottom: 15,
          nodeWidth: 10,
          nodeGap: 8,
          lineStyle: {
            color: 'source',
            opacity: 0.4
          },
          label: {
            show: true,
            fontSize: 12,
            fontFamily: 'Microsoft YaHei',
            color: 'rgba(255, 255, 255, 0.8)'
          }
        },
        color: [
          '#00BFFF',
          '#FFD700',
          '#32CD32',
          '#FF6B6B',
          '#DA70D6',
          '#FF8C00',
          '#1E90FF',
          '#00CED1',
          '#FF6347',
          '#7B68EE'
        ]
      }
    };
  }
};
</script>
