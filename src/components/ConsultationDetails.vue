<template>
  <div>
    <el-dialog
      title="咨询会话详情"
      v-model="visible"
      width="50%"
      @close="handleClose"
      :consultation="consultation"
    >
      <div class="baseInfo">
        <div class="user">
          <span>用户：</span>
          <span>{{ consultation.userNickname || '未知用户' }}</span>
        </div>
        <div class="startAt" style="margin: 12px 0;">
          <span>开始时间：</span>
          <span>{{ consultation.startedAt }}</span>
        </div>
        <div class="messageCount">
          <span>消息数量：</span>
          <span>{{ consultation.messageCount }}</span>
        </div>
      </div>
      <div class="messageListTitle"><p>对话记录</p></div>
      <div class="messageList">
        <div 
          v-for="item in consultation.messageList" 
          :key="item.id" class="message-item" 
          :class="{'user': item.senderType === 1, 'ai': item.senderType === 2}"
        >
          <div class="message-header">
            <span class="sender">{{ item.senderTypeDesc }}</span>
            <span class="time">{{ item.createdAt }}</span>
          </div>
          <div class="message-content">
            <span>{{ item.content }}</span>
          </div>
        </div>
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="handleClose">关闭</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import {  computed } from 'vue'

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  consultation: {
    type: Object,
    default: () => ({})
  }
})
const emit = defineEmits(['update:visible'])
const visible = computed({
  get: () => props.visible,
  set: (val) => emit('update:visible', val)
})
const handleClose = () => {
  emit('update:visible', false)
}
</script>

<style lang="scss" scoped>
.baseInfo {
  padding: 16px;
  margin-bottom: 16px;
  border-radius: 10px;
  background: linear-gradient(135deg, #f0f5ff, #f9fbff);
  border: 1px solid #e6ecff;

  .user,
  .startAt,
  .messageCount {
    font-size: 13px;

    span:first-child {
      width: 70px;
      color: #8c8c8c;
      margin-bottom: 4px;
    }

    span:last-child {
      color: #262626;
      font-weight: 450;
    }
  }
}
.messageListTitle {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 10px;
  padding-left: 8px;
  border-left: 3px solid #409eff;
  color: #409eff;
}
.messageList {
  max-height: 420px;
  overflow-y: auto;
  padding: 6px;
  border: 1px solid #e6ecff;
  border-radius: 10px;

  .message-item {
    margin-bottom: 14px;
    padding: 12px 14px;
    border-radius: 10px;
    transition: all 0.2s;
    border: 1px solid transparent;

    &:hover {
      border-color: #e6ecff;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
    }

    .message-header {
      display: flex;
      justify-content: space-between;
      font-size: 12px;
      margin-bottom: 6px;

      .sender {
        font-size: 16px;
        font-weight: 500;
      }

      .time {
        color: #999;
      }
    }

    .message-content {
      font-size: 14px;
      color: #666;
      line-height: 1.8;
      word-break: break-word;
    }
  }

  // 用户消息
  .message-item.user {
    background-color: #e6f4ff;
  }

  // 系统/AI消息
  .message-item.ai {
    background-color: #f6ffed;
  }
}

</style>