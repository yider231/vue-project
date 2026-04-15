import service from '@/utils/request'

//注册
export function register(data: any) {
  return service.post('/user/add', data).then(res => res.data)
}

//AI咨询
//添加咨询
export function addSession(data: any) {
  return service.post('/psychological-chat/session/start', data)
}
//查询咨询记录
export function getSessionList(data: any) {
  return service.get('/psychological-chat/sessions', { params: data })
}
//删除咨询
export function deleteSession(sessionId: string) {
  return service.delete(`/psychological-chat/sessions/${sessionId}`)
}
//查询咨询详情
export function getSessionDetail(sessionId: string) {
  return service.get(`/psychological-chat/sessions/${sessionId}/messages`)
}
//情绪分析
export function getEmotionAnalysis(sessionId: string) {
  return service.get(`/psychological-chat/session/${sessionId}/emotion`)
}

//情绪日志
export function addDiary(data: any) {
  return service.post('/emotion-diary', data)
}

//知识库
//查询知识文章列表
export function getKnowledgeArticleList(data: any) {
  return service.get('/knowledge/article/page', { params: data })
}
//查询知识文章详情
export function getKnowledgeArticleDetail(id: string) {
  return service.get(`/knowledge/article/${id}`)
}
