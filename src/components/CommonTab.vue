<template>
  <div class="tags">
    <el-tag
      v-for="tag in tags"
      :key="tag.name"
      :closable="tag.name != 'home'"
      :effect="route.name == tag.name ? 'dark' : 'light'"
      @click="handleMenu(tag)"
      @close="handleClose(tag, index)"
      >{{ tag.label }}</el-tag
    >
  </div>
</template>
<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAllDataStore } from '@/stores'
import { useRouter } from 'vue-router'
const router = useRouter()
const store = useAllDataStore()
const route = useRoute()
const tags = computed(() => store.state.tags)
// 切换路由
const handleMenu = (tag) => {
  console.log(tag)
  router.push(tag.name)
  store.selectMenu(tag)
}
// 关闭标签
const handleClose = (tag, index) => {
  //通过pinia管理
  store.updateTags(tag)
  //如果关闭的标签是当前路由
  if (tag.name !== route.name) return
  //如果关闭的是最后一个标签，跳转到前一个标签
  if (index == store.state.tags.length) {
    store.selectMenu(tags.value[index - 1])
    router.push(tags.value[index - 1].name)
  } else {
    //如果关闭的不是最后一个标签，跳转到下一个标签
    store.selectMenu(tags.value[index])
    router.push(tags.value[index].name)
  }
}
</script>
<style scoped>
.tags {
  margin: 20px 0 0 20px;
}
.el-tag {
  margin-right: 10px;
}
</style>
