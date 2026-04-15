import { createRouter, createWebHistory } from 'vue-router'
import Back from '@/views/back/BackendLayout.vue'
import Dashboard from '@/views/back/Dashboard.vue'
import Knowledge from '@/views/back/Knowledge.vue'
import Consultations from '@/views/back/Consultations.vue'
import Emotional from '@/views/back/Emotional.vue'
import Auth from '@/views/auth/AuthLayout.vue'
import Login from '@/views/auth/Login.vue'
import Register from '@/views/auth/Register.vue'
import AdminLogin from '@/views/auth/AdminLogin.vue'
import Front from '@/views/front/FrontendLayout.vue'
import Home from '@/views/front/home.vue'
import Consult from '@/views/front/Consult.vue'
import Diary from '@/views/front/Diary.vue'
import Article from '@/views/front/Article.vue'
import ArticleDetail from '@/views/front/ArticleDetail.vue'

//后台端路由配置
const backendRoutes = [
  {
    path: '/back',
    component: Back,
    redirect: '/back/dashboard',
    children: [
      {
        path: 'dashboard',
        component: Dashboard,
        meta: {
          title: '数据分析',
          icon: 'PieChart',
        }
      },
      {
        path: 'knowledge',
        component: Knowledge,
        meta: {
          title: '知识文章',
          icon: 'Document',
        }
      },
      {
        path: 'consultations',
        component: Consultations,
        meta: {
          title: '咨询记录',
          icon: 'ChatLineSquare',
        }
      },
      {
        path: 'emotional',
        component: Emotional,
        meta: {
          title: '情绪日志',
          icon: 'User',
        }
      },
    ]
  },
]

//登录注册路由配置
const authRoutes = [
  {
    path: '/auth',
    component: Auth,
    meta: {
      title: '登录',
    },
    children: [
      {
        path: 'login',
        component: Login,
        meta: {
          title: '用户登录',
        }
      },
      {
        path: 'register',
        component: Register,
        meta: {
          title: '用户注册',
        }
      },
      {
        path: 'admin-login',
        component: AdminLogin,
        meta: {
          title: '管理员登录',
        }
      },
    ]
  }
]

//用户端路由配置
const frontendRoutes = [
  {
    path: '/',
    component: Front,
    children: [
      {
        path: '',
        component: Home,
      },
      {
        path: 'consult',
        component: Consult,
      },
      {
        path: 'diary',
        component: Diary,
      },
      {
        path: 'article',
        component: Article,
      },
      {
        path: 'article/:id',
        component: ArticleDetail,
      }
    ]
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes: [...backendRoutes, ...authRoutes, ...frontendRoutes]   //拆成一维数组合并
})

//路由守卫
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}')
  if (token) {
    if (userInfo.userType === 2) {
      if (to.path.startsWith('/back') || to.path === '/') {
        next()
      } else {
        next('/back/dashboard')
      }
    } else {
      if (to.path.startsWith('/back')) {
        next('/auth/admin-login')
      } else {
        next()
      }
    }
  } else {
    if (to.path.startsWith('/back')) {
      next('/auth/admin-login')
    } else {
      next()
    }
  }
})

export default router