<!-- props -->
<template>
  <div>
    test：{{ title }}
    <input v-model="title" type="text" />
    <b-component></b-component>
  </div>
</template>
<script>
import { ref } from 'vue'
import BComponent from './b.vue'
export default {
  name: 'app-header',
  data() {
    return {
      title: "浪里行舟"
    }
  },
  // provide: {
  //   name: '浪里行舟'
  // },
  //方法一：提供祖先组件的实例
  provide() {
    return {
      theme: this
    };
  },
  // 方法二:使用2.6最新API Vue.observable 优化响应式 provide
  // provide() {
  //   this.theme = Vue.observable({
  //     color: "blue"
  //   });
  //   return {
  //     theme: this.theme
  //   };
  // },
  methods: {
    changeTitle() {
      this.$emit("titleChanged", "子向父组件传值");//自定义事件  传递值“子向父组件传值”
    },
    changeColor(color) {
      this.title = color;
    }
  },
  components: {
    BComponent,
  }
}
</script>
