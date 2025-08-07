<template>
  <p>我是child组件</p>
  <p>姓名：{{ name }}</p>
  <p>年龄：{{ age }}</p>
  <p>性别：{{ sex }}</p>
  <p>props：{{ parStr }}</p>
  <button @click="changeName">更新store</button>
</template>
<script setup lang="ts">
import {ref, computed, defineProps} from "vue";
import {useUsersStore} from "../store/user";
import {storeToRefs} from "pinia";
const store = useUsersStore();
console.log(store, "child");
const props = defineProps({
  parStr: {
    type: String,
    default: "xixixi",
  },
});
console.log(props.parStr, "child");
const {name, age, sex} = storeToRefs(store);
const changeName = () => {
  store.name = "小猪课堂";
};
</script>
