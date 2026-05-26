<template>
  <div class="fgl-map-container" ref="container"></div>
</template>

<script>
import FGL from '@vislab/FGL';
import chinaGeojson from '@/assets/geojson/china.json';

export default {
  name: 'VisFglMap',
  mounted() {
    const scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: { z: 200 }
      },
      renderer: {
        alpha: true,
        autoClearColor: false
      }
    });
    const radius = 76;

    // ===== 基础贴图地球 =====
    const earth = new FGL.THREE.Earth.MeshBasicEarth({
      material: {
        map: require('@/assets/images/Earth_Color_8k.jpg')
      },
      geometry: { radius }
    });
    scene.add(earth);

    // ===== 线地球（GeojsonLineEarth）- 线地图叠加层 =====
    const lineEarth = new FGL.THREE.Earth.GeojsonLineEarth({
      material: {
        color: 0x4fb8d8,
        opacity: 1,
        useTerrian: false,
        transparent: true,
        depthTest: true
      },
      geometry: {
        radius: radius + 0.1,
        height: 0
      }
    });
    scene.add(lineEarth);

    // ===== 块地球（GeojsonShapeEarth）- 仅保留墙效果（立体边框），去掉面填充 =====
    // const shapeEarth = new FGL.THREE.Earth.GeojsonShapeEarth({
    //   material: {
    //     face: {
    //       color: 0x0a2a4a,
    //       opacity: 0,
    //       transparent: true,
    //       depthWrite: false,
    //       depthTest: false
    //     },
    //     wall: {
    //       color: 0x4fb8d8,
    //       opacity: 0.4,
    //       transparent: true,
    //       depthWrite: true,
    //       depthTest: true
    //     }
    //   },
    //   geometry: {
    //     radius: radius + 0.1,
    //     height: 0.3
    //   }
    // });
    // scene.add(shapeEarth);

    // ===== 中国区域线地图（GeojsonLineEarth）- 使用中国GeoJSON，线条更丰富 =====
    const chinaLineEarth = new FGL.THREE.Earth.GeojsonLineEarth({
      geojson: chinaGeojson,
      material: {
        color: 0x66d9ef,
        opacity: 0.7,
        useTerrian: false,
        transparent: true,
        depthTest: true
      },
      geometry: {
        radius: radius + 0.15,
        height: 0
      }
    });
    scene.add(chinaLineEarth);

    // ===== 中国区域块地图（GeojsonShapeEarth）- 省份边界墙效果 =====
    // const chinaShapeEarth = new FGL.THREE.Earth.GeojsonShapeEarth({
    //   geojson: chinaGeojson,
    //   material: {
    //     face: {
    //       color: 0x0a3a5a,
    //       opacity: 0,
    //       transparent: true,
    //       depthWrite: false,
    //       depthTest: false
    //     },
    //     wall: {
    //       color: 0x66d9ef,
    //       opacity: 0.5,
    //       transparent: true,
    //       depthWrite: true,
    //       depthTest: true
    //     }
    //   },
    //   geometry: {
    //     radius: radius + 0.15,
    //     height: 1.2
    //   }
    // });
    // scene.add(chinaShapeEarth);

    // ===== 外发光 - 半径远离地球表面，不影响地球清晰度 =====
    const outterHalo = new FGL.THREE.Halo.OutterHalo({
      material: {
        color: 0x4fb8d8,
        opacity: 0.25
      },
      geometry: {
        radius: radius + 18
      },
      animation: {
        animate: true,
        during: 8
      }
    });
    scene.add(outterHalo);

    // ===== 天空球 =====
    const skySphere = new FGL.SkySphere({
      color: 0x00ccff,
      radius: 900,
      map: require('@/assets/images/ball.jpg')
    });
    scene.add(skySphere);

    // ===== 飞线动画（Biu）- 多条不同颜色飞线 =====
    const biu = new FGL.THREE.Anime.Biu();
    scene.add(biu);

    // 北京 → 东京（青色）
    biu.create({
      during: 2,
      times: Infinity,
      color: 0x00e5ff,
      thickness: 0.4,
      crest: 35,
      radius: radius,
      length: 1,
      to: [139.69, 35.69],
      from: [116.4, 39.9]
    });

    // 北京 → 莫斯科（橙色）
    biu.create({
      during: 2.5,
      times: Infinity,
      delay: 0.5,
      color: 0xff9800,
      thickness: 0.3,
      crest: 30,
      radius: radius,
      length: 1,
      to: [37.62, 55.75],
      from: [116.4, 39.9]
    });

    // 北京 → 纽约（绿色）
    biu.create({
      during: 3,
      times: Infinity,
      delay: 1,
      color: 0x00ff88,
      thickness: 0.3,
      crest: 40,
      radius: radius,
      length: 1,
      to: [-74.0, 40.71],
      from: [116.4, 39.9]
    });

    // 北京 → 伦敦（黄色）
    biu.create({
      during: 2.8,
      times: Infinity,
      delay: 1.5,
      color: 0xffeb3b,
      thickness: 0.3,
      crest: 35,
      radius: radius,
      length: 1,
      to: [-0.12, 51.51],
      from: [116.4, 39.9]
    });

    // 上海 → 悉尼（粉色）
    biu.create({
      during: 2.2,
      times: Infinity,
      delay: 0.8,
      color: 0xff4081,
      thickness: 0.3,
      crest: 30,
      radius: radius,
      length: 1,
      to: [151.21, -33.87],
      from: [121.47, 31.23]
    });

    // 北京 → 巴西利亚（紫色）
    biu.create({
      during: 3.2,
      times: Infinity,
      delay: 2,
      color: 0xce93d8,
      thickness: 0.3,
      crest: 40,
      radius: radius,
      length: 1,
      to: [-47.88, -15.79],
      from: [116.4, 39.9]
    });

    // ===== 脉冲动画（Duang）- 不同颜色区分不同位置 =====
    const duang = new FGL.THREE.Anime.Duang();
    scene.add(duang);

    // 北京 - 青色
    duang.create({
      during: 1.5,
      times: Infinity,
      color: '#00e5ff',
      size: 8,
      radius: radius,
      to: [116.4, 39.9]
    });

    // 东京 - 橙色
    duang.create({
      during: 1.5,
      times: Infinity,
      delay: 0.3,
      color: '#ff9800',
      size: 6,
      radius: radius,
      to: [139.69, 35.69]
    });

    // 莫斯科 - 绿色
    duang.create({
      during: 1.5,
      times: Infinity,
      delay: 0.6,
      color: '#00ff88',
      size: 6,
      radius: radius,
      to: [37.62, 55.75]
    });

    // 纽约 - 黄色
    duang.create({
      during: 1.5,
      times: Infinity,
      delay: 0.9,
      color: '#ffeb3b',
      size: 6,
      radius: radius,
      to: [-74.0, 40.71]
    });

    // 伦敦 - 粉色
    duang.create({
      during: 1.5,
      times: Infinity,
      delay: 1.2,
      color: '#ff4081',
      size: 6,
      radius: radius,
      to: [-0.12, 51.51]
    });

    // 悉尼 - 紫色
    duang.create({
      during: 1.5,
      times: Infinity,
      delay: 0.4,
      color: '#ce93d8',
      size: 6,
      radius: radius,
      to: [151.21, -33.87]
    });

    // 上海 - 青色
    duang.create({
      during: 1.5,
      times: Infinity,
      delay: 0.2,
      color: '#00e5ff',
      size: 6,
      radius: radius,
      to: [121.47, 31.23]
    });

    // 巴西利亚 - 紫色
    duang.create({
      during: 1.5,
      times: Infinity,
      delay: 1.0,
      color: '#ce93d8',
      size: 6,
      radius: radius,
      to: [-47.88, -15.79]
    });

    // ===== 圆锥动画（Cone）- 关键节点标注 =====
    const cone = new FGL.THREE.Anime.Cone();
    scene.add(cone);

    // 北京
    cone.create({
      times: Infinity,
      radius: radius,
      to: [116.4, 39.9],
      size: 4,
      height: 15,
      colorLight: '#00e5ff',
      color: '#0a2a4a'
    });

    // ===== 相机视角定位到中国/亚洲区域 =====
    const controller = new FGL.THREE.Controller(scene);
    controller.viewTo([105, 30, 200], () => {}, 0);

    this.$scene = scene;
  },
  beforeDestroy() {
    if (this.$scene) {
      this.$scene.destroy();
    }
  }
};
</script>

<style scoped>
.fgl-map-container {
  width: 100%;
  height: 100%;
}
</style>
