<template>
  <div class="backendLayout">
    <el-container class="backendLayout-container">
      <el-aside :width="useAdminStore().isCollapse ? '64px' : '264px'">
        <Sidebar></Sidebar>
      </el-aside>
      <el-container>
        <el-header class="backendLayout-header">
          <Header></Header>
        </el-header>
        <el-main class="backendLayout-main">
          <router-view class="main-content"></router-view>
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>

<script setup lang="ts">
import Header from '@/views/back/components/Header.vue'
import Sidebar from '@/views/back/components/Sidebar.vue'
import { useAdminStore } from '@/stores/admin'
</script>


<style lang="scss" scoped>
.backendLayout {
  height: 100vh;
  .backendLayout-container {
    height: 100%;
    .backendLayout-header {
      height: 80px;
      padding: 0;
    }
    .backendLayout-main {
      height: calc(100% - 90px);
      padding: 20px;
      .main-content {
        height: 100%;
        overflow: auto;
        padding: 20px;
        background-color: #fff;
      }
    }
  }
}
</style>