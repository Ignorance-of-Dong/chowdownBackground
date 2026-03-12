<template>
  <el-container class="layout-container">
    <el-aside width="220px" class="sidebar">
      <div class="logo">🍽️ 家庭点餐助手</div>
      <el-menu :default-active="activeMenu" router background-color="#001529" text-color="#fff">
        <el-menu-item index="/dashboard">📊 仪表盘</el-menu-item>
        <el-menu-item index="/dishes">🍽️ 菜品管理</el-menu-item>
        <el-menu-item index="/orders">📋 订单管理</el-menu-item>
        <el-menu-item index="/members">👥 成员管理</el-menu-item>
      </el-menu>
    </el-aside>
    <el-container>
      <el-header class="header">
        <h2>{{ $route.meta.title || '管理后台' }}</h2>
        <el-button @click="logout">退出</el-button>
      </el-header>
      <el-main class="main">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useUserStore } from '../store/user'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

const activeMenu = computed(() => route.path)

const logout = () => {
  userStore.logout()
  router.push('/login')
}
</script>

<style scoped>
.layout-container { min-height: 100vh; }
.sidebar { background-color: #001529; }
.logo { height: 60px; display: flex; align-items: center; justify-content: center; color: #fff; font-size: 18px; }
.header { background: #fff; display: flex; align-items: center; justify-content: space-between; padding: 0 20px; }
.main { background: #f5f7fa; padding: 20px; }
</style>
