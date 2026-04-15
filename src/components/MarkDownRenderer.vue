<template>
  <div class="markdown-content" :class="{ 'ai-markdown': isAiMessage }">
    <div v-html="renderedContent"></div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps({
  content: {
    type: String,
    default: '',
    required: true
  },
  isAiMessage: {
    type: Boolean,
    default: false
  }
})

// 简单 Markdown 渲染
const renderedContent = computed(() => {
  let html = props.content

  if (!html) return ''

  // 转义 HTML（防止 XSS）
  html = html
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

  // 标题
  html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>')
  html = html.replace(/^## (.*$)/gim, '<h2>$1</h2>')
  html = html.replace(/^# (.*$)/gim, '<h1>$1</h1>')

  // 加粗
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')

  // 斜体
  html = html.replace(/\*(.*?)\*/g, '<em>$1</em>')

  // 行内代码
  html = html.replace(/`(.*?)`/g, '<code>$1</code>')

  // 代码块
  html = html.replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>')

  // 无序列表
  html = html.replace(/^\- (.*$)/gim, '<li>$1</li>')
  html = html.replace(/(<li>.*<\/li>)/gim, '<ul>$1</ul>')

  // 换行
  html = html.replace(/\n/g, '<br/>')

  return html
})
</script>

<style lang="scss" scoped>
.markdown-content {
  font-size: 14px;
  line-height: 1.7;
  color: #333;
  word-break: break-word;

  h1, h2, h3 {
    margin: 8px 0;
    font-weight: 600;
  }

  h1 {
    font-size: 18px;
  }

  h2 {
    font-size: 16px;
  }

  h3 {
    font-size: 15px;
  }

  p {
    margin: 6px 0;
  }

  strong {
    font-weight: 600;
  }

  em {
    font-style: italic;
  }

  code {
    background: #f5f5f5;
    padding: 2px 6px;
    border-radius: 6px;
    font-size: 13px;
  }

  pre {
    background: #2d2d2d;
    color: #eee;
    padding: 10px;
    border-radius: 10px;
    overflow-x: auto;
    margin: 8px 0;

    code {
      background: transparent;
      padding: 0;
      color: inherit;
    }
  }

  ul {
    padding-left: 18px;
    margin: 6px 0;

    li {
      margin-bottom: 4px;
    }
  }
}

// AI消息专属风格（更柔和一点）
.ai-markdown {
  color: #444;

  pre {
    background: #1f2937;
  }
}
</style>