# FGL 三维渲染引擎

`@vislab/FGL` 是雷尔团队基于 WebGL 自研的 Web 端三维渲染引擎，封装了行政区块地图、地球等场景的模型，以及一些高级模型、材质。

## 安装

```bash
yarn add @vislab/FGL
```

### 依赖说明

使用 FGL 依赖 [three.js 0.0.92](https://cdnjs.cloudflare.com/ajax/libs/three.js/r92/three.min.js) 版本，需全局引用 three.js，即将 three.js 作为静态文件引入项目。

## 使用

```javascript
import FGL from '@vislab/FGL';
```

## 浏览器支持

- Chrome 70+（推荐）
- 奇安信浏览器
- 全新 Edge

## 快速创建行政区块场景

常见行政区块场景由一个场景容器、行政区块地图、行政区块地图动画（非必需）及其他元素构成。

### 创建场景容器

场景容器是所有元素的载体，是地图和 DOM 的连接，创建场景容器需要传入一个 DOM 节点，及其对应的配置项。

```javascript
const scene = new FGL.Scene(div, {
  camera: {
    position: { x: 107.4, y: 33.42, z: 55 },
    lookAt: { x: 107.4, y: 33.42, z: 0 }
  },
  renderer: {
    alpha: true,
    autoClearColor: false
  }
});
```

行政区块场景采用 EPSG:54001 投影方式，可通过调节 `camera` 参数对场景可视域进行调整，通过调节 `renderer` 参数来调整场景渲染细节。

### 添加行政区块地图

行政区块地图默认自带世界 [GeoJSON](https://map.qianxin-inc.cn/cdns/geojsons/latest/world/world.json)，如需绘制特定行政区块，可修改 `geojson` 参数。

```javascript
const map = new FGL.TWO.Map.GeojsonLineMap({
  material: {
    color: 0x4fb8d8
  },
  position: {
    z: 3.5
  }
});
scene.add(map);
```

任何三维元素只有被添加至场景容器，才有可能被渲染出来。

### 添加环境

环境指烟雾、云层、远山、星空等，常用来作为场景的背景或烘托场景气氛等。

```javascript
const skyBox = new FGL.SkyBox({
  boxSize: 1500,
  maps: [
    '/cdns/fgl/resource/textures/skybox/left.jpg',
    '/cdns/fgl/resource/textures/skybox/right.jpg',
    '/cdns/fgl/resource/textures/skybox/top.jpg',
    '/cdns/fgl/resource/textures/skybox/bottom.jpg',
    '/cdns/fgl/resource/textures/skybox/front.jpg',
    '/cdns/fgl/resource/textures/skybox/back.jpg'
  ]
});
scene.add(skyBox);
```

### 添加动画生成器

行政区块动画生成器用于创建可添加至行政区块场景的动画。

```javascript
const duang = new FGL.TWO.Anime.Duang();
const biu = new FGL.TWO.Anime.Biu();
scene.add(duang);
scene.add(biu);
```

动画生成器同样需要添加至场景容器。

### 创建动画

动画由动画生成器创建，可通过调节 `times`、`during`、`delay` 等参数控制动画的延迟、时长等。

```javascript
const beijing = [91.1, 29.41],
  lasa = [116.2, 41.03];

biu.create({
  during: 2,
  times: Infinity,
  color: 0xffff00,
  thickness: 0.3,
  crest: 20,
  length: 1,
  to: [...lasa, 0],
  from: [...beijing, 0]
});

duang.create({
  during: 2,
  times: Infinity,
  color: 'hotpink',
  size: 5,
  radius: 10,
  to: lasa
});

duang.create({
  during: 2,
  times: Infinity,
  color: 'hotpink',
  size: 5,
  radius: 10,
  to: beijing
});
```

由于动画生成器已添加至场景容器，动画生成器生成的动画无需再添加至场景容器。

### 示例

```vue
<script>
export default {
  mounted() {
    // 创建一个场景容器scene
    const scene = new FGL.Scene(this.$refs.container, {
      // controllerDom: this.$refs.test1,
      camera: {
        position: {
          x: 107.4,
          y: 33.42,
          z: 55
        },
        lookAt: {
          x: 107.4,
          y: 33.42,
          z: 0
        }
      },
      renderer: [
        {
          type: 'GLRenderer', // 渲染器类型
          clearColor: '#ffffff', // 背景色
          alpha: false, // 是否透明
          antialias: true, // 开启抗锯齿
          toneMappingExposure: 1.0, // 色调曝光值，常用于模型加载
          physicallyCorrectLights: false, // 是否开启灯光校正，常用于模型加载
          gammaOutput: false, // 是否开启 Gamma 校正，常用于模型加载
          gammaFactor: 2 // Gamma 校正参数，常用于模型加载
        },
        {
          type: 'DomRenderer'
        }
      ]
    });
    // 创建一个地图
    const map = new FGL.TWO.Map.GeojsonLineMap({
      material: {
        color: '#4fb8d8'
      },
      position: {
        z: 0
      }
    });
    // 将地图添加至场景容器
    scene.add(map);
    // 创建一个动画生成器
    const biu = new FGL.TWO.Anime.Biu();
    const duang = new FGL.TWO.Anime.Duang();
    // 将动画生成器添加至场景容器
    map.add(biu);
    map.add(duang);
    // 用动画生成器创建一个动画
    const lasa = [91.1, 29.41],
      beijing = [116.2, 41.03];
    biu.create({
      during: 2,
      times: Infinity,
      color: 0xffff00,
      thickness: 0.3,
      crest: 20,
      length: 1,
      to: [...lasa, 0],
      from: [...beijing, 0]
    });
    duang.create({
      during: 2,
      times: Infinity,
      color: 'hotpink',
      size: 5,
      radius: 10,
      to: lasa
    });
    duang.create({
      during: 2,
      times: Infinity,
      color: 'hotpink',
      size: 5,
      radius: 10,
      to: beijing
    });

    // 创建环境
    // const skyBox = new FGL.SkyBox({
    //   boxSize: 1500,
    //   maps: [
    //     '/cdns/fgl/resource/textures/skybox/left.jpg',
    //     '/cdns/fgl/resource/textures/skybox/right.jpg',
    //     '/cdns/fgl/resource/textures/skybox/top.jpg',
    //     '/cdns/fgl/resource/textures/skybox/bottom.jpg',
    //     '/cdns/fgl/resource/textures/skybox/front.jpg',
    //     '/cdns/fgl/resource/textures/skybox/back.jpg'
    //   ]
    // })
    // // 将环境添加至场景容器
    // scene.add(skyBox)

    this.$scene = scene;
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

## 快速创建地球场景

常见地球场景由一个场景容器、地球、环境（非必需）、地球动画（非必需）及其他元素构成。

### 创建场景容器

场景容器是所有元素的载体，是地图和 DOM 的连接，创建场景容器需要传入一个 DOM 节点，及其对应的配置项。

```javascript
const scene = new FGL.Scene(div, {
  camera: {
    position: { z: 200 }
  },
  renderer: {
    alpha: true,
    autoClearColor: false
  }
});
```

地球场景使用了球面坐标，可通过调节 `camera` 参数对场景可视域进行调整，通过调节 `renderer` 参数来调整场景渲染细节。

### 添加地球

```javascript
const earth = new FGL.THREE.Earth.MeshBasicEarth({
  material: {
    map: '/cdns/fgl/resource/textures/earth/Earth_Color_8k.jpg'
  },
  geometry: {
    radius: 76
  }
});
scene.add(earth);
```

任何三维元素只有被添加至场景容器，才有可能被渲染出来。

### 添加环境

环境指烟雾、云层、远山、星空等，常用来作为场景的背景或烘托场景气氛等。

```javascript
const skySphere = new FGL.SkySphere({
  color: 0x00ccff,
  radius: 900,
  map: '/cdns/fgl/resource/textures/skyball/ball.jpg'
});
scene.add(skySphere);
```

### 添加动画生成器

地球动画生成器用于创建可添加至地球场景的动画。

```javascript
const duang = new FGL.THREE.Anime.Duang();
const biu = new FGL.THREE.Anime.Biu();
scene.add(duang);
scene.add(biu);
```

动画生成器同样需要添加至场景容器。

### 创建动画

动画由动画生成器创建，可通过调节 `times`、`during`、`delay` 等参数控制动画的延迟、时长等。

> **注意**：地球场景的飞线动画（biu）和脉冲动画（duang）需要传入 `radius` 参数（地球半径），坐标使用球面坐标 `[经度, 纬度]`，无需添加 z 分量。

```javascript
const radius = 76; // 地球半径

// 飞线动画 - 需要传 radius 参数
biu.create({
  during: 2,
  times: Infinity,
  color: 0xffff00,
  thickness: 5,
  crest: 40,
  radius: radius, // 地球半径
  length: 1,
  to: [-45, 5],
  from: [-145, -10]
});

// 脉冲动画 - 需要传 radius 参数
const pos = [
  [-45, 5],
  [-145, -10]
];
pos.forEach((to) => {
  duang.create({
    during: 2,
    times: Infinity,
    color: 'hotpink',
    size: 20,
    radius: radius, // 地球半径
    to
  });
});
```

由于动画生成器已添加至场景容器，动画生成器生成的动画无需再添加至场景容器。

### 示例

```vue
<script>
export default {
  mounted() {
    // 创建场景容器
    const scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: {
          z: 200
        }
      }
    });
    // 创建地球
    const radius = 76;
    const earth = new FGL.THREE.Earth.MeshBasicEarth({
      material: {
        map: '/cdns/fgl/resource/textures/earth/Earth_Color_8k.jpg'
      },
      geometry: {
        radius
      }
    });
    // 将地球添加至场景容器
    scene.add(earth);
    // 创建一个动画生成器
    const biu = new FGL.THREE.Anime.Biu();
    // 将动画生成器添加至场景容器
    scene.add(biu);
    // 用动画生成器创建一个动画
    biu.create({
      during: 2,
      times: Infinity,
      color: 0xffff00,
      thickness: 5,
      crest: 40,
      radius: radius,
      length: 1,
      to: [-45, 5],
      from: [-145, -10]
    });
    const duang = new FGL.THREE.Anime.Duang();
    scene.add(duang);
    const pos = [
      [-45, 5],
      [-145, -10]
    ];
    pos.forEach((to) => {
      duang.create({
        during: 2,
        times: Infinity,
        color: 'hotpink',
        size: 20,
        radius,
        to
      });
    });
    // 创建一个环境
    const skySphere = new FGL.SkySphere({
      color: 0x00ccff,
      radius: 900,
      map: '/cdns/fgl/resource/textures/skyball/ball.jpg'
    });
    // 将环境添加至场景容器
    scene.add(skySphere);
    this.$scene = scene;
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

## 模型定位

模型根据 GeoJSON 定位行政区地图。

### 加载模型

```javascript
const loader = new FGL.Loader.GLTFLoader();
const parser = new FGL.Parser.GLTFParser();

loader.load(modelUrls).then((res) => {
  const [district] = parser.parse(res);
  const { _children } = district;
  const models = _children.map((d) => {
    const model = new FGL.Model.GLTFModel(d);
    return model;
  });
});
```

- `FGL.Loader.GLTFLoader`：用于加载 glTF 模型的类
- `FGL.Parser.GLTFParser`：用于进一步解析由 `Loader.GLTFLoader` 加载的 glTF 模型的类
- `FGL.Model.GLTFModel`：基于 `Parser.GLTFParser` 的 `parse` 方法的解析结果封装的类，用于快速创建一个包含动画、UV 动画的 glTF 模型节点

### 定位行政区模型

```javascript
const locate = FGL.Utils.locateDistrictModels;

// locate(解析后的模型节点, 模型名称, geojson)
const { group } = locate(models, 'jk001', gyGeojson);
scene.add(group);
```

### 示例

```vue
<script>
import gyGeojson from '../../Assets/guiyang.json';
import modelUrls from '../../Assets/test.gltf';

const locate = FGL.Utils.locateDistrictModels;
const lngLat2Mercator = FGL.Utils.lngLat2Mercator;

export default {
  mounted() {
    // 创建一个场景容器scene
    const scene = new FGL.Scene(this.$refs.container, {
      camera: {
        near: 0.01,
        control: {
          minDistance: 0.1 // 最远距离
        },
        position: {
          x: 106.92354794868275,
          y: 27.45626442469986,
          z: 0.16096196831362966
        },
        lookAt: {
          x: 106.62013613482448,
          y: 27.4476803474152,
          z: 0.008579465562611382
        },
        up: {
          x: 0.04790026429921884,
          y: 0.013377171129495226,
          z: 0.998762542335582
        }
      }
    });

    // 用于加载 glTF 模型的类
    const loader = new FGL.Loader.GLTFLoader();
    // 用于进一步解析由 Loader.GLTFLoader 加载的 glTF 模型的类
    const parser = new FGL.Parser.GLTFParser();

    loader.load(modelUrls).then((res) => {
      const [district] = parser.parse(res);
      this.projectMain(district);
    });

    this.$scene = scene;
    this.getDistrict();
  },

  methods: {
    projectMain(district) {
      const { _children } = district;
      const models = _children.map((d) => {
        // 基于 Parser.GLTFParser 的 parser 方法的解析结果封装的类
        const model = new FGL.Model.GLTFModel(d);
        return model;
      });

      // 定位行政区模型
      const { group } = locate(models, 'jk001', gyGeojson);
      this.$scene.add(group);
    },
    // 加载行政区地区及打点验证模型是否定位成功
    getDistrict() {
      const map = new FGL.TWO.Map.GeojsonLineMap({
        geometry: {
          mercator: true // 开启墨卡托投影
        },
        geojson: gyGeojson,
        material: {
          color: '#4fb8d8'
        }
      });
      this.$scene.add(map);

      const duang = new FGL.TWO.Anime.Duang();
      this.$scene.add(duang);
      duang.create({
        during: 2,
        times: Infinity,
        color: 'hotpink',
        size: 0.1,
        radius: 5,
        to: lngLat2Mercator([106.69338710677715, 26.42092512027537])
      });
    }
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

## API 文档

### Scene

Scene 是 FGL 的基础，它用来渲染场景，是物体的容器，以及 dom 容器的承载对象。

#### Constructor

`Scene(domElement, sceneOptions)`

- `domElement`：dom 元素
- `sceneOptions`：配置参数

```javascript
const scene = new FGL.Scene(this.$refs.container, {
  camera: {
    position: {
      z: 100
    }
  },
  events: {
    openClick: true,
    openMouseMove: true
  }
});
```

#### sceneOptions 配置项及默认值

```javascript
{
  controllerDom: null, // 指定交互的dom，默认用传入的dom
  renderer: {}, // 见下述配置
  camera: {
    fov: 45, // 视角
    near: 2, // 视锥最近点
    far: 2000, // 视锥最远点
    position: { x: 0, y: 0, z: 1000 }, // 相机位置
    up: { x: 0, y: 1, z: 1 }, // 相机上方向
    lookAt: { x: 0, y: 0, z: 0 }, // 相机视点
    control: {
      type: 'Trackball', // 控制器类型
      maxDistance: 1000, // 最远距离
      minDistance: 1, // 最近距离
      noPan: false, // 拖拽位移, 鼠标右键控制
      noRotate: false, // 旋转
      noZoom: false // mousewheel远近
    }
  },
  scene: {
    position: { x: 0, y: 0, z: 0 } // 场景位置
  },
  ambientLight: {
    use: false, // 是否开启环境光
    color: 0xcccccc, // 环境光颜色
    intensity: 1 // 环境光强度
  },
  directionalLight: {
    use: false, // 是否开启平行光
    color: 0xcccccc, // 平行光颜色
    intensity: 1, // 平行光强度
    position: { x: 0, y: 0, z: 0 } // 平行光位置
  },
  events: {
    openClick: false, // 开启click
    openMouseMove: false // 开启mousemove
  },
  postProcessing: {
    bloom: {
      use: false, // 是否开启
      strength: 1, // 强度
      radius: 0.1, // 半径，值越大，Bloom 显示范围越大
      threshold: 0.01, // 过滤范围，值越大，能够 Bloom 的效果越少
      filter: false // 是否开启部分 Bloom
    },
    outline: {
      use: false // 是否开启
    },
    fxaa: {
      use: false // 是否开启
    }
  }
}
```

#### renderer 配置及默认值

**单 renderer**

```javascript
{
  clearColor: 0x000000, // 背景色
  alpha: false, // 是否透明
  antialias: true, // 是否开启抗锯齿
  specified: false, // 是否指定外部渲染器，常用于模型加载
  specifiedRenderer: null // 指定的外部渲染器，常用于模型加载
}
```

**多 renderer**

```javascript
[
  {
    type: 'GLRenderer', // 渲染器类型
    clearColor: 0x000000, // 背景色
    alpha: false, // 是否透明
    antialias: true, // 开启抗锯齿
    toneMappingExposure: 1.0, // 色调曝光值，常用于模型加载
    physicallyCorrectLights: false, // 是否开启灯光校正，常用于模型加载
    gammaOutput: false, // 是否开启 Gamma 校正，常用于模型加载
    gammaFactor: 2 // Gamma 校正参数，常用于模型加载
  },
  {
    type: 'DomRenderer'
  }
];
```

#### camera.control 配置及默认值

**type 为 Trackball**

```javascript
{
  type: 'Trackball',
  maxDistance: 1000,
  minDistance: 1,
  noPan: false,
  noRotate: false,
  noZoom: false
}
```

**type 为 Orbit**

```javascript
{
  type: 'Orbit',
  maxDistance: 1000,
  minDistance: 1,
  noPan: false,
  noRotate: false,
  noZoom: false,
  noDamping: false,
  minPolarAngle: Math.PI / 2,
  maxPolarAngle: Math.PI * 3 / 2,
  minAzimuthAngle: -0,
  maxAzimuthAngle: 0,
  dampingFactor: 0.05
}
```

#### Properties

| 属性             | 说明                                           |
| ---------------- | ---------------------------------------------- |
| `tScene`         | THREE.Scene 的实例                             |
| `tRenderer`      | Three.WebGLRenderer 的实例                     |
| `tDomScene`      | THREE.Scene 的实例                             |
| `tDomRenderer`   | THREE.CSS3DRenderer 的实例                     |
| `tCamera`        | THREE.PerspectiveCamera 的实例                 |
| `tCameraControl` | THREE.TrackballControls 的实例                 |
| `tAmbientLight`  | THREE.AmbientLight 的实例                      |
| `tRaycaster`     | THREE.Raycaster 的实例                         |
| `tMouse`         | 鼠标位置，只有在开启 click 或 mousemove 时使用 |

#### Methods

| 方法                                | 说明                                                                                 |
| ----------------------------------- | ------------------------------------------------------------------------------------ |
| `add(object, ...)`                  | 在场景中增加一个（或多个）物体，object 为 SkyObject 或 THREE.Object3D                |
| `remove(object, ...)`               | 在场景中删除一个（或多个）物体，object 为 SkyObject 或 THREE.Object3D                |
| `removeAll()`                       | 删除场景中所有物体                                                                   |
| `dispose()`                         | 销毁场景中所有 SkyObject 类型的实例，以及销毁 renderer                               |
| `destroy()`                         | 销毁场景及其事件，并调用 dispose                                                     |
| `start()`                           | 开始场景动画，默认开启                                                               |
| `stop()`                            | 暂停场景动画                                                                         |
| `setBloomObjects(objects)`          | 设置参与 Bloom 后期的物体，objects: Array\<Object\>，Object 为 THREE.Object3D 实例   |
| `setOutlineObjects(objects)`        | 设置参与 Outline 后期的物体，objects: Array\<Object\>，Object 为 THREE.Object3D 实例 |
| `fire(eventType, arg1, arg2, ...)`  | 触发事件                                                                             |
| `on(eventType, func, times)`        | 监听事件                                                                             |
| `once(eventType, func)`             | 监听一次事件                                                                         |
| `off(eventType, func)`              | 取消监听事件                                                                         |
| `worldPosToScreenPx({x,y,z})`       | 世界坐标转屏幕坐标                                                                   |
| `screenPxToWorldPos(x, y, [plane])` | 屏幕坐标转世界坐标，plane: [0,0,1]，z 为升维时 z 为 1，return: THREE.Vector3         |
| `onWindowResize()`                  | 更新场景宽高，场景视图大小调整后手动调用，window 的 resize 会自动触发该方法          |

---

### SkyObject

基于 THREE.Object3D 封装的可添加至 Scene 实例的基类。

#### Constructor

`SkyObject()` 创建一个 SkyObject 实例

#### Properties

| 属性          | 说明                                                 |
| ------------- | ---------------------------------------------------- |
| `observer`    | 事件监听的实例                                       |
| `skyChildren` | 所有类型为 SkyObject 的子实例                        |
| `lastName`    | 静态属性，类名，例：GeojsonLineEarth                 |
| `fullName`    | 静态属性，完整类名，例：THREE.Earth.GeojsonLineEarth |

#### Methods

| 方法                         | 说明                                                                                                  |
| ---------------------------- | ----------------------------------------------------------------------------------------------------- |
| `getUid()`                   | 返回对象唯一标识                                                                                      |
| `getTexture(t, defaultT)`    | 根据参数 t 的不同类型返回不同的贴图。t 为字符串则按 URL 加载，t 为对象则直接返回，t 为空返回 defaultT |
| `add(object, ...)`           | 在物体空间增加一个（或多个）实例，object 为 SkyObject 或 THREE.Object3D                               |
| `remove(object, ...)`        | 在物体空间中删除一个（或多个）实例，object 为 SkyObject 或 THREE.Object3D                             |
| `removeAll()`                | 删除物体空间中所有实例                                                                                |
| `dispose()`                  | 销毁该实例，并销毁实例上 Geometry 和 Material                                                         |
| `destroy()`                  | 调用 dispose，并销毁其所有子实例                                                                      |
| `start()`                    | 开始动画                                                                                              |
| `stop()`                     | 暂停动画                                                                                              |
| `fire(eventType, arg1, ...)` | 触发事件                                                                                              |
| `on(eventType, func, times)` | 监听事件                                                                                              |
| `once(eventType, func)`      | 监听一次事件                                                                                          |
| `off(eventType, func)`       | 取消监听事件                                                                                          |

---

### Anime [SkyObject]

基于 SkyObject 封装的动画基类，用于设置和获取动画属性。

#### Constructor

`Anime()` 创建一个 Anime 实例

#### Events

| 事件        | 说明                         |
| ----------- | ---------------------------- |
| `click`     | 点击时触发该事件             |
| `mousemove` | 鼠标移动到物体上时触发该事件 |

```javascript
// mousemove 事件示例
pu.on('mousemove', ({ target }) => {
  if (target) {
    t = target;
    target.setProperty('color', 'hotpink');
  } else {
    t && t.setProperty('color', 0xffff00);
    t = null;
  }
});
```

#### Properties

| 属性         | 说明                         |
| ------------ | ---------------------------- |
| `properties` | Map 的实例，用于保存动画属性 |
| `config`     | 静态属性，包含动画默认属性   |

**config 动画默认属性**

| 属性            | 说明                                                                                                                            |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `times`         | 动画重复次数，默认 1                                                                                                            |
| `elapsed`       | 动画历史运动时长累计，单位秒，默认 0                                                                                            |
| `during`        | 单次动画持续时长，单位秒，默认 2                                                                                                |
| `delay`         | 动画开始延迟时长，单位秒，默认 0                                                                                                |
| `animateToStay` | 是否在动画重复次数结束后保持动画状态，默认 false                                                                                |
| `stayAt`        | 最后一次动画重复次数结束后保持在哪一动画状态，有效值在 [0, 1.0] 区间内。仅在 animateToStay 开启且 times 在 [0, Infinity) 时有效 |

**stayAt 取值说明**

- 取值为 0 时，动画即将开始
- 取值为 (0, 1.0) 意为单次完整动画的进行程度，例如：取值 0.5，意为完整动画进行了 50%
- 取值为 1.0 时，单次动画完成

**config 动画属性参数使用小技巧**

- 动画无限循环：times 设置为 Infinity
- 动画添加即保持静止：times 为 0，animateToStay 为 true，stayAt 根据不同动画特效有所不同
  - Biu：stayAt 为 0.5 时飞线位于路径中间，为 1.0 时飞线单次动画结束，推荐 0.5
  - Duang：stayAt 为 0.5 时整体不透明度较高但尺寸较小，为 0.9 时圆点尺寸接近最大但外圈不透明度较低
- 动画添加后运动至 stayAt 所设置状态并保持静止：times 为 1，animateToStay 为 true
- 动画添加后运动 n-1 次，最后一次运动至 stayAt 所设置状态并保持静止：times 为 n，animateToStay 为 true

#### Methods

| 方法                        | 说明                                               |
| --------------------------- | -------------------------------------------------- |
| `setProperties(properties)` | 给属性赋值，每次被 AnimeEngine create 时调用       |
| `setProperty(key, value)`   | 设置属性                                           |
| `getProperty(key)`          | 查找属性 key 的值                                  |
| `getProperties()`           | 返回当前实例的所有属性，返回值是一个包含所有的对象 |
| `animate(delta)`            | 设置属性 elapsed 的值，增加当前动画的总时长        |

#### 示例

```vue
<script>
export default {
  mounted() {
    const scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: {
          z: 200
        }
      },
      events: {
        openMouseMove: true
      }
    });

    const earth = new FGL.THREE.Earth.GeojsonPointsEarth({
      material: {
        useTerrian: false,
        backSide: true
      },
      geometry: {
        radius: 50,
        height: 0
      }
    });
    scene.add(earth);

    const pu = new FGL.THREE.Anime.Pu();
    scene.add(pu);

    let t;
    pu.on('mousemove', ({ target }) => {
      if (target) {
        t = target;
        target.setProperty('color', 'hotpink');
      } else {
        t && t.setProperty('color', 0xffff00);
        t = null;
      }
    });

    pu.create({
      during: 1,
      times: Infinity,
      color: 0xffff00,
      size: 5,
      height: 10,
      to: [-15, 90],
      radius: 50
    });

    this.$scene = scene;
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

