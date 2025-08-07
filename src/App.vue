<template>
  <el-config-provider :locale="zhCn">
    <router-view>
    </router-view>
  </el-config-provider>
</template>

<script>
import { defineComponent } from "vue";
import { ElConfigProvider } from "element-plus";
import { RouterLink, RouterView } from "vue-router";
import zhCn from "element-plus/dist/locale/zh-cn.mjs";
</script>
