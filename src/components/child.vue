<template>
  <div>
    <h1>我是子组件</h1>
    <p>子组件的a值为：{{ a }}</p>
    <p>子组件的b值为：{{ b }}</p>
    <p>子组件的c值为：{{ c }}</p>
  </div>
</template>

<script setup>
import { inject } from 'vue'

const a = inject('a',0)
const b = inject('b',0)
const c = inject('c',0)
</script>