---

### AnimeEngine [SkyObject]

基于 SkyObject 封装的动画引擎基类，用于管理 Anime 及其运动。

#### Constructor

`AnimeEngine()` 创建一个 AnimeEngine 实例

#### Properties

| 属性       | 说明                                      |
| ---------- | ----------------------------------------- |
| `lastName` | 静态属性，类名，例：Duang                 |
| `fullName` | 静态属性，完整类名，例：THREE.Anime.Duang |

#### Methods

| 方法                 | 说明                                                          |
| -------------------- | ------------------------------------------------------------- |
| `create(properties)` | 创建并返回一个 Anime 子元素，properties 详见 Anime Properties |
| `remove(object)`     | 清除一个 Anime 子元素，object 为 SkyObject 或 THREE.Object3D  |
| `removeAll()`        | 删除挂载在当前实体上的所有 Anime 实例                         |
| `animate()`          | 根据每个动画自身的属性计算当前动画的显示或隐藏                |

#### Events

| 事件        | 返回值说明                                                                                                     |
| ----------- | -------------------------------------------------------------------------------------------------------------- |
| `click`     | `target`: 单击选中物体（FGL 动画实例）；`originalEvent`: 鼠标单击事件；`intersect`: 光线投射选中物体及相关信息 |
| `mousemove` | `target`: 悬浮选中物体（FGL 动画实例）；`originalEvent`: 鼠标单击事件；`intersect`: 光线投射选中物体及相关信息 |

**intersect 包含的属性**

| 属性        | 说明                             |
| ----------- | -------------------------------- |
| `distance`  | 射线投射原点和相交部分之间的距离 |
| `point`     | 相交部分的点（世界坐标）         |
| `face`      | 相交的面                         |
| `faceIndex` | 相交的面的索引                   |
| `object`    | 相交的物体                       |
| `uv`        | 相交部分点的 UV 坐标             |

---

### SkyBox [SkyObject]

基于 SkyObject 封装的用于创建整个场景的包裹的类，常用于场景的背景，以显示天空、空间或封闭结构的纹理，通过将六个纹理环绕到立方体上实现。

```javascript
const skyBox = new FGL.SkyBox({
  boxSize: 1500,
  maps: [
    '/cdns/fgl/resource/textures/skybox/left.jpg',
    '/cdns/fgl/resource/textures/skybox/right.jpg',
    '/cdns/fgl/resource/textures/skybox/top.jpg',
    '/cdns/fgl/resource/textures/skybox/bottom.jpg',
    '/cdns/fgl/resource/textures/skybox/front.jpg',
    '/cdns/fgl/resource/textures/skybox/back.jpg'
  ]
});
scene.add(skyBox);
```

#### Constructor

`SkyBox(boxOptions)`

- `boxOptions`：配置参数

#### boxOptions 配置项及默认值

```javascript
{
  boxSize: 1200, // 天空盒边长
  color: 0xffffff, // 天空盒颜色
  maps: [left, right, top, bottom, front, back], // 天空盒纹理图片，6张
  rotation: { x: 0, y: 0, z: 0 } // 旋转角度
}
```

#### Properties

| 属性       | 说明                                    |
| ---------- | --------------------------------------- |
| `mesh`     | THREE.Mesh 的实例（readonly）           |
| `fullName` | 返回完整类名字符串 "SkyBox"（readonly） |
| `lastName` | 返回类名字符串 "SkyBox"（readonly）     |

#### Methods

| 方法        | 说明             |
| ----------- | ---------------- |
| `dispose()` | 注销几何体和材质 |

#### 示例

```vue
<script>
export default {
  mounted() {
    this.$scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: {
          z: -100,
          y: 200
        },
        control: {
          maxDistance: 700
        }
      }
    });
    const skyBox = new FGL.SkyBox({
      boxSize: 1500,
      maps: [
        '/cdns/fgl/resource/textures/skybox/left.jpg',
        '/cdns/fgl/resource/textures/skybox/right.jpg',
        '/cdns/fgl/resource/textures/skybox/top.jpg',
        '/cdns/fgl/resource/textures/skybox/bottom.jpg',
        '/cdns/fgl/resource/textures/skybox/front.jpg',
        '/cdns/fgl/resource/textures/skybox/back.jpg'
      ]
    });
    this.$scene.add(skyBox);
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

---

### SkySphere [SkyObject]

基于 SkyObject 封装的用于创建整个场景的包裹的类，常用于创建场景的背景，以显示天空、空间或封闭结构的纹理，通过将一张纹理环绕到球体上实现。

```javascript
const skySphere = new FGL.SkySphere({
  color: 0x00ccff,
  radius: 900,
  map: '/cdns/fgl/resource/textures/skyball/ball.jpg'
});
scene.add(skySphere);
```

#### Constructor

`SkySphere(sphereOptions)`

- `sphereOptions`：配置参数

#### sphereOptions 配置项及默认值

```javascript
{
  radius: 800, // 天空球半径
  map: null, // 天空球图片
  color: 0xffffff, // 天空球颜色
  rotation: { x: 0, y: 0, z: 0 } // 旋转角度
}
```

#### Properties

| 属性       | 说明                                       |
| ---------- | ------------------------------------------ |
| `mesh`     | THREE.Mesh 的实例（readonly）              |
| `fullName` | 返回完整类名字符串 "SkySphere"（readonly） |
| `lastName` | 返回类名字符串 "SkySphere"（readonly）     |

#### Methods

| 方法        | 说明                   |
| ----------- | ---------------------- |
| `dispose()` | 注销几何体和材质，贴图 |

#### 示例

```vue
<script>
export default {
  mounted() {
    this.$scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: {
          z: 200
        }
      },
      control: {
        maxDistance: 500
      }
    });
    const skySphere = new FGL.SkySphere({
      color: 0x00ccff,
      radius: 900,
      map: '/cdns/fgl/resource/textures/skyball/ball.jpg'
    });
    this.$scene.add(skySphere);
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

---

### SkyCloud [SkyObject]

基于 SkyObject 封装的用于创建整个场景球形包裹的类，常用于显示云层。

```javascript
const skyCloud = new FGL.SkyCloud({
  radius: 200,
  map: '/cdns/fgl/resource/textures/cloud/clouds.jpg',
  color: 0x00ff00,
  range: 0.1,
  opacity: 0.9
});
scene.add(skyCloud);
```

#### Constructor

`SkyCloud(cloudOptions)`

- `cloudOptions`：配置参数

#### cloudOptions 配置项及默认值

```javascript
{
  radius: 1200, // 云层半径
  color: 0xffffff, // 云层颜色
  range: 0.1, // 场景正前方清晰（不被云层遮挡）范围，默认0.1，取值范围[0-1]
  opacity: 0.9, // 云层透明度，默认为0.1
  map: null // 云层贴图 uri
}
```

#### Properties

| 属性       | 说明                                      |
| ---------- | ----------------------------------------- |
| `mesh`     | THREE.Mesh 的实例（readonly）             |
| `fullName` | 返回完整类名字符串 "SkyCloud"（readonly） |
| `lastName` | 返回类名字符串 "SkyCloud"（readonly）     |

#### Methods

| 方法        | 说明                   |
| ----------- | ---------------------- |
| `dispose()` | 注销几何体，材质和贴图 |

#### 示例

```vue
<script>
export default {
  mounted() {
    this.$scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: {
          z: 500
        }
      }
    });
    const skyCloud = new FGL.SkyCloud({
      radius: 200,
      map: '/cdns/fgl/resource/textures/cloud/clouds.jpg',
      color: 0x00ff00,
      range: 0.1,
      opacity: 0.9
    });
    this.$scene.add(skyCloud);
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

---

### SkySmoke [SkyObject]

基于 SkyObject 封装的用于创建整个场景的球形包裹的类，常用于显示烟雾。

```javascript
const skySmoke = new FGL.SkySmoke({
  radius: 80,
  map: '/cdns/fgl/resource/textures/smoke/kaspersky_smoke.jpg',
  color: '#00ffff',
  opacity: 1
});
scene.add(skySmoke);
```

#### Constructor

`SkySmoke(smokeOptions)`

- `smokeOptions`：配置参数

#### smokeOptions 配置项及默认值

```javascript
{
  radius: 1200, // 云层半径
  height: 50, // 烟雾厚度
  color: 0xffffff, // 云层颜色
  opacity: 0.9, // 云层透明度，默认为0.1
  map: null // 云层贴图 uri
}
```

#### Properties

| 属性       | 说明                                      |
| ---------- | ----------------------------------------- |
| `mesh`     | THREE.Mesh 的实例（readonly）             |
| `fullName` | 返回完整类名字符串 "SkySmoke"（readonly） |
| `lastName` | 返回类名字符串 "SkySmoke"（readonly）     |

#### Methods

| 方法             | 说明                   |
| ---------------- | ---------------------- |
| `dispose()`      | 注销几何体，材质和贴图 |
| `animate(delta)` | delta 是动画运动的时间 |

#### 示例

```vue
<script>
export default {
  mounted() {
    this.$scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: {
          z: 500
        }
      },
      events: {
        openClick: true,
        openResize: true
      }
    });
    const skySmoke = new FGL.SkySmoke({
      radius: 80,
      map: '/cdns/fgl/resource/textures/smoke/kaspersky_smoke.jpg',
      color: '#00ffff',
      opacity: 1
    });
    this.$scene.add(skySmoke);
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

---

### SkyRipple [SkyObject]

基于 SkyObject 封装的用于创建涟漪动画的类，常用于创建场景背景。

```javascript
const ripple = new FGL.SkyRipple({
  height: 800,
  opacity: 0.7,
  size: 10,
  rippleWidth: 150,
  textureRepeat: true
});
scene.add(ripple);
```

#### Constructor

`SkyRipple(rippleOptions)`

- `rippleOptions`：配置参数

#### rippleOptions 配置项及默认值

```javascript
{
  width: 2000, // 涟漪水平方向范围
  height: 2000, // 涟漪垂直方向范围
  radius: 1000, // 涟漪方向为径向时的最大波动半径
  z: 0, // 涟漪在屏幕垂直方向位置
  texture: null, // 纹理 uri 或 图片base64
  textureRepeat: true, // 纹理是否重复
  color: '#00ffff', // 涟漪颜色
  opacity: 0.8, // 涟漪最亮处透明度
  size: 1.0, // 当纹理重复时，涟漪粒子的大小
  velocity: 1, // 涟漪波动速度
  rippleWidth: 50, // 可见涟漪宽度
  rippleDirection: 'radial' // 涟漪方向，详见下表
}
```

**rippleDirection 可选项及涟漪形状**

| 涟漪方向              | 含义         | 涟漪形状       |
| --------------------- | ------------ | -------------- |
| `radial`              | 径向         | 环形           |
| `top2Bottom`          | 从上到下     | 矩形           |
| `bottom2Top`          | 从下到上     | 矩形           |
| `left2Right`          | 从左到右     | 矩形           |
| `right2Left`          | 从右到左     | 矩形           |
| `topLeft2BottomRight` | 从左上至右下 | 被矩形切割条带 |
| `bottomRight2TopLeft` | 从右下至左上 | 被矩形切割条带 |
| `topRight2BottomLeft` | 从右上至左下 | 被矩形切割条带 |
| `bottomLeft2TopRight` | 从左下至右上 | 被矩形切割条带 |

#### Properties

| 属性       | 说明                                       |
| ---------- | ------------------------------------------ |
| `mesh`     | THREE.Mesh 的实例（readonly）              |
| `fullName` | 返回完整类名字符串 "SkyRipple"（readonly） |
| `lastName` | 返回类名字符串 "SkyRipple"（readonly）     |

#### Methods

| 方法        | 说明                                 |
| ----------- | ------------------------------------ |
| `dispose()` | 注销几何体和材质                     |
| `animate()` | 根据配置对象的属性值设置动画的属性值 |

#### 示例

```vue
<script>
import img from '../../../assets/textures/animation/point.png';

export default {
  mounted() {
    const scene = new FGL.Scene(this.$refs.ripple, {
      camera: {
        position: { z: 4000 }
      }
    });
    const ripple = new FGL.SkyRipple({
      height: 200,
      opacity: 0.7,
      size: 10,
      rippleWidth: 150,
      textureRepeat: true
    });
    scene.add(ripple);
  },
  beforeDestroy() {}
};
</script>
```

---

### SkyParticle [SkyObject]

基于 SkyObject 封装的用于创建粒子系统的类，常用于创建增强场景氛围的效果。

```javascript
const points = new FGL.SkyParticle({
  size: 50.0,
  opacity: 1.0,
  velocity: 0.5,
  sizeVelocity: 0,
  texture, // THREE.Texture 实例
  pathColor: 0xffffff,
  shapeOptions: {
    width: 1600,
    height: 800,
    depth: 500,
    direction: 'bottom2Top'
  },
  particleNum: 150
});
scene.add(points);
```

#### Constructor

`SkyParticle(particleOptions)`

- `particleOptions`：配置参数

#### particleOptions 配置项及默认值

```javascript
{
  shape: 'Box', // 粒子发射器形状，目前仅支持 'Box'
  shpeType: 'Mesh', // 粒子填充方式，目前仅支持 'Mesh'
  shapeOptions: { // 粒子发射器形状参数
    width: 100, // 形状宽度，限制粒子水平方向运动范围
    height: 100, // 形状高度，限制粒子垂直方向运动范围
    depth: 100, // 形状深度，限制粒子深度方向运动范围
    direction: 'bottom2Top' // 粒子运动方向：bottom2Top, top2Bottom, left2Right, right2Left, back2Front, front2Back
  },
  position: { x: 0, y: 0, z: 0 }, // 粒子发射器中心位置
  rotation: { x: 0, y: 0, z: 0 }, // 粒子发射器旋转弧度
  scale: { x: 1, y: 1, z: 1 }, // 粒子发射器缩放
  color: '#00ffff', // 粒子颜色
  opacity: 1.0, // 粒子透明度
  size: 1.0, // 粒子大小
  sizeVelocity: 1.0, // 粒子大小变化速度
  sizeAttenuation: true, // 粒子大小是否不随相机位置发生变化
  velocity: 1.0, // 粒子运动速度
  texture: null, // 粒子纹理，THREE.Texture 实例
  positionByLifeTime: null, // function，粒子位置随时间的变化
  colorByLifeTime: null, // function，粒子颜色随时间的变化
  opacityByLifeTime: null, // function，粒子透明度随时间的变化
  sizeByLifeTime: null, // function，粒子大小随时间的变化
  particleNum: 100 // 粒子数量
}
```

**粒子状态更新方法说明**

参数说明：`particleOptions` 中的所有参数、`lifeTime`（从粒子创建到当前所经历的时间）、`particleNum`（粒子总数）、`index`（粒子索引）、`currentPosition`（粒子当前位置）、`currentSize`（粒子当前尺寸）、`currentOpacity`（粒子透明度）、`currentColor`（粒子颜色）

FGL 优先使用用户自定义方法更新每个粒子位置、颜色、透明度及尺寸。用户自定义粒子状态更新方法未定义时，使用 SDK 内部方法进行更新：

- `positionByLifeTime`：返回值粒子位置 Object，例 `{x: 20, y: 20, z: 20}`，结合 shape 及 shapeOptions 中的 direction 参数对粒子位置进行更新，超出 shapeOptions 范围的粒子将会消失
- `colorByLifeTime`：返回值粒子颜色色值，String 或 16 进制 Number，例 `'rgb(255, 0, 0)'` 或 `'#ff0000'` 或 `0xff0000`
- `opacityByLifeTime`：返回值粒子不透明度，[0, 1] 区间内 Number，例 `0.5`
- `sizeByLifeTime`：返回值粒子大小 Number

#### Properties

| 属性       | 说明                                         |
| ---------- | -------------------------------------------- |
| `points`   | THREE.Points 的实例（readonly）              |
| `fullName` | 返回完整类名字符串 "SkyParticle"（readonly） |
| `lastName` | 返回类名字符串 "SkyParticle"（readonly）     |

#### Methods

| 方法                   | 说明                                                                                                                                                       |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `setProperties(props)` | 设置 particleOptions 中的部分参数，props: {position, rotation, scale, particleNum, color, size, opacity, velocity, sizeVelocity, sizeAttenuation, texture} |
| `animate(delta)`       | 根据配置对象的属性值设置动画的属性值                                                                                                                       |
| `destroy()`            | 注销材质和几何体                                                                                                                                           |

#### 示例

```vue
<script>
import img from '../../../assets/textures/plane/lightray-G-WHITE.png';

export default {
  mounted() {
    const scene = new FGL.Scene(this.$refs.particle, {});
    const loader = new THREE.TextureLoader();
    loader.load(img, function (texture) {
      const points = new FGL.SkyParticle({
        size: 50.0,
        opacity: 1.0,
        velocity: 0.5,
        sizeVelocity: 0,
        texture,
        pathColor: 0xffffff,
        shapeOptions: {
          width: 1600,
          height: 800,
          depth: 500,
          direction: 'bottom2Top'
        },
        particleNum: 150
      });
      scene.add(points);
    });
  },
  beforeDestroy() {}
};
</script>
```

---

### SkyGridPath [SkyObject]

基于 SkyObject 封装的用于创建网格路径动画的类，常用于创建场景背景。

```javascript
const gridPath = new FGL.SkyGridPath({
  width: 300
});
scene.add(gridPath);
```

#### Constructor

`SkyGridPath(gridPathOptions)`

- `gridPathOptions`：配置参数

#### gridPathOptions 配置项及默认值

```javascript
{
  width: 2000, // 网格宽度
  height: 1000, // 网格高度
  xSize: 50, // 单个网格水平方向宽度
  ySize: 50, // 单个网格垂直方向宽度
  // 网格
  showGrid: true, // 是否显示网格线
  gridColor: '#00ffff', // 网格线颜色
  gridOpacity: 0.2, // 网格线透明度
  // 网格交点
  showCross: true, // 是否显示网格交点
  crossColor: '#00ffff', // 网格交点颜色
  crossSize: 10.0, // 网格交点大小
  crossOpacity: 0.1, // 网格交点透明度
  crossTexture: null, // 网格交点纹理
  // 网格填充点
  showFillPoints: true, // 是否显示网格填充点
  fillPointSize: 1.0, // 网格填充点大小
  fillPointGap: 10.0, // 网格填充点间隔
  fillPointColor: '#00ffff', // 网格填充点颜色
  fillPointOpacity: 0.3, // 网格填充点透明度
  fillPointTexture: null, // 网格填充点纹理
  // 路径
  showPath: true, // 是否显示路径
  pathNum: 20, // 路径数量
  pathColor: '#00ffff', // 路径颜色
  pathOpacity: 0.3, // 路径透明度
  pathLength: 0.1, // 路径可见部分占路径整体长度的百分比
  pathVelocity: 1, // 路径移动速度
  z: 0 // 网格路径整体在屏幕垂直方向距离
}
```

#### Properties

| 属性       | 说明                                      |
| ---------- | ----------------------------------------- |
| `gridInfo` | Object（readonly），data 为网格节点数组   |
| `cross`    | THREE.Points 的实例（readonly）           |
| `paths`    | THREE.Group 的实例（readonly）            |
| `fullName` | 返回完整类名字符串 "GridPath"（readonly） |
| `lastName` | 返回类名字符串 "GridPath"（readonly）     |

#### Methods

