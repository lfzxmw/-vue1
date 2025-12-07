<template>
  <div>
    <child></child>
    <h1>我是父组件</h1>
    <p>父组件的a值为：{{ a }}</p>
    <p>父组件的b值为：{{ b }}</p>
    <p>父组件的c值为：{{ c }}</p>
  </div>
</template>

<script setup>
import { ref, provide } from 'vue'
import Child from './Child.vue'
const a = ref(1)
const b = ref(2)
const c = ref(3)

provide('a', a)
provide('b', b)
provide('c', c)
</script>