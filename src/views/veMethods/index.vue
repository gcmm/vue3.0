<template>
  <div>
    <p> num:{{ num }} </p>
    <p>computedNum:{{ computedNum }}</p>
    <p>computedNum2:{{ computedNum2 }}</p>
    <button @click="num++">num++</button>
    <!-- computedNum是只读属性，会有警告提醒 Write operation failed: computed value is readonly-->
    <button @click="computedNum++">computedNum++</button>
    <!-- computedNum2是可读可写属性-->
    <button @click="computedNum2++">computedNum2++</button>
    <div>{{ obj.name }}{{ obj.age }}</div>
    <button @click="watchEffectObjFn">watchEffectObjFn</button>
  </div>
</template>



<script setup>
import {ref, computed, watchEffect, reactive, watch} from "vue";
const num = ref(1);
//getter（只读）
let computedNum = computed(() => num.value + 1, {
  onTrack: e => {
    console.log("onTrack===========>", e);
  },
  onTrigger: e => {
    console.log("onTrigger===========>", e);
  },
});
//getter和setter （可读可写）
let computedNum2 = computed({
  get: () => num.value + 1,
  set: val => {
    //setter中修改ref响应式变量num，将触发关联的num的getter计算
    //computedNum和computedNum2的getter同时触发
    num.value++;
  },
});

watchEffect(onInvalidate => {
  console.log("watchEffect-1");
  num.value++;
  onInvalidate(() => {
    console.log("onInvalidate-2");
  });
  console.log("watchEffect-3");
});

//假设修改了对象的属性值-修改了obj.age
const obj = reactive({name: "小明", age: 18});
//watchEffect不能监听对象变化
watchEffect(() => {
  console.log("watchEffect监听对象变化");
  console.log(obj);
});
//watchEffect可以监听对象属性变化
watchEffect(() => {
  console.log("watchEffect监听对象属性变化");
  console.log(obj.age);
});
//watch监听对象变化
watch(obj, obj => {
  console.log("watch监听对象变化");
  console.log(obj);
});
function watchEffectObjFn() {
  obj.age = Math.random();
}
</script>
