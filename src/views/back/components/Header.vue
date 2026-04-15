<template>
  <div class="nav">
    <div class="nav-left">
      <el-button @click="handleCollapse"><el-icon><Menu /></el-icon></el-button>
      <p class="nav-text">{{ route.meta.title }}</p>
    </div>
    <div class="nav-right">
      <img src="@/assets/img/admin.png" alt="管理员头像">
      <el-dropdown trigger="click" @command="handleCommand">
        <span class="user-info">
          admin<el-icon class="arrow-down"><arrow-down /></el-icon>
        </span>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="logout">退出登录</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Menu } from '@element-plus/icons-vue'
import { useAdminStore } from '@/stores/admin'
import { useRouter, useRoute } from 'vue-router'
import {ElMessage, ElMessageBox} from 'element-plus'
import { logout } from '@/api/admin'

const router = useRouter()
const route = useRoute()

const handleCommand = (command: string) => {
  if (command === 'logout') {
    // 执行退出登录逻辑
    // console.log("退出登录")
    console.log(localStorage.getItem('userInfo'))
    ElMessageBox.confirm('确定退出登录吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }).then(() => {
      logout().then(() => {
        // 清除本地存储中的token
        localStorage.removeItem('token')
        localStorage.removeItem('userInfo')
        localStorage.removeItem('diary')
        ElMessage.success('退出登录成功')
        router.push('/auth/admin-login')
      })
    }).catch(() => {
      ElMessage({
        type: 'info',
        message: '已取消退出登录'
      })
    })
  }
}

const handleCollapse = () => {
  useAdminStore().toggleCollapse()
}
</script>

<style lang="scss" scoped>
.nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 80px;
  width: 100%;
  padding: 0 20px;
  background-color: #fff;
  border-bottom: 1px solid #e4e7ed;
  .nav-left {
    display: flex;
    align-items: center;
    justify-content: center;
    .nav-text {
      font-size: 30px;
      font-weight: bold;
      margin-left: 10px;
    }
  }
  .nav-right {
    display: flex;
    align-items: center;
    justify-content: center;
    img {
      width: 40px;
      height: 40px;
      margin-left: 10px;
    }
    .user-info {
      font-size: 20px;
      font-weight: bold;
      margin-left: 10px;
      cursor: pointer;
      .arrow-down {
        margin-left: 10px;
        font-size: 15px;
      }
    }
  }
}
</style>