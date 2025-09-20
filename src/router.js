import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    redirect: '/page-a'
  },
  {
    path: '/page-a',
    name: 'PageA',
    component: () => import('./views/PageA/index.vue')
  },
  {
    path: '/page-b',
    name: 'PageB',
    component: () => import('./views/PageB/index.vue')
  },
  {
    path: '/page-c',
    name: 'PageC',
    component: () => import('./views/PageC/index.vue')
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/page-a'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router