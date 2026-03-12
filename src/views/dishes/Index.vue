<template>
  <div>
    <el-card>
      <template #header>
        <div style="display:flex;justify-content:space-between">
          <span>菜品管理</span>
          <el-button type="primary" size="small" @click="openDialog()">添加菜品</el-button>
        </div>
      </template>
      <el-table :data="dishes" v-loading="loading">
        <el-table-column prop="name" label="名称" />
        <el-table-column prop="category" label="分类" />
        <el-table-column prop="price" label="价格" />
        <el-table-column prop="status" label="状态">
          <template #default="{ row }">
            <el-switch :model-value="row.status === 'available'" @change="toggleStatus(row)" />
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150">
          <template #default="{ row }">
            <el-button type="primary" text size="small" @click="openDialog(row)">编辑</el-button>
            <el-button type="danger" text size="small" @click="deleteDish(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-dialog v-model="dialogVisible" :title="form.id ? '编辑' : '添加'">
      <el-form :model="form" ref="formRef" label-width="80px">
        <el-form-item label="名称" prop="name" required>
          <el-input v-model="form.name" />
        </el-form-item>
        <el-form-item label="分类">
          <el-select v-model="form.category" style="width:100%">
            <el-option label="热菜" value="热菜" />
            <el-option label="素菜" value="素菜" />
            <el-option label="汤类" value="汤类" />
            <el-option label="主食" value="主食" />
          </el-select>
        </el-form-item>
        <el-form-item label="价格">
          <el-input-number v-model="form.price" :min="0" :precision="2" />
        </el-form-item>
        <el-form-item label="描述">
          <el-input v-model="form.description" type="textarea" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitForm">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { dishApi } from '../../api'

const loading = ref(false)
const dishes = ref([])
const dialogVisible = ref(false)
const formRef = ref()
const form = reactive({ id: null, name: '', category: '热菜', price: 0, description: '' })

const loadDishes = async () => {
  loading.value = true
  try {
    const res = await dishApi.getList()
    dishes.value = res.data || []
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
  }
}

const openDialog = (dish = null) => {
  if (dish) {
    Object.assign(form, { id: dish.id, name: dish.name, category: dish.category, price: dish.price, description: dish.description })
  } else {
    Object.assign(form, { id: null, name: '', category: '热菜', price: 0, description: '' })
  }
  dialogVisible.value = true
}

const submitForm = async () => {
  try {
    const data = { ...form, status: 'available' }
    if (form.id) {
      await dishApi.update(form.id, data)
      ElMessage.success('更新成功')
    } else {
      await dishApi.create(data)
      ElMessage.success('添加成功')
    }
    dialogVisible.value = false
    loadDishes()
  } catch (e) {
    console.error(e)
  }
}

const toggleStatus = async (dish) => {
  const newStatus = dish.status === 'available' ? 'unavailable' : 'available'
  await dishApi.update(dish.id, { status: newStatus })
  ElMessage.success('状态已更新')
  loadDishes()
}

const deleteDish = async (dish) => {
  await ElMessageBox.confirm(`确定删除「${dish.name}」？`, '提示', { type: 'warning' })
  await dishApi.delete(dish.id)
  ElMessage.success('删除成功')
  loadDishes()
}

onMounted(() => loadDishes())
</script>