| 方法                                                     | 说明                                         |
| -------------------------------------------------------- | -------------------------------------------- |
| `updateGridStyle({color, opacity})`                      | 更新网格样式：颜色、透明度                   |
| `updateCrossStyle({color, opacity, size, texture})`      | 更新网格交点样式：颜色、透明度、尺寸、纹理   |
| `updatePathStyle({color, opacity})`                      | 更新网格路径样式：颜色、透明度               |
| `updateFillPointsStyle({color, opacity, size, texture})` | 更新网格填充点样式：颜色、透明度、尺寸、纹理 |
| `showGrid(show)`                                         | 显示或隐藏网格，show: Boolean                |
| `showCross(show)`                                        | 显示或隐藏网格交点，show: Boolean            |
| `showFillPoints(show)`                                   | 显示或隐藏网格填充点，show: Boolean          |
| `showPath(show)`                                         | 显示或隐藏路径，show: Boolean                |

#### 示例

```vue
<script>
export default {
  mounted() {
    const scene = new FGL.Scene(this.$refs['grid-path'], {});
    const gridPath = new FGL.SkyGridPath({
      width: 3000
    });
    scene.add(gridPath);
  },
  beforeDestroy() {}
};
</script>
```

---

## 行政区块场景

### 地图类别

#### TWO.Map.MeshBasicMap [SkyObject]

基于 SkyObject 封装的用于生成贴图地图的类。

```javascript
const map = new FGL.TWO.Map.MeshBasicMap({
  material: {
    map: '/your/texture/url'
  }
});
scene.add(map);
```

#### Constructor

`TWO.Map.MeshBasicMap(basicOptions)`

- `basicOptions`：配置参数

#### basicOptions 配置项及默认值

```javascript
{
  geometry: {
    width: 360, // 宽度
    height: 180, // 高度
    widthSegments: 64, // 水平方向细分次数
    heightSegments: 64 // 垂直方向细分次数
  },
  material: {
    material: 'Basic', // 材质类型
    color: 0xffffff, // 颜色
    metalness: 0.0, // 金属度
    roughness: 0.5, // 粗糙度
    emissive: 0x000000, // 自发光颜色
    opacity: 1, // 透明度
    map: null, // 贴图
    transparent: false, // 是否透明
    depthTest: true, // 是否深度测试
    depthWrite: true, // 是否深度缓存
    alphaTest: 0, // 是否透明度测试
    blending: 'NormalBlending' // 颜色混合模式
  },
  scale: { x: 1, y: 1, z: 1 }, // 缩放
  position: { x: 0, y: 0, z: 0 } // 位置
}
```

#### Properties

| 属性       | 说明                                                     |
| ---------- | -------------------------------------------------------- |
| `mesh`     | THREE.Mesh 的实例（readonly）                            |
| `fullName` | 返回完整类名字符串 "TWO.Map.GeojsonBasicMap"（readonly） |
| `lastName` | 返回类名字符串 "GeojsonBasicMap"（readonly）             |

#### Methods

| 方法                            | 说明                                                                                                                                                    |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `setEnvMap(texture, intensity)` | 为地图设置环境贴图效果，texture: 环境贴图，intensity: 环境贴图强度，默认 1.0，仅当 material 为 Basic、Lambert、Phong、Standard、Physical 其中之一时有效 |
| `dispose()`                     | 注销当前实例上的几何体、材质、贴图                                                                                                                      |

#### 示例

```vue
<script>
export default {
  mounted() {
    const scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: {
          z: 250
        }
      }
    });
    const map = new FGL.TWO.Map.MeshBasicMap({
      material: {
        map: '/cdns/fgl/resource/textures/earth/Earth_Color_8k.jpg'
      }
    });
    scene.add(map);
    this.$scene = scene;
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

#### TWO.Map.GeojsonPointsMap [SkyObject]

基于 SkyObject 封装的用于生成点云地图的类。

```javascript
const map = new FGL.TWO.Map.GeojsonPointsMap({
  material: {
    color: '#4fb8d8'
  }
});
scene.add(map);
```

#### Constructor

`TWO.Map.GeojsonPointsMap(pointsOptions)`

- `pointsOptions`：配置参数

#### pointsOptions 配置项及默认值

```javascript
{
  geojson: worldGeojson,
  material: {
    color: 0x6FD5F0, // 颜色
    opacity: 1, // 透明度
    useTerrian: true, // 是否开启地形，不开启
    backSide: false, // 是否可见地球背面，不可见
    depthTest: false, // 是否开启深度测试，不开启
    size: 1.5 // 粒子大小
  },
  geometry: {
    mercator: false // 是否开启墨卡托投影，开启时，其上动画也需开启此项
  },
  scale: { x: 1, y: 1, z: 1 }, // 缩放
  position: { x: 0, y: 0, z: 0 } // 位置
}
```

#### Properties

| 属性       | 说明                                                      |
| ---------- | --------------------------------------------------------- |
| `fullName` | 返回完整类名字符串 "TWO.Map.GeojsonPointsMap"（readonly） |
| `lastName` | 返回类名字符串 "GeojsonPointsMap"（readonly）             |
| `points`   | 返回地图上的所有点（readonly）                            |

#### Methods

| 方法        | 说明                   |
| ----------- | ---------------------- |
| `dispose()` | 注销所有的几何体和材质 |

#### 示例

```vue
<script>
export default {
  mounted() {
    const scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: {
          z: 250
        }
      }
    });
    const map = new FGL.TWO.Map.GeojsonPointsMap({
      material: {
        color: '#4fb8d8'
      }
    });
    scene.add(map);
    this.$scene = scene;
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

---

#### TWO.Map.GeojsonLineMap [SkyObject]

基于 SkyObject 封装的用于生成线地图的类。

```javascript
const map = new FGL.TWO.Map.GeojsonLineMap({
  material: {
    color: '#4fb8d8'
  }
});
scene.add(map);
```

#### Constructor

`TWO.Map.GeojsonLineMap(lineOptions)`

- `lineOptions`：配置参数

#### lineOptions 配置项及默认值

```javascript
{
  geojson: worldGeojson, // 标准geojson文件
  material: {
    color: 0x6FD5F0, // 颜色
    opacity: 1, // 透明度
    lineWidth: 1 // 线的宽度
  },
  geometry: {
    mercator: false // 是否开启墨卡托投影，开启时，其上动画也需开启此项
  },
  anime: { // 扫光动画参数
    velocity: 2, // 扫光速度
    scanRange: 0.5, // 同时高亮的范围，值越大高亮色范围越长
    useScanColor: true, // 扫光时是否使用指定的高亮色进行扫光
    scanColor: '#F8c471' // 扫光时指定的扫光高亮色
  },
  scale: { x: 1, y: 1, z: 1 }, // 缩放
  position: { x: 0, y: 0, z: 0 } // 位置
}
```

#### Properties

| 属性   | 说明                                  |
| ------ | ------------------------------------- |
| `line` | THREE.LineSegments 的实例（readonly） |

#### Methods

| 方法               | 说明                                                   |
| ------------------ | ------------------------------------------------------ |
| `startAnimation()` | 开启扫光线动画                                         |
| `stopAnimation()`  | 暂停扫光线动画                                         |
| `dispose()`        | 停止当前的动画，并注销对应的地图和材质                 |
| `animate(delta)`   | 调用父类 SkyObject 的 animate 方法来控制动画的时间周期 |

#### 示例

```vue
<script>
export default {
  mounted() {
    const scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: {
          z: 250
        }
      }
    });
    const map = new FGL.TWO.Map.GeojsonLineMap({
      material: {
        color: '#4fb8d8'
      },
      position: {
        y: 0
      }
    });
    scene.add(map);
    this.$scene = scene;
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

---

#### TWO.Map.GeojsonWallMap [SkyObject]

基于 SkyObject 封装的用于生成立体边框地图的类。

```javascript
const map = new FGL.TWO.Map.GeojsonWallMap({
  material: {
    color: '#4fb8d8'
  },
  geometry: {
    height: 1.5
  }
});
scene.add(map);
```

#### Constructor

`TWO.Map.GeojsonWallMap(wallOptions)`

- `wallOptions`：配置参数

#### wallOptions 配置项及默认值

```javascript
{
  geojson: worldGeojson, // 标准geojson文件
  geometry: {
    height: 10, // 高度
    mercator: false // 是否开启墨卡托投影，开启时，其上动画也需开启此项
  },
  material: {
    material: 'Basic', // 材质类型
    color: 0x6FD5F0, // 颜色
    metalness: 0.0, // 金属度
    roughness: 0.5, // 粗糙度
    emissive: 0x000000, // 自发光颜色
    opacity: 1, // 透明度
    alphaTest: 0, // 是否开启透明度测试
    depthWrite: true, // 是否深度缓存
    transparent: true, // 是否透明
    blending: 'NormalBlending', // 颜色混合模式
    map: null // 贴图纹理或图片 URI
  },
  scale: { x: 1, y: 1, z: 1 }, // 缩放
  position: { x: 0, y: 0, z: 0 } // 位置
}
```

#### Properties

| 属性       | 说明                                                    |
| ---------- | ------------------------------------------------------- |
| `mesh`     | THREE.Mesh 的实例（readonly）                           |
| `fullName` | 返回完整类名字符串 "TWO.Map.GeojsonWallMap"（readonly） |
| `lastName` | 返回类名字符串 "GeojsonWallMap"（readonly）             |

#### Methods

| 方法                            | 说明                                                                                                                                                    |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `setEnvMap(texture, intensity)` | 为地图设置环境贴图效果，texture: 环境贴图，intensity: 环境贴图强度，默认 1.0，仅当 material 为 Basic、Lambert、Phong、Standard、Physical 其中之一时有效 |
| `dispose()`                     | 删除对应的几何体和材质                                                                                                                                  |

#### 示例

```vue
<script>
export default {
  mounted() {
    const scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: {
          z: 250,
          y: -100
        }
      }
    });
    const map = new FGL.TWO.Map.GeojsonWallMap({
      material: {
        color: '#4fb8d8'
      },
      geometry: {
        height: 1.5
      }
    });
    scene.add(map);
    this.$scene = scene;
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

---

#### TWO.Map.GeojsonShapeMap [SkyObject]

基于 SkyObject 封装的用于生成形状地图的类。

```javascript
const map = new FGL.TWO.Map.GeojsonShapeMap({
  material: {
    opacity: 1,
    map: '/your/texture/url'
  },
  geometry: {
    amount: 2,
    steps: 1
  }
});
scene.add(map);
```

#### Constructor

`TWO.Map.GeojsonShapeMap(shapeOptions)`

- `shapeOptions`：配置参数

#### shapeOptions 配置项及默认值

```javascript
{
  geojson: worldGeojson, // 标准geojson文件
  geometry: {
    amount: 0, // 高度
    bevelEnabled: false, // 是否使用斜角
    bevelSegments: 5, // 斜角尺寸
    steps: 2, // 斜角分段数
    bevelSize: 1, // 斜角厚度
    bevelThickness: 0, // 拉伸体段数
    mercator: false // 是否开启墨卡托投影，开启时，其上动画也需开启此项
  },
  material: {
    material: 'Basic', // 材质类型
    color: 0x6FD5F0, // 颜色
    metalness: 0.0, // 金属度
    roughness: 0.5, // 粗糙度
    emissive: 0x000000, // 自发光颜色
    opacity: 1, // 透明度
    alphaTest: 0, // 是否开启透明度测试
    depthWrite: true, // 是否深度缓存
    transparent: true, // 是否透明
    blending: 'NormalBlending', // 颜色混合模式
    map: null // 贴图
  },
  scale: { x: 1, y: 1, z: 1 }, // 缩放
  position: { x: 0, y: 0, z: 0 } // 位置
}
```

#### Properties

| 属性       | 说明                                                     |
| ---------- | -------------------------------------------------------- |
| `mesh`     | THREE.Mesh 的实例（readonly）                            |
| `fullName` | 返回完整类名字符串 "TWO.Map.GeojsonShapeMap"（readonly） |
| `lastName` | 返回类名字符串 "GeojsonShapeMap"（readonly）             |

#### Methods

| 方法                            | 说明                                                                                                                                                    |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `setEnvMap(texture, intensity)` | 为地图设置环境贴图效果，texture: 环境贴图，intensity: 环境贴图强度，默认 1.0，仅当 material 为 Basic、Lambert、Phong、Standard、Physical 其中之一时有效 |
| `dispose()`                     | 注销所有的几何体和材质                                                                                                                                  |

#### 示例

```vue
<script>
import blur from '../../../../assets/textures/plane/blur.png';
export default {
  mounted() {
    const scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: {
          z: 250
        }
      }
    });
    const map = new FGL.TWO.Map.GeojsonShapeMap({
      material: {
        opacity: 1,
        map: blur
      },
      geometry: {
        amount: 2,
        steps: 1,
        mercator: false
      }
    });
    scene.add(map);
    this.$scene = scene;
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

---

#### TWO.Map.GeojsonInteractionMap [SkyObject]

基于 SkyObject 封装的用于生成地图交互的类。

> **使用说明**：使用交互需打开 scene 中对应的 openMouseMove 或 openClick 选项。

```javascript
const scene = new FGL.Scene(this.$refs.container, {
  // ...,
  events: {
    openClick: true
  }
});
const interactionMap = new FGL.TWO.Map.GeojsonInteractionMap({
  geojson,
  triggerOn: 'click',
  debugger: false
});
scene.add(interactionMap);
```

#### Constructor

`TWO.Map.GeojsonInteractionMap(basicOptions)`

- `basicOptions`：配置参数

#### basicOptions 配置项及默认值

```javascript
{
  field: 'adcode', // geojson中 properties 作为 key 的字段
  geojson: worldGeojson, // 标准geojson文件
  geometry: {
    mercator: false
  },
  material: {
    fill: 'white', // 高亮填充颜色，支持 rgba
    stroke: 'white', // 高亮边框颜色，支持 rgba
    strokeWidth: 2, // 高亮边框宽度
    opacity: 0.5 // 高亮填充透明度，整体透明度
  },
  triggerOn: 'mousemove', // 触发机制 'mousemove' || 'click' || 'none' || 'click|mousemove'
  scale: { x: 1, y: 1, z: 1 }, // 缩放
  position: { x: 0, y: 0, z: 0 }, // 位置
  mapIns: null // 其他地图实例，用来做定位，优先级高于 scale 和 position
}
```

#### Properties

| 属性       | 说明                                                           |
| ---------- | -------------------------------------------------------------- |
| `mesh`     | THREE.Mesh 的实例，地球本身（readonly）                        |
| `fullName` | 返回完整类名字符串 "TWO.Map.GeojsonInteractionMap"（readonly） |
| `lastName` | 返回类名字符串 "GeojsonInteractionMap"（readonly）             |

#### Methods

| 方法                     | 说明                                                                             |
| ------------------------ | -------------------------------------------------------------------------------- |
| `trigger({type, value})` | 主动触发交互事件，type: 事件类型（click、mouseMove），value: 触发项 field 对应值 |

#### 示例

```vue
<script>
import geojson from '../../../../../.vuepress/assets/geojson/china.json';
import blur from '../../../../assets/textures/plane/blur.png';

export default {
  mounted() {
    const scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: { z: 100, x: 110, y: 30 },
        lookAt: { z: 0, x: 110, y: 30 }
      },
      events: {
        openClick: true,
        openMouseMove: true
      }
    });
    const self = this;
    const callback = ({ target }) => {
      console.log(target);
      target && load(target);
    };

    function load(adcode) {
      let url;
      if (adcode === 'CN') {
        url = `https://vis.qianxin-inc.cn/cdns/geojsons/2020/country/${adcode}.json`;
      } else {
        url = `https://vis.qianxin-inc.cn/cdns/geojsons/latest/geojsonAll/${adcode}.json`;
      }
      fetch(url)
        .then((res) => res.json())
        .then((res) => {
          addMap(res);
        });
    }

    const addMap = (res) => {
      if (self.$map) {
        scene.remove(self.$map);
        self.$map.destroy();
        self.$interactionMap.off('click', callback);
        scene.remove(self.$interactionMap);
        self.$interactionMap.destroy();
      }
      const map = new FGL.TWO.Map.GeojsonLineMap({
        geojson: res,
        material: { opacity: 1, map: blur },
        geometry: { amount: 1, steps: 1 }
      });
      var interactionMap = new FGL.TWO.Map.GeojsonInteractionMap({
        geojson: res,
        triggerOn: 'mousemove',
        debugger: false,
        material: {
          fill: 'rgba(255, 255, 255, 0.2)',
          stroke: 'rgba(255, 255, 255, 0.8)',
          strokeWidth: 2
        }
      });
      interactionMap.trigger({ type: 'click', value: '110000' });
      interactionMap.on('click', callback);
      self.$map = map;
      self.$interactionMap = interactionMap;
      scene.add(map, interactionMap);
    };
    load('CN');
    this.$scene = scene;
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

---

#### TWO.Map.GeojsonLabelMap [SkyObject]

基于 SkyObject 封装的用于生成地图文字的类。

> **使用说明**：domWidth 和 domHeight 为必填项。

```javascript
const map = new FGL.TWO.Map.GeojsonLabelMap({
  geojson,
  material: {
    domWidth: this.$refs.container.clientWidth,
    domHeight: this.$refs.container.clientHeight,
    color: '#fff',
    sizeAttenuation: false,
    depthTest: false
  }
});
scene.add(map);
```

#### Constructor

`TWO.Map.GeojsonLabelMap(basicOptions)`

- `basicOptions`：配置参数

#### basicOptions 配置项及默认值

```javascript
{
  geojson: worldGeojson, // 标准geojson文件
  field: 'name', // geojson中的 properties 的字段
  geometry: {
    mercator: false
  },
  material: {
    domWidth: 1, // 容器宽，必填
    domHeight: 1, // 容器高，必填
    color: '#ffffff',
    fontSize: 14,
    depthTest: true,
    transparent: true,
    opacity: 1, // transparent 为 true 时生效
    fillColor: 'rgba(0,0,0,0)',
    staticHeight: 1.5, // sizeAttenuation 为 false 时生效，为三维中静态高度
    sizeAttenuation: true
  },
  scale: { x: 1, y: 1, z: 1 }, // 缩放
  position: { x: 0, y: 0, z: 0 }, // 位置
  mapIns: null // 其他地图实例，用来做定位，优先级高于 scale 和 position
}
```

#### Properties

| 属性       | 说明                                                     |
| ---------- | -------------------------------------------------------- |
| `fullName` | 返回完整类名字符串 "TWO.Map.GeojsonLabelMap"（readonly） |
| `lastName` | 返回类名字符串 "GeojsonLabelMap"（readonly）             |
| `label`    | 返回实例上所有的标签（readonly）                         |

#### Methods

| 方法        | 说明                 |
| ----------- | -------------------- |
| `dispose()` | 注销实例上所有的标签 |

#### 示例

```vue
<script>
import geojson from '../../../../../.vuepress/assets/geojson/china.json';
import blur from '../../../../assets/textures/plane/blur.png';

export default {
  mounted() {
    const scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: { z: 50, x: 110, y: 35 },
        lookAt: { z: 0, x: 110, y: 35 }
      }
    });
    const base = new FGL.TWO.Map.GeojsonShapeMap({
      geojson,
      material: {
        opacity: 1,
        map: blur
      },
      geometry: {
        amount: 1,
        steps: 1
      },
      position: {
        z: -1
      }
    });
    const map = new FGL.TWO.Map.GeojsonLabelMap({
      geojson,
      material: {
        color: '#fff',
        sizeAttenuation: false,
        depthTest: false,
        transparent: true,
        staticHeight: 1
      }
    });
    scene.add(base, map);
    this.$scene = scene;
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

---

#### TWO.Map.SeaMap [SkyObject]

基于 SkyObject 封装的用于生成海材质的类。

> **使用说明**：使用前需开启场景 Scene 中的 ambientLight 和 directionalLight。
> **注意**：map 和 normalMap 需要配合使用，其中 map 为必填项。

```javascript
const scene = new FGL.Scene({
  // ...,
  ambientLight: { use: true },
  directionalLight: { use: true }
});
const map = new FGL.TWO.Map.SeaMap({
  material: {
    map: '/cdns/fgl/resource/textures/sea/Sea_Diffuse.jpg',
    normalMap: '/cdns/fgl/resource/textures/sea/Sea_Normal.jpg',
    bumpMap: '/cdns/fgl/resource/textures/sea/Sea_Normal.jpg',
    repeat: [2, 1]
  }
});
scene.add(map);
```

#### Constructor

`TWO.Map.SeaMap(basicOptions)`

- `basicOptions`：配置参数

#### basicOptions 配置项及默认值

```javascript
{
  geometry: {
    width: 360,
    height: 180,
    widthSegments: 64,
    heightSegments: 64
  },
  material: {
    color: 0xffffff,
    roughness: 0.18,
    metalness: 0.36,
    transparent: false,
    opacity: 0.9,
    normalMap: null, // 法线贴图
    bumpMap: null,
    map: null, // 贴图
    repeat: [1, 1], // 纹理重复次数
    OPF: [0.0005, 0.0005] // offset per frame
  },
  scale: { x: 1, y: 1, z: 1 },
  position: { x: 0, y: 0, z: 0 },
  rotation: { x: 0, y: 0, z: 0 },
  geometryInstance // typeof THREE.Geometry() instance
}
```

#### Properties

| 属性       | 说明                                            |
| ---------- | ----------------------------------------------- |
| `mesh`     | THREE.Mesh 的实例（readonly）                   |
| `fullName` | 返回完整类名字符串 "TWO.Map.SeaMap"（readonly） |
| `lastName` | 返回类名字符串 "SeaMap"（readonly）             |

#### Methods

| 方法        | 说明                               |
| ----------- | ---------------------------------- |
| `dispose()` | 注销对应的几何体、材质、贴图       |
| `animate()` | 通过更新材质每一帧的偏移来实现动画 |

#### 示例

```vue
<script>
export default {
  mounted() {
    const scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: { z: 20, x: 113, y: 22.5 },
        lookAt: { z: 0, x: 113, y: 22.5 },
        near: 0.1,
        far: 1000
      },
      ambientLight: {
        use: true,
        intensity: 1,
        color: 0xffffff
      },
      directionalLight: {
        intensity: 0.1,
        color: 0xffffff,
        position: { x: -0.5, y: 0.5, z: 1.0 },
        use: true
      }
    });
    const map = new FGL.TWO.Map.SeaMap({
      material: {
        map: '/cdns/fgl/resource/textures/sea/Sea_Diffuse.jpg',
        normalMap: '/cdns/fgl/resource/textures/sea/Sea_Normal.jpg',
        bumpMap: '/cdns/fgl/resource/textures/sea/Sea_Normal.jpg',
        repeat: [2, 1]
      }
    });
    scene.add(map);
    this.$scene = scene;
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

### 动画

