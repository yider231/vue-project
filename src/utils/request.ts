import axios from 'axios'
import { ElMessage } from 'element-plus'

// 创建axios实例
const service = axios.create({
  baseURL: '/api',
  timeout: 5000
})
//请求拦截器
service.interceptors.request.use(
  config => {
    // 在发送请求之前做些什么
    // console.log('config', config)
    
    const token = localStorage.getItem('token')
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`
      // console.log('config.headers', config.headers)
    }
    return config
  },
  error => {
    // 对请求错误做些什么
    return Promise.reject(error)
  }
)
//响应拦截器
service.interceptors.response.use(
  response => {
    // 对响应数据做点什么
    // console.log('response', response)
    const { code } = response.data
    if (code === '200') {
      return response.data
    }else if (code === '-1') {
      // 排除登录和注册请求的重定向逻辑   
      if (!response.config.url?.includes('/login') && !response.config.url?.includes('/user/add')) {
        ElMessage.error('登录过期，请重新登录')

        // 清除token和用户信息
        localStorage.removeItem('token')
        localStorage.removeItem('userInfo')
        localStorage.removeItem('diary')
        // 重定向到登录页
        window.location.href = '/auth/login'
      }else {
        ElMessage.error('登录过期，请重新登录')
        return Promise.reject('网络请求失败')
      }
    } else {
      // 处理其他状态码
      return response
    }
  },
  error => {
    // 对响应错误做点什么
    return Promise.reject(error)
  }
)

export default service