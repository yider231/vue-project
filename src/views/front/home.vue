<template>
  <div class="home-container">
    <div class="content">
      <div class="text">
        <h1>一次温暖的对话</h1>
        <h1 class="specialTitle">化孤独为慰藉</h1>
        <p>专注倾听你的情绪，温柔接纳你的内心，24 小时在线的专属<br>心理 AI，陪你缓解焦虑，安放心事，慢慢自愈。</p>
      </div>
      <div class="button">
        <el-button @click="toDiary" size='large'>记录心情，释放情感</el-button>
        <el-button @click="toConsult" size='large' style="background-color: transparent;color: #fff;">开始倾诉，获得陪伴</el-button>
      </div>
    </div>
    <div class="logo">
      <img src="@/assets/img/robot-white.png" alt="">
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()
const toConsult = () => {
  router.push('/consult')
}
const toDiary = () => {
  router.push('/diary')
}
</script>

<style lang="scss" scoped>
.home-container {
  width: 100%;
  height: calc(100vh - 100px);
  padding: 5rem;
  color: #fff;
  background: linear-gradient(135deg, #3b8f84, #44a696);
  display: flex;
  align-items: center;
  justify-content: center;
  .content {
    width: 500px;
    display: flex;
    flex-direction: column;
    gap: 30px;
    .text {
      h1 {
        font-size: 45px;
      }
      p {
        font-size: 16px;
      }
      .specialTitle {
        color: #f6c453;
        margin-bottom: 20px;
      }
    }
  }
  .logo {
    position: relative;
    width: 200px;
    height: 200px;
    background-color: #50b8a799;
    margin: 30px;
    border: 2px solid #d7dcdb;
    border-radius: 50%;
    box-shadow: 12px 12px 12px rgba(40, 94, 85, 0.4);
    img {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -55%);
      width: 50%;
      height: 50%;
    }
  }
}
</style>