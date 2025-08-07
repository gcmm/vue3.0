import { createRouter, createWebHistory, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import LOGIN_NAME from '../views/login/index.vue'
import CountView from '../views/Count.vue'
import YuanShen from '../views/yuanshen/index.vue'
import Test from '../views/test/index.vue'
import Memory from '../views/memory/index.vue'
import VeMethods from '../views/veMethods/index.vue'
import Hqecharts from '../views/hqecharts/index.vue'
import RequestAnimationFrame from '../views/animationFrame/index.vue'



import type { RouteRecordRaw } from 'vue-router';
import type { App } from 'vue';
import RouterView from '@/layout/routerView/index.vue';


export const routes: Array<RouteRecordRaw> = [
  {
    path: "",
    redirect: "/home",
  },
  {
    path: '/layout',
    component: () => import(/* webpackChunkName: "layout" */ '@/layout/index.vue'),
    meta: {
      title: '首页',
    },
    children: [
      {
        path: '/home',
        name: 'welcome',
        component: HomeView,
        meta: {
          title: "welcome",
        },
      },
      {
        path: '/demo',
        name: "demo",
        component: () => import(/* webpackChunkName: "login" */ '@/views/demo/index.vue'),
        meta: {
          title: 'vue3',
        },
      },
      {
        path: '/list',
        name: "list",
        component: () => import(/* webpackChunkName: "login" */ '@/views/list/index.vue'),
        meta: {
          title: '记录本',
        },
      },
      {
        path: '/count',
        name: 'count',
        component: CountView
      },
      {
        path: '/hqchart',
        name: 'hqchart',
        component: Hqecharts
      },
      {
        path: '/fileTreePath',
        name: 'fileTreePath',
        component: () => import(/* webpackChunkName: "login" */ '@/views/fileTreePath/index.vue'),
      },
      {
        path: '/test',
        name: 'test',
        component: Test
      },
      {
        path: '/memory',
        name: 'memory',
        component: Memory
      },
      {
        path: '/vueCW',
        name: 'vueCW',
        component: VeMethods
      },
      {
        path: '/requestAnimationFrame',
        name: 'requestAnimationFrame',
        component: RequestAnimationFrame
      },
    ],
  },
  {
    path: '/yuanshen',
    name: "yuanshen",
    component: () => import(/* webpackChunkName: "login" */ '@/views/yuanshen/index.vue'),
    meta: {
      title: '元神',
    },
  },
  {
    path: '/login',
    name: "login",
    component: () => import(/* webpackChunkName: "login" */ '@/views/login/index.vue'),
    meta: {
      title: '登录',
    },
  },
  {
    path: '/about',
    name: 'about',
    // route level code-splitting
    // this generates a separate chunk (About.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () => import('../views/AboutView.vue')
  }
];

export const router = createRouter({
  // process.env.BASE_URL
  // history: createWebHistory(import.meta.env.BASE_URL),
  history: createWebHashHistory(''),
  // history: createWebHistory(),
  routes,
});
const defaultRoutePath = '/dashboard/welcome';

export async function setupRouter (app: App) {
  // 创建路由守卫
  if (!localStorage.getItem("username")) {
    setTimeout(() => {
      router.push("/login")
      //  router.push({ name: 'login', query: { redirect: defaultRoutePath }, replace: true })
    }, 1000);
  }
  app.use(router);

  // 路由准备就绪后挂载APP实例
  await router.isReady();
}
export default router
