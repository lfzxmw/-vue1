<template>
  <div class="home-content">
    <div class="cards-flex">
      <el-card shadow="hover" v-for="item in data" :key="item.id">
        <div class="user">
          <img :src="getImgUrl('user')" class="user" alt="" />
          <div class="user-info">
            <p class="user-info-admin">Admin</p>
            <p class="user-info-p">超级管理员</p>
          </div>
        </div>
        <div class="login-info">
          <p>
            上次登录时间：<span>{{ item.lastLoginTime }}</span>
          </p>
          <p>
            上次登录地点：<span>{{ item.lastLoginIp }}</span>
          </p>
        </div>
      </el-card>
    </div>
  </div>
</template>

<script setup>
import axios from 'axios'
import { onMounted, ref } from 'vue'

const data = ref([])

const getImgUrl = (user) => {
  return new URL(`../assets/images/${user}.png`, import.meta.url).href
}
const userInfo = () => {
  axios.get('http://localhost:3000/api/user').then((res) => {
    console.log(res.data)
    data.value = res.data.data
  })
}
onMounted(() => {
  userInfo()
})
</script>

<style scoped lang="less">
.home-content {
  height: 100%;
  width: 100%;
}
.cards-flex {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  width: 100%;
  justify-content: flex-start;
  align-content: flex-start;
  > .el-card {
    flex: 0 0 260px;
  }
  .user {
    display: flex;
    align-items: center;
    justify-content: center;
    border-bottom: 1px solid #ccc;
    img {
      width: 150px;
      height: 150px;
      border-radius: 50%;
      margin-right: 40px;
    }
    .user-info {
      p {
        line-height: 40px;
      }
      .user-info-p {
        color: #999;
      }
      .user-info-admin {
        font-size: 35px;
        color: #666;
      }
    }
  }
  .login-info {
    p {
      line-height: 30px;
      font-size: 14px;
      color: #999;
      span {
        margin-left: 10px;
        color: #666;
      }
    }
  }
}
</style>
