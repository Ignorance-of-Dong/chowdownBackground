<template>
  <div>
    <el-card>
      <template #header><span>仪表盘</span></template>
      <el-row :gutter="20">
        <el-col :span="6">
          <el-statistic title="今日订单" :value="stats.orders" />
        </el-col>
        <el-col :span="6">
          <el-statistic title="待处理" :value="stats.pending" />
        </el-col>
        <el-col :span="6">
          <el-statistic title="菜品数" :value="stats.dishes" />
        </el-col>
        <el-col :span="6">
          <el-statistic title="成员数" :value="stats.members" />
        </el-col>
      </el-row>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { orderApi, dishApi, memberApi } from '../../api'

const stats = ref({ orders: 0, pending: 0, dishes: 0, members: 0 })

onMounted(async () => {
  try {
    const [ordersRes, dishesRes, membersRes] = await Promise.all([
      orderApi.getList({}),
      dishApi.getList(),
      memberApi.getList()
    ])
    stats.value = {
      orders: (ordersRes.data || []).length,
      pending: (ordersRes.data || []).filter(o => o.status === 'pending').length,
      dishes: (dishesRes.data || []).length,
      members: (membersRes.data || []).length
    }
  } catch (e) {
    console.error(e)
  }
})
</script>
