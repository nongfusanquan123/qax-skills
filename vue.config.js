const { defineConfig } = require('@vue/cli-service');
module.exports = defineConfig({
  publicPath: './',
  transpileDependencies: true,
  devServer: {
    port: 8080,
    open: true,
    hot: true,
    liveReload: true,
    client: {
      webSocketURL: 'auto://0.0.0.0:0/ws',
      overlay: {
        warnings: true,
        errors: true
      }
    },
    static: {
      watch: {
        ignored: /node_modules/
      }
    },
    setupMiddlewares: (middlewares, devServer) => {
      if (!devServer) {
        throw new Error('webpack-dev-server is not defined');
      }

      // 添加 WebSocket 支持
      devServer.app.get('/ws', (req, res) => {
        res.setHeader('Content-Type', 'text/html');
        res.end(`
          <script>
            const ws = new WebSocket('ws://localhost:8080/ws')
            ws.onmessage = (event) => {
              console.log('WebSocket message:', event.data)
            }
            ws.onopen = () => {
              console.log('WebSocket connected')
            }
            ws.onclose = () => {
              console.log('WebSocket disconnected')
            }
          </script>
        `);
      });

      return middlewares;
    }
  },
  configureWebpack: {
    devtool: 'eval-cheap-module-source-map'
  },
  chainWebpack: (config) => {
    // 将图片内联为 base64 data URL，避免 file:// 协议下 WebGL 纹理的 CORS 加载错误
    // 仅内联较大的图片（>10KB），小图片默认已内联
    config.module.rule('images').set('parser', {
      dataUrlCondition: {
        maxSize: 100 * 1024 * 1024 // 100 MB，所有图片都内联
      }
    });
    // SVG 内联
    config.module.rule('svg').set('parser', {
      dataUrlCondition: {
        maxSize: 100 * 1024 * 1024
      }
    });
  }
});
