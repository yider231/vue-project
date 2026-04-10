import service from '@/utils/request'

//注册
export function register(data: any) {
  return service.post('/user/add', data).then(res => res.data)
}