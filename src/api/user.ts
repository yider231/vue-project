import service from '@/utils/request'

//注册
export function register(data: any) {
  return service.post('/user/add', data).then(res => res.data)
}
//AI咨询
export function addSession(data: any) {
  return service.post('/psychological-chat/session/start', data)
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

