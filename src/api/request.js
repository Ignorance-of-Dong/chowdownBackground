import axios from 'axios'
import { ElMessage } from 'element-plus'
import { useUserStore } from '../store/user'
import router from '../router'

const api = axios.create({
  baseURL: '/api',
  timeout: 10000
})

api.interceptors.request.use(
  (config) => {
    const userStore = useUserStore()
    if (userStore.token) {
      config.headers.Authorization = `Bearer ${userStore.token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

api.interceptors.response.use(
  (response) => {
    const { data } = response
    if (data.dishes || data.users || data.orders || data.statistics) {
      return { success: true, data: data.dishes || data.users || data.orders || data.statistics }
    } else if (data.token) {
      return { success: true, data: { token: data.token, user: data.user } }
    } else if (data.message && data.message.includes('成功')) {
      return { success: true, data }
    }
    return { success: true, data }
  },
  (error) => {
    if (error.response?.status === 401) {
      const userStore = useUserStore()
      userStore.logout()
      router.push('/login')
      ElMessage.error('登录已过期')
    } else {
      ElMessage.error(error.response?.data?.message || '网络错误')
    }
    return Promise.reject(error)
  }
)

export default api
