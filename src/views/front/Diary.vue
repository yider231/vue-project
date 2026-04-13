<template>
  <div class="diary-container">
    <div class="diary-header">
      <img src="@/assets/img/heart.png" alt="">
      <h1>情绪日记</h1>
    </div>
    <div class="diary-content">
      <div v-if="isReadonly && !isModified" class="diary-card">
        <p>今天的情绪已记录，点击修改</p>
        <el-button type="primary" @click="isReadonly = false; isModified = true">修改</el-button>
      </div>
      <div v-if="isModified">
        <el-button @click="cancelModify">取消修改</el-button>
      </div>
      <div class="diary-card">
      <h2>今日情绪评分</h2>
      <p style="color: #999;">您今天的整体情绪状态如何？（1-10分）</p>
      <el-rate
        v-model="newDiary.moodScore"
        :max="10"
        :texts=emotionStatus
        show-text
        clearable 
        :disabled="isReadonly"
      />
      </div>
      <div class="diary-card">
        <h2>主要情绪</h2>
          <el-row :gutter="24">
            <el-col v-for="item in emotionList" :key="item.value" :span="6">
              <div 
                :value="item.value" 
                class="emotion-radio" 
                @click="selectEmotion(item.value)" 
                :class="{'active': item.value === newDiary.dominantEmotion}"
                :style="{ pointerEvents: isReadonly ? 'none' : 'auto' }"
              >
                <img :src="item.icon" alt="">
                <span>{{ item.value }}</span>
              </div>  
            </el-col>
          </el-row>
        </div>
      <div class="diary-card">
        <h2>详细记录</h2>
        <div class="detail-item">
          <p>情绪触发因素</p>
          <el-input 
            v-model="newDiary.emotionTriggers" 
            type="textarea"
            :rows="3"
            :maxlength="1000"
            placeholder="今天什么事情影响力您的情绪"
            show-word-limit
            clearable 
            :disabled="isReadonly"
          />
        </div>
        <div class="detail-item">
          <p>今日感想</p>
          <el-input 
            v-model="newDiary.diaryContent" 
            type="textarea"
            :rows="5"
            :maxlength="2000"
            placeholder="写下您今天的想法、感受或发生的有趣的事情..."
            show-word-limit
            clearable 
            :disabled="isReadonly"
          />
        </div>
        <div class="detail-item">
          <el-row :gutter="24">
            <el-col :span="12">
              <p>睡眠质量</p>
              <el-select
                v-model="newDiary.sleepQuality"
                placeholder="请选择"
                clearable 
                :disabled="isReadonly"
              >
                <el-option label="优秀" value="5" />
                <el-option label="良好" value="4" />
                <el-option label="一般" value="3" />
                <el-option label="较差" value="2" />
                <el-option label="很差" value="1" />
              </el-select>
            </el-col>
            <el-col :span="12">
              <p>压力水平</p>
              <el-select
                v-model="newDiary.stressLevel"
                placeholder="请选择"
                clearable 
                :disabled="isReadonly"
              >
                <el-option label="很高" value="5" />
                <el-option label="较高" value="4" />
                <el-option label="中等" value="3" />
                <el-option label="较低" value="2" />
                <el-option label="很低" value="1" />
              </el-select>
            </el-col>
          </el-row>
        </div>
        <div class="button">
          <el-button @click="resetForm" :disabled="isReadonly">重置</el-button>
          <el-button type="primary" @click="submitForm" :disabled="isReadonly">提交记录</el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, onMounted } from 'vue'
import { dayjs, ElMessage } from 'element-plus'
import { addDiary } from '@/api/user'

const isReadonly = ref(false)
const isModified = ref(false)
const cancelModify = () => {
  isReadonly.value = true
  isModified.value = false
  Object.assign(newDiary, currentDiary.value)
}
onMounted(() => {
  if (localStorage.getItem('diary')) {
    isReadonly.value = true
  }
  Object.assign(newDiary, JSON.parse(localStorage.getItem('diary') || '{}'))
})

