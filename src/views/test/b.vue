<template>
  <div>
    <!-- B: {{ name }} -->
    B: {{ theme.title }}
    <c-component></c-component>
  </div>
</template>
<script >
import CComponent from './c.vue'
export default {
  // inject: ['name'],
  inject: {
    theme: {
      //函数式组件取值不一样
      default: () => ({})
    }
  },
  mounted() {
    console.log(this.name);  // 浪里行舟
  },
  components: {
    CComponent,
  }
}

</script>
