<template>
  <div class="emotionalLogDetail">
    <el-dialog
        title="情绪日志详情"
        v-model="visible"
        width="50%"
        @close="handleClose"
        :detail="emotionalLogDetail"
        :aiAnalysisDetail="aiAnalysis"
      >
      <el-descriptions
        title="用户信息"
        :column="2"
        :border="true"
      >
        <el-descriptions-item label="用户名">{{ emotionalLogDetail.username || '-' }}</el-descriptions-item>
        <el-descriptions-item label="昵称">{{ emotionalLogDetail.nickname || '-' }}</el-descriptions-item>
        <el-descriptions-item label="用户ID">{{ emotionalLogDetail.userId }}</el-descriptions-item>
        <el-descriptions-item label="记录日期">{{ emotionalLogDetail.diaryDate }}</el-descriptions-item>
      </el-descriptions>
      <el-descriptions
        title="情绪状态"
        :column="2"
        :border="true"
        style="margin-top: 20px;"
      >
        <el-descriptions-item label="情绪评分">
          <el-rate
              v-model="emotionalLogDetail.moodScore"
              :max="10"
              disabled
              show-score
            />
        </el-descriptions-item>
        <el-descriptions-item label="主要情绪">
          <el-tag :type="getEmotionTagType(emotionalLogDetail.dominantEmotion)">{{ emotionalLogDetail.dominantEmotion }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="睡眠质量">{{ emotionalLogDetail.sleepQuality }}/5</el-descriptions-item>
        <el-descriptions-item label="压力水平">{{ emotionalLogDetail.stressLevel }}/5</el-descriptions-item>
      </el-descriptions>
      <el-descriptions
        title="日记内容"
        :column="1"
        :border="true"
        style="margin-top: 20px;"
      >
        <el-descriptions-item label="情绪触发因素">{{ emotionalLogDetail.emotionTriggers || '-' }}</el-descriptions-item>
        <el-descriptions-item label="日记内容">{{ emotionalLogDetail.diaryContent || '-' }}</el-descriptions-item>
      </el-descriptions>
      <div v-if="emotionalLogDetail.hasAiEmotionAnalysis">
        <el-descriptions
          title="AI情绪分析结果"
          :column="2"
          :border="true"
          style="margin-top: 20px;"
        >
          <el-descriptions-item label="主要情绪">
            <el-tag :type="getAiEmotionTagType(aiAnalysis.primaryEmotion)">{{ aiAnalysis.primaryEmotion }}</el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="情绪强度">
            <el-progress :percentage="aiAnalysis.emotionScore" :color="getEmotionScoreColor(aiAnalysis.emotionScore)" />
          </el-descriptions-item>
          <el-descriptions-item label="风险等级">
            <el-tag :type="getRiskLevelTagType(aiAnalysis.riskLevel)">{{ getRiskLevelText(aiAnalysis.riskLevel) || '-' }}</el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="情绪性质">
            <el-tag :type="aiAnalysis.isNegative ? 'danger' : 'success'">{{ aiAnalysis.isNegative ? '负面情绪' : '正面情绪' }}</el-tag>
          </el-descriptions-item>
        </el-descriptions>
        <div class="aiSuggestion">
          <h5>专业建议</h5>
          <div>{{aiAnalysis.suggestion || '-' }}</div>
        </div>
        <div class="aiSuggestion">
          <h5>风险描述</h5>
          <div>{{aiAnalysis.riskDescription || '-' }}</div>
        </div>
        <div class="aiSuggestion">
          <h5>改善建议</h5>
          <div v-for="suggestion in aiAnalysis.improvementSuggestions" :key="suggestion">{{ suggestion || '-' }}</div>
        </div>
      </div>
      <el-descriptions
        title="时间信息"
        :column="2"
        :border="true"
        style="margin-top: 20px;"
      >
        <el-descriptions-item label="创建时间">
          <span>{{ emotionalLogDetail.createdAt }}</span>
        </el-descriptions-item>
        <el-descriptions-item label="更新时间">
          <span>{{ emotionalLogDetail.updatedAt }}</span>
        </el-descriptions-item>
      </el-descriptions>
      <template #footer>
          <div class="dialog-footer">
            <el-button @click="handleClose">关闭</el-button>
          </div>
        </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  emotionalLogDetail: {
    type: Object,
    default: () => ({})
  },
  aiAnalysis: {
    type: Object,
    default: () => ({})
  }
})
const emit = defineEmits(['update:visible'])
const visible = computed({
  get: () => props.visible,
  set: (val) => emit('update:visible', val)
})

