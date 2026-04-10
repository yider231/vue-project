<template>
  <div class="login-container">
    <LoginForm loginType="user" />
    <div class="login-links">
      <p>还没有账号？<router-link to="/auth/register" class="register-link">去注册</router-link></p>
      <p>我是管理员？<router-link to="/auth/admin-login" class="register-link">去登录</router-link></p>
    </div>
  </div>
</template>

<script setup lang="ts">
import LoginForm from '@/components/LoginForm.vue'
</script>

<style lang="scss" scoped>
.login-container {
  .login-links {
    margin-top: 30px;
    p {
      display: block;
      text-align: center;
      margin-top: 10px;
      color: #666;
      .register-link {
        color: #44a696;
      }
      .register-link:hover {
        color: #9e76cd;
      }
    }
  }
}

</style>