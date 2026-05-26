import Vue from 'vue';
import VueRouter from 'vue-router';
import Home from '../views/Home.vue';
import About from '../views/About.vue';
// import Contact from '../views/Contact.vue'
// import Dashboard from '../views/Dashboard.vue'
// import Anguan from '../views/Anguan.vue'
import VisScreen from '../views/VisScreen.vue';

Vue.use(VueRouter);

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  // {
  //   path: '/dashboard',
  //   name: 'Dashboard',
  //   component: Dashboard
  // },
  {
    path: '/vis',
    name: 'VisScreen',
    component: VisScreen
  },
  {
    path: '/about',
    name: 'About',
    component: About
  }
  // {
  //   path: '/contact',
  //   name: 'Contact',
  //   component: Contact
  // },
  // {
  //   path: '/anguan',
  //   name: 'Anguan',
  //   component: Anguan
  // }
];

const router = new VueRouter({
  mode: 'hash',
  base: process.env.BASE_URL,
  routes
});

export default router;