const getEmotionTagType = (emotion: string) => {
  switch (emotion) {
    case '快乐':
      return 'success'
    case '平静':
      return 'info'
    case '兴奋':
      return 'warning'
    case '愤怒':
      return 'danger'
    case '悲伤':
      return 'info'
    case '焦虑':
      return 'warning'
    default:
      return 'primary'
  }
}

const getAiEmotionTagType = (emotion: string) => {
  switch (emotion) {
    case '快乐':
      return 'success'
    case '平静':
      return 'info'
    case '兴奋':
      return 'warning'
    case '满足':
      return 'success'
    case '愤怒':
      return 'danger'
    case '悲伤':
      return 'info'
    case '焦虑':
      return 'warning'
    case '恐惧':
      return 'danger'
    case '沮丧':
      return 'info'
    case '压力':
      return 'warning'
    default:
      return 'primary'
  }
}

const getEmotionScoreColor = (score: number) => {
  if (score >= 80) {
    return '#f56c6c'
  } else if (score >= 60) {
    return '#e6a23c'
  } else if (score >= 40) {
    return '#909399'
  } else {
    return '#67c23a'
  }
}

const getRiskLevelTagType = (level: number) => {
  switch (level) {
    case 0:
      return 'success'
    case 1:
      return 'info'
    case 2:
      return 'warning'
    case 3:
      return 'danger'
    default:
      return 'primary'
  }
}

const getRiskLevelText = (level: number) => {
  switch (level) {
    case 0:
      return '正常'
    case 1:
      return '关注'
    case 2:
      return '预警'
    case 3:
      return '危机'
    default:
      return '未知状态'
  }
}

const handleClose = () => {
  emit('update:visible', false)
}
</script>

<style lang="scss" scoped>
.emotionalLogDetail {
  // Dialog 内容区域控制
  :deep(.el-dialog__body) {
    max-height: 65vh;
    overflow-y: auto;
    padding-right: 10px;
  }

  // 标题样式
  .el-descriptions {
    margin-top: 16px;

    &__title {
      font-size: 16px;
      font-weight: 600;
      color: #303133;
      margin-bottom: 12px;
    }

    &__body {
      background: #fafafa;
      border-radius: 8px;
      overflow: hidden;
    }

    &__cell {
      padding: 12px 16px;
      font-size: 14px;
    }

    &__label {
      color: #909399;
      width: 110px;
    }

    &__content {
      color: #303133;
      font-weight: 500;
    }
  }

  // Tag 样式微调
  .el-tag {
    font-size: 13px;
    padding: 4px 10px;
    border-radius: 6px;
  }

  // 进度条优化
  .el-progress {
    &-bar__outer {
      height: 8px;
      border-radius: 6px;
    }
  }

  // AI建议区域
  .aiSuggestion {
    margin-top: 16px;
    padding: 12px 16px;
    background: #f5f7fa;
    border-radius: 8px;
    border-left: 4px solid #409eff;

    h5 {
      margin-bottom: 8px;
      font-size: 14px;
      font-weight: 600;
      color: #303133;
    }

    div {
      font-size: 13px;
      color: #606266;
      line-height: 1.6;
    }

    div + div {
      margin-top: 6px;
    }
  }

  // footer 按钮区域
  .dialog-footer {
    text-align: right;
  }
}
</style>