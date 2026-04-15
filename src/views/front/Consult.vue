<template>
  <div class="consult-container">
    <div class="siderbar">
      <div class="ai-info">
        <div class="ai-icon">
          <el-image :src="aiUrl" alt="" />
        </div>
        <h3>宁渡AI助手</h3>
        <div class="ai-status">
          <div class="online-dot"></div>
          <p>在线服务中</p>
        </div>
      </div>

      <div class="emotion-garden" :style="{
        '--theme-primary': emotionTheme.primary,
        '--theme-secondary': emotionTheme.secondary,
        '--theme-accent': emotionTheme.accent,
        '--theme-text': emotionTheme.text }"
      >
        <h3>情绪花园</h3>
        <div class="emotion-info">
          <div class="emotion-name">{{ currentEmotion.primaryEmotion }}</div>
          <div class="emotion-icon">{{ currentEmotion.icon }}</div>
          <div class="emotion-score">{{ currentEmotion.emotionScore }}</div>
        </div>
        <div class="feelings">
          <span>今天感觉</span>
          <span>{{ currentEmotion.isNegative ? '需要关注' : '很不错' }}</span>
        </div>
        <div class="rating">
          <div class="score-dot" v-for="dot in 3" :key="dot" :class="{'active': dot <= getIntensityClass(currentEmotion.emotionScore)}"></div>
          <div class="score-text">{{ getRiskText(currentEmotion.riskLevel) }}</div>
        </div>
        <div class="suggestion">
          <div class="suggest-icon"></div>
          <div class="suggest-text">
            <div class="suggest-title">给你的小建议</div>
            <div class="suggest-content">{{ currentEmotion.suggestion }}</div>
          </div>
        </div>
        <div class="cure-action">
          <div class="cure-title">治愈小行动</div>
          <div class="action-list">
            <div class="action-card" v-for="action in currentEmotion.improvementSuggestions" :key="action">
              {{ action }}
            </div>
          </div>
        </div>
        <div class="notice" v-if="currentEmotion.isNegative && currentEmotion.riskLevel > 0">
          <div class="notice-icon"></div>
          <div class="notice-text">
            <div class="notice-title">注意</div>
            <div class="notice-content">{{ currentEmotion.riskDescription }}</div>
          </div>
        </div>
      </div>

      <div class="chat-history">
        <h3>会话历史</h3>

        <div class="session-list">
          <div
            v-for="item in sessionList"
            :key="item.id"
            class="session-item"
            @click="handleSessionClick(item)"
            :class="{'active': checkIsActive(item.id)}"
          >
            <div class="session-title">
              <span>
                {{ item.sessionTitle }}
                <div class="close-btn" @click.stop="handleDeleteSession(item.id)">
                  <el-icon><Delete /></el-icon>
                </div>
              </span>
              <p>{{ item.startedAt }}</p>
            </div>

            <div class="session-message">
              <p>{{ item.lastMessageContent }}</p>
            </div>

            <div class="session-status">
              <span><el-icon><ChatRound /></el-icon>{{ item.messageCount || 0 }}</span>
              <span><el-icon><Clock /></el-icon>{{ item.durationMinutes || 0 }}分钟</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="chat">
      <div class="chat-header">
        <div class="ai-assistant">
          <div class="logo">
            <img src="@/assets/img/heart.png" alt="" />
          </div>
          <div class="text">
            <h3>宁渡AI助手</h3>
            <p>您的贴心AI心理健康助手</p>
          </div>
        </div>

        <el-button class="add-btn" circle icon="Plus" @click="handleAdd" />
      </div>

      <div class="chat-content">
        <div v-if="message.length === 0">
          <div class="message-item ai-content">
            <div class="message-avatar">
              <el-image :src="aiUrl" alt="" />
            </div>

            <div class="message-content">
              <div class="message-bubble">
                <p>
                  您好！我是小暖，您的AI心理健康助手。很高兴陪伴您，为您提供温暖的心理支持。请告诉我，今天您感觉怎么样？有什么想要分享的吗？
                </p>
              </div>
              <div class="message-time">
                <p>刚刚</p>
              </div>
            </div>
          </div>
        </div>

        <div v-else v-for="item in message" :key="item.id">
          <div class="message-item user-content" v-if="item.senderType === 1">
            <div class="message-avatar">
              <el-image :src="userUrl" alt="" />
            </div>

            <div class="message-content">
              <div class="message-bubble">
                <p>{{ item.content }}</p>
              </div>
              <div class="message-time">
                <p>{{ item.createdAt }}</p>
              </div>
            </div>
          </div>

          <div class="message-item ai-content" v-else>
            <div class="message-avatar">
              <el-image :src="aiUrl" alt="" />
            </div>

            <div class="message-content">
              <div class="message-bubble">
                <p v-if="isAiTyping && item.content === ''">...</p>
                <p v-else-if="item.isError">{{ item.content }}</p>
                <MarkDownRenderer
                  v-else
                  class="response-message"
                  :content="item.content"
                  :isAiMessage="true"
                />
              </div>

              <div class="message-time">
                <p>{{ isAiTyping ? '正在处理中...' : item.createdAt }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="chat-input">
        <el-input
          v-model="inputText"
          type="textarea"
          :rows="3"
          placeholder="请输入您想要分享的内容"
          @keydown="handleKeyDown"
          maxlength="500"
          clearable
        />

        <div>
          <el-button class="send-btn" @click="sendMessage">
            <img src="@/assets/img/send-fill.png" alt="" />
          </el-button>
          <p class="word-limit">{{ inputText.length }}/500</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { fetchEventSource } from '@microsoft/fetch-event-source'
import { addSession, getSessionList, deleteSession, getSessionDetail, getEmotionAnalysis } from '@/api/user'
import MarkDownRenderer from '@/components/MarkDownRenderer.vue'
import { useRoute, useRouter } from 'vue-router'
import { computed } from 'vue';

const emotionTheme = computed(() => {
  const isNeg = currentEmotion.value.isNegative;
  const score = currentEmotion.value.emotionScore || 0;

  // 定义三种状态：积极(Positive)、中性/轻微负面(Neutral)、高风险负面(Warning)
  if (!isNeg) {
    return {
      primary: '#A3B18A',    // 森林绿
      secondary: '#6B8E23',  // 橄榄绿
      accent: '#E9F5DB',     // 浅绿背景
      text: '#5D4A37'        // 棕色文本
    };
  } else if (isNeg && score > 30) {
    return {
      primary: '#D4A373',    // 暖沙色（中性警示）
      secondary: '#BC6C25',  // 琥珀色
      accent: '#FAEDCD',     // 浅米黄
      text: '#5D4A37'
    };
  } else {
    return {
      primary: '#E07A5F',    // 珊瑚红（高风险）
      secondary: '#A04632',  // 深砖红
      accent: '#F4F1DE',     // 接近背景色
      text: '#3D405B'
    };
  }
});

const route = useRoute()
const router = useRouter()
const aiUrl = new URL('@/assets/img/robot-white.png', import.meta.url).href
const userUrl = new URL('@/assets/img/user-avatar.png', import.meta.url).href

const inputText = ref('')
const message = ref<any[]>([])
const apiSessionId = ref('')
onMounted(async () => {
  getSessionHistory()

  const sessionIdFromUrl = route.query.id
  if (sessionIdFromUrl) {
    await loadSessionDetail(sessionIdFromUrl as string)
  } else {
    handleAdd() 
  }
})

const handleAdd = () => {
  // 1. 清空当前对话界面
  message.value = []
  // 2. 将当前 ID 置空，标记为“新会话准备中”
  currentSessionId.value = null
  // 3. 重置输入框
  inputText.value = ''
  // 情绪分析
  currentEmotion.value = {  
    primaryEmotion: '中性',
    icon: '',
    emotionScore: 50,
    isNegative: false,
    riskLevel: 0,
    suggestion: '情绪状态平稳',
    improvementSuggestions: [
      '尝试表达具体感受',
      '写下当前想法',
      '做些让自己放松的事'
    ],
    riskDescription: ''
  }
}

const handleKeyDown = (e: KeyboardEvent) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault()
    sendMessage()
  }
}

