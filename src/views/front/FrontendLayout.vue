<template>
  <div class="frontendLayout">
    <el-container>
      <el-header class="header">
          <div class="header-left">
            <img src="@/assets/img/robot.png" alt="机器人" style="width: 50px;height: 50px;">
            <h1>心理健康AI助手</h1>
          </div>
          <div class="header-right">
            <router-link to="/" :class="{'active': $route.path === '/'}">首页</router-link>
            <router-link to="/consult" v-if="isLoggedIn" :class="{'active': $route.path === '/consult'}">AI咨询</router-link>
            <router-link to="/diary" v-if="isLoggedIn" :class="{'active': $route.path === '/diary'}">情绪日记</router-link>
            <router-link to="/article" :class="{'active': $route.path === '/article'}">知识库</router-link>
            <el-button v-if="isLoggedIn" @click="handleLogout">退出登录</el-button>
            <div v-else>
              <el-button @click="handleLogin">登录</el-button>
              <el-button type="primary" @click="handleRegister">注册</el-button>
            </div>
          </div>
      </el-header>
      <el-main class="main">
        <router-view></router-view>
      </el-main>
      <el-footer class="footer">
        <p>心理健康AI助手 &copy; 2026</p>
      </el-footer>
    </el-container>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'

const isLoggedIn = ref(false)
onMounted(() => {
  isLoggedIn.value = localStorage.getItem('token') !== null
})

const router = useRouter()
const handleLogout = () => {
  ElMessageBox.confirm('确定退出登录吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    localStorage.removeItem('token')
    localStorage.removeItem('userInfo')
    localStorage.removeItem('diary')
    router.push('/auth/login')
    ElMessage({
      type: 'success',
      message: '退出登录成功'
    })
  }).catch(() => {
    ElMessage({
      type: 'info',
      message: '已取消退出登录'
    })
  })
}

const handleLogin = () => {
  router.push('/auth/login')
}

const handleRegister = () => {
  router.push('/auth/register')
}

</script>

<style lang="scss" scoped>
.frontendLayout {
  height: 100vh;
  .header {
    height: 60px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: #fff;
    padding: 0 200px;
    .header-left {
      display: flex;
      align-items: center;
      h1 {
        font-size: 24px;
        font-weight: bold;
        margin-left: 10px;
      }
    }
    .header-right {
      display: flex;
      align-items: center;
      a {
        font-size: 16px;
        font-weight: 500;
        margin-right: 10px;
      }
      a:hover {
        color: #409eff;
      }
      .active {
        color: #409eff;
      }
      gap: 20px;
    }
  } 
  .main {
    padding: 0;
  }
  .footer {
    height: 40px;
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: #000;
    color: #fff;
    font-size: 14px;
  }
}


</style>