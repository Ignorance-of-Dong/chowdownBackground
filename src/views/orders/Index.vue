<template>
  <div>
    <el-card>
      <template #header><span>订单管理</span></template>
      <el-table :data="orders" v-loading="loading">
        <el-table-column prop="nickname" label="用户" width="100" />
        <el-table-column label="菜品">
          <template #default="{ row }">
            <span v-for="item in row.items" :key="item.id">{{ item.name }} x{{ item.quantity }} </span>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === 'completed' ? 'success' : row.status === 'pending' ? 'warning' : ''">
              {{ row.status === 'pending' ? '待处理' : row.status === 'preparing' ? '准备中' : '已完成' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="created_at" label="时间" width="160" />
        <el-table-column label="操作" width="120">
          <template #default="{ row }">
            <el-button v-if="row.status !== 'completed'" type="primary" text size="small" @click="updateStatus(row)">
              {{ row.status === 'pending' ? '开始准备' : '完成' }}
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { orderApi } from '../../api'

const loading = ref(false)
const orders = ref([])

const loadOrders = async () => {
  loading.value = true
  try {
    const res = await orderApi.getList({})
    orders.value = res.data || []
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
  }
}

const updateStatus = async (order) => {
  const newStatus = order.status === 'pending' ? 'preparing' : 'completed'
  await orderApi.updateStatus(order.id, newStatus)
  loadOrders()
}

onMounted(() => loadOrders())
</script>
