<template>
  <div class="article-container">
    <div class="article-header">
      <img src="@/assets/img/book.png" alt="">
      <h1>心理健康知识库</h1>
    </div>
    <el-skeleton v-if="loading" :rows="20" animated />
    <div v-else class="article-content">
      <div class="recommended">
        <div class="recommended-articles">
          <p>推荐阅读</p>
          <div class="recommended-card" v-for="article in recommendedList" :key="article.id" @click="handleArticleDetail(article)">
            <h3>{{ article.title }}</h3>
            <p class="recommended-desc">
              <el-icon><Histogram /></el-icon>
              <span>阅读量：{{ article.readCount }}</span>
            </p>
          </div>
        </div>
      </div>
      <div class="article-list">
        <div 
          class="article-card" 
          v-for="article in articleList" 
          :key="article.id" 
          @click="handleArticleDetail(article)"
        >
          <img :src="getCoverUrl(article.coverImage)" alt="" loading="lazy">
          <div class="article-info">
            <div class="title">
              <h2>{{ article.title }}</h2>
              <el-tag type="primary">{{ article.categoryName }}</el-tag>
            </div>
            <div class="desc">
              <p><el-icon><UserFilled /></el-icon>{{ article.authorName }}</p>
              <p><el-icon><List /></el-icon>{{ article.updatedAt }}</p>
              <p><el-icon><Platform /></el-icon>观看人数：{{ article.readCount }}</p>
            </div>
          </div>
        </div>
        <div class="pagination">
          <el-pagination
            v-model:current-page="pagination.currentPage"
            v-model:page-size="pagination.size"
            :total="pagination.total"
            layout="total, sizes, prev, pager, next, jumper"
            :page-sizes="[5, 10, 20, 50]"
            @current-change="handlePageChange"
            @size-change="handleSizeChange"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { getKnowledgeArticleList } from '@/api/user'
import { fileBaseUrl } from '@/config/index'
import { useRouter } from 'vue-router'

const loading = ref(true)

const params = reactive({
  sortField: 'readCount',
  sortDirection: 'desc',
  currentPage: 1,
  size: 5
})
const pagination = reactive({
  currentPage: 1,
  size: 10,
  total: 0
})
const recommendedList = ref<any[]>([])
const articleList = ref<any[]>([])
onMounted(async () => {
  loading.value = true
  await getArticleList()
  await getRecommendedList()
  loading.value = false
})
const getRecommendedList = async () => {
  const res = await getKnowledgeArticleList(params)
  console.log(res)
  recommendedList.value = res.data.records
}
const getArticleList = async () => {
  const param = {
    sortField: 'publish',
    ...pagination
  }
  const res = await getKnowledgeArticleList(param)
  console.log(res)
  articleList.value = res.data.records
  pagination.total = res.data.total
}
const getCoverUrl = (coverImage: string) => {
  return fileBaseUrl + coverImage
}
const handlePageChange = (page: number) => {
  pagination.currentPage = page
  getArticleList()
}

const handleSizeChange = (size: number) => {
  pagination.size = size
  pagination.currentPage = 1 // 切换条数回第一页
  getArticleList()
}

const router = useRouter()
const handleArticleDetail = (article: any) => {
  router.push(`/article/${article.id}`)
}
</script>

<style lang="scss" scoped>
.article-container {
  width: 100%;
  .article-header {
    color: #fff;
    background: linear-gradient(135deg, #e0d86a, #b6e07a);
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
  .article-content {
    display: flex;
    padding: 20px 250px;
    gap: 12px;
    .recommended {
      width: 400px;
      height: 100%;
      .recommended-articles {
        display: flex;
        flex-direction: column;
        background-color: #fff;
        padding: 12px;
        border-radius: 12px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
        gap: 8px;
        .recommended-card {
          display: flex;
          flex-direction: column;
          border-left: 4px solid #d6e688;
          padding-left: 8px;
          cursor: pointer;
          .recommended-desc {
            display: flex;
            align-items: center;
            font-size: 12px;
            color: #666;
            margin-top: 8px;
            gap: 8px;
          }
        }
      }
    }
    .article-list {
      display: flex;
      flex-direction: column;
      width: 100%;
      height: 100%;
      gap: 12px;
      .article-card {
        display: flex;
        background-color: #fff;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
        padding: 12px;
        border-radius: 12px;
        cursor: pointer;
        img {
          width: 300px;
          height: 150px;
          margin-right: 24px;
        }
        .article-info {
          display: flex;
          flex-direction: column;
          gap: 24px;
          .title {
            display: flex;
            align-items: center;
            gap: 12px;
          }
          .desc {
            display: flex;
            flex-direction: column;
            gap: 8px;
            p {
              display: flex;
              align-items: center;
              gap: 8px;
            }
          }
        }
      }
    }
  }
}

</style>  