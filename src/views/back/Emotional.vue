<template>
  <div>
    <PageHead title="情绪日志" />
    <EmotionalLogDetail v-model:visible="dialogVisible" :emotionalLogDetail="detailData" :aiAnalysis="aiAnalysisDetail" />
    <TableSearch :searchForm="searchForm" @updatePage="updatePage" @search="search" />
     <el-table class="table-container" :data="emotionalLog">
      <el-table-column prop="id" label="ID" width="100" fixed="left" />
      <el-table-column prop="nickname" label="会话ID" width="100" fixed="left">
        <template #default="scope">
          <el-avatar :size="40">{{ scope.row.nickname || '？' }}</el-avatar>
        </template>
      </el-table-column>
      <el-table-column prop="diaryDate" label="记录日期" width="120" />
      <el-table-column prop="moodScore" label="情绪评分">
        <template #default="scope">
          <el-rate
            v-model="scope.row.moodScore"
            :max="10"
            disabled
          />
        </template>
      </el-table-column>
      <el-table-column label="生活指标" width="120">
        <template #default="scope">
          <div class="data-item">
            <p>睡眠：{{ scope.row.sleepQuality }}/5</p>
            <p>压力：{{ scope.row.stressLevel }}/5</p>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="emotionTriggers" label="情绪触发因素" width="150" />
      <el-table-column prop="diaryContentPreview" label="日记内容" width="250" />
      <el-table-column label="操作" width="200" fixed="right">
        <template #default="scope">
          <el-button @click="handleDetail(scope.row)" text type="primary">详情</el-button>
          <el-button @click="handleDelete(scope.row)" text type="danger">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination
      style="margin-top: 25px;"
      :page-size="page.size"
      :pager-count="7"
      layout="prev, pager, next"
      :total="page.total"
      @current-change="updatePage"
      v-model:current-page="page.currentPage"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import PageHead from '@/components/PageHead.vue'
import TableSearch from '@/components/TableSearch.vue'
import EmotionalLogDetail from '@/components/EmotionalLogDetail.vue'
import { emotionalLogList, deleteEmotionalLog } from '@/api/admin'
import { ElMessage, ElMessageBox } from 'element-plus'

const page = reactive({
  currentPage: 1,
  size: 10,
  total: 0,
})

const searchForm = ref([
  {
    prop: 'userId',
    label: '用户ID',
    component: 'el-input',
    placeholder: '请输入用户ID'
  },
  {
    prop: 'moodScore',
    label: '情绪评分',
    component: 'el-select',
    placeholder: '请选择评分范围',
    options: [
      {
        label: '低分（1-3）',
        value: '1-3'
      },
      {
        label: '中分（4-6）',
        value: '4-6'
      },
      {
        label: '高分（7-10）',
        value: '7-10'
      }
    ]
  }
])

const emotionalLog = ref<any>([])
const currentForm = ref<Record<string, any>>({})
const minMoodScore = ref('')
const maxMoodScore = ref('')

const updatePage = (change: number) => {
  page.currentPage = change
}
const search = async (formData: Record<string, any>) => {
  // console.log("查询formData", formData)
  const { moodScore } = formData
  if (moodScore) {
    const [min, max] = moodScore.split('-')
    minMoodScore.value = String(min)
    maxMoodScore.value = String(max)
    // console.log(maxMoodScore.value,minMoodScore.value);    
  } else {
    // 重置评分范围参数
    minMoodScore.value = ''
    maxMoodScore.value = ''
  }
  const params = {  
    ...formData,
    ...page,
    minMoodScore: minMoodScore.value,
    maxMoodScore: maxMoodScore.value,
  }
  console.log('pageParams', params)
  currentForm.value = formData
  // console.log('currentForm.value', currentForm.value);
  const emotionalLogData = await emotionalLogList(params)
  emotionalLog.value = emotionalLogData.data.records
  console.log('emotionalLog.value', emotionalLog.value);
  page.total = emotionalLogData.data.total
}
onMounted(() => {
  search({})
})

const dialogVisible = ref(false)
const detailData = ref<any>({})
const aiAnalysisDetail = ref<any>({})
const handleDetail = async (row: any) => {
  detailData.value = row
  dialogVisible.value = true
  const res = row.aiEmotionAnalysis || {}
  aiAnalysisDetail.value = JSON.parse(res)
  // console.log('aiEmotionAnalysis', aiAnalysisDetail.value);
}
const handleDelete = async (row: any) => {
  // console.log('row', row);
  ElMessageBox.confirm(`确定删除情绪日志${row.id}吗？`, '确认', {
    confirmButtonText: '确定删除',
    cancelButtonText: '取消',
    type: 'error'
  }).then(async () => {
      await deleteEmotionalLog(row)
      ElMessage.success('删除成功')
      search({})
  }).catch(() => {
    ElMessage.info('已取消删除')
  })
}
</script>

<style scoped>
.table-container {
  width: 100%;
  margin-top: 25px;
}
</style>