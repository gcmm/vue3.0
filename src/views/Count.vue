<template>
  <div>
    <img alt="Vue logo" class="logo" src="@/assets/logo.svg" width="125" height="125" />
    <div>当前count:{{ num }}</div>
    <button @click="addNum">添加addNum</button>
    <button @click="stopFn">stop</button>
  </div>
</template>

<script setup lang="ts">
import {ref, reactive, toRefs, toRef, shallowRef, triggerRef, shallowReactive} from "vue";

const num = ref(1);
function addNum() {
  num.value = num.value + 1;
}
function stopFn() {
  clearInterval(timeId);
}

let timeId = setInterval(() => {
  addNum();
}, 1000);
// return {
//   addNum,
// };
</script>