const isAiTyping = ref(false)
const currentSessionId = ref<string | null>(null);

const sendMessage = async () => {
  const text = inputText.value.trim()
  if (!text) return
  if (isAiTyping.value) {
    ElMessage.warning('AI正在思考中...')
    return
  }

  // 第一步：如果是新会话（currentSessionId 为空），先去后端建档
  if (!currentSessionId.value) {
    try {
      const res = await addSession({
        sessionTitle: text.slice(0, 15), // 用第一句话当标题
        initialMessage: text
      })
      let rawId = res.data.sessionId || res.data.id
      if (typeof rawId === 'string' && rawId.startsWith('session_')) {
        rawId = rawId.replace('session_', '')
      }
      currentSessionId.value = rawId
      // console.log(res.data.sessionId)
      router.replace({ query: { ...route.query, id: rawId } })
      // 刷新左侧历史列表，这样新纪录就会出现了
      await getSessionHistory()
    } catch (error) {
      ElMessage.error('创建会话失败')
      return
    }
  }

  // 第二步：将用户消息推入对话框展示
  const userMsg = {
    id: Date.now(),
    senderType: 1,
    content: text,
    createdAt: new Date().toLocaleString()
  }
  message.value.push(userMsg)
  inputText.value = '' // 清空输入框
  // 滚动到最底部
  scrollToBottom(false)
  apiSessionId.value = `session_${currentSessionId.value}`
  // 第三步：发起 AI 聊天（带上确定的 ID）
  startStreamChat(apiSessionId.value, text)
  // 情绪分析
  emotionAnalysis(apiSessionId.value)
}

