<template>
  <lc-bubble
    type="basicBubble"
    :data="data_1"
    :encode="encode_1"
    :mIdOption="mIdOption_1"
  />
</template>

<script>
export default {
  data() {
    return {
      encode_1: {
        name: "name",
        value: "value",
      },
      data_1: [
        {
          name: "网站安全",
          value: 1400,
        },
        {
          name: "主机安全",
          value: 3600,
        },
        {
          name: "终端安全",
          value: 5000,
        },
        {
          name: "其他安全",
          value: 30,
        },
        {
          name: "代码安全",
          value: 50,
        },
      ],
      mIdOption_1: {
        seriesStyle: {
          symbol: "circle",
          itemStyle: {
            color: "auto",
            gapWidth: 10,
            borderWidth: 1,
            borderColor: "rgba(70, 144, 247, 1)",
            borderType: "dashed",
            show: true,
          },
          padding: 5,
          sizeRange: [40, 100],
          nameStyle: {
            show: true,
            fontFamily: "Microsoft YaHei",
            color: "#1890FF",
            fontSize: 12,
            labelFormat: "none",
          },
          formatterText: "{c}-{b}",
          valueStyle: {
            show: true,
            fontSize: 18,
            fontFamily: "Microsoft YaHei",
            color: "rgba(115, 114, 114, 1)",
            labelFormat: "none",
          },
        },
        tooltip: {
          show: true,
          fontFamily: "VUI-LCD",
          fontSize: 18,
          color: "#D3D3D3",
          nameFormat: "none",
          valueFormat: "none",
          textStyle: {
            fontFamily: "Microsoft YaHei",
            fontSize: 12,
            color: "rgb(102, 102, 102)",
          },
          borderColor: "rgb(211, 211, 211)",
          borderWidth: 1,
          backgroundColor: "rgb(255, 255, 255)",
        },
        color: ["rgba(24, 144, 255, 0.3)"],
      },
    };
  },
};
</script>
