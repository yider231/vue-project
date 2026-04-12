<template>
  <div class="container">
    <div class="title">
      <div class="back-home">
        <el-icon><back /></el-icon>
        <router-link to="/">返回首页</router-link>
      </div>
      <div class="title-text">
        <h1>登录您的账户</h1>
        <p>请输入您的用户名和密码</p>
      </div>
    </div>
    <el-form
      ref="ruleFormRef"
      :model="ruleForm"
      label-position="top"
      :rules="rules"
    >
      <el-form-item label="用户名或邮箱" prop="username">
        <el-input v-model="ruleForm.username" size="large" placeholder="请输入用户名或邮箱" />
      </el-form-item>
      <el-form-item label="密码" prop="password">
        <el-input v-model="ruleForm.password" size="large" placeholder="请输入密码" type="password" show-password />
      </el-form-item>
      <el-button 
        class="login-btn" 
        type="primary" 
        size="large" 
        @click="handleLogin" 
        @keyup.enter="handleLogin"
      >
        登录账户
      </el-button>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import type { FormRules } from 'element-plus'
import { login } from '@/api/admin'
import {useRouter} from 'vue-router'

const rules = reactive<FormRules>({
  username: [
    { required: true, message: '请输入用户名或邮箱', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' }
  ]
})

const ruleForm = reactive({
  username: '',
  password: ''
})
const ruleFormRef = ref<any>(null)
const props = defineProps({
  loginType: {
    type: String,
    default: ''
  }
})
const router = useRouter()
const handleLogin = async () => {
  //防止没拿到表单
  if (!ruleFormRef.value) {
    return
  }
  //表单校验
  const valid = await ruleFormRef.value.validate()
  //校验失败，不执行登录操作
  if (!valid) {
    return
  }
  try {//登录操作
  //请求接口
  const loginRes = await login(ruleForm)
  // console.log('loginRes', loginRes)
  //获取token
    const token = loginRes.data.token
    const userInfo = loginRes.data.userInfo
    

    if (!token) {
      console.error('登录失败')
      return
    }

    // 存储token和用户信息到localStorage中
    localStorage.setItem('token', token)
    localStorage.setItem('userInfo', JSON.stringify(userInfo))

    //根据 用户角色 决定跳转路径
    if (props.loginType === 'user' && userInfo.userType === 1) {
      console.log('用户登录成功')
      router.push('/')
    } else if (props.loginType === 'admin' && userInfo.userType === 2) {
      console.log('管理员登录成功')
      router.push('/back/dashboard')
    } else {
      console.error('登录失败')
    }
  } catch (err) {
    console.error('出错：', err)
  }
}
</script>

<style lang="scss" scoped>
.container {
  width: 384px;
  .title {
    .back-home {
      margin-bottom: 60px;
    }
    .back-home:hover {
      color: #409eff;
    }
    .title-text {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      margin-bottom: 40px;
      h1 {
        margin-bottom: 10px;
      }
      p {
        font-size: 16px;
        color: #606266;
      }
    }
  }
  .login-btn {
    width: 100%;
    margin-top: 40px;
  }
}
</style>