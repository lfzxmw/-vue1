import { createRouter, createWebHashHistory } from 'vue-router'
// 配置路由
const router = createRouter({
  // 路由模式
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      name: 'main',
      component: () => import('@/views/Main.vue'),
    },
    {
      path:'/demo1',
      name:'demo1',
      component: () => import('@/views/demo1.vue')
    }
  ],
})

export default router