const startStreamChat = async (sessionId: string, userMessage: string) => {
  isAiTyping.value = true
  
  // 准备 AI 占位消息
  const aiMsgId = `ai_${Date.now()}`
  message.value.push({
    id: aiMsgId,
    senderType: 2,
    content: '',
    createdAt: '处理中...'
  })

  fetchEventSource('/api/psychological-chat/stream', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Token': localStorage.getItem('token') || '',
    },
    body: JSON.stringify({ sessionId, userMessage }),
    onmessage(event) {
      try {
        const payload = JSON.parse(event.data)
        if (payload.code === '200') {
          // 找到刚才那条 AI 消息并追加内容
          const target = message.value.find(m => m.id === aiMsgId)
          if (target) {
            target.content += payload.data.content
            // 滚动到最底部
            scrollToBottom(false)
          }
        }
      } catch (e) { /* 忽略心跳包或非JSON */ }
    },
    onclose() {
      isAiTyping.value = false
      // 更新时间
      const target = message.value.find(m => m.id === aiMsgId)
      if (target) target.createdAt = new Date().toLocaleString()
    },
    onerror(err) {
      isAiTyping.value = false
      ElMessage.error('连接中断，请重试')
      throw err // 必须 throw 才能停止自动重连
    }
  })
}

// 1. 核心判断逻辑
const scrollToBottom = async (force = false) => {
  await nextTick();
  
  setTimeout(() => {
    const container = document.querySelector('.chat-content');
    if (!container) return;

    // 判断用户是否在底部附近 (预留 200px 的缓冲区)
    const threshold = 200;
    const isAtBottom = container.scrollHeight - container.scrollTop - container.clientHeight < threshold;

    // 如果是强制滚动（如切换会话），或者用户就在底部，则执行滚动
    if (force || isAtBottom) {
      container.scrollTo({
        top: container.scrollHeight,
        behavior: force ? 'auto' : 'smooth' // 切换会话时用 auto 瞬间到位，蹦字用 smooth
      });
    }
  }, 100);
};

// 会话历史
const sessionList = ref<any[]>([])
const searchParams = ref({ pageNum: 1, pageSize: 10 })

const getSessionHistory = async () => {
  const res = await getSessionList(searchParams.value)
  sessionList.value = res.data.records
}

const handleSessionClick = async (item: any) => {
  // console.log(item.id);
  // console.log(currentSessionId.value);
  if (currentSessionId.value === String(item.id)) {
    return;
  }
  // 更新 URL 参数 (?id=8175)
  router.replace({ query: { ...route.query, id: item.id } })
  // 加载详情
  await loadSessionDetail(item.id)
  apiSessionId.value = `session_${item.id}`
  emotionAnalysis(apiSessionId.value)
};

