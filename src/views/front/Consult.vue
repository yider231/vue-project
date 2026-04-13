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
      <div class="emotion-garden">
        <h3>情绪花园</h3>
        
      </div>
      <div class="chat-history">
        <h3>会话历史</h3>
      </div>
    </div>
    <div class="chat">
      <div class="chat-header">
        <div class="ai-assistant">
          <div class="logo">
            <img src="@/assets/img/heart.png" alt="">
          </div>
          <div class="text">
            <h3>宁渡AI助手</h3>
            <p>您的贴心AI心理健康助手</p>
          </div>
        </div>
        <el-button 
          class="add-btn" 
          circle 
          icon="Plus" 
          @click="handleAdd" 
        />
      </div>
      <div class="chat-content">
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
              <img src="@/assets/img/send-fill.png" alt="">
            </el-button>
            <p class="word-limit">{{ inputText.length }}/500</p>
          </div> 
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { addSession } from '@/api/user'

const aiUrl = new URL('@/assets/img/robot-white.png', import.meta.url).href
const inputText = ref('')

onMounted(() => {
  handleAdd()
})
//新建会话
const currentSession = ref({})
const handleAdd = async () => {
  const newSession = {
    sessionId: `temp_${Date.now()}`, 
    status:'TEMP',
    initialMessage: '', 
    sessionTitle: '', 
  }
  currentSession.value = newSession
  const res = await addSession(newSession)
  console.log(res)
}
const handleKeyDown = (e: KeyboardEvent) => {
  // 按下 Enter 且 没有按 Shift
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault() // 阻止换行
    sendMessage()
  }
}
const sendMessage = () => {
  if (!inputText.value.trim()) return
  inputText.value = ''
  console.log(inputText.value)
}

</script>

<style lang="scss" scoped>
.consult-container {
  display: flex;
  gap: 20px;
  width: 100%;
  height: calc(100vh - 60px);
  background-color: #fff;
  padding: 0 200px;
  padding-top: 20px;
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
    width: 300px;
    height: 300px;
    padding: 10px;
    border-radius: 5%;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
    background-color: #f8f5e6;
    h3 {
      color: #94775c;
    }
   }
   .chat-history {
    width: 300px;
    height: 300px;
    padding: 10px;
    border-radius: 5%;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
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
      width: 100%;
      height: 600px;
      overflow: auto;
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