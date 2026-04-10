<template>
  <div class="editor-container">
    <!-- 工具栏 -->
    <Toolbar
      :editor="editorRef"
      :defaultConfig="toolbarConfig"
      mode="default"
      style="border-bottom: 1px solid #ccc"
    />

    <!-- 编辑器 -->
    <Editor
      class="editor-content"
      v-model="valueHtml"
      :defaultConfig="editorConfig"
      mode="default"
      style="min-height: 400px; overflow-y: hidden;"
      @onCreated="handleCreated"
      @onChange="handleChange"
    />
    <div class="word-count">
      {{ text.length }} / {{ MAX_LENGTH }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, shallowRef, onBeforeUnmount, watch } from 'vue'
import { ElMessage } from 'element-plus'
import { Editor, Toolbar } from '@wangeditor/editor-for-vue'
import '@wangeditor/editor/dist/css/style.css'

// =========================
// props
// =========================
const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  }
})

// =========================
// emit
// =========================
const emit = defineEmits(['update:modelValue'])

// =========================
// 编辑器实例（必须 shallowRef）
// =========================
const editorRef = shallowRef()

// =========================
// 内容
// =========================
const valueHtml = ref(props.modelValue)

// 同步外部值
watch(
  () => props.modelValue,
  (val) => {
    if (val !== valueHtml.value) {
      valueHtml.value = val
    }
  }
)

// =========================
// 工具栏配置
// =========================
const toolbarConfig = {
  excludeKeys: [
    'group-video', // 不要视频按钮（可选）
    'group-image', // 不要图片按钮（可选）
  ]
}

// =========================
// 编辑器配置
// =========================
const editorConfig = {
  placeholder: '请输入文章内容，支持富文本格式\n\n可以使用加粗、斜体、列表、标题等格式来丰富文章内容',
}

// =========================
// 创建编辑器
// =========================
const handleCreated = (editor: any) => {
  editorRef.value = editor
  if (valueHtml.value) {
    editor.setHtml(valueHtml.value)
  }
}

// =========================
// 内容变化
// =========================
const MAX_LENGTH = 5000
const text = ref('')

const handleChange = (content: any) => {
  // console.log('content', content);
  text.value = content.getText()

  if (text.value.length > MAX_LENGTH) {
    content.undo()
    ElMessage.warning(`最多输入 ${MAX_LENGTH} 字`)
    return
  }
  const contentHtml = content.getHtml()
  emit('update:modelValue', contentHtml)
}

// =========================
// 销毁（非常重要！！！）
// =========================
onBeforeUnmount(() => {
  const editor = editorRef.value
  if (editor) {
    editor.destroy()
  }
})
</script>

<style lang="scss" scoped>
.editor-container {
  border: 1px solid #ccc;
  z-index: 100;
}
.editor-content {
  min-height: 400px;
  :deep(.w-e-scroll) {
    min-height: 400px;
  }
  :deep(.w-e-text-container) {
    min-height: 400px;
  }
  :deep(.w-e-text-placeholder) {
    top: 8px;
  }
}

.word-count {
  text-align: right;
  font-size: 12px;
  background-color: #f5f5f5;
  color: #999;
  border-top: 1px solid #ccc;
  margin-top: 4px;
  padding-right: 10px;
}
</style>