const loadSessionDetail = async (id: string | number) => {
  try {
    const res = await getSessionDetail(String(id))
    message.value = res.data
    currentSessionId.value = String(id)
    scrollToBottom(true)
    apiSessionId.value = `session_${currentSessionId.value}`
    emotionAnalysis(apiSessionId.value)
  } catch (error) {
    ElMessage.error('加载会话失败')
  }
}
const checkIsActive = (id: string | number) => {
  if (!currentSessionId.value) return false
  
  // 统一转成字符串并去掉可能存在的前缀进行对比
  const cur = String(currentSessionId.value).replace('session_', '')
  const target = String(id).replace('session_', '')
  
  return cur === target
}
const handleDeleteSession = async (sessionId: string) => {
  try {
    // 1. 二次确认（提升用户体验，防止误点）
    await ElMessageBox.confirm('确定要删除这段对话吗？', '提示', { type: 'warning' })

    // 2. 调用接口删除
    await deleteSession(sessionId)
    ElMessage.success('会话已删除')

    // 3. 核心逻辑：如果删除的是当前正在看的会话，清空对话框
    if (currentSessionId.value === sessionId) {
      currentSessionId.value = null
      message.value = []
      // 此时界面会自动显示“小暖”的欢迎语
      router.replace({ query: { ...route.query, id: undefined } })
    }

    // 4. 刷新列表
    await getSessionHistory()
  } catch (error) {
    if (error !== 'cancel') {
      console.error('删除失败', error)
    }
  }
}

// 情绪花园
const currentEmotion = ref({
  primaryEmotion: '中性',
  icon: '',
  emotionScore: 50,
  isNegative: false,
  riskLevel: 0,
  suggestion: '情绪状态平稳',
  improvementSuggestions: [
    '尝试表达具体感受',
    '写下当前想法',
    '做些让自己放松的事'
  ],
  riskDescription: ''
})
const getIntensityClass = (score: number) => {
  if (score >= 61) {
    return 3
  } else if (score >= 31) {
    return 2
  } else {
    return 1
  }
}
const getRiskText = (level: number) => {
  switch (level) {
    case 0:
      return '正常'
    case 1:
      return '关注'
    case 2:
      return '预警'
    case 3:
      return '危险'
    default:
      return '正常'
  }
}
const emotionAnalysis = async (sessionId: any) => {
  try {
    const res = await getEmotionAnalysis(sessionId)
    console.log('情绪分析结果', res)
    currentEmotion.value = res.data
  } catch (error) {
    ElMessage.error('获取情绪分析失败')
  }
}
</script>

