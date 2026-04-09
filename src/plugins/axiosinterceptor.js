import axios from 'axios'

axios.defaults.withCredentials = true

// Dev server proxies /api to localhost:8080.
// In Kubernetes, nginx proxies /api to the backend Service.
const apiBaseURL = import.meta.env.VITE_API_BASE_URL ?? '/api'

const api = axios.create({
  baseURL: apiBaseURL,
  timeout: 5000,
})

api.interceptors.request.use(
  (config) => {
    console.log('요청 보내기 전에 실행')
    return config
  },
  () => {
    console.log('요청 보낼 때 에러 발생')
    return Promise.reject(error)
  },
)

api.interceptors.response.use(
  (config) => {
    console.log('응답 받아서 화면에 띄우기 전에 실행')
    return config
  },
  (error) => {
    console.log('응답 받을 때 에러 발생')
    return Promise.reject(error)
  },
)

export default api
