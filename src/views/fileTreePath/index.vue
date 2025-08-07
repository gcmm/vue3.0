<template>
  <div class="box">
    <div>传入的树形数据</div>
    <div class="but">
      <button @click="goBack">返回上级</button>
      <button @click="goLevel(e, 1)">第一级</button>
      <button v-for="(it, i) in data.pathArr" @click="goLevel(e, i + 2)">
        <div>{{ it.name }}</div>
      </button>
    </div>
    <div class="tree-flex">
      <div class="flex-it" v-for="(it, i) in data.treeArr" key="i" @click="nextFn($event, it)">
        <div>{{ it.name }}<span class="tip">{{ it.children && '(进入下一级)' }}</span>
        </div>
        <button @click="selectCur(it)">选中</button>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref, computed, watchEffect, watch, reactive } from 'vue'
function getParentsById(list, id) {
  for (let i in list) {
    if (list[i].id === id) {
      //查询到就返回该数组对象
      return [list[i]];
    }
    if (list[i].children) {
      let node = getParentsById(list[i].children, id);
      if (node !== undefined) {
        //查询到把父节点连起来
        return node.concat(list[i]);
      }
    }
  }
}

// 查找节点的所有父节点
function findParents(arr, id) {
  for (const item of arr) {
    if (item.id === id) {
      return [item];
    }
    if (!item.children) {
      return [];
    }
    const res = item.children && findParents(item.children || [], id);
    if (res && res.length > 0) {
      return [...res, item];
    }
    return [];
  }
}

let data = reactive({
  treeArr: [
    {
      "id": 1,
      "name": "1级节点1",
      "children": [
        {
          "id": 2,
          "name": "1-2级节点",
          "children": [
            {
              "id": 4,
              "name": "2-1级节点",
              "children": []
            },
            {
              "id": 5,
              "name": "2-2级节点",
              "children": []
            }
          ]
        },
      ]
    },
    {
      "id": 6,
      "name": "1级节点2",
      "children": [
        {
          "id": 7,
          "name": "2级节点",
          "children": [
            {
              "id": 8,
              "name": "2-1级节点",
              "children": []
            },
            {
              "id": 9,
              "name": "2-1级节点",
              "children": []
            }
          ]
        },
      ]
    }
  ],
  copyTreeArr: [
    {
      "id": 1,
      "name": "1级节点1",
      "children": [
        {
          "id": 2,
          "name": "2 级节点 1",
          "children": [
            {
              "id": 4,
              "name": "3 级节点 1",
              "children": []
            },
            {
              "id": 5,
              "name": "3 级节点 2",
              "children": []
            }
          ]
        },
      ]
    },
    {
      "id": 6,
      "name": "1级节点2",
      "children": [
        {
          "id": 7,
          "name": "2 级节点2",
          "children": [
            {
              "id": 8,
              "name": "3 级节点 1",
              "children": []
            },
            {
              "id": 9,
              "name": "3 级节点 2",
              "children": []
            }
          ]
        },
      ]
    }
  ],
  pathArr: []
})

console.log(findParents(data.treeArr, 4))
function selectCur(v) {

}


function getChildren(list, returnValue = []) {
  for (let i in list) {
    //把元素都存入returnValue
    returnValue.push(list[i])
    if (list[i].children) {
      getChildren(list[i].children, returnValue)
    }
  }
  return returnValue
}


function nextFn(e, o) {
  // let arr = getChildren(o.children)
  if (o.children.length > 0) {
    data.treeArr = o.children
    data.pathArr = [...data.pathArr, o]
  }
}

function goBack() {
  if (data.pathArr.length > 1) {
    let del = data.pathArr
    let delIt = del.pop()
    data.pathArr = del
    data.treeArr = [findParents(data.copyTreeArr, delIt.id).at(-1)]
  } else {
    data.treeArr = data.copyTreeArr
    data.pathArr = []
  }
}

function goLevel(params) {

}
</script>
<style lang="less">
.box {
  padding: 10px;
  width: 30%;
  box-shadow: 1px 1px 3px red;

  .but button {
    background: greenyellow;
    color: #fff;
    border: none;
    margin: 4px;
    cursor: pointer;
  }

  .tree-flex {
    .flex-it {
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid blanchedalmond;
      padding: 2px;
      cursor: pointer;

      &:hover {
        background: blanchedalmond;
      }

      .tip {
        font-size: 8px;
      }
    }
  }
}
</style>
