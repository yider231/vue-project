<template>
  <el-form :model="formData" ref="formRef">
    <el-row :gutter="24">
      <template v-for="item in searchForm" :key="item.prop">
        <el-col
          :xs="24" 
          :sm="12" 
          :md="8" 
          :lg="6" 
          :xl="6" 
        >
          <el-form-item :label="item.label" :prop="item.prop">
            <component
                :is="isComp(item.component)"
                v-model="formData[item.prop]"
                :placeholder="item.placeholder"
              >
              <template v-if="item.component === 'el-select'">
                <el-option label="全部" value="" />
                <el-option
                  v-for="option in item.options"
                  :key="option.value"
                  :label="option.label"
                  :value="option.value"
                />
              </template>
            </component>
          </el-form-item>
        </el-col>
      </template>
    </el-row>
    <el-button type="primary" @click="handleSearch">查询</el-button>
    <el-button @click="handleReset">重置</el-button>
  </el-form>
</template>

<script setup lang="ts">
import { reactive, watchEffect, ref, nextTick } from 'vue'
import type { FormInstance } from 'element-plus'

interface SearchForm {
  prop: string
  label: string
  component: string
  placeholder: string
  options?: {
    label: string
    value: string
  }[]
}

const props = defineProps<{
  searchForm: SearchForm[]
}>()

const formData = reactive<Record<string, any>>({})
watchEffect(() => {
  props.searchForm.forEach(item => {
    if (!(item.prop in formData)) {
      formData[item.prop] = ''
    }
  })
})

const isComp = (comp: string) => {
  const map: Record<string, string> = {
    'el-input': 'el-input',
    'el-select': 'el-select'
  }
  return map[comp] || 'el-input'
}

const emit = defineEmits(['search', 'updatePage']);
const handleSearch = () => {
  // console.log('tableSearch-formData', formData);
    
  emit('updatePage', 1)
  nextTick(() => {
    emit('search', formData)
  })
}

const formRef = ref<FormInstance | null>(null)
const handleReset = () => {
  if(formRef.value){
    formRef.value.resetFields()
    // console.log('tableReset-formData', formData);
    emit('updatePage', 1)
    // 等待表单重置完成，再触发查询
    nextTick(() => {
      emit('search', formData)
    })
  }
}
</script>