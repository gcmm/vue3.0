<template>
  <div>
    <img alt="Vue logo" class="logo" src="@/assets/logo.svg" width="125" height="125" />
    <div>setup:{{ text }}</div>
    <div>ref:{{ num }}</div>
    <div>reactive:{{ obj.name }}</div>
    <div>reactive:{{ obj.age }}</div>
    <div>toRefs、toRef:{{ name }}</div>
    <div>toRefs、toRef:{{ age }}</div>
    <div>shallowRef、triggerRef:{{ obj1.name }}</div>
    <div>shallowRef、triggerRef:{{ obj1.age }}</div>
    <div>shallowRef、triggerRef:{{ obj1.c.d }}</div>
    <div>shallowReactive:{{ obj2.name }}</div>
    <div>shallowReactive:{{ obj2.age }}</div>
    <div>shallowReactive:{{ obj2.c.d }}</div>
    <button @click="addNum">添加addNum</button>
    <button @click="updateObj">更新updateObj</button>
    <button @click="updateObjRef">更新updateObjRef</button>
    <button @click="updateObjRef2">更新updateObjRef2</button>
  </div>
</template>

<script>
import { ref, reactive, toRefs, toRef, shallowRef, triggerRef, shallowReactive } from "vue";
export default {
  props: {
    msg: String,
  },
  setup(props) {
    let text = "setup";
    const num = ref(1);
    const obj = reactive({ name: "张三", age: 25 });
    const obj1 = shallowRef({ name: "张三", age: 25, c: { d: 2 } });
    const obj2 = shallowReactive({ name: "张三", age: 25, c: { d: 2 } });
    const updateObjRef = () => {
      // 这些都不会修改成功,obj对象会变，不会更新到模版
      // obj1.value.name = "更新王五";
      // obj1.value.age = "更新21";
      // obj1.value.c.d = "更新4";
      // 调用此方法，上方数据会更新到页面
      // triggerRef(obj1);
      // 如要修改，要用此方法
      obj1.value = { name: "更新王五", age: "更新21", c: { d: "更新4" } }; //xxx.value={} 或者使用 shallowRef 将数据强制更新到页面
    };
    const updateObjRef2 = () => {
      // 这样不会监听到修改,obj会变，不会更新到模版
      // obj2.c.d = 4;
      // 如要修改需要用下面方法，先改第一层
      obj2.name = "更新王五";
      obj2.age = "更新21";
      obj2.c.d = "更新4";
    };

    const updateObj = () => {
      obj.name = "更新王五";
      obj.age = "更新21";
    };
    function addNum() {
      num.value = num.value + 1;
    }
    // const name = toRef(obj, "name");
    const { msg } = toRefs(props);
    const { name, age } = toRefs(obj);
    return {
      text,
      num,
      obj,
      obj1,
      obj2,
      name,
      age,
      addNum,
      updateObj,
      updateObjRef,
      updateObjRef2,
    };
  },
};
</script>