行政区块场景的动画基类和动画引擎基类，详见上方 [Anime](#anime-skyobject) 和 [AnimeEngine](#animeengine-skyobject)。

行政区块场景下的动画生成器使用 `FGL.TWO.Anime` 命名空间，包括：

- `FGL.TWO.Anime.Duang`：脉冲动画（圆点）
- `FGL.TWO.Anime.Cover`：圆罩动画
- `FGL.TWO.Anime.Pu`：小喇叭动画
- `FGL.TWO.Anime.Anchor`：锚点动画
- `FGL.TWO.Anime.Hu`：光锥动画
- `FGL.TWO.Anime.Cone`：圆锥动画
- `FGL.TWO.Anime.Cube`：立方体动画
- `FGL.TWO.Anime.Biu`：飞线动画
- `FGL.TWO.Anime.ShapeEngine`：形状引擎动画
- `FGL.TWO.Anime.Sprite`：序列帧动画

#### TWO.Anime.Duang [AnimeEngine]

基于 AnimeEngine 封装的用于创建圆点（脉冲）的类。

```javascript
const duang = new FGL.TWO.Anime.Duang();
scene.add(duang);

duang.create({
  during: 1,
  times: Infinity,
  color: 'hotpink',
  size: 50,
  to: [0, 0]
});
```

##### Constructor

`TWO.Anime.Duang()`

##### Performance

数量 1k，占 9M 内存，一次 render 12ms。数量 1w，占 90M 内存，一次 render 120ms。

##### Properties

| 属性       | 说明                                             |
| ---------- | ------------------------------------------------ |
| `mesh`     | THREE.Mesh 的实例（readonly）                    |
| `fullName` | 返回完整类名字符串 "TWO.Anime.Duang"（readonly） |
| `lastName` | 返回类名字符串 "Duang"（readonly）               |

##### Methods

| 方法                   | 说明                                                 |
| ---------------------- | ---------------------------------------------------- |
| `create(properties)`   | 创建并返回一个动画元素                               |
| `dispose()`            | 注销当前实例上的材质、贴图和几何体                   |
| `animate()`            | 调用父类的 animate 方法，根据对应的属性实现动画      |
| `setProperties(props)` | 参数为一个配置对象，根据传入的参数设置动画相关的属性 |

**create(properties) 参数说明**

| 属性            | 说明                                                                                         |
| --------------- | -------------------------------------------------------------------------------------------- |
| `mercator`      | Boolean，to 参数是否需要使用墨卡托投影，默认为 false，当所使用地图为墨卡托投影时，需开启此项 |
| `to`            | Array[lng, lat, z]，目标经纬度及对应 z 值，默认为 0（necessary）                             |
| `color`         | Color，圆点颜色，默认 0xffff00                                                               |
| `texture`       | THREE.Texture 实例，默认圆点                                                                 |
| `size`          | Number，圆点半径，默认 2                                                                     |
| `times`         | Number，动画重复次数，默认 1                                                                 |
| `during`        | Number，运动时长，单位秒，默认 2                                                             |
| `delay`         | Number，运动延时，单位秒，默认 0                                                             |
| `animateToStay` | 是否在动画重复次数结束后保持动画状态，默认 false                                             |
| `stayAt`        | 动画重复次数结束后保持在哪一动画状态，有效值在 [0, 1.0] 区间内                               |

不同的动画参数配置及组合可用于实现不同的动画效果，详见 [Anime](#anime-skyobject)。

##### 示例

```vue
<script>
export default {
  mounted() {
    const scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: {
          z: 250
        }
      },
      events: {
        openMouseMove: true
      }
    });
    const duang = new FGL.TWO.Anime.Duang();
    scene.add(duang);

    duang.on('animationStart', (obj) => {
      console.log(obj);
    });

    duang.create({
      during: 1,
      times: Infinity,
      color: 'hotpink',
      size: 50,
      to: [0, 0],
      delay: 10
    });
    this.$scene = scene;
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

---

#### TWO.Anime.Cover [AnimeEngine]

基于 AnimeEngine 封装的用于创建圆罩的类。

```javascript
const cover = new FGL.TWO.Anime.Cover();
scene.add(cover);

cover.create({
  during: 1,
  times: Infinity,
  color: 0x00ff00,
  lightColor: 0xff5500,
  size: 5,
  to: [0, 0]
});
```

##### Constructor

`TWO.Anime.Cover()`

##### Performance

数量 100，占 750M 内存，一次 render 1.5ms。数量 200，占 1.5G 内存，一次 render 3ms。

##### Properties

| 属性       | 说明                                             |
| ---------- | ------------------------------------------------ |
| `mesh`     | THREE.Mesh 的实例（readonly）                    |
| `fullName` | 返回完整类名字符串 "TWO.Anime.Cover"（readonly） |
| `lastName` | 返回类名字符串 "Cover"（readonly）               |

##### Methods

| 方法                   | 说明                                                 |
| ---------------------- | ---------------------------------------------------- |
| `create(properties)`   | 创建并返回一个动画元素                               |
| `dispose()`            | 注销几何体、材质                                     |
| `animate(delta)`       | delta 设置动画的周期，控制动画的状态                 |
| `setProperties(props)` | 参数为一个配置对象，根据传入的参数设置动画相关的属性 |

**create(properties) 参数说明**

| 属性            | 说明                                                                                         |
| --------------- | -------------------------------------------------------------------------------------------- |
| `mercator`      | Boolean，to 参数是否需要使用墨卡托投影，默认为 false，当所使用地图为墨卡托投影时，需开启此项 |
| `to`            | Array[lng, lat, z]，目标经纬度及对应 z 值，默认为 0（necessary）                             |
| `color`         | Color，圆罩颜色，默认 0xffff00                                                               |
| `lightColor`    | Color，移动光的颜色，默认 0xffcc00                                                           |
| `minOpacity`    | Number，最小透明度                                                                           |
| `maxOpacity`    | Number，最大透明度                                                                           |
| `size`          | Number，圆罩半径，默认 1                                                                     |
| `scaleType`     | String，动画类型，默认 'repeat'，可选 'large'、'small'                                       |
| `times`         | Number，动画重复次数，默认 1                                                                 |
| `during`        | Number，运动时长，单位秒，默认 2                                                             |
| `delay`         | Number，运动延时，单位秒，默认 0                                                             |
| `animateToStay` | 是否在动画重复次数结束后保持动画状态，默认 false                                             |
| `stayAt`        | 动画重复次数结束后保持在哪一动画状态，有效值在 [0, 1.0] 区间内                               |

不同的动画参数配置及组合可用于实现不同的动画效果，详见 [Anime](#anime-skyobject)。

##### 示例

```vue
<script>
export default {
  mounted() {
    const scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: {
          z: 55
        }
      },
      events: {
        openMouseMove: true
      }
    });

    const cover = new FGL.TWO.Anime.Cover();
    scene.add(cover);

    cover.create({
      during: 1,
      times: Infinity,
      color: 0x00ff00,
      lightColor: 0xff5500,
      size: 5,
      to: [0, 0]
    });
    this.$scene = scene;
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

---

#### TWO.Anime.Pu [AnimeEngine]

基于 AnimeEngine 封装的用于创建小喇叭的类。

```javascript
const pu = new FGL.TWO.Anime.Pu();
scene.add(pu);

pu.create({
  during: 1,
  times: Infinity,
  color: 0xffff00,
  size: 5,
  height: 10,
  to: [0, 10]
});
```

##### Constructor

`TWO.Anime.Pu()`

##### Performance

数量 1k，占 140M 内存，一次 render 22ms。数量 5k，占 600M 内存，一次 render 120ms。

##### Properties

| 属性       | 说明                                          |
| ---------- | --------------------------------------------- |
| `circle`   | THREE.Mesh 的实例，返回顶部的圆环（readonly） |
| `fullName` | 返回完整类名字符串 "TWO.Anime.Pu"（readonly） |
| `lastName` | 返回类名字符串 "Pu"（readonly）               |
| `cylinder` | 返回整个圆台几何体（readonly）                |

##### Methods

| 方法                   | 说明                                                 |
| ---------------------- | ---------------------------------------------------- |
| `create(properties)`   | 创建并返回一个动画元素                               |
| `dispose()`            | 注销几何体、材质                                     |
| `animate(delta)`       | delta 设置动画的周期，控制动画的状态                 |
| `setProperties(props)` | 参数为一个配置对象，根据传入的参数设置动画相关的属性 |

**create(properties) 参数说明**

| 属性            | 说明                                                                                         |
| --------------- | -------------------------------------------------------------------------------------------- |
| `mercator`      | Boolean，to 参数是否需要使用墨卡托投影，默认为 false，当所使用地图为墨卡托投影时，需开启此项 |
| `to`            | Array[lng, lat, z]，目标经纬度及对应 z 值，默认为 0（necessary）                             |
| `color`         | Color，小喇叭颜色，默认 0xffff00                                                             |
| `size`          | Number，小喇叭半径，默认 1                                                                   |
| `height`        | Number，小喇叭高度，默认 2                                                                   |
| `times`         | Number，动画重复次数，默认 1                                                                 |
| `during`        | Number，单次运动时长，单位秒，默认 2                                                         |
| `delay`         | Number，运动延时，单位秒，默认 0                                                             |
| `animateToStay` | 是否在动画重复次数结束后保持动画状态，默认 false                                             |
| `stayAt`        | 动画重复次数结束后保持在哪一动画状态，有效值在 [0, 1.0] 区间内                               |

不同的动画参数配置及组合可用于实现不同的动画效果，详见 [Anime](#anime-skyobject)。

##### 示例

```vue
<script>
export default {
  mounted() {
    const scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: {
          z: 200
        }
      },
      events: {
        openMouseMove: true
      }
    });

    let pu = new FGL.TWO.Anime.Pu();
    scene.add(pu);

    let to = [0, 10];
    pu.create({
      during: 1,
      times: Infinity,
      color: 0xffff00,
      size: 5,
      height: 10,
      to: to
    });

    this.$scene = scene;
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

---

#### TWO.Anime.Anchor [AnimeEngine]

基于 AnimeEngine 封装的用于创建锚点的类。

```javascript
const anchor = new FGL.TWO.Anime.Anchor();
scene.add(anchor);

anchor.create({
  during: 1,
  times: Infinity,
  color: 'hotpink',
  height: 60,
  size: 6,
  to: [0, -30]
});
```

##### Constructor

`TWO.Anime.Anchor()`

##### Performance

数量 100，占 100M 内存，一次 render 1ms。数量 1k，占 1.1G 内存，一次 render 11ms。

##### Properties

| 属性       | 说明                                              |
| ---------- | ------------------------------------------------- |
| `mesh`     | THREE.Mesh 的实例（readonly）                     |
| `fullName` | 返回完整类名字符串 "TWO.Anime.Anchor"（readonly） |
| `lastName` | 返回类名字符串 "Anchor"（readonly）               |

##### Methods

| 方法                   | 说明                                                 |
| ---------------------- | ---------------------------------------------------- |
| `create(properties)`   | 创建并返回一个动画元素                               |
| `dispose()`            | 注销几何体、材质                                     |
| `animate(delta)`       | delta 设置动画的周期，控制动画的状态                 |
| `setProperties(props)` | 参数为一个配置对象，根据传入的参数设置动画相关的属性 |

**create(properties) 参数说明**

| 属性            | 说明                                                                                               |
| --------------- | -------------------------------------------------------------------------------------------------- |
| `mercator`      | Boolean，from、to 参数是否需要使用墨卡托投影，默认为 false，当所使用地图为墨卡托投影时，需开启此项 |
| `to`            | Array[lng, lat, z]，目标经纬度及对应 z 值，默认为 0（necessary）                                   |
| `color`         | Color，锚点颜色，默认 0xffff00                                                                     |
| `size`          | Number，锚点半径，默认 2                                                                           |
| `height`        | Number，锚点高度，默认 10                                                                          |
| `times`         | Number，动画重复次数，默认 1                                                                       |
| `during`        | Number，运动时长，单位秒，默认 2                                                                   |
| `delay`         | Number，运动延时，单位秒，默认 0                                                                   |
| `animateToStay` | 是否在动画重复次数结束后保持动画状态，默认 false                                                   |
| `stayAt`        | 动画重复次数结束后保持在哪一动画状态，有效值在 [0, 1.0] 区间内                                     |

不同的动画参数配置及组合可用于实现不同的动画效果，详见 [Anime](#anime-skyobject)。

##### 示例

```vue
<script>
export default {
  mounted() {
    const scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: {
          z: 150,
          y: -80
        }
      },
      events: {
        openMouseMove: true
      }
    });
    const anchor = new FGL.TWO.Anime.Anchor();
    scene.add(anchor);

    anchor.create({
      during: 1,
      times: Infinity,
      color: 'hotpink',
      height: 80,
      size: 6,
      to: [0, -30]
    });
    this.$scene = scene;
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

---

#### TWO.Anime.Hu [AnimeEngine]

基于 AnimeEngine 封装的用于创建光锥的类。

```javascript
let hu = new FGL.TWO.Anime.Hu();
scene.add(hu);

hu.create({
  texture: '/you/textureImage/url',
  hexRadius: 20,
  hexSegment: 6,
  scaleMin: 0.5,
  scaleMax: 2,
  hexVisible: true,
  coneVisible: true,
  coneWidth: 40,
  coneHeight: 180,
  color: 0x00ffff,
  during: 0.4,
  times: Infinity,
  to: [0, -140, 0]
});
```

##### Constructor

`TWO.Anime.Hu()`

##### Performance

数量 1k，占 9M 内存，一次 render 32ms。

##### Properties

| 属性       | 说明                                          |
| ---------- | --------------------------------------------- |
| `mesh`     | THREE.Mesh 的实例（readonly）                 |
| `fullName` | 返回完整类名字符串 "TWO.Anime.Hu"（readonly） |
| `lastName` | 返回类名字符串 "Hu"（readonly）               |

##### Methods

| 方法                   | 说明                                                 |
| ---------------------- | ---------------------------------------------------- |
| `create(properties)`   | 创建并返回一个动画元素                               |
| `dispose()`            | 注销几何体、材质                                     |
| `animate(delta)`       | delta 设置动画的周期，控制动画的状态                 |
| `setProperties(props)` | 参数为一个配置对象，根据传入的参数设置动画相关的属性 |

**create(properties) 参数说明**

| 属性            | 说明                                                                                         |
| --------------- | -------------------------------------------------------------------------------------------- |
| `mercator`      | Boolean，to 参数是否需要使用墨卡托投影，默认为 false，当所使用地图为墨卡托投影时，需开启此项 |
| `to`            | Array[lng, lat, z]，目标经纬度及对应 z 值，默认为 0（necessary）                             |
| `color`         | Color，光锥颜色，默认 0x00ffff                                                               |
| `texture`       | URI，光锥纹理                                                                                |
| `coneHeight`    | Number，光锥高度，默认 50                                                                    |
| `coneWidth`     | Number，光锥宽度，默认 5                                                                     |
| `coneVisible`   | Boolean，光锥是否可见，默认 true                                                             |
| `hexSegment`    | Number，光锥底部形状，默认 6（六边形），取值范围 [3-64]                                      |
| `hexRadius`     | Float，光锥底部形状半径，默认 2.5                                                            |
| `hexMargin`     | Float，光锥底部填充与外框间距，默认 0.5                                                      |
| `hexVisible`    | Boolean，光锥底部是否可见，默认 true                                                         |
| `scaleMin`      | Float，光锥的最小放大倍数，默认 0.5                                                          |
| `scaleMax`      | Float，光锥的最大放大倍数，默认 1                                                            |
| `times`         | Number，动画重复次数，默认 1                                                                 |
| `during`        | Number，运动时长，单位秒，默认 2                                                             |
| `delay`         | Number，运动延时，单位秒，默认 0                                                             |
| `animateToStay` | 是否在动画重复次数结束后保持动画状态，默认 false                                             |
| `stayAt`        | 动画重复次数结束后保持在哪一动画状态，有效值在 [0, 1.0] 区间内                               |

不同的动画参数配置及组合可用于实现不同的动画效果，详见 [Anime](#anime-skyobject)。

##### 示例

```vue
<script>
export default {
  mounted() {
    var scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: {
          z: 500,
          y: -300,
          x: 0
        }
      },
      renderer: {
        alpha: false,
        autoClearColor: false
      },
      events: {
        openMouseMove: true
      }
    });
    const hu = new FGL.TWO.Anime.Hu();
    scene.add(hu);
    hu.create({
      hexRadius: 20,
      hexSegment: 6,
      scaleMin: 0.5,
      scaleMax: 2,
      hexVisible: true,
      coneVisible: true,
      coneWidth: 40,
      coneHeight: 180,
      color: 0x00ffff,
      during: 2,
      times: Infinity,
      to: [0, -140, 0]
    });

    this.$scene = scene;
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

---

#### TWO.Anime.Cone [AnimeEngine]

基于 AnimeEngine 封装的用于创建圆锥的类。

```javascript
const cone = new FGL.TWO.Anime.Cone();
scene.add(cone);

cone.create({
  to: [0, -10],
  times: Infinity,
  size: 4,
  height: 20,
  colorLight: 0xfff7c2,
  color: 0xa02a63
});
```

##### Constructor

`TWO.Anime.Cone()`

##### Performance

数量 100，占 150M 内存，一次 render 2ms。数量 1k，占 1400M 内存，一次 render 24ms。

##### Properties

| 属性       | 说明                                                                                   |
| ---------- | -------------------------------------------------------------------------------------- |
| `mesh`     | 返回包含两个 THREE.Mesh 实例的对象，分别表示动画内层的几何体和外层的几何体（readonly） |
| `fullName` | 返回完整类名字符串 "TWO.Anime.Cone"（readonly）                                        |
| `lastName` | 返回类名字符串 "Cone"（readonly）                                                      |

##### Methods

| 方法                   | 说明                                                 |
| ---------------------- | ---------------------------------------------------- |
| `create(properties)`   | 创建并返回一个动画元素                               |
| `dispose()`            | 注销几何体、材质                                     |
| `animate(delta)`       | delta 设置动画的周期，控制动画的状态                 |
| `setProperties(props)` | 参数为一个配置对象，根据传入的参数设置动画相关的属性 |

**create(properties) 参数说明**

| 属性            | 说明                                                                                         |
| --------------- | -------------------------------------------------------------------------------------------- |
| `mercator`      | Boolean，to 参数是否需要使用墨卡托投影，默认为 false，当所使用地图为墨卡托投影时，需开启此项 |
| `to`            | Array[lng, lat, z]，目标经纬度及对应 z 值，默认为 0（necessary）                             |
| `color`         | Color，圆锥内层颜色，默认 0xffff00                                                           |
| `colorLight`    | Color，圆锥外层颜色，默认 0xffcc00                                                           |
| `size`          | Number，圆锥半径，默认 1                                                                     |
| `height`        | Number，圆锥高度，默认 1                                                                     |
| `speed`         | Number，光锥外层环运动速度，默认 2                                                           |
| `round`         | Number，光锥外层环厚度，默认 4                                                               |
| `times`         | Number，动画重复次数，默认 1                                                                 |
| `during`        | Number，运动时长，单位秒，默认 2                                                             |
| `delay`         | Number，运动延时，单位秒，默认 0                                                             |
| `animateToStay` | 是否在动画重复次数结束后保持动画状态，默认 false                                             |
| `stayAt`        | 动画重复次数结束后保持在哪一动画状态，有效值在 [0, 1.0] 区间内                               |

不同的动画参数配置及组合可用于实现不同的动画效果，详见 [Anime](#anime-skyobject)。

##### 示例

```vue
<script>
export default {
  mounted() {
    const scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: {
          z: 50,
          y: 0
        }
      },
      events: {
        openMouseMove: true
      }
    });

    const cone = new FGL.TWO.Anime.Cone();
    cone.create({
      to: [0, -10],
      times: Infinity,
      size: 4,
      height: 20,
      colorLight: 0xfff7c2,
      color: 0xa02a63
    });
    cone.children[0].rotateX(Math.PI / -2);
    scene.add(cone);
    this.$scene = scene;
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

---

#### TWO.Anime.Cube [AnimeEngine]

基于 AnimeEngine 封装的用于创建立方体的类。

```javascript
const cube = new FGL.TWO.Anime.TCube();
scene.add(cube);

cube.create({
  to: [0, -8, 0],
  times: Infinity,
  height: 10,
  segment: 4,
  topRadius: 0.5,
  bottomRadius: 0.5,
  color: '#fF221B',
  opacity: 0.5
});
```

##### Constructor

`TWO.Anime.Cube()`

##### Performance

数量 1k，占 60M 内存。数量 1w，占 600M 内存。

##### Properties

| 属性       | 说明                                            |
| ---------- | ----------------------------------------------- |
| `mesh`     | 返回当前动画几何体实例（readonly）              |
| `fullName` | 返回完整类名字符串 "TWO.Anime.Cube"（readonly） |
| `lastName` | 返回类名字符串 "Cube"（readonly）               |

##### Methods

| 方法                   | 说明                                                 |
| ---------------------- | ---------------------------------------------------- |
| `create(properties)`   | 创建并返回一个动画元素                               |
| `dispose()`            | 注销几何体、材质                                     |
| `animate(delta)`       | delta 设置动画的周期，控制动画的状态                 |
| `setProperties(props)` | 参数为一个配置对象，根据传入的参数设置动画相关的属性 |

**create(properties) 参数说明**

| 属性            | 说明                                                                                         |
| --------------- | -------------------------------------------------------------------------------------------- |
| `mercator`      | Boolean，to 参数是否需要使用墨卡托投影，默认为 false，当所使用地图为墨卡托投影时，需开启此项 |
| `to`            | Array[lng, lat, z]，目标经纬度及对应 z 值，默认为 0（necessary）                             |
| `height`        | Number，立方体高度，默认 1                                                                   |
| `color`         | Color，立方体颜色，默认 0x00ffff                                                             |
| `opacity`       | Float，立方体透明度，默认 0.7                                                                |
| `topRadius`     | Float，立方体顶部半径，默认 1                                                                |
| `bottomRadius`  | Float，立方体底部半径，默认 1                                                                |
| `segment`       | Number，立方体底部形状，默认 6（六边形），取值范围 [3-64]                                    |
| `transparent`   | Boolean，是否透明，默认 true                                                                 |
| `depthWrite`    | Boolean，是否写入深度，默认 true                                                             |
| `depthTest`     | Boolean，是否参与深度测试，默认 false                                                        |
| `blending`      | String，颜色混合模式，默认 'AdditiveBlending'                                                |
| `faceTexture`   | THREE.Texture 实例，默认 null                                                                |
| `wallTexture`   | THREE.Texture 实例，默认 null                                                                |
| `times`         | Number，动画重复次数，默认 1                                                                 |
| `during`        | Number，运动时长，单位秒，默认 2                                                             |
| `delay`         | Number，运动延时，单位秒，默认 0                                                             |
| `animateToStay` | 是否在动画重复次数结束后保持动画状态，默认 false                                             |
| `stayAt`        | 动画重复次数结束后保持在哪一动画状态，有效值在 [0, 1.0] 区间内                               |

不同的动画参数配置及组合可用于实现不同的动画效果，详见 [Anime](#anime-skyobject)。

##### 示例

```vue
<script>
export default {
  mounted() {
    const scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: {
          z: 20,
          y: -30
        }
      },
      events: {
        openMouseMove: true
      }
    });
    let cube = new FGL.TWO.Anime.TCube();

    scene.add(cube);
    const to = [0, -8, 0];
    cube.create({
      to,
      times: Infinity,
      height: 10,
      segment: 4,
      topRadius: 0.5,
      bottomRadius: 0.5,
      color: '#fF221B',
      opacity: 0.5
    });
    this.$scene = scene;
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

---

#### TWO.Anime.Biu [AnimeEngine]

基于 AnimeEngine 封装的用于创建飞线的类。

```javascript
const biu = new FGL.TWO.Anime.Biu();
scene.add(biu);

biu.create({
  during: 2,
  times: Infinity,
  color: 0x00ffff,
  thickness: 0.8,
  showPath: true,
  crest: 20,
  length: 1,
  to: [90, 0],
  from: [-90, 1]
});
```

##### Constructor

`TWO.Anime.Biu()`

##### Performance

数量 1k，占 30M 内存，一次 render 11ms。数量 1w，占 300M 内存，一次 render 120ms。

##### Properties

| 属性       | 说明                                           |
| ---------- | ---------------------------------------------- |
| `mesh`     | THREE.Mesh 的实例（readonly）                  |
| `fullName` | 返回完整类名字符串 "TWO.Anime.Biu"（readonly） |
| `lastName` | 返回类名字符串 "Biu"（readonly）               |

##### Methods

| 方法                   | 说明                                                 |
| ---------------------- | ---------------------------------------------------- |
| `create(properties)`   | 创建并返回一个动画元素                               |
| `dispose()`            | 注销几何体、材质、贴图                               |
| `animate(delta)`       | delta 设置动画的周期，控制动画的状态                 |
| `setProperties(props)` | 参数为一个配置对象，根据传入的参数设置动画相关的属性 |

**create(properties) 参数说明**

| 属性                | 说明                                                                                                                       |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `mercator`          | Boolean，from、to 参数是否需要使用墨卡托投影，默认为 false，当所使用地图为墨卡托投影时，需开启此项                         |
| `from`              | Array[lng, lat, z]，飞线起点经纬度及对应 z 值，默认为 0（necessary）                                                       |
| `to`                | Array[lng, lat, z]，飞线终点经纬度及对应 z 值，默认为 0（necessary）                                                       |
| `showFly`           | 是否显示飞线层，默认 true                                                                                                  |
| `thickness`         | Number，飞线粗细，默认 1                                                                                                   |
| `color`             | Color，飞线颜色，默认 0xffff00                                                                                             |
| `opacity`           | 飞线透明度，默认 1                                                                                                         |
| `texture`           | url，默认圆点                                                                                                              |
| `repeat`            | boolean，默认 false，如果开启则 fly 会重复                                                                                 |
| `showPath`          | Boolean，是否显示路径线，默认 false                                                                                        |
| `pathThickness`     | Number，路径粗细，默认 1                                                                                                   |
| `pathColor`         | Color，路径线颜色，默认 0xffffff                                                                                           |
| `pathOpacity`       | 路径透明度，默认 1                                                                                                         |
| `pathTexture`       | url，默认为虚线                                                                                                            |
| `pathTextureRepeat` | Array，默认为 [1, 50]，第一项表示垂直飞线飞行方向纹理重复次数，第二项表示飞线飞行方向纹理重复次数，pType 不为 scale 时生效 |
| `pathTextureScaleX` | 路径纹理重复密度，pType 为 scale 时生效                                                                                    |
| `cType`             | 弧度计算方式，默认 crest，是绝对值，可以切换为 arc，则和距离成正比                                                         |
| `crest`             | Number，飞线弧度，默认 6                                                                                                   |
| `arc`               | Number，飞线弧度比例，默认 0.2                                                                                             |
| `length`            | Number，飞线长度与距离比值，默认 1，值越大飞线越长                                                                         |
| `times`             | Number，动画重复次数，默认 1                                                                                               |
| `during`            | Number，运动时长，单位秒，默认 2                                                                                           |
| `delay`             | Number，运动延时，单位秒，默认 0                                                                                           |
| `animateToStay`     | 是否在动画重复次数结束后保持动画状态，默认 false                                                                           |
| `stayAt`            | 动画重复次数结束后保持在哪一动画状态，有效值在 [0, 1.0] 区间内                                                             |

不同的动画参数配置及组合可用于实现不同的动画效果，详见 [Anime](#anime-skyobject)。

##### 示例

```vue
<script>
export default {
  mounted() {
    const scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: {
          z: 100
        }
      },
      events: {
        openMouseMove: true
      }
    });

    const biu = new FGL.TWO.Anime.Biu();
    scene.add(biu);

    const from = [-90, 1];
    const to = [90, 0];
    biu.create({
      during: 2,
      times: Infinity,
      thickness: 0.6,
      showPath: true,
      length: 0.2,
      crest: 20,
      to: to,
      from: from
    });

    this.$scene = scene;
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

---

#### TWO.Anime.ShapeEngine [AnimeEngine]

基于 AnimeEngine 封装的用于创建形状引擎的类。

```javascript
const shapeEngine = new FGL.TWO.Anime.ShapeEngine();
scene.add(shapeEngine);
const texture = new THREE.TextureLoader().load('/your/texture/url');
const map = shapeEngine.create(china.features[0], {
  color: 'rgb(0, 255, 255)',
  transparent: true,
  opacity: 1,
  material: 'Basic',
  height: 5,
  texture: texture
});
```

##### Constructor

`TWO.Anime.ShapeEngine()`

##### Properties

| 属性       | 说明                                                   |
| ---------- | ------------------------------------------------------ |
| `fullName` | 返回完整类名字符串 "TWO.Anime.ShapeEngine"（readonly） |
| `lastName` | 返回类名字符串 "ShapeEngine"（readonly）               |

##### Methods

| 方法                    | 说明                          |
| ----------------------- | ----------------------------- |
| `create(...properties)` | 创建并返回一个形状元素        |
| `remove(shape)`         | 从集合中移除当前的 shape 实例 |

**create(...properties) 参数说明**

参数为两个参数的组合：

```javascript
[
  geojsonFeature,
  {
    position: [0, 0, 0], // 世界坐标
    mercator: false, // 形状是否使用墨卡托投影
    height: 1, // 形状拉伸高度
    material: 'Basic', // 形状材质，可选项包括：'Basic', 'Phong', 'Lambert'等
    color: 0x00ffff, // 形状材质颜色，16进制，rgba，hsl均可
    opacity: 1, // 形状材质透明度，地图材质是否透明为真时生效
    texture: null, // 形状纹理，THREE.Texture 实例
    bbox: null, // 形状包围盒
    transparent: false, // 形状材质是否透明
    times: 1, // 动画重复次数，默认 1
    during: 1, // 单次运动时长，单位秒，默认 2
    delay: 0 // 运动延时，单位秒，默认 0
  }
];
```

##### 示例

```vue
<script>
import china from '../../../../assets/geojson/china.json';
import * as turf from '@turf/turf';
import blur from '../../../../assets/textures/plane/blur.png';

export default {
  mounted() {
    const texture = new THREE.TextureLoader().load(blur);
    const scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: {
          z: 250
        }
      }
    });
    const bbox = turf.bbox(china);
    // 以新疆为例，用shapeEngine创建地图
    const shapeEngine = new FGL.TWO.Anime.ShapeEngine();
    scene.add(shapeEngine);
    const map = shapeEngine.create(china.features[0], {
      color: 'rgb(0, 255, 255)',
      transparent: true,
      opacity: 1,
      material: 'Basic',
      height: 5,
      texture: texture
    });

    // 将地图放大，并移动到场景中央
    const center = turf.center({
      type: 'FeatureCollection',
      features: [china.features[0]]
    }).geometry.coordinates;
    const scale = 10;
    map.scale.x = scale;
    map.scale.y = scale;
    map.translateX(scale * -1 * center[0]);
    map.translateY(scale * -1 * center[1]);

    this.$scene = scene;
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

---

#### TWO.Anime.Sprite [AnimeEngine]

基于 AnimeEngine 封装的用于创建序列帧的类。

```javascript
const sprite = new FGL.TWO.Anime.Sprite();
scene.add(sprite);

sprite.create({
  radius: 100,
  size: 20,
  to: [0, 0],
  times: Infinity,
  row: 8,
  col: 8
});
```

##### Constructor

`TWO.Anime.Sprite()`

##### Properties

| 属性       | 说明                                              |
| ---------- | ------------------------------------------------- |
| `mesh`     | THREE.Mesh 的实例（readonly）                     |
| `fullName` | 返回完整类名字符串 "TWO.Anime.Sprite"（readonly） |
| `lastName` | 返回类名字符串 "Sprite"（readonly）               |

##### Methods

| 方法                   | 说明                                                 |
| ---------------------- | ---------------------------------------------------- |
| `create(properties)`   | 创建并返回一个动画元素                               |
| `dispose()`            | 注销几何体、材质                                     |
| `animate(delta)`       | delta 设置动画的周期，控制动画的状态                 |
| `setProperties(props)` | 参数为一个配置对象，根据传入的参数设置动画相关的属性 |

**create(properties) 参数说明**

| 属性            | 说明                                                                                         |
| --------------- | -------------------------------------------------------------------------------------------- |
| `to`            | Array[lng, lat, z]，序列帧目标经纬度及对应 z 值，默认为 0（necessary）                       |
| `mercator`      | Boolean，to 参数是否需要使用墨卡托投影，默认为 false，当所使用地图为墨卡托投影时，需开启此项 |
| `row`           | Number，序列帧行数                                                                           |
| `col`           | Number，序列帧列数                                                                           |
| `frame`         | Number，播放帧数                                                                             |
| `texture`       | URI，序列帧纹理                                                                              |
| `size`          | Number，序列帧大小                                                                           |
| `times`         | Number，动画重复次数，默认 1                                                                 |
| `during`        | Number，运动时长，单位秒，默认 2                                                             |
| `delay`         | Number，运动延时，单位秒，默认 0                                                             |
| `animateToStay` | 是否在动画重复次数结束后保持动画状态，默认 false                                             |
| `stayAt`        | 动画重复次数结束后保持在哪一动画状态，有效值在 [0, 1.0] 区间内                               |

不同的动画参数配置及组合可用于实现不同的动画效果，详见 [Anime](#anime-skyobject)。

**Sprite 纹理及使用方式（默认值）**

| 属性      | 说明                      |
| --------- | ------------------------- |
| `texture` | URI，默认序列帧纹理       |
| `row`     | 10，默认纹理列数为 10     |
| `col`     | 7，默认纹理行数为 7       |
| `frame`   | 64，默认纹理实际帧数为 64 |

##### 示例

```vue
<script>
export default {
  methods: {
    data() {
      return {
        $scene: null,
        sprite: null
      };
    },
    init() {
      const scene = new FGL.Scene(this.$refs.container, {
        camera: {
          position: {
            z: 500,
            y: 0
          },
          control: {
            noRotate: false,
            noZoom: false
          }
        },
        events: {
          openClick: false,
          openMouseMove: true
        }
      });
      this.$scene = scene;
      this.initSprite();
    },
    initSprite() {
      this.sprite = new FGL.TWO.Anime.Sprite();
      this.$scene.add(this.sprite);
      this.sprite.create({
        radius: 100,
        size: 100,
        during: 6,
        times: Infinity,
        to: [0, 0],
        row: 8,
        col: 8
      });
    }
  },
  mounted() {
    this.init();
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

---

### Controller

#### TWO.Controller

2D（行政区块地图）控制器，用于控制 2D 场景下相机的行为。

##### Constructor

`TWO.Controller(scene)`

- `scene`：Scene 实例

##### Methods

| 方法                                                          | 说明             |
| ------------------------------------------------------------- | ---------------- |
| `viewTo(position, height, fov, callback, duration, mercator)` | 相机飞到指定位置 |

**viewTo 参数说明**

| 属性       | 说明                                                                                 |
| ---------- | ------------------------------------------------------------------------------------ |
| `position` | Array[lng, lat, z]，指定位置（necessary）                                            |
| `height`   | Float，相机高度，默认 10                                                             |
| `fov`      | Float，相机倾斜角（角度），默认 90                                                   |
| `callback` | Function，动作完成后回调函数                                                         |
| `duration` | Number，动作时长，单位秒，默认 1                                                     |
| `mercator` | Boolean，position 是否需要使用墨卡托投影，默认 false，当所使用地图开启时，此项需开启 |

##### 示例

```vue
<script>
export default {
  mounted() {
    const scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: {
          z: 250
        }
      }
    });

    const map = new FGL.TWO.Map.GeojsonLineMap({
      material: {
        color: '#4fb8d8'
      },
      position: {
        y: 0
      }
    });
    scene.add(map);

    // 进行 viewTo 使相机飞到指定的位置
    const controller = new FGL.TWO.Controller(scene);
    controller.viewTo(
      [80, 0, 360],
      () => {
        console.log('viewTo has finished!');
      },
      3
    );

    this.$scene = scene;
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

---

## 地球场景

### 地球

#### THREE.Earth.MeshBasicEarth [SkyObject]

基于 SkyObject 封装的用于生成贴图地球的类。

```javascript
const earth = new FGL.THREE.Earth.MeshBasicEarth({
  material: {
    map: '/your/texture/url'
  },
  geometry: {
    radius: 80
  }
});
scene.add(earth);
```

##### Constructor

`THREE.Earth.MeshBasicEarth(basicOptions)`

- `basicOptions`：配置参数

##### basicOptions 配置项及默认值

```javascript
{
  geometry: {
    radius: 100,
    widthSegments: 64,
    heightSegments: 64
  },
  material: {
    material: 'Basic',
    color: 0xffffff,
    opacity: 1,
    depthTest: true,
    map: null,
    transparent: false,
    blending: 'NormalBlending'
  }
}
```

##### Properties

| 属性       | 说明                                                           |
| ---------- | -------------------------------------------------------------- |
| `mesh`     | THREE.Mesh 的实例，地球本身（readonly）                        |
| `fullName` | 返回完整类名字符串 "THREE.Earth.GeojsonBasicEarth"（readonly） |
| `lastName` | 返回类名字符串 "GeojsonBasicEarth"（readonly）                 |
| `initions` | 返回初始化时的配置对象（readonly）                             |

##### Methods

| 方法                            | 说明                                                                                                                                                    |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `setEnvMap(texture, intensity)` | 为地图设置环境贴图效果，texture: 环境贴图，intensity: 环境贴图强度，默认 1.0，仅当 material 为 Basic、Lambert、Phong、Standard、Physical 其中之一时有效 |
| `dispose()`                     | 注销对应的几何体、材质                                                                                                                                  |

##### 示例

```vue
<script>
export default {
  mounted() {
    const scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: {
          z: -180,
          y: 120
        }
      }
    });
    const earth = new FGL.THREE.Earth.MeshBasicEarth({
      material: {
        map: '/cdns/fgl/resource/textures/earth/Earth_Color_8k.jpg'
      },
      geometry: {
        radius: 80
      }
    });
    scene.add(earth);
    this.$scene = scene;
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

---

#### THREE.Earth.MeshShaderEarth [SkyObject]

基于 SkyObject 封装的用于生成形状贴图地球的类。

```javascript
const earth = new FGL.THREE.Earth.MeshShaderEarth({
  material: {
    map: '/your/texture/url',
    lightness: 1.5,
    useShadow: true
  },
  geometry: {
    radius: 80,
    height: 3
  }
});
scene.add(earth);
```

##### Constructor

`THREE.Earth.MeshShaderEarth(shaderOptions)`

- `shaderOptions`：配置参数

##### shaderOptions 配置项及默认值

```javascript
{
  animation: {
    animate: false,
    during: 6
  },
  geometry: {
    radius: 100,
    height: 10,
    widthSegments: 180,
    heightSegments: 180
  },
  material: {
    opacity: 1,
    useTerrian: true,
    useShadow: true,
    map: null,
    lightness: 1
  }
}
```

##### Properties

| 属性       | 说明                                                         |
| ---------- | ------------------------------------------------------------ |
| `mesh`     | THREE.Mesh 的实例，地球本身（readonly）                      |
| `fullName` | 返回完整类名字符串 "THREE.Earth.MeshShaderEarth"（readonly） |
| `lastName` | 返回类名字符串 "MeshShaderEarth"（readonly）                 |
| `initions` | 返回初始化之后的配置对象（readonly）                         |

##### Methods

| 方法             | 说明                                                                                                                                        |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `dispose()`      | 注销对应的几何体、材质、贴图                                                                                                                |
| `animate(delta)` | delta 是用来在开启阴影时控制颜色的变化，该方法需要开启 animate 才能生效，同时在开启 useShadow 的情况下设置 delta 可以设置地球明暗变化的周期 |

##### 示例

```vue
<script>
export default {
  mounted() {
    const scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: {
          z: -180,
          y: 120
        }
      }
    });
    const earth = new FGL.THREE.Earth.MeshShaderEarth({
      material: {
        map: '/cdns/fgl/resource/textures/earth/Earth_Color_8k.jpg',
        lightness: 1.5,
        useShadow: true
      },
      geometry: {
        radius: 80,
        height: 3
      }
    });
    scene.add(earth);
    this.$scene = scene;
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

---

#### THREE.Earth.GeojsonPointsEarth [SkyObject]

基于 SkyObject 封装的用于生成点云地球的类。

```javascript
const earth = new FGL.THREE.Earth.GeojsonPointsEarth({
  material: {
    useTerrian: false,
    backSide: true
  },
  geometry: {
    radius: 76,
    height: 0
  }
});
scene.add(earth);
```

##### Constructor

`THREE.Earth.GeojsonPointsEarth(pointsOptions)`

- `pointsOptions`：配置参数

##### pointsOptions 配置项及默认值

```javascript
{
  geojson: worldGeojson,
  geometry: {
    radius: 100,
    height: 0
  },
  material: {
    color: 0x6FD5F0,
    opacity: 1,
    useTerrian: true,
    backSide: false,
    depthTest: false,
    size: 1.5
  }
}
```

##### Properties

| 属性       | 说明                                                            |
| ---------- | --------------------------------------------------------------- |
| `points`   | 返回生成的 Points 实例（readonly）                              |
| `initions` | 返回初始化时的配置对象（readonly）                              |
| `fullName` | 返回完整类名字符串 "THREE.Earth.GeojsonPointsEarth"（readonly） |
| `lastName` | 返回类名字符串 "GeojsonPointsEarth"（readonly）                 |

##### Methods

| 方法        | 说明                         |
| ----------- | ---------------------------- |
| `dispose()` | 注销对应的几何体、材质、贴图 |

##### 示例

```vue
<script>
export default {
  mounted() {
    const scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: {
          z: -100,
          y: 200
        }
      }
    });
    const earth = new FGL.THREE.Earth.GeojsonPointsEarth({
      material: {
        useTerrian: false,
        backSide: true
      },
      geometry: {
        radius: 76,
        height: 0
      }
    });
    scene.add(earth);
    this.$scene = scene;
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

---

#### THREE.Earth.ImgPointsFillEarth [SkyObject]

基于 SkyObject 封装的用于生成点填充地球的类。

```javascript
const earth = new FGL.THREE.Earth.ImgPointsFillEarth({
  img: {
    url: '/cdns/fgl/resource/textures/earth/earthspec4k.jpg'
  },
  geometry: {
    radius: 200,
    size: 4,
    step: 250
  },
  material: {
    color: 0x00ffff,
    size: 4
  }
});
scene.add(earth);
```

##### Constructor

`THREE.Earth.ImgPointsFillEarth(basicOptions)`

- `basicOptions`：配置参数

##### basicOptions 配置项及默认值

```javascript
{
  img: {
    url: 'your/img/path'
  },
  geometry: {
    radius: 100,
    step: 250
  },
  material: {
    color: 0x00ffff,
    opacity: 1,
    size: 5,
    side: THREE.FrontSide,
    depthTest: false,
    transparent: true
  }
}
```

##### Properties

| 属性       | 说明                                                            |
| ---------- | --------------------------------------------------------------- |
| `mesh`     | THREE.Mesh 的实例，地球本身（readonly）                         |
| `points`   | 返回生成的 Points 实例（readonly）                              |
| `initions` | 返回初始化时的配置对象（readonly）                              |
| `fullName` | 返回完整类名字符串 "THREE.Earth.ImgPointsFillEarth"（readonly） |
| `lastName` | 返回类名字符串 "ImgPointsFillEarth"（readonly）                 |

##### Methods

| 方法             | 说明                                                                        |
| ---------------- | --------------------------------------------------------------------------- |
| `animate(delta)` | 根据 state 的值决定是否播放动画，delta 是动画的周期                         |
| `bling(state)`   | 用 state 来控制动画的暂停和播放，state 为 true 则开启动画，false 则停止动画 |
| `dispose()`      | 注销所有的几何体和材质                                                      |

##### 示例

```vue
<script>
export default {
  mounted() {
    const scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: {
          z: 500,
          y: 0
        }
      }
    });
    const earth = new FGL.THREE.Earth.ImgPointsFillEarth({
      img: {
        url: '/cdns/fgl/resource/textures/earth/earthspec4k.jpg'
      },
      geometry: {
        radius: 200,
        size: 4,
        step: 250
      },
      material: {
        color: 0x00ffff,
        size: 4
      }
    });
    scene.add(earth);
    this.$scene = scene;
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

---

#### THREE.Earth.GeojsonLineEarth [SkyObject]

基于 SkyObject 封装的用于生成线地球的类。

```javascript
const earth = new FGL.THREE.Earth.GeojsonLineEarth({
  material: {
    useTerrian: true
  },
  geometry: {
    radius: 76,
    height: 0
  }
});
scene.add(earth);
```

##### Constructor

`THREE.Earth.GeojsonLineEarth(lineOptions)`

- `lineOptions`：配置参数

##### lineOptions 配置项及默认值

```javascript
{
  geojson: worldGeojson,
  geometry: {
    radius: 100,
    height: 0
  },
  material: {
    color: 0x6FD5F0,
    opacity: 1,
    useTerrian: false,
    backSide: false,
    depthTest: false,
    transparent: true
  },
  anime: {
    velocity: 2,
    scanRange: 0.5,
    useScanColor: true,
    scanColor: '#F8c471'
  }
}
```

##### Properties

| 属性       | 说明                                                          |
| ---------- | ------------------------------------------------------------- |
| `line`     | THREE.Mesh 的实例，地球本身（readonly）                       |
| `fullName` | 返回完整类名字符串 "THREE.Earth.GeojsonLineEarth"（readonly） |
| `lastName` | 返回类名字符串 "GeojsonLineEarth"（readonly）                 |
| `initions` | 返回初始化时的配置对象（readonly）                            |

##### Methods

| 方法               | 说明                                                                                      |
| ------------------ | ----------------------------------------------------------------------------------------- |
| `startAnimation()` | 开启扫光线动画                                                                            |
| `stopAnimation()`  | 暂停扫光线动画                                                                            |
| `dispose()`        | 注销对应的几何体、材质、贴图                                                              |
| `animate()`        | 调用父类 SkyObject 的 animate 方法，通过设置 anime 中的 velocity 值的大小来改变动画的速度 |

##### 示例

```vue
<script>
export default {
  mounted() {
    const scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: {
          z: -100,
          y: 200
        }
      }
    });
    const earth = new FGL.THREE.Earth.GeojsonLineEarth({
      material: {
        useTerrian: true
      },
      geometry: {
        radius: 76,
        height: 0
      }
    });
    scene.add(earth);
    this.$scene = scene;
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

