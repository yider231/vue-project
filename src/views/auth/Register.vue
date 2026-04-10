<template>
  <div class="container">
    <div class="title">
      <div class="title-text">
        <h1>创建您的账户</h1>
        <p>请填写注册信息</p>
      </div>
    </div>
    <el-form
      ref="ruleFormRef"
      :model="ruleForm"
      label-position="top"
      :rules="rules"
    >
      <el-form-item label="用户名" prop="username">
        <el-input v-model="ruleForm.username" size="large" placeholder="请输入用户名" />
      </el-form-item>
      <el-form-item label="邮箱" prop="email">
        <el-input v-model="ruleForm.email" size="large" placeholder="请输入邮箱" />
      </el-form-item>
      <el-form-item label="昵称" prop="nickname">
        <el-input v-model="ruleForm.nickname" size="large" placeholder="请输入昵称（可选）" />
      </el-form-item>
      <el-form-item label="性别">
        <el-radio-group v-model="ruleForm.gender">
          <el-radio :value="1">男</el-radio>
          <el-radio :value="2">女</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="手机号" prop="phone">
        <el-input v-model="ruleForm.phone" size="large" placeholder="请输入手机号（可选）" />
      </el-form-item>
      <el-form-item label="密码" prop="password">
        <el-input v-model="ruleForm.password" size="large" placeholder="请输入密码" show-password />
      </el-form-item>
      <el-form-item label="确认密码" prop="confirmPassword">
        <el-input v-model="ruleForm.confirmPassword" size="large" placeholder="请确认密码" show-password />
      </el-form-item>
      <el-button
        class="register-btn"
        type="primary"
        size="large"
        :loading="loading"
        @click="handleRegister"
      >
        创建用户
      </el-button>
    </el-form>

    <div class="login-links">
      <p>已有账号？<router-link to="/auth/login" class="register-link">去登录</router-link></p>
      <p>我是管理员？<router-link to="/auth/admin-login" class="register-link">去登录</router-link></p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import type { FormRules } from 'element-plus'
import { register } from '@/api/user'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { log } from 'echarts/types/src/util/log.js'

// ================= 表单 =================
const ruleForm = reactive({
  username: '',
  email: '',
  nickname: '',
  phone: '',
  password: '',
  confirmPassword: '',
  gender: 2,
  userType: 1
})

const ruleFormRef = ref<any>(null)
const loading = ref(false)
const router = useRouter()

// 确认密码校验
const validateConfirmPassword = () => {
  if (ruleForm.confirmPassword !== ruleForm.password) {
    ElMessage.error('两次输入密码不一致')
  } else {
    return true
  }
}

const rules = reactive<FormRules>({
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' }
  ],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '邮箱格式不正确', trigger: 'blur' }
  ],
  phone: [
    {
      pattern: /^1[3-9]\d{9}$/,
      message: '手机号格式不正确',
      trigger: 'blur'
    }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请确认密码', validator: validateConfirmPassword, trigger: 'blur' }
  ]
})

const handleRegister = async () => {
  if (!ruleFormRef.value) return
  try {
    // 表单校验（失败会直接 throw）
    await ruleFormRef.value.validate()
    loading.value = true
    // 调接口
    const res = await register(ruleForm)
    console.log(res)
    if (res.success === false) {
      ElMessage.error(res.message || '注册失败')
      return
    }
    ElMessage.success('注册成功')
    router.push('/auth/login')
  } catch (err) {
    console.error('注册失败：', err)
  } finally {
    loading.value = false
  }
}
</script>

<style lang="scss" scoped>
.container {
  width: 384px;

  .title {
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

  .register-btn {
    width: 100%;
    margin-top: 40px;
  }

  .login-links {
    margin-top: 30px;

    p {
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