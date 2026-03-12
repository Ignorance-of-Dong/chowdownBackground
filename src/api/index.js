import api from './request'

// 认证
export const authApi = {
  login: (data) => api.post('/auth/admin-login', data)
}

// 菜品
export const dishApi = {
  getList: (params) => api.get('/dishes', { params }),
  create: (data) => api.post('/dishes', data),
  update: (id, data) => api.put(`/dishes/${id}`, data),
  delete: (id) => api.delete(`/dishes/${id}`),
  uploadImage: (formData) => api.post('/dishes/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
}

// 订单
export const orderApi = {
  getList: (params) => api.get('/orders', { params }),
  getMyOrders: () => api.get('/orders/my'),
  getDetail: (id) => api.get(`/orders/${id}`),
  create: (data) => api.post('/orders', data),
  updateStatus: (id, status) => api.put(`/orders/${id}/status`, { status })
}

// 成员
export const memberApi = {
  getList: () => api.get('/users'),
  update: (id, data) => api.put(`/users/${id}`, data),
  delete: (id) => api.delete(`/users/${id}`)
}

// 统计
export const statsApi = {
  getDishStats: (params) => api.get('/stats/dishes', { params })
}
