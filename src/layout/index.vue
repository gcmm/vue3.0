<template>
  <Layout class="layout">
    <el-aside v-if="layout === 'sidemenu'" :width="asiderWidth" :trigger="null" collapsible
      :theme="getTheme" class="layout-sider">
      <div class="side">
        <img alt="Vue logo" class="logo" src="@/assets/logo.svg" width="125" height="125" />
        <ul>
          <li class="list-group-item" v-for="it in menu" :key="it.key">
            <router-link :to="it.url">{{ it.name }}</router-link>
          </li>
        </ul>
      </div>
    </el-aside>
    <div class="common-layout">
      <el-header :theme="getTheme" class="header">
        <h1>Header</h1>
        <a href="https://cn.vuejs.org/"> vue3.0 官网</a><br />
        <div>
          <p>姓名：{{ store.name }}</p>
          <p>年龄：{{ store.age }}</p>
          <p>性别：{{ store.sex }}</p>
          <button @click="upStoreFn" style="color: blue;">更新store</button>
        </div>
        <div>
          <button @click="reset">重置store</button>
          <button @click="patchStore">批量修改数据</button>
          <button @click="patchStore1"> 直接替换整个state</button>
          <button @click="patchStore">getter</button>
        </div>
        <div>
          <child :parStr="parStr" />
        </div>
        <div>
          <p>使用getters：{{ store.getAddAge }}</p>
          <p>使用getters参数：{{ store.getAddAgePar('参数') }}</p>
          <p>使用getters调用其它getter：{{ store.getAddAge }}</p>
        </div>
      </el-header>
      <el-main class="content">
        <router-view v-slot="{ Component, route }">
          <transition name="mainFade" mode="out-in">
            <component :is="Component" :key="route.path"></component>
          </transition>
        </router-view>
      </el-main>
      <PageFooter />
    </div>
  </Layout>
</template>

<script lang="ts" setup>
import { ref, computed, defineProps, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useUsersStore } from "../store/user";
import { storeToRefs } from "pinia";
import child from "./child.vue";

const store = useUsersStore();
const collapsed = ref<boolean>(false);
const { name, navTheme, layout } = storeToRefs(store);

// 自定义侧边栏菜单收缩和展开时的宽度
const asiderWidth = computed(() => (collapsed.value ? 80 : 220));
const getTheme = computed(() => "light");
const route = useRoute();
const props = defineProps({});
const parStr = ref("hahaha");
// 获取简易的路由对象
const getSimpleRoute = (route): RouteItem => {
  const { fullPath, hash, meta, name, params, path, query } = route;
  return { fullPath, hash, meta, name, params, path, query };
};
watch(
  () => route.fullPath,
  () => {
    getSimpleRoute(route);
  },
  { immediate: true }
);
console.log(props, "props");
console.log(store, route, "===>");
const menu = ref([
  {
    name: "vue3",
    key: 0,
    url: "/demo",
  },
  {
    name: "list",
    key: 1,
    url: "/list",
  },
  {
    name: "count",
    key: 2,
    url: "/count",
  },
  {
    name: "元神",
    key: 3,
    url: "/yuanshen",
  },
  {
    name: "treePath",
    key: 4,
    url: "/fileTreePath",
  },
  {
    name: "test",
    key: 5,
    url: "/test",
  },
  {
    name: "memory",
    key: 6,
    url: "/memory",
  },
  {
    name: "Vue中Computed与watch的用法与区别",
    key: 7,
    url: "/vueCW",
  },
  {
    name: "hqchart",
    key: 8,
    url: "/hqchart",
  },
  {
    name: "requestAnimationFrame",
    key: 9,
    url: "/requestAnimationFrame",
  },
]);

function upStoreFn () {
  store.name = "GAlA";
}

// 重置store
const reset = () => {
  store.$reset();
};

// 批量修改数据
const patchStore = () => {
  // store.$patch({
  //   name: "张三",
  //   age: 100,
  //   sex: "女",
  // });
  store.$patch(state => {
    state.name = "张三";
    // state.items.push({ name: 'shoes', quantity: 1 })
    // state.hasChanged = true;
  });
};
// 直接替换整个state
const patchStore1 = () => {
  // store.$state = {age: "666", name: "张三"};
};
</script>

<style lang="less" scoped>
.layout {
  width: 100vw;
  height: 100vh;
  display: flex;
  overflow: hidden;

  .common-layout {
    flex: auto;
  }

  .logo {}

  .header {
    border: 1px solid red;
    display: flex;
    align-items: center;
    text-align: center;
    justify-content: center;
    height: fit-content;
  }

  .side {
    height: 100%;
    border: 1px solid red;

    ul {
      padding: 0;
    }

    li {
      text-align: center;
      list-style: none;
    }
  }

  .content {
    border: 1px solid red;
    height: 100%;
  }
}
</style>