const currentDiary = ref<any>({})
const newDiary = reactive({
  diaryDate: dayjs().format('YYYY-MM-DD'),
  moodScore: null,
  dominantEmotion: '',
  emotionTriggers: '',
  diaryContent: '',
  sleepQuality: null,
  stressLevel: null,
})
const emotionStatus = ['绝望崩溃','消沉抑郁','焦虑烦躁','低落不悦','平静淡然','轻松惬意','愉悦舒心','欢心满足','兴奋欣喜','极致幸福']
const emotionList = [
  {
    value: '开心',
    icon: new URL('@/assets/img/happy.png', import.meta.url).href,
  },
  {
    value: '平静',  
    icon: new URL('@/assets/img/calm.png', import.meta.url).href,
  },
  {    
    value: '焦虑',    
    icon: new URL('@/assets/img/anxios.png', import.meta.url).href,  
  },
  {
    value: '悲伤',
    icon: new URL('@/assets/img/sad.png', import.meta.url).href,
  },
  {
    value: '兴奋',
    icon: new URL('@/assets/img/excited.png', import.meta.url).href,
  },
  {
    value: '疲惫',
    icon: new URL('@/assets/img/exhausted.png', import.meta.url).href,
  },
  {
    value: '惊讶',
    icon: new URL('@/assets/img/surprised.png', import.meta.url).href,
  },
  {
    value: '困惑',
    icon: new URL('@/assets/img/confused.png', import.meta.url).href,
  }
]
const selectEmotion = (emotion: string) => {
  newDiary.dominantEmotion = emotion
}
const resetForm = () => {
  Object.assign(newDiary, {
    diaryDate: dayjs().format('YYYY-MM-DD'),
    moodScore: null,
    dominantEmotion: '',
    emotionTriggers: '',
    diaryContent: '',
    sleepQuality: null,
    stressLevel: null,
  })
}
const submitForm = async () => {
  if (!newDiary.moodScore) {
    ElMessage.warning('请先填写情绪评分')
    return
  }
  const res = await addDiary(newDiary)
  console.log(res)
  currentDiary.value = newDiary
  localStorage.setItem('diary', JSON.stringify(newDiary))
  isReadonly.value = true
  ElMessage.success('提交成功')
}
</script>

<style lang="scss" scoped>
.diary-container {
  width: 100%;
  height: calc(100vh - 60px);
  background-color: #f5f5f5;
  .diary-header {
    color: #fff;
    background: linear-gradient(135deg, #fbc2eb, #a6c1ee);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    padding: 48px;
    display: flex;
    align-items: center;
    gap: 12px;
    img {
      width: 60px;
      height: 60px;
    }
    h1 {
      font-size: 32px;
      font-weight: bold;
    }
  }
  .diary-content {
    display: flex;
    flex-direction: column;
    gap: 24px;
    padding: 20px 400px;
    .diary-card {
      display: flex;
      flex-direction: column;
      gap: 12px;
      background-color: #fff;
      padding: 24px;
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
      .emotion-radio {
        display: flex;
        flex-direction: column;
        align-items: center;
        background-color: #f5f5f5;
        padding: 12px 0;
        border: 1px solid #ccc;
        border-radius: 8px;
        margin-bottom: 12px;
        cursor: pointer;
        gap: 12px;
        img {
          width: 48px;
          height: 48px;
        }
      }
      .emotion-radio:hover {
        background-color: #e5e5e5;
      }
      .emotion-radio.active {
        background-color: #cfd8e9;
        color: #fff;
        border: 1px solid #7d96b8;
      }
      .detail-item {
        display: flex;
        flex-direction: column;
        p {
          margin-bottom: 8px;
        }
      }
      .button {
        display: flex;
        justify-content: flex-end;
        gap: 12px;
        margin-top: 24px;
      }
    }
  }
}

</style>  