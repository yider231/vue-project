<template>
  <div class="admin-login-container">
    <LoginForm loginType="admin" />
    <p>我是用户？<router-link to="/auth/login" class="register-link">去登录</router-link></p>
  </div>
</template>

<script setup lang="ts">
import LoginForm from '@/components/LoginForm.vue'
</script>

<style lang="scss" scoped>
.admin-login-container {
  p {
    display: block;
    text-align: center;
    margin-top: 30px;
    .register-link {
      color: #44a696;
    }
    .register-link:hover {
      color: #9e76cd;
    }
  }
}
</style>