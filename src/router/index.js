// IMPORTS
import { createRouter, createWebHistory } from 'vue-router'
import MainView from '../components/views/main-view/main-view.vue';

// ROUTER
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'main-view',
      component: MainView,
    },
  ],
})

// EXPORTS
export default router
