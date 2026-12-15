import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { products } from '@/data/products'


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
        redirect: () => {
            const product = products[0]
            return product
                ? { name: 'work-detail', params: { slug: product.slug } }
                : { name: 'home' }
        },
    },

    {
        path: '/works/:slug',
        name: 'work-detail',
        component: () => import('@/views/ContentView.vue'),
        props: true,
    }
]

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(_to, _from, savedPosition) {
    return savedPosition ?? { top: 0 }
  },
})


export default router
