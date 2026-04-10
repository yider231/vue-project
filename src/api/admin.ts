import service from '@/utils/request'

// 登录
export function login(data: any) {
  return service.post('/user/login', data)
}

//知识文章
export function categoryTree() {
  return service.get('/knowledge/category/tree')
}

export function articleList(data: any) {
  return service.get('/knowledge/article/page', {
    params: data
  })
}

export function uploadFile(file: File, businessInfo: any) {
  const formData = new FormData()
  formData.append('file', file)
  formData.append('businessType', 'ARTICLE')
  formData.append('businessId', businessInfo.businessId)
  formData.append('businessField', 'cover')

  return service.post('/file/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
}

export function createArticle(data: any) {
  return service.post('/knowledge/article', data)
}

export function articleDetail(id: string) {
  return service.get(`/knowledge/article/${id}`)
}

export function updateArticle(data: any) {
  return service.put(`/knowledge/article/${data.id}`, data)
}

export function changeStatus(data: any, status: string) {
  return service.put(`/knowledge/article/${data.id}/status`, {
    status
  })
}

export function deleteArticle(data: any) {
  return service.delete(`/knowledge/article/${data.id}`)
}

//咨询记录
export function consultationList(data: any) {
  return service.get('/psychological-chat/sessions', {
    params: data
  })
}
export function consultationDetail(sessionId: string) {
  return service.get(`/psychological-chat/sessions/${sessionId}/messages`)
}

//情绪日志
export function emotionalLogList(data: any) {
  return service.get('/emotion-diary/admin/page', {
    params: data
  })
}

export function deleteEmotionalLog(data: any) {
  return service.delete(`/emotion-diary/admin/${data.id}`)
}

//数据分析
export function analysisData() {
  return service.get('/data-analytics/overview')
}

//退出登录
export function logout() {
  return service.post('/user/logout')
}