---

#### THREE.Earth.GeojsonShapeEarth [SkyObject]

基于 SkyObject 封装的用于生成形状地球的类。

```javascript
const earth = new FGL.THREE.Earth.GeojsonShapeEarth({
  material: {
    face: {
      opacity: 0.7
    },
    wall: {
      color: 0x00d5f0,
      opacity: 0.4
    }
  },
  geometry: {
    radius: 70,
    height: 5
  }
});
scene.add(earth);
```

##### Constructor

`THREE.Earth.GeojsonShapeEarth(shapeOptions)`

- `shapeOptions`：配置参数

##### shapeOptions 配置项及默认值

```javascript
{
  geojson: worldGeojson,
  geometry: {
    radius: 100,
    height: 10
  },
  material: {
    wall: {
      color: 0x6FD5F0,
      opacity: 1,
      transparent: true,
      depthWrite: false
    },
    face: {
      color: 0x6FD5F0,
      opacity: 1,
      transparent: true,
      depthWrite: false
    }
  }
}
```

##### Properties

| 属性       | 说明                                                           |
| ---------- | -------------------------------------------------------------- |
| `shapes`   | 返回含有多个 THREE.Mesh 实例的集合（readonly）                 |
| `fullName` | 返回完整类名字符串 "THREE.Earth.GeojsonShapeEarth"（readonly） |
| `lastName` | 返回类名字符串 "GeojsonShapeEarth"（readonly）                 |
| `initions` | 返回初始化时的配置对象（readonly）                             |

