<template>
  <el-menu
        default-active="2"
        class="sidebar-menu"
        :collapse="isCollapse"
        :collapse-transition="false"
      >
      <div class="sidebar-header">
        <img src="@/assets/img/robot.png" alt="">
        <div class="sidebar-header-text" v-show="!useAdminStore().isCollapse">
          <span class="sidebar-header-text-title">心理健康AI助手</span>
          <span class="sidebar-header-text-subtitle">管理后台</span>
        </div>
      </div>
      <el-menu-item v-for="item in router.options.routes[0].children" :key="item.path" :index="item.path" @click="jumpRoute(item.path)">  
        <el-icon>
            <component :is="item?.meta?.icon" />
        </el-icon>
        <span>{{ item?.meta?.title || item.path }}</span>  
      </el-menu-item>
  </el-menu>
</template>

<script lang="ts" setup>
import { useRouter } from 'vue-router'
import { useAdminStore } from '@/stores/admin'
import { computed } from 'vue'

const adminStore = useAdminStore()
const isCollapse = computed(() => adminStore.isCollapse)

const router = useRouter()
// console.log('router', router)
const currentRoute = router.options.routes[0]
// console.log('currentRoute', currentRoute);
const jumpRoute = (path: string) => {
  router.push(`${currentRoute.path}/${path}`)
}

</script>

<style lang="scss" scoped>
.sidebar-menu {
  height: 100%;
}
.sidebar-header {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 80px;
  background-color: #fff;
  border-bottom: 1px solid #e4e7ed;
  img {
  width: 40px;
  height: 40px;
  margin-right: 10px;
}
}
.sidebar-header-text {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  .sidebar-header-text-title {
    font-size: 20px;
    font-weight: bold;
    margin-bottom: 5px;
  }
  .sidebar-header-text-subtitle {
    font-size: 14px;
    font-weight: normal;
    color: #909399;
  }
}
</style>