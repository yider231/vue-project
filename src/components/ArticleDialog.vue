<template>
  <div>
    <el-dialog
      v-model="visible"
      @close="handleClose"
      :title="isEdit ? '编辑文章' : '新增文章'" 
      width="50%"
    >
      <el-form 
        :model="formData" 
        ref="formRef" 
        :rules="rules" 
        label-width="120px"
      >
        <el-form-item label="文章标题" prop="title">
          <el-input 
            v-model="formData.title" 
            placeholder="请输入标题" 
            maxlength="50" 
            show-word-limit 
            clearable 
          />
        </el-form-item>
        <el-form-item label="所属分类" prop="categoryId">
          <el-select v-model="formData.categoryId" placeholder="请选择分类">
            <el-option 
              v-for="item in props.category" 
              :key="item.value" 
              :value="item.value" 
              :label="item.label" 
            />
          </el-select>
        </el-form-item>
        <el-form-item label="文章摘要" prop="summary">
          <el-input 
            v-model="formData.summary" 
            type="textarea"
            :rows="4"
            placeholder="请输入摘要（可选）" 
            maxlength="1000" 
            show-word-limit 
            clearable 
          />
        </el-form-item>
        <el-form-item label="标签" prop="tags">
          <el-select 
            v-model="formData.tagArray"
            placeholder="请输入或选择标签" 
            multiple
            filterable
            allow-create
          >
            <el-option 
              v-for="item in commonTags" 
              :key="item" 
              :value="item" 
              :label="item" 
            />
          </el-select>
        </el-form-item>
        <el-form-item label="封面图片">
          <div class="uploadImage">
            <el-upload
              :limit="1"
              accept="image/*"
              :show-file-list="false"
              :before-upload="beforeUpload"
              :http-request="handleUploadRequest"
              :file-list="fileList"
              :disabled="fileList.length === 1"
            >
              <div class="uploadPlaceholder" v-if="!coverUrl">
                <el-icon class="uploadIcon"><upload-filled /></el-icon>
                <p class="uploadText">点击上传封面图片</p>
              </div>
              <div class="uploadCover" v-else>
                <img :src="coverUrl" alt="封面图片">
              </div>
            </el-upload>
            <div class="removeCover" v-if="coverUrl">
              <el-button type="danger" @click="removeCover">移除封面</el-button>
            </div>
          </div>
        </el-form-item>
        <el-form-item label="文章内容" prop="content">
          <RichTextEditor v-model="formData.content" />
        </el-form-item>
      </el-form>
      <div v-if="preview">
        <h2>预览效果</h2>
        <div v-html="formData.content"></div>
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="preview = !preview">{{preview ? '关闭预览' : '预览效果'}}</el-button>
          <el-button @click="handleClose">取消</el-button>
          <el-button @click="submitForm" type="primary" :loading="loading">{{isEdit ? '更新文章' : '创建文章'}}</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { ElMessage } from 'element-plus'
import type { FormInstance } from 'element-plus'
import { uploadFile, createArticle, updateArticle } from '@/api/admin'
import { fileBaseUrl } from '@/config/index'
import RichTextEditor from '@/components/RichTextEditor.vue'

interface CategoryItem {
  label: string
  value: string
}
const isEdit = computed(() => !!props.article?.id)
const props = withDefaults(defineProps<{
  visible: boolean   
  article: any
  category: CategoryItem[] 
}>(), {
  visible: false,
  category: () => [],
  article: null
})
const visible = computed({
  get: () => props.visible,
  set: (val) => emit('update:visible', val)
})

const formData = ref({
    "title": "",
    "content": "",
    "coverImage": "",
    "categoryId": "",
    "summary": "",
    "tagArray": [],
    "id": ""
})
const getDefaultForm = () => ({
  title: "",
  content: "",
  coverImage: "",
  categoryId: "",
  summary: "",
  tagArray: [],
  id: ""
})
watch(() => props.article, (newVal) => {
  if (newVal) {
    // console.log('newVal', newVal.id)
    formData.value = { ...getDefaultForm(), ...newVal }
    coverUrl.value = fileBaseUrl + newVal.coverImage
    businessId.value = newVal.id
  }
  else {
    formData.value = getDefaultForm()
  }
})
const formRef = ref<FormInstance | null>(null)

const commonTags = [
  '情绪管理','焦虑','抑郁','压力','睡眠','冥想',
  '正念','放松','心理健康','自我成长','人际关系',
  '工作压力','学习方法','生活技巧'
]

const beforeUpload = (file: File) => {
  const isImage = file.type.startsWith('image/')
  const isLt5M = file.size / 1024 / 1024 < 5

  if (!isImage) {
    ElMessage.error('只能上传图片')
    return false
  }
  if (!isLt5M) {
    ElMessage.error('不能超过5MB')
    return false
  }
  return true
}

const coverUrl = ref('')
const fileList = ref<File[]>([])
const preview = ref(false)
const loading = ref(false)

const rules = ref({
  title: [
    { required: true, message: '请输入标题', trigger: 'blur' }
  ],
  categoryId: [
    { required: true, message: '请选择分类', trigger: 'blur' }
  ],
  content: [
    { required: true, message: '请输入内容', trigger: 'blur' }
  ]
})

const emit = defineEmits(['update:visible', 'update:article'])
const handleClose = () => {
  formData.value = getDefaultForm()
  formRef.value?.clearValidate()   
  // console.log('formData.value', formData.value)
  coverUrl.value = ''
  fileList.value = []
  businessId.value = ''
  // formData.value.tagArray = []
  emit('update:article', null)
  emit('update:visible', false)
}

const businessId = ref('')
const handleUploadRequest = async (options: any) => { 
  const { file } = options // 自动生成id，用于后续上传 
  businessId.value = crypto.randomUUID() 
  const coverRes = await uploadFile(file, { businessId: businessId.value })   
  // console.log(coverRes) 
  fileList.value = [file]
  coverUrl.value = fileBaseUrl + coverRes.data.filePath 
  formData.value.coverImage = coverRes.data.filePath // 更新coverImage字段
}

const removeCover = () => {
  coverUrl.value = ''
  formData.value.coverImage = ''
  fileList.value = []
}

const submitForm = async () => {
  loading.value = true
  const params = {
    ...formData.value,
    tags: formData.value.tagArray.join(',')
  }
  // console.log('submitFormParams', params)
  //防止没拿到表单
    if (!formRef.value) {
      return
    }
    //表单校验
    const valid = await formRef.value.validate()
    //校验失败，不执行创建操作
    if (!valid) {
      return
    }
    try {
    //请求接口
    if (isEdit.value) {
      const updateRes = await updateArticle(params)
      console.log('updateRes', updateRes)
      console.log('编辑成功')
    } else {
      const createRes = await createArticle(params)
      console.log('createRes', createRes)
      console.log('创建成功')
    }
    } catch (err) {
      console.error('出错：', err)
    }
  loading.value = false
  ElMessage.success(isEdit.value ? '编辑成功' : '创建成功')
  handleClose()
}
</script>

<style lang="scss" scoped>
.uploadImage {
  display: flex; 
  align-items: center;
  flex-direction: column;
  justify-content: center;
  .uploadPlaceholder {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    width: 200px;
    height: 120px;
    border: 1px dashed #909399;
    border-radius: 4px;
    .uploadIcon {
      font-size: 40px;
      color: #909399;
    }
    .uploadText {
      font-size: 14px;
      color: #909399;
    }
  }
  .uploadCover img {
    width: 200px;
    height: 120px;
    display: block;
  }
}  

</style>