<style lang="scss" scoped>
.consult-container {
  display: flex;
  gap: 20px;
  width: 100%;
  background-color: #fff;
  padding: 20px 200px;
  .siderbar {
    width: 300px;
    height: 100%;
    display: flex;
    flex-direction: column;
    gap: 20px;
    .ai-info {
    width: 300px;
    height: 150px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 10px;
    border-radius: 12px;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
    .ai-icon {
      width: 50px;
      height: 50px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      background-color: #f2a65a;
      .el-image {
        width: 50%;
        height: 50%;
      }
    }
    h3 {
      color: #f2a65a;
    }
    .ai-status {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 5px;
      .online-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background-color: #00a85f;
      }
      p {
        font-size: 12px;
        color: #00a85f;
      }
    }
   }
  .emotion-garden {
    /* 1. 基础容器：背景色固定，维持视觉稳定性 */
    width: 300px;
    height: 300px;
    padding: 16px;
    border-radius: 20px;
    box-shadow: 0 4px 12px rgba(148, 119, 92, 0.08);
    background-color: #f8f5e6; // 稳定的羊皮纸底色
    overflow-y: auto;
    position: relative;
    transition: all 0.5s ease; // 切换情绪时，内部色彩平滑晕染
    border: 1px solid #e8e1d0;

    /* 隐藏滚动条样式 (适配 Chrome/Safari) */
    &::-webkit-scrollbar {
      width: 0;
    }
    &::-webkit-scrollbar-thumb {
      background: rgba(148, 119, 92, 0.2);
      border-radius: 10px;
    }

    /* 2. 标题区 */
    h3 {
      color: #94775c;
      margin-bottom: 12px;
      font-size: 1rem;
      font-weight: 600;
      display: flex;
      align-items: center;
      &::before {
        content: '🌿';
        margin-right: 6px;
        font-size: 1.1rem;
      }
    }

    /* 3. 情绪核心信息：颜色由变量 --theme-primary 驱动 */
    .emotion-info {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 8px;

      .emotion-name {
        font-size: 1.3rem;
        font-weight: bold;
        color: var(--theme-text, #5d4a37);
      }

      .emotion-icon {
        font-size: 1.4rem;
      }

      .emotion-score {
        font-size: 1.8rem;
        color: var(--theme-primary, #a3b18a);
        font-family: 'Georgia', serif;
        font-style: italic;
        font-weight: bold;
      }
    }

    /* 4. 状态文案区 */
    .feelings {
      font-size: 12px;
      color: #8c7d6d;
      margin-bottom: 10px;
      
      span:last-child {
        margin-left: 6px;
        padding: 1px 6px;
        border-radius: 4px;
        background: var(--theme-accent, #e9f5db);
        color: var(--theme-secondary, #6b8e23);
        font-weight: bold;
      }
    }

    /* 5. 评分点点区：Active 状态随情绪变色 */
    .rating {
      display: flex;
      align-items: center;
      gap: 5px;
      margin-bottom: 15px;
      padding-bottom: 12px;
      border-bottom: 1px dashed #dcd3bc;

      .score-dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background-color: #e0dacc;
        transition: all 0.4s ease;

        &.active {
          background-color: var(--theme-primary, #a3b18a);
          box-shadow: 0 0 6px var(--theme-primary, #a3b18a);
        }
      }

      .score-text {
        margin-left: auto;
        font-size: 11px;
        color: var(--theme-secondary, #94775c);
        background: var(--theme-accent, #eeeae0);
        padding: 2px 10px;
        border-radius: 10px;
        font-weight: 500;
      }
    }

    /* 6. 建议板块：边框和标题颜色随主题变化 */
    .suggestion {
      display: flex;
      gap: 8px;
      background: #ffffff;
      padding: 10px;
      border-radius: 12px;
      margin-bottom: 15px;
      border: 1px solid var(--theme-accent, #f0ede0);

      .suggest-icon {
        font-size: 18px;
        &::after { content: '💡'; }
      }

      .suggest-title {
        font-size: 12px;
        font-weight: bold;
        color: var(--theme-secondary, #7a634e);
        margin-bottom: 2px;
      }

      .suggest-content {
        font-size: 11px;
        line-height: 1.4;
        color: #8c7d6d;
      }
    }

    /* 7. 治愈小行动卡片：背景色由 --theme-primary 驱动 */
    .cure-action {
      .cure-title {
        font-size: 12px;
        font-weight: bold;
        color: #94775c;
        margin-bottom: 6px;
      }

      .action-list {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;

        .action-card {
          background-color: var(--theme-primary, #a3b18a);
          color: white;
          padding: 4px 10px;
          border-radius: 12px;
          font-size: 11px;
          cursor: default;
          transition: all 0.3s ease;
          border: 1px solid rgba(255, 255, 255, 0.2);

          &:hover {
            transform: translateY(-2px);
            filter: brightness(1.1);
            box-shadow: 0 3px 8px rgba(0, 0, 0, 0.1);
          }
        }
      }
    }

    /* 8. 红色注意警示：仅在危险时显示，自带呼吸灯动画 */
    .notice {
      margin-top: 15px;
      padding: 10px;
      background-color: #fff1f0;
      border: 1px solid #ffa39e;
      border-radius: 10px;
      display: flex;
      gap: 8px;
      animation: notice-pulse 2s infinite;

      .notice-icon::after {
        content: '⚠️';
        font-size: 14px;
      }

      .notice-text {
        .notice-title {
          font-size: 12px;
          color: #cf1322;
          font-weight: bold;
          margin-bottom: 2px;
        }
        .notice-content {
          font-size: 11px;
          color: #8c1a1a;
          line-height: 1.3;
        }
      }
    }
  }

  /* 注意项的呼吸灯动画 */
  @keyframes notice-pulse {
    0% { box-shadow: 0 0 0px rgba(207, 19, 34, 0); }
    50% { box-shadow: 0 0 8px rgba(207, 19, 34, 0.2); }
    100% { box-shadow: 0 0 0px rgba(207, 19, 34, 0); }
  }
   .chat-history {
    width: 300px;
    height: 300px;
    padding: 10px;
    border-radius: 5%;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
    display: flex;
    flex-direction: column;

    h3 {
      font-size: 16px;
      font-weight: 600;
      margin-bottom: 10px;
    }

    .session-list {
      flex: 1;
      overflow-y: auto;

      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .session-item {
      padding: 8px;
      border-radius: 8px;
      background: #fafafa;
      cursor: pointer;
      transition: all 0.2s ease;

      display: flex;
      flex-direction: column;
      gap: 6px;
      &:hover {
        background: #f0f7ff;
      }

      .session-title {
        display: flex;
        flex-direction: column;

        span {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 4px;
          font-size: 13px;
          font-weight: 500;
          color: #333;
          .el-icon {
            font-size: 12px;
            color: #f56c6c;
          }
        }

        p {
          font-size: 11px;
          color: #999;
        }
      }

      .session-message {
        p {
          font-size: 12px;
          color: #666;

          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
      }

      .session-status {
        display: flex;
        justify-content: space-between;
        font-size: 11px;
        color: #999;

        span {
          display: flex;
          align-items: center;
          gap: 4px;

          .el-icon {
            font-size: 12px;
          }
        }
      }
    }
    .session-item.active {
      background-color: #fff3e6;
      border-left: 4px solid #f2a65a;
      box-shadow: 0 2px 10px rgba(242, 166, 90, 0.15);
    }
   }
  }
  .chat {
    width: 100%;
    height: 800px;
    border-radius: 3%;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
    overflow: hidden;
    .chat-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      height: 80px;
      font-size: 16px;
      padding: 10px 20px;
      font-weight: bold;
      background-color: #f2a65a;
      .ai-assistant {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
        .logo {
          position: relative;
          width: 50px;
          height: 50px;
          background-color: #f7c28a;
          border-radius: 50%;
          box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
          img {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 50%;
            height: 50%;
          }
        }
        .text {
          color: #fff;
          p {
            font-size: 12px;
            font-weight: normal;
          }
        }
      }
      .add-btn {
        background-color: #fff;
        border-color: #fff;
        color: #000;
      }
      .add-btn:hover {
        background-color: #fef0e0; /* 浅橙色背景 */
        border-color: #f2a65a;
        color: #f2a65a; /* 图标颜色不变 */
      }
    }
    .chat-content {
      display: flex;
      flex-direction: column;
      width: 100%;
      height: 600px;
      padding: 20px;
      overflow-y: auto;
      scroll-behavior: smooth;
      .message-item {
        display: flex;
        margin-bottom: 20px;
        .message-avatar {
          display: flex;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
          .el-image {
            width: 50%;
            height: 50%;
          }
        }
        .message-content {
          max-width: 70%;
          display: flex;
          flex-direction: column;

          .message-bubble {
            padding: 10px 14px;
            border-radius: 12px;
            font-size: 16px;
            line-height: 1.6;
            word-break: break-word;
          }

          .message-time {
            font-size: 12px;
            color: #999;
            margin-top: 4px;
          }
        }
      }

      // AI消息（左）
      .ai-content {
        flex-direction: row;
        .message-avatar {
          background-color: #f2a65a;
          margin-right: 10px;
        }
        .message-content {
          align-items: flex-start;
          .message-bubble {
            background: #ffffff;
            color: #333;
            border-radius: 12px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
          }
        }
      }

      // 用户消息（右）
      .user-content {
        flex-direction: row-reverse;
        .message-avatar {
          background-color: #f2ebe0;
          margin-left: 10px;
        }
        .message-content {
          align-items: flex-end;
          .message-bubble {
            background: #faced6;
            color: #333;
          }
        }
      }
    }
    .chat-input {
      width: 100%;
      height: 80px;
      padding: 20px;
      border-top: 1px solid #ece3d4;
      display: flex;
      gap: 10px;
      .send-btn {
        width: 50px;
        height: 50px;
        margin-bottom: 5px;
        background-color: #f2a65a;
        border-color: #f2a65a;
        color: #fff;
      }
      .word-limit {
        text-align: center;
        font-size: 12px;
        color: #999;
      }
    }
  }
}
</style>