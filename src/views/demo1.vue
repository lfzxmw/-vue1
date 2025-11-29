<template>
<div v-for="value in source" :key="value.icon">
  <h1>{{value.path}}</h1>
</div>
<div>
  <button @click="add">{{ count }}</button>
</div>
<div>
  <input type="text" v-model="message" placeholder="输入内容...">
  <p>您输入的内容是: {{ message }}</p>
</div>
<div class="all">
<div class="v-if">
  <button @click="toggleIfCondition">toggleIfCondition</button><br>
  <div class="demo-box">
      <p v-if="state === 'A'">
        状态 A: v-if 为真。 (此元素会被完全销毁和重建)
      </p>
      <p v-else-if="state === 'B'">
        状态 B: v-else-if 为真。 (此元素会被完全销毁和重建)
      </p>
      <p v-else class="if-block-c">
        状态 C: v-else 为真。 (此元素会被完全销毁和重建)
      </p>
    </div>
  <button @click="toggleShowCondition">toggleShowCondition</button>
</div>
<div class="v-show">
      <p v-show="isVisible">
        v-show="isVisible" 为真。 (此元素始终在 DOM 中，通过 CSS 控制显示/隐藏)
      </p>
    </div>
<div>
</div>
  <div v-show="isVisible">123</div>
</div>
</template>

<script setup>
import {ref} from 'vue'

let message = ref(0)

let count = ref(0)
const add = ()=>{
  count.value++
}

const state = ref('A')
const toggleIfCondition = () => {
  if (state.value === 'A') {
    state.value = 'B';
  } else if (state.value === 'B') {
    state.value = 'C';
  } else {
    state.value = 'A';
  }
}
const isVisible = ref(true)
const toggleShowCondition = ()=>{
  isVisible.value = !isVisible.value
}
let source = [
  {
    "path": "/home",
    "name": "Home",
    "label": "首页",
    "icon": "House",
    "component": "Home.vue"
  },
  {
    "path": "/mall",
    "name": "Mall",
    "label": "商品管理",
    "icon": "ShoppingCart",
    "component": "Mall.vue"
  }
]
</script>

<style scoped>
.v-if{
background-color: aliceblue;
}
.v-show{
background-color: aliceblue;
}
.all{
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>