##### Methods

| 方法        | 说明                             |
| ----------- | -------------------------------- |
| `dispose()` | 注销地球和地图对应的几何体和材质 |

##### 示例

```vue
<script>
export default {
  mounted() {
    const scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: {
          z: -100,
          y: 200
        }
      }
    });
    const earth = new FGL.THREE.Earth.GeojsonShapeEarth({
      material: {
        face: {
          opacity: 0.7
        },
        wall: {
          color: 0x00d5f0,
          opacity: 0.4
        }
      },
      geometry: {
        radius: 70,
        height: 5
      }
    });
    scene.add(earth);
    this.$scene = scene;
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

---

#### THREE.Earth.GeojsonInteractionEarth [SkyObject]

基于 SkyObject 封装的用于生成交互地球的类。

> **使用说明**：使用交互需打开 scene 中对应的 openMouseMove 或 openClick 选项。

```javascript
const earth = new FGL.THREE.Earth.GeojsonLineEarth({...});
const interactEarth = new FGL.THREE.Earth.GeojsonInteractionEarth({
  earthIns: earth
});
scene.add(interactEarth);
scene.add(earth);
```

##### Constructor

`THREE.Earth.GeojsonInteractionEarth(interactOptions)`

- `interactOptions`：配置参数

##### interactOptions 配置项及默认值

```javascript
{
  earthIns: earthIns,
  debugger: false,
  field: 'name',
  material: {
    fill: '#f1bf53',
    stroke: '#f00',
    strokeWidth: 2,
    opacity: 1
  },
  triggerOn: 'mouseMove'
}
```

##### Properties

| 属性       | 说明                                                                 |
| ---------- | -------------------------------------------------------------------- |
| `mesh`     | THREE.Mesh 的实例，交互地球本身（readonly）                          |
| `fullName` | 返回完整类名字符串 "THREE.Earth.GeojsonInteractionEarth"（readonly） |
| `lastName` | 返回类名字符串 "GeojsonInteractionEarth"（readonly）                 |
| `initions` | 返回初始化时的配置对象（readonly）                                   |

##### Methods

| 方法                     | 说明                                                                                                                                    |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| `trigger({type, value})` | 主动触发交互事件，type: 事件类型（click、mouseMove），value: 触发项 field 对应值，当触发类型 type 和 triggerOn 一致时，主动触发交互事件 |
| `dispose()`              | 注销几何体、材质、贴图                                                                                                                  |

##### 示例

```vue
<script>
export default {
  data() {
    return {
      current: null
    };
  },
  mounted() {
    const scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: {
          z: -100,
          y: 200
        }
      },
      events: {
        openClick: true,
        openMouseMove: true
      }
    });
    const earth = new FGL.THREE.Earth.GeojsonLineEarth({
      material: {
        useTerrian: false
      },
      geometry: {
        radius: 76,
        height: 0,
        mercator: false
      }
    });
    scene.add(earth);

    const interactEarth = new FGL.THREE.Earth.GeojsonInteractionEarth({
      earthIns: earth,
      triggerOn: 'mouseMove',
      debugger: false
    });

    interactEarth.on('mouseMove', ({ target, originalEvent, intersect }) => {
      this.current = target;
    });
    interactEarth.trigger({ type: 'mouseMove', value: 'China' });
    scene.add(interactEarth);
    this.$scene = scene;
    this.$interactEarth = interactEarth;
  },
  beforeDestroy() {
    this.$scene.destroy();
    this.$interactEarth.destroy();
  }
};
</script>
```

---

#### THREE.Earth.GeojsonLabelEarth [SkyObject]

基于 SkyObject 封装的用于生成地球标签的类。

```javascript
const labelEarth = new FGL.THREE.Earth.GeojsonLabelEarth({
  material: {
    useTerrian: true,
    color: '#f08d49',
    fontSize: 18,
    depthTest: true
  },
  geometry: {
    radius: 76,
    height: 0
  }
});
scene.add(labelEarth);
```

##### Constructor

`THREE.Earth.GeojsonLabelEarth(options)`

- `options`：配置参数

##### options 配置项及默认值

```javascript
{
  geojson: worldGeojson,
  geometry: {
    radius: 76,
    height: 0
  },
  material: {
    useTerrian: false,
    depthTest: true,
    color: '#f08d49',
    transparent: true,
    opacity: 1,
    fontSize: 14,
    fillColor: 'rgba(0,0,0,0)',
    borderWidth: 0,
    borderColor: '#f00',
    staticHeight: 2.0,
    sizeAttenuation: false,
    backgroundImage: null,
    domWidth: 900,
    domHeight: 500
  },
  field: 'name',
  overlayDetector: 'none',
  overlayFactor: 4,
  customLabels: []
}
```

##### Properties

| 属性       | 说明                                                           |
| ---------- | -------------------------------------------------------------- |
| `label`    | 返回一个包含实例上所有标签的数组（readonly）                   |
| `fullName` | 返回完整类名字符串 "THREE.Earth.GeojsonLabelEarth"（readonly） |
| `lastName` | 返回类名字符串 "GeojsonLabelEarth"（readonly）                 |

##### Methods

| 方法        | 说明                     |
| ----------- | ------------------------ |
| `dispose()` | 注销当前实例上的所有标签 |

##### 示例

```vue
<script>
import labelBg from '../../../../assets/textures/earth/label_bg.svg';
import labelStar from '../../../../assets/textures/earth/label_star.svg';

export default {
  mounted() {
    const scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: {
          z: -100,
          y: 200
        }
      }
    });
    const earth = new FGL.THREE.Earth.MeshBasicEarth({
      material: {
        map: '/cdns/fgl/resource/textures/earth/Earth_Color_8k.jpg'
      },
      geometry: {
        radius: 74
      },
      position: {
        x: -10
      },
      scale: {
        x: 0.5
      }
    });
    scene.add(earth);

    const width = this.$refs.container.offsetWidth;
    const height = this.$refs.container.offsetHeight;
    const labelEarth = new FGL.THREE.Earth.GeojsonLabelEarth({
      material: {
        useTerrian: true,
        color: '#f08d49',
        fontSize: 18,
        depthTest: true,
        transparent: true,
        opacity: 1,
        fillColor: 'rgba(255,255,255,0)',
        domWidth: width,
        domHeight: height,
        borderWidth: 0,
        borderColor: '#f00',
        staticHeight: 2.5,
        sizeAttenuation: false,
        backgroundImage: labelBg
      },
      geometry: {
        radius: 76,
        height: 0
      },
      field: 'name',
      overlayDetector: 'area',
      customLabels: [
        {
          name: 'China',
          lng: 116,
          lat: 39,
          color: '#f00',
          backgroundImage: labelStar,
          text: '中国'
        }
      ]
    });
    scene.add(labelEarth);
    this.$scene = scene;
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

---

### 球形光晕

#### THREE.Halo.InnerHalo [SkyObject]

基于 SkyObject 封装的用于创建内发光球体的类。

```javascript
const halo = new FGL.THREE.Halo.InnerHalo({
  geometry: {
    radius: 80
  }
});
scene.add(halo);
```

##### Constructor

`THREE.Halo.InnerHalo(innerOptions)`

- `innerOptions`：配置参数

##### innerOptions 配置项及默认值

```javascript
{
  animation: {
    animate: true,
    during: 6
  },
  material: {
    color: 0x6FD5F0,
    opacity: 1
  },
  geometry: {
    radius: 100,
    widthSegments: 64,
    heightSegments: 64
  }
}
```

##### Properties

| 属性       | 说明                                                  |
| ---------- | ----------------------------------------------------- |
| `mesh`     | THREE.Mesh 的实例（readonly）                         |
| `fullName` | 返回完整类名字符串 "THREE.Halo.InnerHalo"（readonly） |
| `lastName` | 返回类名字符串 "InnerHalo"（readonly）                |

##### Methods

| 方法             | 说明                                 |
| ---------------- | ------------------------------------ |
| `dispose()`      | 注销几何体、材质                     |
| `animate(delta)` | delta 设置动画的周期，控制动画的状态 |

##### 示例

```vue
<script>
export default {
  mounted() {
    const scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: {
          z: 300
        }
      }
    });
    const halo = new FGL.THREE.Halo.InnerHalo({
      geometry: {
        radius: 80
      }
    });
    scene.add(halo);
    this.$scene = scene;
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

---

#### THREE.Halo.OutterHalo [SkyObject]

基于 SkyObject 封装的用于创建外发光球体的类。

```javascript
const halo = new FGL.THREE.Halo.OutterHalo({
  geometry: {
    radius: 100
  }
});
scene.add(halo);
```

##### Constructor

`THREE.Halo.OutterHalo(outterOptions)`

- `outterOptions`：配置参数

##### outterOptions 配置项及默认值

```javascript
{
  animation: {
    animate: true,
    during: 6
  },
  material: {
    color: 0x6FD5F0,
    opacity: 1
  },
  geometry: {
    radius: 130,
    widthSegments: 64,
    heightSegments: 64
  }
}
```

##### Properties

| 属性       | 说明                                                   |
| ---------- | ------------------------------------------------------ |
| `mesh`     | THREE.Mesh 的实例（readonly）                          |
| `fullName` | 返回完整类名字符串 "THREE.Halo.OutterHalo"（readonly） |
| `lastName` | 返回类名字符串 "OutterHalo"（readonly）                |

##### Methods

| 方法             | 说明                                 |
| ---------------- | ------------------------------------ |
| `dispose()`      | 注销几何体、材质                     |
| `animate(delta)` | delta 设置动画的周期，控制动画的状态 |

##### 示例

```vue
<script>
export default {
  mounted() {
    const scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: {
          z: -100,
          y: 200
        }
      }
    });
    const halo = new FGL.THREE.Halo.OutterHalo({
      geometry: {
        radius: 100
      }
    });
    scene.add(halo);
    this.$scene = scene;
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

---

### 动画

地球场景的动画基类和动画引擎基类，详见上方 [Anime](#anime-skyobject) 和 [AnimeEngine](#animeengine-skyobject)。

地球场景下的动画生成器使用 `FGL.THREE.Anime` 命名空间，包括：

- `FGL.THREE.Anime.Duang`：球面脉冲动画（圆点）
- `FGL.THREE.Anime.Cover`：球面圆罩动画
- `FGL.THREE.Anime.Pu`：球面小喇叭动画
- `FGL.THREE.Anime.Cone`：球面圆锥动画
- `FGL.THREE.Anime.Hu`：球面光锥动画
- `FGL.THREE.Anime.Biu`：球面飞线动画
- `FGL.THREE.Anime.Sprite`：球面序列帧动画

> **注意**：地球场景的动画与行政区块场景的动画同名但命名空间不同（`THREE.Anime` vs `TWO.Anime`），且地球场景动画需要传入 `radius` 参数（地球半径），坐标使用球面坐标 `[经度, 纬度]`，无需添加 z 分量。

#### THREE.Anime.Duang [AnimeEngine]

基于 AnimeEngine 封装的用于创建球面圆点（脉冲）的类。

```javascript
const duang = new FGL.THREE.Anime.Duang();
scene.add(duang);

duang.create({
  during: 1,
  times: Infinity,
  color: 0xffff00,
  size: 30,
  to: [-90, 15],
  radius: 80
});
```

##### Constructor

`THREE.Anime.Duang()`

##### Performance

数量 1k，占 9M 内存，一次 render 12ms。数量 1w，占 90M 内存，一次 render 120ms。

##### Properties

| 属性       | 说明                                               |
| ---------- | -------------------------------------------------- |
| `mesh`     | THREE.Mesh 的实例（readonly）                      |
| `fullName` | 返回完整类名字符串 "THREE.Anime.Duang"（readonly） |
| `lastName` | 返回类名字符串 "Duang"（readonly）                 |

##### Methods

| 方法                   | 说明                                                 |
| ---------------------- | ---------------------------------------------------- |
| `create(properties)`   | 创建并返回一个动画元素                               |
| `dispose()`            | 注销当前实例上的材质、贴图和几何体                   |
| `animate()`            | 调用父类的 animate 方法，根据对应的属性实现动画      |
| `setProperties(props)` | 参数为一个配置对象，根据传入的参数设置动画相关的属性 |

**create(properties) 参数说明**

| 属性            | 说明                                                             |
| --------------- | ---------------------------------------------------------------- |
| `to`            | Array[lng, lat, z]，目标经纬度及对应 z 值，默认为 0（necessary） |
| `radius`        | Float，打点球半径，默认 100                                      |
| `color`         | Color，圆点颜色，默认 0xffff00                                   |
| `texture`       | THREE.Texture 实例，默认圆点                                     |
| `size`          | Number，圆点半径，默认 2                                         |
| `times`         | Number，动画重复次数，默认 1                                     |
| `during`        | Number，运动时长，单位秒，默认 2                                 |
| `delay`         | Number，运动延时，单位秒，默认 0                                 |
| `animateToStay` | 是否在动画重复次数结束后保持动画状态，默认 false                 |
| `stayAt`        | 动画重复次数结束后保持在哪一动画状态，有效值在 [0, 1.0] 区间内   |

##### 示例

```vue
<script>
export default {
  mounted() {
    const scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: {
          z: 200
        }
      },
      events: {
        openMouseMove: true
      }
    });

    const earth = new FGL.THREE.Earth.GeojsonPointsEarth({
      material: {
        useTerrian: false,
        backSide: true
      },
      geometry: {
        radius: 80,
        height: 0
      }
    });
    scene.add(earth);

    const duang = new FGL.THREE.Anime.Duang();
    scene.add(duang);

    duang.create({
      during: 1,
      times: Infinity,
      color: 0xffff00,
      size: 30,
      to: [-90, 15],
      radius: 80
    });
    this.$scene = scene;
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

---

#### THREE.Anime.Cover [AnimeEngine]

基于 AnimeEngine 封装的用于创建球面圆罩的类。

```javascript
const cover = new FGL.THREE.Anime.Cover();
scene.add(cover);

cover.create({
  during: 1,
  times: Infinity,
  color: 0x00ff00,
  lightColor: 0xff5500,
  size: 10,
  to: [-15, 90],
  radius: RADIUS
});
```

##### Constructor

`THREE.Anime.Cover()`

##### Performance

数量 100，占 750M 内存，一次 render 1.5ms。数量 200，占 1.5G 内存，一次 render 3ms。

##### Properties

| 属性       | 说明                                               |
| ---------- | -------------------------------------------------- |
| `mesh`     | THREE.Mesh 的实例（readonly）                      |
| `fullName` | 返回完整类名字符串 "THREE.Anime.Cover"（readonly） |
| `lastName` | 返回类名字符串 "Cover"（readonly）                 |

##### Methods

| 方法                   | 说明                                                 |
| ---------------------- | ---------------------------------------------------- |
| `create(properties)`   | 创建并返回一个动画元素                               |
| `dispose()`            | 注销几何体、材质                                     |
| `animate(delta)`       | delta 设置动画的周期，控制动画的状态                 |
| `setProperties(props)` | 参数为一个配置对象，根据传入的参数设置动画相关的属性 |

**create(properties) 参数说明**

| 属性            | 说明                                                             |
| --------------- | ---------------------------------------------------------------- |
| `to`            | Array[lng, lat, z]，目标经纬度及对应 z 值，默认为 0（necessary） |
| `radius`        | Float，球面半径，默认 100                                        |
| `color`         | Color，圆罩颜色，默认 0x00ff22                                   |
| `lightColor`    | Color，移动光的颜色，默认 0xffcc00                               |
| `minOpacity`    | Number，最小透明度                                               |
| `maxOpacity`    | Number，最大透明度                                               |
| `size`          | Number，圆罩半径，默认 1                                         |
| `scaleType`     | String，动画类型，默认 'repeat'，可选 'large'、'small'           |
| `times`         | Number，动画重复次数，默认 1                                     |
| `during`        | Number，运动时长，单位秒，默认 2                                 |
| `delay`         | Number，运动延时，单位秒，默认 0                                 |
| `animateToStay` | 是否在动画重复次数结束后保持动画状态，默认 false                 |
| `stayAt`        | 动画重复次数结束后保持在哪一动画状态，有效值在 [0, 1.0] 区间内   |

##### 示例

```vue
<script>
export default {
  mounted() {
    const RADIUS = 50;
    const scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: {
          z: 200
        }
      },
      events: {
        openMouseMove: true
      }
    });

    const earth = new FGL.THREE.Earth.GeojsonPointsEarth({
      material: {
        useTerrian: false,
        backSide: true
      },
      geometry: {
        radius: RADIUS,
        height: 0
      }
    });
    scene.add(earth);

    const cover = new FGL.THREE.Anime.Cover();
    scene.add(cover);

    cover.create({
      during: 1,
      times: Infinity,
      color: 0x00ff00,
      lightColor: 0xff5500,
      size: 10,
      to: [-15, 90],
      radius: RADIUS
    });

    this.$scene = scene;
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

---

#### THREE.Anime.Pu [AnimeEngine]

基于 AnimeEngine 封装的用于创建球面小喇叭的类。

```javascript
const pu = new FGL.THREE.Anime.Pu();
scene.add(pu);

pu.create({
  during: 1,
  times: Infinity,
  color: 0xffff00,
  size: 5,
  height: 10,
  to: [-15, 90],
  radius: 50
});
```

##### Constructor

`THREE.Anime.Pu()`

##### Performance

数量 1k，占 140M 内存，一次 render 22ms。数量 5k，占 600M 内存，一次 render 120ms。

##### Properties

| 属性       | 说明                                            |
| ---------- | ----------------------------------------------- |
| `circle`   | THREE.Mesh 的实例，返回顶部的圆环（readonly）   |
| `fullName` | 返回完整类名字符串 "THREE.Anime.Pu"（readonly） |
| `lastName` | 返回类名字符串 "Pu"（readonly）                 |
| `cylinder` | 返回整个圆台几何体（readonly）                  |

##### Methods

| 方法                   | 说明                                                 |
| ---------------------- | ---------------------------------------------------- |
| `create(properties)`   | 创建并返回一个动画元素                               |
| `dispose()`            | 注销几何体、材质                                     |
| `animate(delta)`       | delta 设置动画的周期，控制动画的状态                 |
| `setProperties(props)` | 参数为一个配置对象，根据传入的参数设置动画相关的属性 |

**create(properties) 参数说明**

| 属性            | 说明                                                             |
| --------------- | ---------------------------------------------------------------- |
| `to`            | Array[lng, lat, z]，目标经纬度及对应 z 值，默认为 0（necessary） |
| `radius`        | Float，球面半径，默认 100                                        |
| `color`         | Color，小喇叭颜色，默认 0xffff00                                 |
| `size`          | Number，小喇叭半径，默认 1                                       |
| `height`        | Number，小喇叭高度，默认 2                                       |
| `times`         | Number，动画重复次数，默认 1                                     |
| `during`        | Number，单次运动时长，单位秒，默认 2                             |
| `delay`         | Number，运动延时，单位秒，默认 0                                 |
| `animateToStay` | 是否在动画重复次数结束后保持动画状态，默认 false                 |
| `stayAt`        | 动画重复次数结束后保持在哪一动画状态，有效值在 [0, 1.0] 区间内   |

##### 示例

```vue
<script>
export default {
  mounted() {
    const scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: {
          z: 200
        }
      },
      events: {
        openMouseMove: true
      }
    });

    const earth = new FGL.THREE.Earth.GeojsonPointsEarth({
      material: {
        useTerrian: false,
        backSide: true
      },
      geometry: {
        radius: 50,
        height: 0
      }
    });
    scene.add(earth);

    const pu = new FGL.THREE.Anime.Pu();
    scene.add(pu);

    pu.create({
      during: 1,
      times: Infinity,
      color: 0xffff00,
      size: 5,
      height: 10,
      to: [-15, 90],
      radius: 50
    });

    this.$scene = scene;
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

---

#### THREE.Anime.Cone [AnimeEngine]

基于 AnimeEngine 封装的用于创建球面圆锥的类。

```javascript
const cone = new FGL.THREE.Anime.Cone();
scene.add(cone);

