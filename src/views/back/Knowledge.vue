<template>
  <div>
    <PageHead title="知识文章" >
      <template #buttons>
        <el-button @click="handleDialog" type="primary">新增</el-button>
      </template>
    </PageHead>
    <ArticleDialog v-model:visible="dialogFormVisible" 
      :article="currentArticle" 
      @update:article="val => currentArticle = val" 
      :category="categoryList" 
    />
    <TableSearch :searchForm="searchForm" @updatePage="updatePage" @search="search" />
    <el-table class="table-container" :data="articleData">
      <el-table-column prop="title" label="文章标题" width="350" fixed="left">
        <template #default="scope">
          <div class="data-item">
            <el-icon><timer /></el-icon>
            <span>{{ scope.row.title }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="categoryName" label="分类" width="200">
        <template #default="scope">
          <div class="data-item">
            <el-icon><timer /></el-icon>
            <span>{{ scope.row.categoryName }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="authorName" label="作者" width="150" />
      <el-table-column prop="readCount" label="阅读量" width="150" />
      <el-table-column prop="updatedAt" label="发布时间" width="200" />
      <el-table-column label="操作" width="250" fixed="right">
        <template #default="scope">
          <el-button @click="handleDialog(scope.row)" text type="primary">编辑</el-button>
          <el-button @click="handleUnpublish(scope.row)" v-if="scope.row.status === 1" text type="warning">下线</el-button>
          <el-button @click="handlePublish(scope.row)" v-else text type="success">发布</el-button>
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
      @current-change="handlePageChange"
      v-model:current-page="page.current"
    />
  </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import PageHead from '@/components/PageHead.vue'
import TableSearch from '@/components/TableSearch.vue'
import ArticleDialog from '@/components/ArticleDialog.vue'
import { categoryTree, articleList, articleDetail, changeStatus, deleteArticle } from '@/api/admin'

const searchForm = ref([
  {
    prop: 'title',
    label: '标题',
    component: 'el-input',
    placeholder: '请输入标题'
  },
  {
    prop: 'category',
    label: '分类',
    component: 'el-select',
    placeholder: '请选择分类',
  },
  {
    prop: 'status',
    label: '状态',
    component: 'el-select',
    placeholder: '请选择状态',
    options: [
      {
        label: '草稿',
        value: '0'
      },
      {
        label: '已发布',
        value: '1'
      },
      {
        label: '已下线',
        value: '2'  
      }
    ]
  }
])

const dialogFormVisible = ref(false)

const categoryList = ref([])
const categoryMap = reactive<Record<string, string>>({})
onMounted(async () => {
  const category = await categoryTree()
  // console.log('category', category)
  categoryList.value = category.data.map((item: any) => {
    // console.log('item', item)
    categoryMap[item.id] = item.categoryName
    return {
      label: item.categoryName,
      value: item.id
    }
  })
  //  console.log(categoryList.value)
  searchForm.value[1].options = categoryList.value
  await search({})
})

//分页参数
const page = reactive({
  current: 1,
  size: 10,
  total: 0,
})
const articleData = ref<any>([])
const currentForm = ref<Record<string, any>>({})
const search = async (formData: Record<string, any>) => {
  // console.log("查询formData", formData)
  const params = {
    ...formData,
    ...page
  }
  // console.log('pageParams', params)
  currentForm.value = formData
  // console.log('currentForm.value', currentForm.value);
  const article = await articleList(params)
  // const total = article.data.total
  // console.log('article', article)
  articleData.value = article.data.records
  // console.log('articleData.value', articleData.value);
  page.total = article.data.total
}
const handlePageChange = (change: number) => {
  page.current = change
  search(currentForm.value)
}
const updatePage = (change: number) => {
  page.current = change
}

const currentArticle = ref<any>(null)
const handleDialog = async (row: any) => {
  // console.log('row', row.id);
  if (!row.id) {
    currentArticle.value = null
    dialogFormVisible.value = true
  } else {
    const detail = await articleDetail(row.id)
    // console.log('articleDetail', detail);
    currentArticle.value = detail.data
    dialogFormVisible.value = true
  }
}

const handlePublish = (row: any) => {
  // console.log('row', row);
  ElMessageBox.confirm(`确定发布文章${row.title}吗？`, '确认', {
    confirmButtonText: '确定发布',
    cancelButtonText: '取消',
    type: 'success'
  }).then(async () => {
      await changeStatus(row, '1')
      ElMessage.success('发布成功')
      search({})
  }).catch(() => {
    ElMessage.info('已取消发布')
  })
}
const handleUnpublish = (row: any) => {
  // console.log('row', row);
  ElMessageBox.confirm(`确定下线文章${row.title}吗？`, '确认', {
    confirmButtonText: '确定下线',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
      await changeStatus(row, '2')
      ElMessage.success('下线成功')
      search({})
  }).catch(() => {
    ElMessage.info('已取消下线')
  })
}
const handleDelete = (row: any) => {
  // console.log('row', row);
  ElMessageBox.confirm(`确定删除文章${row.title}吗？`, '确认', {
    confirmButtonText: '确定删除',
    cancelButtonText: '取消',
    type: 'error'
  }).then(async () => {
      await deleteArticle(row)
      ElMessage.success('删除成功')
      search({})
  }).catch(() => {
    ElMessage.info('已取消删除')
  })
}
</script>

<style lang="scss" scoped>
.table-container {
  width: 100%;
  margin-top: 25px;
  .data-item {
    display: flex;
    align-items: center;
    gap: 8px; 
  } 
}
</style>  