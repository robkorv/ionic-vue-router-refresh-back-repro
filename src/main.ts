import { IonicVue } from '@ionic/vue';
import { createRouter, createWebHistory } from '@ionic/vue-router';
import '@ionic/vue/css/core.css';
import { createApp } from 'vue';

import App from './App.vue';
import HomePage from './views/HomePage.vue';
import SecondPage from './views/SecondPage.vue';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/home' },
    { path: '/home', component: HomePage },
    { path: '/second', component: SecondPage },
  ],
});

const app = createApp(App).use(IonicVue).use(router);
router.isReady().then(() => app.mount('#app'));