cone.create({
  times: Infinity,
  radius: radius,
  to: [116, 40],
  size: 10,
  height: 30,
  colorLight: '#ffff00',
  color: '#ff6600'
});
```

##### Constructor

`THREE.Anime.Cone()`

##### Performance

数量 100，占 150M 内存，一次 render 2ms。数量 1k，占 1400M 内存，一次 render 24ms。

##### Properties

| 属性       | 说明                                                                                   |
| ---------- | -------------------------------------------------------------------------------------- |
| `mesh`     | 返回包含两个 THREE.Mesh 实例的对象，分别表示动画内层的几何体和外层的几何体（readonly） |
| `fullName` | 返回完整类名字符串 "THREE.Anime.Cone"（readonly）                                      |
| `lastName` | 返回类名字符串 "Cone"（readonly）                                                      |

##### Methods

| 方法                   | 说明                                                 |
| ---------------------- | ---------------------------------------------------- |
| `create(properties)`   | 创建并返回一个动画元素                               |
| `dispose()`            | 注销几何体、材质                                     |
| `animate(delta)`       | delta 设置动画的周期，控制动画的状态                 |
| `setProperties(props)` | 参数为一个配置对象，根据传入的参数设置动画相关的属性 |

**create(properties) 参数说明**

| 属性            | 说明                                                             |
| --------------- | ---------------------------------------------------------------- |
| `to`            | Array[lng, lat, z]，目标经纬度及对应 z 值，默认为 0（necessary） |
| `radius`        | Float，球面半径，默认 100                                        |
| `color`         | Color，圆锥内层颜色，默认 0xffff00                               |
| `colorLight`    | Color，光锥外层颜色，默认 0xffcc00                               |
| `size`          | Number，圆锥半径，默认 1                                         |
| `height`        | Number，圆锥高度，默认 1                                         |
| `times`         | Number，动画重复次数，默认 1                                     |
| `during`        | Number，运动时长，单位秒，默认 2                                 |
| `delay`         | Number，运动延时，单位秒，默认 0                                 |
| `animateToStay` | 是否在动画重复次数结束后保持动画状态，默认 false                 |
| `stayAt`        | 动画重复次数结束后保持在哪一动画状态，有效值在 [0, 1.0] 区间内   |

##### 示例

```vue
<script>
export default {
  mounted() {
    const radius = 100;
    const scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: {
          z: -160,
          y: 100,
          x: -120
        }
      },
      events: {
        openMouseMove: true
      }
    });

    const earth = new FGL.THREE.Earth.GeojsonPointsEarth({
      material: {
        useTerrian: false
      },
      geometry: {
        radius: radius,
        height: 0
      }
    });
    scene.add(earth);

    const cone = new FGL.THREE.Anime.Cone();
    scene.add(cone);

    cone.create({
      times: Infinity,
      radius: radius,
      to: [116, 40],
      size: 10,
      height: 30,
      colorLight: '#ffff00',
      color: '#ff6600'
    });

    this.$scene = scene;
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

---

#### THREE.Anime.Hu [AnimeEngine]

基于 AnimeEngine 封装的用于创建球面光锥的类。

```javascript
const hu = new FGL.THREE.Anime.Hu();
scene.add(hu);

hu.create({
  color: 0xffff00,
  during: 0.5,
  times: Infinity,
  to: [145, 45],
  radius: 100,
  scaleMin: 1,
  scaleMax: 2,
  coneHeight: 50,
  hexVisible: true,
  coneVisible: true
});
```

##### Constructor

`THREE.Anime.Hu()`

##### Performance

数量 1k，占 9M 内存，一次 render 32ms。

##### Properties

| 属性       | 说明                                                                                   |
| ---------- | -------------------------------------------------------------------------------------- |
| `mesh`     | 返回包含三个 THREE.Mesh 实例的对象，分别表示光锥、底部多边形和底部多边形框（readonly） |
| `fullName` | 返回完整类名字符串 "THREE.Anime.Hu"（readonly）                                        |
| `lastName` | 返回类名字符串 "Hu"（readonly）                                                        |

##### Methods

| 方法                   | 说明                                                 |
| ---------------------- | ---------------------------------------------------- |
| `create(properties)`   | 创建并返回一个动画元素                               |
| `dispose()`            | 注销几何体、材质                                     |
| `animate(delta)`       | delta 设置动画的周期，控制动画的状态                 |
| `setProperties(props)` | 参数为一个配置对象，根据传入的参数设置动画相关的属性 |

**create(properties) 参数说明**

| 属性            | 说明                                                             |
| --------------- | ---------------------------------------------------------------- |
| `to`            | Array[lng, lat, z]，目标经纬度及对应 z 值，默认为 0（necessary） |
| `radius`        | Float，球面半径，默认 100                                        |
| `color`         | Color，光锥颜色，默认 0x00ffff                                   |
| `texture`       | URI，光锥纹理                                                    |
| `coneHeight`    | Number，光锥高度，默认 50                                        |
| `coneWidth`     | Number，光锥宽度，默认 5                                         |
| `coneVisible`   | Boolean，光锥是否可见，默认 true                                 |
| `hexSegment`    | Number，光锥底部形状，默认 6（六边形），取值范围 [3-64]          |
| `hexRadius`     | Float，光锥底部形状半径，默认 2.5                                |
| `hexMargin`     | Float，光锥底部填充与外框间距，默认 0.5                          |
| `hexVisible`    | Boolean，光锥底部是否可见，默认 true                             |
| `scaleMin`      | Float，光锥的最小放大倍数，默认 0.5                              |
| `scaleMax`      | Float，光锥的最大放大倍数，默认 1                                |
| `times`         | Number，动画重复次数，默认 1                                     |
| `during`        | Number，运动时长，单位秒，默认 2                                 |
| `delay`         | Number，运动延时，单位秒，默认 0                                 |
| `animateToStay` | 是否在动画重复次数结束后保持动画状态，默认 false                 |
| `stayAt`        | 动画重复次数结束后保持在哪一动画状态，有效值在 [0, 1.0] 区间内   |

##### 示例

```vue
<script>
export default {
  mounted() {
    const RADIUS = 80;
    const scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: {
          z: 300,
          y: 100,
          x: 100
        }
      },
      events: {
        openMouseMove: true
      }
    });

    const earth = new FGL.THREE.Earth.GeojsonPointsEarth({
      material: {
        useTerrian: false,
        backSide: true
      },
      geometry: {
        radius: RADIUS,
        height: 0
      }
    });
    scene.add(earth);

    const hu = new FGL.THREE.Anime.Hu();
    scene.add(hu);

    hu.create({
      color: 0xffff00 * Math.random(),
      during: 0.5,
      times: Infinity,
      to: [145, 45],
      radius: RADIUS,
      scaleMin: 1,
      scaleMax: 2,
      scaleStep: 0.04,
      coneHeight: Math.random() * 50 + 2,
      onceToEnd: false,
      hexVisible: true,
      coneVisible: true
    });
    this.$scene = scene;
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

---

#### THREE.Anime.Biu [AnimeEngine]

基于 AnimeEngine 封装的用于创建球面飞线的类。

```javascript
const biu = new FGL.THREE.Anime.Biu();
scene.add(biu);

biu.create({
  during: 2,
  times: Infinity,
  color: 0xffff00,
  thickness: 5,
  crest: 40,
  length: 1,
  to: [-45, 5],
  from: [-145, -10],
  radius: 80
});
```

##### Constructor

`THREE.Anime.Biu()`

##### Performance

数量 1k，占 30M 内存，一次 render 11ms。数量 1w，占 300M 内存，一次 render 120ms。

##### Properties

| 属性       | 说明                                             |
| ---------- | ------------------------------------------------ |
| `mesh`     | THREE.Mesh 的实例（readonly）                    |
| `fullName` | 返回完整类名字符串 "THREE.Anime.Biu"（readonly） |
| `lastName` | 返回类名字符串 "Biu"（readonly）                 |

##### Methods

| 方法                   | 说明                                                 |
| ---------------------- | ---------------------------------------------------- |
| `create(properties)`   | 创建并返回一个动画元素                               |
| `dispose()`            | 注销几何体、材质、贴图                               |
| `animate(delta)`       | delta 设置动画的周期，控制动画的状态                 |
| `setProperties(props)` | 参数为一个配置对象，根据传入的参数设置动画相关的属性 |

**create(properties) 参数说明**

| 属性                | 说明                                                                                                                      |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `from`              | Array[lng, lat, z]，飞线起点经纬度及对应 z 值，默认为 0（necessary）                                                      |
| `radius`            | Float，球面半径，默认 100                                                                                                 |
| `to`                | Array[lng, lat, z]，飞线终点经纬度及对应 z 值，默认为 0（necessary）                                                      |
| `showFly`           | 是否显示飞线层，默认 true                                                                                                 |
| `thickness`         | Number，飞线厚度，默认 1                                                                                                  |
| `color`             | Color，飞线颜色，默认 0xffff00                                                                                            |
| `opacity`           | 飞线透明度，默认 1                                                                                                        |
| `texture`           | url，默认圆点                                                                                                             |
| `showPath`          | Boolean，是否显示路径线，默认 false                                                                                       |
| `pathThickness`     | Number，路径粗细，默认 1                                                                                                  |
| `pathColor`         | Color，路径线颜色，默认 0xffffff                                                                                          |
| `pathTexture`       | url，默认为虚线                                                                                                           |
| `pathTextureRepeat` | Array，默认为 [1, 1]，第一项表示垂直飞线飞行方向纹理重复次数，第二项表示飞线飞行方向纹理重复次数，pType 不为 scale 时生效 |
| `pathTextureScaleX` | 路径纹理重复密度，pType 为 scale 时生效                                                                                   |
| `cType`             | 弧度计算方式，默认 crest，是绝对值，可以切换为 arc，则和距离成正比                                                        |
| `crest`             | Number，飞线弧度，默认 6                                                                                                  |
| `arc`               | Number，飞线弧度比例，默认 0.2                                                                                            |
| `length`            | Number，飞线长度与距离比值，默认 1，值越大飞线越长                                                                        |
| `times`             | Number，动画重复次数，默认 1                                                                                              |
| `during`            | Number，运动时长，单位秒，默认 2                                                                                          |
| `delay`             | Number，运动延时，单位秒，默认 0                                                                                          |
| `animateToStay`     | 是否在动画重复次数结束后保持动画状态，默认 false                                                                          |
| `stayAt`            | 动画重复次数结束后保持在哪一动画状态，有效值在 [0, 1.0] 区间内                                                            |

##### 示例

```vue
<script>
export default {
  mounted() {
    const radius = 80;
    const scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: {
          z: 200
        }
      },
      events: {
        openMouseMove: true
      }
    });

    const earth = new FGL.THREE.Earth.GeojsonPointsEarth({
      material: {
        useTerrian: false,
        backSide: true
      },
      geometry: {
        radius: radius,
        height: 0
      }
    });
    scene.add(earth);

    const biu = new FGL.THREE.Anime.Biu();
    scene.add(biu);

    let from = [-145, -10];
    let to = [-45, 5];
    biu.create({
      during: 2,
      times: Infinity,
      color: 0xffff00,
      thickness: 5,
      crest: 40,
      radius: radius,
      length: 1,
      to: to,
      from: from,
      showPath: true
    });

    this.$scene = scene;
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

---

#### THREE.Anime.Sprite [AnimeEngine]

基于 AnimeEngine 封装的用于创建球面序列帧的类。

```javascript
const sprite = new FGL.THREE.Anime.Sprite();
scene.add(sprite);

sprite.create({
  radius: 100,
  size: 20,
  to: [0, 0],
  times: Infinity
});
```

##### Constructor

`THREE.Anime.Sprite()`

##### Properties

| 属性       | 说明                                                |
| ---------- | --------------------------------------------------- |
| `mesh`     | THREE.Mesh 的实例（readonly）                       |
| `fullName` | 返回完整类名字符串 "THREE.Anime.Sprite"（readonly） |
| `lastName` | 返回类名字符串 "Sprite"（readonly）                 |

##### Methods

| 方法                   | 说明                                                 |
| ---------------------- | ---------------------------------------------------- |
| `create(properties)`   | 创建并返回一个动画元素                               |
| `dispose()`            | 注销几何体、材质                                     |
| `animate(delta)`       | delta 设置动画的周期，控制动画的状态                 |
| `setProperties(props)` | 参数为一个配置对象，根据传入的参数设置动画相关的属性 |

**create(properties) 参数说明**

| 属性            | 说明                                                                   |
| --------------- | ---------------------------------------------------------------------- |
| `radius`        | Float，球面半径，默认 100                                              |
| `to`            | Array[lng, lat, z]，序列帧终点经纬度及对应 z 值，默认为 0（necessary） |
| `row`           | Number，序列帧行数                                                     |
| `col`           | Number，序列帧列数                                                     |
| `frame`         | Number，播放帧数                                                       |
| `texture`       | URI，序列帧纹理                                                        |
| `size`          | Number，序列帧尺寸                                                     |
| `times`         | Number，动画重复次数，默认 1                                           |
| `during`        | Number，运动时长，单位秒，默认 2                                       |
| `delay`         | Number，运动延时，单位秒，默认 0                                       |
| `animateToStay` | 是否在动画重复次数结束后保持动画状态，默认 false                       |
| `stayAt`        | 动画重复次数结束后保持在哪一动画状态，有效值在 [0, 1.0] 区间内         |

**Sprite 纹理及使用方式（默认值）**

| 属性      | 说明                      |
| --------- | ------------------------- |
| `texture` | URI，默认序列帧纹理       |
| `row`     | 10，默认纹理列数为 10     |
| `col`     | 7，默认纹理行数为 7       |
| `frame`   | 64，默认纹理实际帧数为 64 |

##### 示例

```vue
<script>
export default {
  methods: {
    data() {
      return {
        $scene: null,
        sprite: null
      };
    },
    init() {
      const scene = new FGL.Scene(this.$refs.container, {
        camera: {
          position: {
            z: 500,
            y: 0
          },
          control: {
            noRotate: false,
            noZoom: false
          }
        },
        events: {
          openClick: false,
          openMouseMove: true
        }
      });
      this.$scene = scene;

      var earth = new FGL.THREE.Earth.GeojsonPointsEarth({
        material: {
          useTerrian: false,
          backSide: true
        },
        geometry: {
          radius: 100,
          height: 0
        }
      });
      this.$scene.add(earth);
      this.initSprite();
    },
    initSprite() {
      this.sprite = new FGL.THREE.Anime.Sprite();
      this.$scene.add(this.sprite);
      this.sprite.create({
        radius: 100,
        size: 50,
        during: 6,
        times: Infinity,
        to: [-90, 10],
        row: 8,
        col: 8
      });
    }
  },
  mounted() {
    this.init();
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

---

### Controller

#### THREE.Controller

地球控制器，用于控制地球场景下相机的行为。

##### Constructor

`THREE.Controller(scene)`

- `scene`：Scene 实例

##### Methods

| 方法                                   | 说明               |
| -------------------------------------- | ------------------ |
| `rotate(rotation, callback, duration)` | 相机旋转到指定位置 |
| `viewTo(position, callback, duration)` | 相机飞到指定位置   |

**rotate 参数说明**

| 属性       | 说明                                                        |
| ---------- | ----------------------------------------------------------- |
| `rotation` | Object{x, y, radius}，经纬度旋转距离及旋转半径（necessary） |
| `callback` | Function，动作完成后的回调函数                              |
| `duration` | Number，动作时长，单位秒，默认 1                            |

**viewTo 参数说明**

| 属性       | 说明                                      |
| ---------- | ----------------------------------------- |
| `position` | Array[lng, lat, z]，指定位置（necessary） |
| `callback` | Function，动作完成后的回调函数            |
| `duration` | Number，动作时长，单位秒，默认 1          |

##### 示例

```vue
<script>
export default {
  mounted() {
    const radius = 80;
    const scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: {
          z: 200
        }
      },
      events: {
        openMouseMove: true
      }
    });

    const earth = new FGL.THREE.Earth.GeojsonPointsEarth({
      material: {
        useTerrian: false,
        backSide: true
      },
      geometry: {
        radius: radius,
        height: 0
      }
    });
    scene.add(earth);

    const controller = new FGL.THREE.Controller(scene);
    controller.viewTo(
      [60, 0, 300],
      () => {
        console.log('viewTo has finished!');
      },
      3
    );

    this.$scene = scene;
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

---

## 文本或 UI

### Label [SkyObject]

基于 SkyObject 封装的用于创建标签的类。

```javascript
const text = '这是一个标签';
const label = new FGL.Label({
  width: 40 * text.length,
  height: 40,
  canvasWidth: 256 * 2 * text.length,
  canvasHeight: 256 * 2,
  domWidth: scene.$el.offsetWidth,
  domHeight: scene.$el.offsetHeight,
  content: [
    {
      fontSize: '400px',
      text,
      color: '#000000',
      textAlign: 'left',
      position: [256, 64]
    }
  ],
  fillColor: '#00ffff',
  position: [0, 0, 100],
  sizeAttenuation: true
});
scene.add(label);
```

#### Constructor

`Label(labelOptions)`

- `labelOptions`：配置参数

#### labelOptions 配置项及默认值

```javascript
{
  position: [0, 0, 0], // 标签位置
  width: 1, // 标签宽度
  height: 1, // 标签高度
  canvasWidth: 256, // 标签画布宽度
  canvasHeight: 256, // 标签画布高度
  fillColor: null, // 画布背景颜色
  borderWidth: 0, // 画布边框宽度
  borderColor: null, // 画布边框颜色，需与borderWidth搭配使用
  depthTest: true, // 是否做深度测试，默认值为true
  transparent: false, // 是否透明，默认值为false
  opacity: 1, // 透明度，默认值为1
  backgroundImage: null, // Image 实例
  sizeAttenuation: true, // 大小是否会被相机深度衰减
  content: [
    {
      // 标签文本内容，数组长度大于1时用于换行，默认content为空数组
      fontFamily: '微软雅黑', // 字体
      fontSize: '200px', // 字体大小，默认200px
      fontStyle: 'normal', // 常规字体
      fontWeight: 'normal', // 字体粗细
      textAlign: 'left', // 文本对齐方式
      textBaseline: 'top', // 绘制文本时的当前文本基线
      color: '#000', // 文字颜色
      text: '', // 标签文本内容
      position: [0, 0] // 文字位置
    }
  ]
}
```

#### Properties

| 属性       | 说明                                   |
| ---------- | -------------------------------------- |
| `fullName` | 返回完整类名字符串 "Label"（readonly） |
| `lastName` | 返回类名字符串 "Label"（readonly）     |

#### Methods

| 方法                   | 说明                                                                   |
| ---------------------- | ---------------------------------------------------------------------- |
| `setProperties(props)` | props: Object，同 labelOptions，设置标签内容或样式，常用于更新标签内容 |
| `dispose()`            | 注销对应的材质、几何体和贴图                                           |

#### 示例

```vue
<script>
export default {
  mounted() {
    const scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: {
          z: 200
        }
      },
      renderer: {
        alpha: true,
        autoClearColor: false
      },
      events: {
        openClick: true,
        openMouseMove: true
      }
    });
    const text = '这是一个标签';
    const label = new FGL.Label({
      width: 40 * text.length,
      height: 40,
      canvasWidth: 256 * 2 * text.length,
      canvasHeight: 256 * 2,
      domWidth: scene.$el.offsetWidth,
      domHeight: scene.$el.offsetHeight,
      content: [
        {
          fontSize: '400px',
          text,
          color: 'rgba(0, 0, 0, 1.0)',
          textAlign: 'left',
          position: [256, 64]
        }
      ],
      fillColor: 'rgba(255, 255, 255, 0.5)',
      transparent: true,
      position: [0, 0, 100],
      sizeAttenuation: true
    });
    scene.add(label);

    this.$scene = scene;
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

---

### DomConnector

基于 THREE.CSS3DSprite 封装的用于将 Dom 元素放入三维场景的类。

> **注意**：该类使用前，需要开启 [Scene](#scene) 的多渲染器模式。

```javascript
const domConnector = new FGL.DomConnector({
  position: {
    x: 0,
    y: 0,
    z: 0
  },
  dom: yourDomElement
});
scene.add(domConnector);
```

#### Constructor

`DomConnector(domOptions)`

- `domOptions`：配置参数

#### domOptions 配置项及默认值

```javascript
{
  dom: null, // 放入三维场景的dom元素，可为svg、canvas及其他常见dom元素
  position: { x: 0, y: 0, z: 0 }, // dom在三维场景中的位置
  scale: { x: 1, y: 1 }, // dom在三维场景中缩放比例
  relative: true // 每次初始化大小相对相机所在位置计算
}
```

#### Properties

| 属性       | 说明                                          |
| ---------- | --------------------------------------------- |
| `fullName` | 返回完整类名字符串 "DomConnector"（readonly） |
| `lastName` | 返回类名字符串 "DomConnector"（readonly）     |

#### Methods

| 方法                       | 说明                                                          |
| -------------------------- | ------------------------------------------------------------- |
| `updatePosition(position)` | 更新 dom 在三维场景中的位置，position: {x, y, z}（necessary） |
| `updateScale(scale)`       | 更新 dom 在三维场景中的缩放，scale: {x, y}（necessary）       |
| `dispose()`                | 注销实例                                                      |

#### 示例

```vue
<script>
export default {
  mounted() {
    // 创建基础场景及地图
    const scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: {
          z: 200
        }
      },
      renderer: [
        {
          type: 'GLRenderer'
        },
        {
          type: 'DomRenderer'
        }
      ]
    });
    this.$scene = scene;
    const domConnector = new FGL.DomConnector({
      position: {
        x: 0,
        y: 0,
        z: 0
      },
      relative: false,
      dom: this.$refs.div
    });
    scene.add(domConnector);
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

---

## 模型

### Loader.GLTFLoader

用于加载 glTF 模型的类。

```javascript
const loader = new FGL.Loader.GLTFLoader();
const models = [
  glTF1, // glTF 模型 uri，例：'/cdns/web3d_models/models/lxy-bk3-5.gltf'
  glTF2, // glTF 模型 uri，例：'/cdns/web3d_models/models/lxy_test1_1.gltf'
  glTF3 // glTF 模型 uri，例：'/cdns/web3d_models/models/lxy-ll-3.gltf'
];
loader.load(models).then((res) => {
  // do something u want to do
});
```

#### Constructor

`Loader.GLTFLoader()`

#### 返回值

```javascript
[
  {
    animations: [{}, ...], // THREE.AnimationClip 实例
    cameras: [{}, ...], // THREE.Camera 实例
    scene: {}, // THREE.Scene 实例
    scenes: [{}, ...], // THREE.Scene 实例
    asset: { generator: 'Khronos glTF Blender I/O v1.4.40', version: '2.0' }, // 资源信息
    parser: {} // THREE.GLTFParser 实例
  }
];
```

#### Methods

| 方法                             | 说明                                                                                                                                                               |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `setDracoLoader(loader)`         | 设置 DracoLoader，loader: THREE.DracoLoader 实例。glTF 2.0 通过 KHR_draco_mesh_compression 扩展定义了 Draco 几何压缩，DracoLoader 可用于加载使用该方式压缩过的模型 |
| `load(url, onProgress, onError)` | url 可以是单个地址，也可以是包含多个地址的字符串数组，onProgress 是模型加载时执行的函数，onError 是错误处理函数                                                    |

