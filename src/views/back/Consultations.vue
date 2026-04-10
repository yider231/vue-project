<template>
  <div>
    <PageHead title="咨询记录" />
    <ConsultationDetails v-model:visible="dialogVisible" :consultation="detailData" />
    <el-table class="table-container" :data="consultationData">
      <el-table-column prop="userNickname" label="会话ID" width="200" fixed="left">
        <template #default="scope">
          <el-avatar :size="40">{{ scope.row.userNickname || '？' }}</el-avatar>
        </template>
      </el-table-column>
      <el-table-column prop="emotionTag" label="情绪标签">
        <template #default="scope">
          <div class="session-title">{{ scope.row.sessionTitle }}</div>
          <div class="session-preview">{{ scope.row.lastMessageContent }}</div>
        </template>
      </el-table-column>
      <el-table-column prop="messageCount" label="消息数" width="100" />
      <el-table-column prop="startedAt" label="时间" width="200" />
      <el-table-column label="操作" width="100" fixed="right">
        <template #default="scope">
          <el-button @click="handleDetail(scope.row)" text type="primary">详情</el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination
      style="margin-top: 25px;"
      :page-size="page.size"
      :pager-count="7"
      layout="prev, pager, next"
      :total="page.total"
      @current-change="handlePageChange"
      v-model:current-page="page.currentPage"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import PageHead from '@/components/PageHead.vue'
import ConsultationDetails from '@/components/ConsultationDetails.vue'
import { consultationList, consultationDetail } from '@/api/admin'

const consultationData = ref<any>([])
const page = reactive({
  // 分页参数
  currentPage: 1,
  size: 10,
  total: 0
})
onMounted(async () => {
  await search()
})
const search = async () => {
  const consultation = await consultationList(page)
  // console.log('consultation', consultation.data)
  consultationData.value = consultation.data.records
  page.total = consultation.data.total
}


const handlePageChange = (change: number) => {
  page.currentPage = change
  search()
}

const detailData = ref<any>({})
const dialogVisible = ref<boolean>(false)
const handleDetail = async (row: any) => {
  // console.log('row', row)
  const detail = await consultationDetail(row.id)
  // console.log('detail', detail)
  detailData.value = {
    messageList: detail.data,
    ...row
  }
  console.log('detailData', detailData.value)
  dialogVisible.value = true
}
</script>

<style lang="scss" scoped>
.table-container {
  width: 100%;
  margin-top: 20px;
  .session-title {
  font-size: 16px;
  font-weight: bold;
}
.session-preview {
  font-size: 12px;
  color: #999;
}
}

</style>