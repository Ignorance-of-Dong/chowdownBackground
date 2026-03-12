<template>
  <div>
    <el-card>
      <template #header><span>成员管理（小程序登录自动添加）</span></template>
      <el-table :data="members" v-loading="loading">
        <el-table-column prop="nickname" label="昵称" />
        <el-table-column prop="role" label="角色">
          <template #default="{ row }">
            <el-tag :type="row.role === 'admin' ? 'danger' : ''">{{ row.role === 'admin' ? '管理员' : '成员' }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="created_at" label="加入时间" />
        <el-table-column label="操作" width="150">
          <template #default="{ row }">
            <el-button type="primary" text size="small" @click="openDialog(row)">编辑</el-button>
            <el-button 
              v-if="row.role !== 'admin'" 
              type="danger" 
              text 
              size="small" 
              @click="deleteMember(row)"
            >删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-dialog v-model="dialogVisible" title="编辑昵称">
      <el-form :model="form" label-width="60px">
        <el-form-item label="昵称">
          <el-input v-model="form.nickname" />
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
import { memberApi } from '../../api'

const loading = ref(false)
const members = ref([])
const dialogVisible = ref(false)
const form = reactive({ id: null, nickname: '' })

const loadMembers = async () => {
  loading.value = true
  try {
    const res = await memberApi.getList()
    members.value = res.data || []
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
  }
}

const openDialog = (member) => {
  form.id = member.id
  form.nickname = member.nickname
  dialogVisible.value = true
}

const submitForm = async () => {
  await memberApi.update(form.id, { nickname: form.nickname })
  ElMessage.success('更新成功')
  dialogVisible.value = false
  loadMembers()
}

const deleteMember = async (member) => {
  try {
    await ElMessageBox.confirm(`确定要删除成员「${member.nickname || '未命名'}」吗？`, '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    
    await memberApi.delete(member.id)
    ElMessage.success('删除成功')
    loadMembers()
  } catch (e) {
    if (e !== 'cancel') {
      console.error('删除失败', e)
    }
  }
}

onMounted(() => loadMembers())
</script>
