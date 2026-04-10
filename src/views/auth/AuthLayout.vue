<template>
  <div class="auth-layout">
    <div class="left-side">
      <div class="left-side-content">
        <div class="left-side-content-header">
          <h1>心理AI助手</h1>
        </div>
        <div class="left-side-main">
          <p>专注倾听你的情绪，温柔接纳你的内心，24 小时在线的专属<br>心理 AI，陪你缓解焦虑，安放心事，慢慢自愈。</p>
        </div>
        <div class="left-side-image"> 
          <img src="@/assets/img/robot-white.png" alt="">
        </div>
      </div>
    </div>
  <div class="right-side">
    <router-view></router-view>
  </div>
  </div>
</template>

<script setup lang="ts">

</script>

<style lang="scss" scoped>
.auth-layout {
  height: 100vh;
  display: flex;
}
.left-side {
  width: 50%;
  height: 100%;
  background: linear-gradient(135deg, #3b8f84, #44a696);
  .left-side-content {
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    .left-side-content-header {
      font-size: 24px;
      margin-bottom: 20px;
      color: #fff;
    }
    .left-side-main {
      font-size: 18px;
      color: #fff;
    }
    .left-side-image {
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
}
.right-side {
  width: 50%;
  height: 100%;
  background-color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>