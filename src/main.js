import Vue from 'vue';
import App from './App.vue';
import router from './router';
import LCharts from '@vislab/LCharts';
import VUI from '@vislab/VUI';
import '@vislab/VUI/dist/css/vui.min.css';
import * as echarts from 'echarts';

Vue.use(LCharts);
Vue.use(VUI);

Vue.prototype.$echarts = echarts;

Vue.config.productionTip = false;

new Vue({
  router,
  render: (h) => h(App)
}).$mount('#app');
