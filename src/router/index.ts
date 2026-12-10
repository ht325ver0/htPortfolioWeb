import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const routes = [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
        path: '/history',
        name: 'history',
        component: () => import('../views/HistoryView.vue')
    },
    // {
    //     path: '/about',
    //     name: 'about',
    //     component: () => import('../views/About.vue/index.js')

    // },
    {
        path: '/content',
        name: 'content',
        component: () => import('../views/ContentView.vue')

    }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})


export default router