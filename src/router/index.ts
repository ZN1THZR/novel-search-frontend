import { createRouter, createWebHistory } from 'vue-router'
import Layout from '../views/Layout.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: Layout,
      children: [
        {
          path: '',
          name: 'search',
          component: () => import('../views/Search.vue'),
        },
        {
          path: 'bookshelf',
          name: 'bookshelf',
          component: () => import('../views/Bookshelf.vue'),
        },
      ],
    },
  ],
})

export default router
