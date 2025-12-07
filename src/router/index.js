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
      redirect:'/home',
  
      children:[
        // {
        //   path:'home',
        //   name:'home',
        //   component: () => import('@/views/Home.vue')
        // },
        // {
        //   path:'user',
        //   name:'user',
        //   component: () => import('@/views/User.vue')
        // },
        // {
        //   path:'mall',
        //   name:'mall',
        //   component: () => import('@/views/Mall.vue')
        // },
      ]
    },
    {
      path:'/login',
      name:'login',
      component: () => import('@/views/Login.vue')
    },
    {
      path:'/demo1',
      name:'demo1',
      component: () => import('@/views/demo1.vue')
    },
    {
      path:'/demo2',
      name:'demo2',
      component: () => import('@/views/demo2.vue')
    },
  ],
})

export default router