---

### Parser.GLTFParser

用于进一步解析由 Loader.GLTFLoader 加载的 glTF 模型的类。

```javascript
const loader = new FGL.Loader.GLTFLoader();
const parser = new FGL.Parser.GLTFParser();

const models = [
  glTF1, // glTF 模型 uri
  glTF2,
  glTF3
];
loader.load(models).then((res) => {
  const infos = parser.parse(res);
});
```

#### Constructor

`Parser.GLTFParser()`

#### Methods

| 方法                            | 说明                                                                                  |
| ------------------------------- | ------------------------------------------------------------------------------------- |
| `parse(glTFs)`                  | 解析 glTFs，glTFs: Array，由 Loader.GLTFLoader 加载的 glTF 模型，返回 Array\<Object\> |
| `getObjInfoByName(name, gltfs)` | name: String 模型名称，gltfs: Array parse 返回值，返回 Object                         |

**parse 返回值 Object 详情**

| 属性            | 说明                              |
| --------------- | --------------------------------- |
| `animations`    | 模型中动画信息                    |
| `cameras`       | 模型中相机信息                    |
| `userData`      | 模型中用户自定义信息              |
| `_root`         | 模型中根节点                      |
| `_children`     | \_root 一级节点，详见下表         |
| `_bbox`         | Object，模型包围盒                |
| `_uvAnimations` | Array\<Object\>，模型 UV 动画信息 |

**\_children 每个节点详情**

| 属性           | 说明                         |
| -------------- | ---------------------------- |
| `object`       | THREE.Object3D 实例          |
| `id`           | object.uuid                  |
| `name`         | object.name                  |
| `userData`     | 物体自定义信息               |
| `animations`   | 与当前物体相关的动画信息     |
| `uvAnimations` | 与当前物体相关的 UV 动画信息 |
| `bbox`         | 当前物体的包围盒             |

**\_bbox 包围盒详情**

| 属性     | 说明                               |
| -------- | ---------------------------------- |
| `width`  | Number，包围盒宽度                 |
| `height` | Number，包围盒高度                 |
| `depth`  | Number，包围盒深度                 |
| `min`    | THREE.Vector3 实例，包围盒左下后点 |
| `max`    | THREE.Vector3 实例，包围盒右上前点 |

**\_uvAnimations 每项详情**

| 属性         | 说明                                               |
| ------------ | -------------------------------------------------- |
| `targetNode` | THREE.Object3D，UV 动画信息所在物体                |
| `duration`   | Number，UV 动画持续时间                            |
| `step`       | Number，UV 动画步长                                |
| `direction`  | UV 动画方向                                        |
| `animeType`  | enumerable，UV 动画类型，可选：offset/rotate/scale |
| `animate`    | Function，UV 动画更新方法                          |

---

### Model.GLTFModel [SkyObject]

基于 Parser.GLTFParser 的 parser 方法的解析结果封装的类，用于快速创建一个包含动画、UV 动画的 glTF 模型节点。

```javascript
const model = new FGL.Model.GLTFModel(gltf);
scene.add(model);
```

#### Constructor

`Model.GLTFModel(gltf)`

- `gltf`：Parser.GLTFParser 的 parser 方法的解析结果中 `_children` 的任意一项

#### Properties

| 属性         | 说明                                                     |
| ------------ | -------------------------------------------------------- |
| `object`     | THREE.Object3D 的实例，模型本身（readonly）              |
| `label`      | THREE.Object3D 的实例，模型文本（readonly）              |
| `bbox`       | Object，模型包围盒信息（readonly）                       |
| `helper`     | 模型包围盒（readonly）                                   |
| `actions`    | Array\<THREE.AnimationAction\>，模型几何动画（readonly） |
| `uv_actions` | Array\<Object\>，模型 UV 动画信息（readonly）            |

#### Methods

| 方法                                              | 说明                                                                                                                               |
| ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `addLabel(text, styles)`                          | 为节点添加文本信息，text: String，styles: Object 见下方说明                                                                        |
| `updateLabel(text, styles)`                       | 更新节点文本，参数同 addLabel 方法                                                                                                 |
| `addHelper()`                                     | 为节点添加包围盒                                                                                                                   |
| `updateHelper()`                                  | 更新节点包围盒                                                                                                                     |
| `moveToPosition(position)`                        | 将节点移动到某一位置，position: THREE.Vector3 实例，节点世界坐标位置                                                               |
| `scaleToSize(size)`                               | 缩放节点，size: Number，节点缩放尺寸                                                                                               |
| `getWorldPosition([vertical, horizontal, depth])` | 获取节点包围盒上某一点位置，vertical: 'top'/'middle'/'bottom'，horizontal: 'left'/'center'/'right'，depth: 'front'/'middle'/'back' |
| `getMatrixWorld()`                                | 获取模型的世界转换                                                                                                                 |
| `pauseAnimation(paused)`                          | 暂停/继续动画，paused: Boolean，true 暂停动画，false 继续动画                                                                      |
| `setActionLoop(loopMode, repetitions)`            | 设置动画播放方式，loopMode: THREE.LoopOnce/THREE.LoopRepeat/THREE.LoopPingpong，repetitions: Number 动画循环次数                   |

**addLabel styles 参数说明**

```javascript
{
  // relative: 文本在水平、垂直方向相对节点的位置
  // 垂直：top、middle、bottom
  // 水平：left、center、right
  // 深度：front、middle、end
  relative: ['top', 'center', 'middle'],
  // offset: 文本在垂直、水平、深度方向的偏移
  offset: [0, 0, 0],
  // 文本高度
  height: 0.1,
  // type: 文本显示方式
  // plane: 与物体包围盒朝向一致
  // billboard: 始终朝向相机
  type: 'plane',
  // fontColor: 文本颜色
  // textAlign: 文本水平对齐方式，left、center、right
  // textBaseLine: 文本垂直对齐方式，top、middle、bottom
  fontColor: '#ffffff',
  textAlign: 'center',
  textBaseLine: 'bottom'
}
```

---

## 特殊材质

### Materials.PathAnimationMaterial

基于 THREE.Material 封装的用于创建路径动画材质的类。

#### Constructor

`Materials.PathAnimationMaterial(pmatOptions)`

- `pmatOptions`：配置参数

#### pmatOptions 配置参数

```javascript
{
  direction: 'x', // 路径动画方向，默认'x'，可选'x'、'y'
  orthogonalRepeat: 4, // 与路径动画垂直方向纹理重复次数，当纹理用于非平面类型 Mesh 时需要根据面数设置，默认 4
  color: 0x00ffff, // 纹理颜色，默认 0x00ffff，可为 rgb、hsl、十六进制色值 或 THREE.Color 实例
  opacity: 1.0, // 纹理透明度，默认 1.0
  step: 0.1, // 纹理间隔，默认 0.1，取值 0.0-1.0 之间
  texture: new THREE.TextureLoader().load(img), // 纹理，THREE.Texture 实例，内置默认纹理
  animationSpeed: 1.0 // 路径动画速度，默认 1.0，小于 0 时反方向运动
}
```

#### Properties

| 属性       | 说明                                        |
| ---------- | ------------------------------------------- |
| `texture`  | THREE.Texture 的实例，纹理本身（readonly）  |
| `material` | THREE.Material 的实例，材质本身（readonly） |

#### Methods

| 方法               | 说明                                              |
| ------------------ | ------------------------------------------------- |
| `render()`         | 根据 animating 和 isActive 的值改变路径动画的位置 |
| `startAnimation()` | 设置 animating 为 true                            |
| `stopAnimation()`  | 设置 animating 为 false                           |

---

## 高级网格

### MeshLine [SkyObject]

基于 SkyObject 封装的用于创建粗线的类。

```javascript
const meshline = new FGL.MeshLine({
  material: {
    transparent: false,
    wireframe: false,
    color: 0xffff00,
    map: '/cdns/fgl/docImg/snake.png',
    useMap: true,
    resolution: [containerWidth, containerHeight]
  }
});
meshline.setGeometry(geometry, (count) => {
  return count * 10;
});
scene.add(meshline);
```

#### Constructor

`MeshLine(lineOptions)`

- `lineOptions`：配置参数

#### lineOptions 配置项及默认值

```javascript
{
  material: {
    lineWidth: 1, // 线宽
    resolution: [1, 1], // 分辨率，通常设置为容器宽高
    map: null, // 纹理贴图
    alphaMap: null, // 透明度贴图
    color: 0xffffff, // 颜色
    useMap: false, // 是否使用纹理贴图
    useAlphaMap: false, // 是否使用透明度贴图
    alphaTest: 1.0, // 透明度测试
    counterTest: 1.0, // 反向测试
    depthTest: true, // 是否深度测试
    transparent: false, // 是否透明
    opacity: 1, // 透明度
    wireframe: false // 是否线框模式
  }
}
```

#### Properties

| 属性       | 说明                                      |
| ---------- | ----------------------------------------- |
| `mesh`     | THREE.Mesh 实例，粗线本身（readonly）     |
| `fullName` | 返回完整类名字符串 "MeshLine"（readonly） |
| `lastName` | 返回类名字符串 "MeshLine"（readonly）     |

#### Methods

| 方法                                   | 说明                                                                                                                    |
| -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `setGeometry(geometry, thicknessFunc)` | geometry: THREE.Geometry 实例，粗线 Geometry；thicknessFunc: Function，计算粗线宽度的方法，默认为 1，输入为当前坐标比例 |
| `advance(vec3)`                        | vec3: THREE.Vector3 实例，下一步移动坐标，用于设置前进                                                                  |

#### 示例

```vue
<script>
export default {
  mounted() {
    const scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: {
          z: 100
        },
        control: {
          maxDistance: 600
        }
      }
    });

    let line = new THREE.Geometry();

    const segment = 30;
    const angelP = Math.PI / 40;
    for (let i = 0; i < segment; i++) {
      let x = (Math.cos(i * angelP) * i) / 10;
      let y = (Math.sin(i * angelP) * i) / 10;
      line.vertices.push(new THREE.Vector3(x, y, 0));
    }
    let meshline = new FGL.MeshLine({
      material: {
        transparent: false,
        wireframe: false,
        color: 0xffff00,
        map: '/cdns/fgl/docImg/snake.png',
        useMap: true,
        resolution: [
          this.$refs.container.clientWidth,
          this.$refs.container.clientHeight
        ]
      }
    });
    meshline.setGeometry(line, (count) => {
      return count * 10;
    });
    scene.add(meshline);

    let count = segment;
    let vector = new THREE.Vector3(0, 1, 0);
    let position = new THREE.Vector3(
      (Math.cos(segment * angelP) * segment) / 10,
      (Math.sin(segment * angelP) * segment) / 10,
      0
    );

    let interval = setInterval(() => {
      position = position.add(vector);
      if (Math.abs(position.x) > 30 || Math.abs(position.y) > 30) {
        position.sub(vector);
        let mat = new THREE.Matrix3();
        mat.set(0, -1, 0, 1, 0, 0, 0, 0, 0);
        vector.applyMatrix3(mat);
        position = position.add(vector);
      }
      meshline.advance(position);
      count++;
    }, 100);
  }
};
</script>
```

---

### GlowMesh [SkyObject]

基于 SkyObject 封装的用于创建发光体的类。

```javascript
const mesh = new FGL.GlowMesh({
  material: {
    sm: { color: 'hotpink' },
    bg: { color: 'hotpink' }
  }
});
mesh.setGeometry(Geometry);
scene.add(mesh);
```

#### Constructor

`GlowMesh(meshOptions)`

- `meshOptions`：配置参数

#### meshOptions 配置项及默认值

```javascript
{
  material: {
    sm: { // 内发光体材质
      color: 0x00ffff, // 颜色
      coeficient: -1.2, // 系数
      power: 1.1, // 强度
      side: 'FrontSide' // 渲染面
    },
    bg: { // 外发光体材质
      color: 0x00ffff, // 颜色
      power: 1.1, // 强度
      coeficient: 0.0, // 系数
      side: 'BackSide' // 渲染面
    }
  },
  geometry: {
    smDilate: 0.1, // 内发光体膨胀值
    bgDilate: 1 // 外发光体膨胀值
  }
}
```

#### Properties

| 属性         | 说明                                      |
| ------------ | ----------------------------------------- |
| `outterMesh` | THREE.Mesh 实例，外发光体本身（readonly） |
| `innerMesh`  | THREE.Mesh 实例，内发光体本身（readonly） |
| `fullName`   | 返回完整类名字符串 "GlowMesh"（readonly） |
| `lastName`   | 返回类名字符串 "GlowMesh"（readonly）     |

#### Methods

| 方法                    | 说明                                                 |
| ----------------------- | ---------------------------------------------------- |
| `setGeometry(geometry)` | geometry: THREE.Geometry 实例，为发光体设置 geometry |

#### 示例

```vue
<script>
export default {
  mounted() {
    const scene = new FGL.Scene(this.$refs.container, {
      camera: {
        position: {
          z: 50
        },
        control: {
          maxDistance: 600
        }
      }
    });

    const geometry = new THREE.TorusKnotGeometry(10, 2.5, 32 * 3, 32);
    const mesh = new FGL.GlowMesh({
      material: {
        sm: {
          color: 0x00ffff
        },
        bg: {
          color: 0x00ffff
        }
      }
    });

    mesh.setGeometry(geometry);
    scene.add(mesh);
    this.$scene = scene;
  },
  beforeDestroy() {
    this.$scene.destroy();
  }
};
</script>
```

---

## 弯曲网格

### Curve.CurveTube [SkyObject]

基于 SkyObject 封装的用于创建曲管的类。

```javascript
const tube = new FGL.Alien.CurveTube({
  type: 'cubicBezier',
  vectors: [
    new THREE.Vector3(-100, 0, 0),
    new THREE.Vector3(-50, -50, 0),
    new THREE.Vector3(50, 50, 0),
    new THREE.Vector3(100, 0, 0)
  ],
  showWire: false
});
scene.add(tube);
```

#### Constructor

`Alien.CurveTube(tubeOptions)`

- `tubeOptions`：配置参数

#### tubeOptions 配置项及默认值

```javascript
{
  // 网格相关
  type: 'line', // line、polyline、catmullRom、quadraticBezier、cubicBezier，默认为 line
  normal: new THREE.Vectors(0, 0, 1), // 路径面的朝向，默认朝屏幕向外
  segments: 4, // 平面长度方向的分段数目，默认为4
  closed: true, // 管道首尾是否闭合
  vectors: array, // 组成平面的关键点，根据类型不同，对vector的要求不同，详见下述
  // 材质相关
  color: 0x00ffff, // 颜色，默认0x00ffff
  opaticy: 1.0, // 透明度，默认为1
  texture: null, // 纹理，默认为空
  wireColor: 0xffffff, // 线框颜色，showWire 为 true时有效
  showWire: true, // 是否显示线框，常用于调试
  materials: null, // 材质 object，物体多材质或特殊材质描述，可选，每项为 Three.Material 实例，为 null 时，会在创建路径面时设置 normal 材质并更新至 materials，常用于交互时切换材质
  activeMaterial: 'normal' // materials 中默认材质
}
```

#### type 与 vectors 关系（同 CurvePlane）

| type              | 含义               | start | 中间点 | 控制点 1 | 控制点 2 | end  | 其他                                                 |
| ----------------- | ------------------ | ----- | ------ | -------- | -------- | ---- | ---------------------------------------------------- |
| `line`            | 线段               | 必需  | 非必需 | 非必需   | 非必需   | 必需 | 长度大于 2 时，取前两个节点，长度小于 2 时，无法创建 |
| `polyLine`        | 折线               | 必需  | 建议   | 非必需   | 非必需   | 必需 | 至少包含 1 个中间点，否则，表现同 `line`             |
| `catmullRom`      | 三维光滑曲线       | 必需  | 建议   | 非必需   | 非必需   | 必需 | 无中间点时，表现不同 `line`                          |
| `quadraticBezier` | 三维二次贝塞尔曲线 | 必需  | 非必需 | 必需     | 非必需   | 必需 | 长度小于 3 时，无法创建                              |
| `cubicBezier`     | 三维三次贝塞尔曲线 | 必需  | 非必需 | 必需     | 必需     | 必需 | 长度小于 4 时，无法创建                              |

#### Properties

| 属性       | 说明                                                 |
| ---------- | ---------------------------------------------------- |
| `mesh`     | THREE.Mesh 的实例，曲管本身（readonly）              |
| `wireMesh` | THREE.LineSegments 的实例，曲管网格（readonly）      |
| `fullName` | 返回一个表示完整类名的字符串 "CurveTube"（readonly） |
| `lastName` | 返回一个表示类名的字符串 "CurveTube"（readonly）     |

#### Methods

| 方法                           | 说明                                                                  |
| ------------------------------ | --------------------------------------------------------------------- |
| `setActiveMaterial(activeKey)` | activeKey: String，materials 中某材质的标识，设置当前曲管所使用的材质 |

#### 示例

```vue
<script>
export default {
  data() {
    return {
      step: 12
    };
  },
  methods: {
    initScene() {
      const div = this.$refs['curve-tube'];
      const scene = new FGL.Scene(div, {
        camera: {
          position: {
            z: 200
          }
        }
      });
      this.$scene = scene;

      const tube = new FGL.Alien.CurveTube({
        type: 'cubicBezier',
        radius: 4,
        vectors: [
          new THREE.Vector3(-100, 0, 0),
          new THREE.Vector3(-50, -50, 0),
          new THREE.Vector3(50, 50, 0),
          new THREE.Vector3(100, 0, 0)
        ],
        closed: false,
        showWire: false
      });
      scene.add(tube);
    }
  },
  mounted() {
    this.initScene();
  }
};
</script>
```

---

### Curve.CurvePlane [SkyObject]

基于 SkyObject 封装的用于创建曲面的类。

```javascript
const plane = new FGL.Alien.CurvePlane({
  type: 'cubicBezier',
  vectors: [
    new THREE.Vector3(-100, 0, 0),
    new THREE.Vector3(-50, -50, 0),
    new THREE.Vector3(50, 50, 0),
    new THREE.Vector3(100, 0, 0)
  ],
  showWire: false
});
scene.add(plane);
```

#### Constructor

`Alien.CurvePlane(planeOptions)`

- `planeOptions`：配置参数

#### planeOptions 配置项及默认值

```javascript
{
  // 网格相关
  type: 'line', // line、polyline、catmullRom、quadraticBezier、cubicBezier，默认为 line
  normal: new THREE.Vectors(0, 0, 1), // 路径面的朝向，默认朝屏幕向外
  segments: 4, // 平面长度方向的分段数目，默认为4
  closed: true, // 管道首尾是否闭合
  vectors: array, // 组成平面的关键点，根据类型不同，对vector的要求不同，详见下述
  // 材质相关
  color: 0x00ffff, // 颜色，默认0x00ffff
  opaticy: 1.0, // 透明度，默认为1
  texture: null, // 纹理，默认为空
  wireColor: 0xffffff, // 线框颜色，showWire 为 true时有效
  showWire: true, // 是否显示线框，常用于调试
  materials: null, // 材质 object，物体多材质或特殊材质描述，可选，每项为 Three.Material 实例，为 null 时，会在创建路径面时设置 normal 材质并更新至 materials，常用于交互时切换材质
  activeMaterial: 'normal' // materials 中默认材质
}
```

#### type 与 vectors 说明

| type              | 含义               | start | 中间点    | 控制点 1 | 控制点 2 | end  | 其他                                                 |
| ----------------- | ------------------ | ----- | --------- | -------- | -------- | ---- | ---------------------------------------------------- |
| `line`            | 线段               | 必需  | --        | --       | --       | 必需 | 长度大于 2 时，取前两个节点，长度小于 2 时，无法创建 |
| `polyLine`        | 折线               | 必需  | 建议(>=1) | --       | --       | 必需 | 至少包含 1 个中间点，否则，表现同 `line`             |
| `catmullRom`      | 三维光滑曲线       | 必需  | 建议(>=1) | --       | --       | 必需 | 无中间点时，表现不同 `line`                          |
| `quadraticBezier` | 三维二次贝塞尔曲线 | 必需  | --        | 必需     | --       | 必需 | 长度小于 3 时，无法创建                              |
| `cubicBezier`     | 三维三次贝塞尔曲线 | 必需  | --        | 必需     | 必需     | 必需 | 长度小于 4 时，无法创建                              |

#### Properties

| 属性       | 说明                                                  |
| ---------- | ----------------------------------------------------- |
| `mesh`     | THREE.Mesh 的实例，曲面本身（readonly）               |
| `wireMesh` | THREE.LineSegments 的实例，曲面网格（readonly）       |
| `label`    | THREE.Sprite 的实例（readonly）                       |
| `fullName` | 返回一个表示完整类名的字符串 "CurvePlane"（readonly） |
| `lastName` | 返回一个表示类名的字符串 "CurvePlane"（readonly）     |

#### Methods

| 方法                           | 说明                                                                  |
| ------------------------------ | --------------------------------------------------------------------- |
| `setActiveMaterial(activeKey)` | activeKey: String，materials 中某材质的标识，设置当前曲面所使用的材质 |
| `startAnimation()`             | 开启路径动画                                                          |
| `pauseAnimation()`             | 暂停或继续路径动画                                                    |
| `stopAnimation()`              | 结束路径动画                                                          |
| `dispose()`                    | 注销所有的材质和几何体，包括 MESH 和 MESH_WIRE                        |
| `animate(delta)`               | delta: Number，计算动画中几何体的位置，生成动画                       |

#### 示例

```vue
<script>
export default {
  data() {
    return {
      step: 12
    };
  },
  methods: {
    initScene() {
      const div = this.$refs['curve-plane'];
      const scene = new FGL.Scene(div, {
        camera: {
          position: {
            z: 100,
            y: 80
          }
        }
      });
      this.$scene = scene;

      const plane0 = new FGL.Alien.CurvePlane({
        type: 'polyLine',
        normal: new THREE.Vector3(0, 1, 0),
        width: 4,
        vectors: [
          new THREE.Vector3(-100, 0, 0),
          new THREE.Vector3(-50, 0, 0),
          new THREE.Vector3(-50, 0, 50),
          new THREE.Vector3(50, 0, 50),
          new THREE.Vector3(50, 0, 0),
          new THREE.Vector3(100, 0, 0)
        ],
        showWire: true
      });
      const plane = new FGL.Alien.CurvePlane({
        type: 'cubicBezier',
        vectors: [
          new THREE.Vector3(-100, 0, 0),
          new THREE.Vector3(-50, -50, 0),
          new THREE.Vector3(50, 50, 0),
          new THREE.Vector3(100, 0, 0)
        ],
        normal: new THREE.Vector3(0, 1, 0),
        width: 4,
        showWire: true
      });
      plane.startAnimation();
      scene.add(plane);
    }
  },
  mounted() {
    this.initScene();
  }
};
</script>
```

---
