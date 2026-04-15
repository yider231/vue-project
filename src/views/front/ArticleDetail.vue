<template>
  <div class="articleDetail-container">
    <div class="articleDetail-header">
      <img src="@/assets/img/book.png" alt="">
      <h1>知识文章详情</h1>
    </div>
    <div class="articleDetail-content">
      <div class="detail-card">
        <h3>文章信息</h3>
        <div class="desc">
          <el-tag type="primary">{{ articleDetail.categoryName }}</el-tag>
          <p><el-icon><List /></el-icon>{{ articleDetail.updatedAt }}</p>
        </div>
        <div class="article-info">
          <h1>{{ articleDetail.title }}</h1>
          <div class="summary">{{ articleDetail.summary }}</div>
          <div class="desc">
            <p><el-icon><UserFilled /></el-icon>{{ articleDetail.authorName }}</p>
            <p><el-icon><Platform /></el-icon>观看人数：{{ articleDetail.readCount }}</p>
          </div>
        </div>
      </div>
      <div class="detail-card">
        <h3>正文内容</h3> 
        <div class="content" v-html="articleDetail.content"></div>
        <hr>
        <div class="label">
          <p>相关标签</p>
          <div class="tags">
            <el-tag v-for="tag in articleDetail.tagArray" :key="tag">{{ tag }}</el-tag>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getKnowledgeArticleDetail } from '@/api/user'
import { useRoute } from 'vue-router'

const route = useRoute()
const articleDetail = ref<any>({})
onMounted(() => {
  getArticleDetail()
})
const getArticleDetail = async () => {
  const articleId = route.params.id as string
  // console.log(articleId)
  if (!articleId) return
  const res = await getKnowledgeArticleDetail(articleId)
  articleDetail.value = res.data
  console.log(articleDetail.value)
}
</script>

<style lang="scss" scoped>
.articleDetail-container {
  width: 100%;
  height: calc(100vh - 60px);
  .articleDetail-header {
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
  .articleDetail-content {
    display: flex;
    flex-direction: column;
    gap: 24px;
    padding: 20px 400px;
    .detail-card {
      display: flex;
      flex-direction: column;
      gap: 12px;
      background-color: #fff;
      padding: 24px;
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
      .desc {
        display: flex;
        align-items: center;
        gap: 12px;
        p {
          display: flex;
          align-items: center;
          gap: 8px;
        }
      } 
      .article-info {
        display: flex;
        flex-direction: column;
        gap: 12px;
        .summary {
          display: flex;
          height: 36px;
          background-color: #e9e699;
          border-left: 4px solid #d9d078;
          padding: 0 8px;
          align-items: center;
          font-size: 16px;
        }
      }
      .label {
        display: flex;
        flex-direction: column;
        gap: 12px;
        p {
          font-size: 16px;
          font-weight: bold;
        }
        .tags {
          display: flex;
          gap: 8px;
        }
      }
    }
  }
}

</style>